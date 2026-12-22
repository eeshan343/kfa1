import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { HttpAgent, type Identity } from "@icp-sdk/core/agent";
import { useEffect, useRef, useState } from "react";
import { createActor } from "../backend";
import type { backendInterface } from "../backend";

interface UseActorResult {
  actor: backendInterface | null;
  isFetching: boolean;
}

function getCanisterId(): string {
  // Runtime-injected env (from env.json loaded by main.tsx or vite)
  const w = window as Window &
    typeof globalThis & { ENV?: Record<string, string> };
  if (w.ENV?.backend_canister_id && w.ENV.backend_canister_id !== "undefined") {
    return w.ENV.backend_canister_id;
  }
  // Vite env variable fallback
  const viteId = (import.meta as ImportMeta & { env: Record<string, string> })
    .env?.CANISTER_ID_BACKEND;
  if (viteId && viteId !== "undefined") return viteId;
  return "";
}

async function fetchEnvCanisterId(): Promise<string> {
  try {
    const res = await fetch("/env.json");
    if (!res.ok) return "";
    const data = (await res.json()) as Record<string, string>;
    return data.backend_canister_id && data.backend_canister_id !== "undefined"
      ? data.backend_canister_id
      : "";
  } catch {
    return "";
  }
}

const noopUpload = async (_file: ExternalBlob): Promise<Uint8Array> =>
  new Uint8Array();
const noopDownload = async (_bytes: Uint8Array): Promise<ExternalBlob> =>
  ExternalBlob.fromBytes(new Uint8Array());

export function useActor(): UseActorResult {
  const [canisterId, setCanisterId] = useState<string>(() => getCanisterId());
  const [isFetching, setIsFetching] = useState<boolean>(!canisterId);
  const [actor, setActor] = useState<backendInterface | null>(null);
  const resolvedRef = useRef(false);
  const { identity } = useInternetIdentity();

  useEffect(() => {
    if (canisterId || resolvedRef.current) return;
    resolvedRef.current = true;
    setIsFetching(true);
    fetchEnvCanisterId().then((id) => {
      setCanisterId(id);
      setIsFetching(false);
    });
  }, [canisterId]);

  useEffect(() => {
    if (!canisterId) {
      setActor(null);
      return;
    }

    let cancelled = false;
    setIsFetching(true);

    const initializeActor = async () => {
      const agent = HttpAgent.createSync({
        host: window.location.origin,
        identity: identity as Identity | undefined,
      });

      const hostname = window.location.hostname;
      const isLocalReplica =
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname.endsWith(".localhost") ||
        hostname.endsWith(".app.github.dev");

      if (isLocalReplica) {
        await agent.fetchRootKey();
      }

      if (cancelled) return;
      setActor(
        createActor(canisterId, noopUpload, noopDownload, { agent }),
      );
      setIsFetching(false);
    };

    void initializeActor().catch((error: unknown) => {
      if (cancelled) return;
      console.error("Failed to initialize backend actor", error);
      setActor(null);
      setIsFetching(false);
    });

    return () => {
      cancelled = true;
    };
  }, [canisterId, identity]);

  return { actor, isFetching };
}

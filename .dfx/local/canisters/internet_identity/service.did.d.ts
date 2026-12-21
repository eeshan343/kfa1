import type { Principal } from '@icp-sdk/core/principal';
import type { ActorMethod } from '@icp-sdk/core/agent';
import type { IDL } from '@icp-sdk/core/candid';

export type Aaguid = Uint8Array | number[];
export type AccountDelegationError = { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface AccountInfo {
  'name' : [] | [string],
  'origin' : string,
  'account_number' : [] | [AccountNumber],
  'last_used' : [] | [Timestamp],
}
export type AccountNumber = bigint;
export type AccountSessionError = { 'InvalidBrowserKey' : null } |
  { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'StaleBrowserKey' : null } |
  { 'NoSuchSession' : null } |
  { 'NoSuchAccount' : null };
export interface AccountUpdate { 'name' : [] | [string] }
export type AddTentativeDeviceResponse = {
    'device_registration_mode_off' : null
  } |
  { 'another_device_tentatively_added' : null } |
  { 'passkey_with_this_public_key_is_already_used' : null } |
  {
    'added_tentatively' : {
      'verification_code' : string,
      'device_registration_timeout' : Timestamp,
    }
  };
export type AnalyticsConfig = {
    'Plausible' : {
      'domain' : [] | [string],
      'track_localhost' : [] | [boolean],
      'hash_mode' : [] | [boolean],
      'api_host' : [] | [string],
    }
  };
export interface AnchorCredentials {
  'recovery_phrases' : Array<PublicKey>,
  'credentials' : Array<WebAuthnCredential>,
  'recovery_credentials' : Array<WebAuthnCredential>,
}
export type AppDisablePwaWebPushSubscriptionError = {
    'NoSuchFrontend' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'NoSuchSession' : null };
export interface AppDisablePwaWebPushSubscriptionRequest {
  'frontend_origin' : [] | [FrontendHostname],
}
export interface AppGetDelegationRequest {
  'session_key' : SessionKey,
  'expiration' : Timestamp,
}
export type AppGetPwaNotificationError = { 'InternalCanisterError' : string } |
  { 'NoSuchSession' : null };
export interface AppGetPwaNotificationRequest {
  'inbox_notification_id' : InboxNotificationId,
}
export interface AppGetPwaNotificationResponse {
  'notification' : [] | [PwaNotification],
  'event' : [] | [PwaNotificationEvent],
}
export type AppGetPwaWebPushSubscriptionStatusError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export interface AppGetPwaWebPushSubscriptionStatusRequest {
  'frontend_origin' : [] | [FrontendHostname],
}
export type AppGetSameDeviceLinkStatusError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export type AppNotificationConsentStatusError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export interface AppNotificationConsentStatusResponse { 'is_granted' : boolean }
export interface AppPrepareDelegationRequest { 'session_key' : SessionKey }
export interface AppPrepareDelegationResponse {
  'user_key' : PublicKey,
  'expiration' : Timestamp,
}
export type AppPreparePwaWebPushSubscriptionError = {
    'NoSuchFrontend' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'NoSuchSession' : null } |
  { 'NotificationsNotAllowed' : null };
export interface AppPreparePwaWebPushSubscriptionRequest {
  'frontend_origin' : [] | [FrontendHostname],
}
export type AppPrepareSameDeviceLinkError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export interface AppPrepareSameDeviceLinkRequest {
  'link_public_key' : Uint8Array | number[],
}
export type AppProbePwaWebPushSubscriptionError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null } |
  { 'NotReachable' : null };
export interface AppProbePwaWebPushSubscriptionRequest {
  'frontend_origin' : [] | [FrontendHostname],
}
export type AppRemovePwaNotificationError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export interface AppRemovePwaNotificationRequest {
  'inbox_notification_id' : InboxNotificationId,
  'frontend_origin' : [] | [FrontendHostname],
  'not_shown' : [] | [NotShownReason],
}
export type AppRevokeNotificationConsentError = {
    'InternalCanisterError' : string
  } |
  { 'NoSuchSession' : null };
export type AppSessionError = { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string } |
  { 'NoSuchSession' : null };
export type AppSetPwaWebPushSubscriptionError = { 'EndpointInUse' : null } |
  { 'InternalCanisterError' : string } |
  { 'TransportKeyExpired' : null } |
  { 'NoSuchSession' : null } |
  { 'NotificationsNotAllowed' : null };
export interface AppSetPwaWebPushSubscriptionRequest {
  'subscription' : [] | [PwaWebPushSubscription],
  'frontend_origin' : [] | [FrontendHostname],
}
export type AppSsoDomainStatus = { 'Available' : { 'name' : [] | [string] } } |
  {
    'Unavailable' : {
      'retry_after' : [] | [Timestamp],
      'reason' : [] | [string],
    }
  } |
  { 'Pending' : null };
export interface ApplicationInfo {
  'origin' : FrontendHostname,
  'notifications_allowed' : boolean,
  'last_notified' : [] | [Timestamp],
  'last_used' : [] | [Timestamp],
}
export interface ArchiveConfig {
  'polling_interval_ns' : bigint,
  'entries_buffer_limit' : bigint,
  'module_hash' : Uint8Array | number[],
  'entries_fetch_limit' : number,
}
export interface ArchiveInfo {
  'archive_config' : [] | [ArchiveConfig],
  'archive_canister' : [] | [Principal],
}
export interface AttributeSpec {
  'key' : string,
  'value' : [] | [Uint8Array | number[]],
  'omit_scope' : boolean,
}
export type Aud = string;
export type AuthnMethod = { 'PubKey' : PublicKeyAuthn } |
  { 'WebAuthn' : WebAuthn };
export type AuthnMethodAddError = { 'InvalidMetadata' : string };
export interface AuthnMethodConfirmationCode {
  'confirmation_code' : string,
  'expiration' : Timestamp,
}
export type AuthnMethodConfirmationError = {
    'InternalCanisterError' : string
  } |
  { 'RegistrationModeOff' : null } |
  { 'Unauthorized' : Principal } |
  { 'NoAuthnMethodToConfirm' : null } |
  { 'WrongCode' : { 'retries_left' : number } };
export interface AuthnMethodData {
  'security_settings' : AuthnMethodSecuritySettings,
  'metadata' : MetadataMapV2,
  'last_authentication' : [] | [Timestamp],
  'authn_method' : AuthnMethod,
}
export type AuthnMethodMetadataReplaceError = { 'AuthnMethodNotFound' : null } |
  { 'InvalidMetadata' : string };
export type AuthnMethodProtection = { 'Protected' : null } |
  { 'Unprotected' : null };
export type AuthnMethodPurpose = { 'Recovery' : null } |
  { 'Authentication' : null };
export type AuthnMethodRegisterError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'RegistrationModeOff' : null } |
  { 'RegistrationAlreadyInProgress' : null } |
  { 'NotSelfAuthenticating' : Principal } |
  { 'InvalidMetadata' : string };
export interface AuthnMethodRegistrationInfo {
  'expiration' : Timestamp,
  'session' : [] | [Principal],
  'authn_method' : [] | [AuthnMethodData],
}
export type AuthnMethodRegistrationModeEnterError = {
    'InvalidRegistrationId' : string
  } |
  { 'InternalCanisterError' : string } |
  { 'AlreadyInProgress' : null } |
  { 'Unauthorized' : Principal };
export type AuthnMethodRegistrationModeExitError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'RegistrationModeOff' : null } |
  { 'Unauthorized' : Principal } |
  { 'InvalidMetadata' : string };
export type AuthnMethodReplaceError = {
    'PasskeyWithThisPublicKeyIsAlreadyUsed' : null
  } |
  { 'AuthnMethodNotFound' : null } |
  { 'InvalidMetadata' : string };
export interface AuthnMethodSecuritySettings {
  'protection' : AuthnMethodProtection,
  'purpose' : AuthnMethodPurpose,
}
export type AuthnMethodSecuritySettingsReplaceError = {
    'AuthnMethodNotFound' : null
  };
export interface AuthnMethodSessionInfo {
  'name' : [] | [string],
  'created_at' : [] | [Timestamp],
}
export type BrowserBrand = { 'Edge' : null } |
  { 'Firefox' : null } |
  { 'Safari' : null } |
  { 'SamsungInternet' : null } |
  { 'Opera' : null } |
  { 'Other' : string } |
  { 'Chrome' : null };
export interface BrowserDescription {
  'os' : OperatingSystem,
  'model' : [] | [string],
  'form_factor' : FormFactor,
  'brand' : BrowserBrand,
}
export interface BrowserInfo {
  'id' : number,
  'session_count' : number,
  'notification_app' : [] | [NotificationAppInfo],
  'description' : BrowserDescription,
  'created_at' : Timestamp,
  'last_used' : Timestamp,
}
export interface BufferedArchiveEntry {
  'sequence_number' : bigint,
  'entry' : Uint8Array | number[],
  'anchor_number' : UserNumber,
  'timestamp' : Timestamp,
}
export interface CaptchaConfig {
  'max_unsolved_captchas' : bigint,
  'captcha_trigger' : {
      'Dynamic' : {
        'reference_rate_sampling_interval_s' : bigint,
        'threshold_pct' : number,
        'current_rate_sampling_interval_s' : bigint,
      }
    } |
    { 'Static' : { 'CaptchaDisabled' : null } | { 'CaptchaEnabled' : null } },
}
export type CaptchaResult = ChallengeResult;
export interface CertifiedAttribute {
  'key' : string,
  'signature' : Uint8Array | number[],
  'value' : Uint8Array | number[],
}
export interface CertifiedAttributes {
  'expires_at_timestamp_ns' : Timestamp,
  'certified_attributes' : Array<CertifiedAttribute>,
}
export interface Challenge {
  'png_base64' : string,
  'challenge_key' : ChallengeKey,
}
export type ChallengeKey = string;
export interface ChallengeResult { 'key' : ChallengeKey, 'chars' : string }
export interface CheckCaptchaArg { 'solution' : string }
export type CheckCaptchaError = { 'NoRegistrationFlow' : null } |
  { 'UnexpectedCall' : { 'next_step' : RegistrationFlowNextStep } } |
  { 'WrongSolution' : { 'new_captcha_png_base64' : string } };
export type ClaimNotificationAppError = { 'NoNotificationApp' : null } |
  { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'InvalidClaimToken' : null } |
  { 'ClaimTokenExpired' : null };
export interface ClaimNotificationAppRequest {
  'signature' : Uint8Array | number[],
  'offering_anchor_number' : UserNumber,
  'anchor_number' : UserNumber,
  'expires_at_ns' : bigint,
}
export type ClaimSameDeviceLinkError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'NoPendingLink' : null };
export interface ClaimSameDeviceLinkRequest {
  'signature' : Uint8Array | number[],
  'link_public_key' : Uint8Array | number[],
  'anchor_number' : UserNumber,
}
export type CreateAccountError = { 'AccountLimitReached' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : null };
export type CredentialId = Uint8Array | number[];
export interface Delegation {
  'permissions' : [] | [string],
  'pubkey' : PublicKey,
  'targets' : [] | [Array<Principal>],
  'expiration' : Timestamp,
}
export interface DelegationChain { 'links' : Array<DelegationLink> }
export interface DelegationLink {
  'child_dnskey' : SignedRRset,
  'child_ds' : SignedRRset,
}
export type DeployArchiveResult = { 'creation_in_progress' : null } |
  { 'success' : Principal } |
  { 'failed' : string };
export interface DeviceData {
  'alias' : string,
  'metadata' : [] | [MetadataMap],
  'origin' : [] | [string],
  'protection' : DeviceProtection,
  'pubkey' : DeviceKey,
  'key_type' : KeyType,
  'aaguid' : [] | [Aaguid],
  'purpose' : Purpose,
  'credential_id' : [] | [CredentialId],
}
export type DeviceKey = PublicKey;
export interface DeviceKeyWithAnchor {
  'pubkey' : DeviceKey,
  'anchor_number' : UserNumber,
}
export type DeviceProtection = { 'unprotected' : null } |
  { 'protected' : null };
export interface DeviceRegistrationInfo {
  'tentative_device' : [] | [DeviceData],
  'expiration' : Timestamp,
  'tentative_session' : [] | [Principal],
}
export interface DeviceWithUsage {
  'alias' : string,
  'last_usage' : [] | [Timestamp],
  'metadata' : [] | [MetadataMap],
  'origin' : [] | [string],
  'protection' : DeviceProtection,
  'pubkey' : DeviceKey,
  'key_type' : KeyType,
  'aaguid' : [] | [Aaguid],
  'purpose' : Purpose,
  'credential_id' : [] | [CredentialId],
}
export type DisableNotificationAppError = { 'NoNotificationApp' : null } |
  { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string };
export interface DisableNotificationAppRequest { 'anchor_number' : UserNumber }
export interface DnsProofBundle {
  'root_dnskey' : SignedRRset,
  'hops' : Array<SignedRRset>,
  'chains' : Array<DelegationChain>,
}
export interface DnssecConfig { 'root_anchors' : Array<DnssecRootAnchor> }
export interface DnssecRootAnchor {
  'algorithm' : number,
  'key_tag' : number,
  'digest_type' : number,
  'digest' : Uint8Array | number[],
}
export interface DohConfig {
  'reserved_domains' : [] | [Array<string>],
  'max_cache_age_secs' : [] | [bigint],
}
export type DohFailureReason = { 'AllProvidersFailed' : null } |
  { 'ResponseMalformed' : string } |
  { 'QuorumFailed' : { 'total' : number, 'agreeing' : number } };
export interface DummyAuthConfig { 'prompt_for_index' : boolean }
export interface EmailChallenge { 'nonce' : string, 'expires_at' : Timestamp }
export interface EmailChallengeDiagnostics {
  'created_at' : Timestamp,
  'verification_path' : VerificationPath,
  'message_id' : [] | [string],
  'reason_code' : string,
}
export interface EmailChallengeDnsInput {
  'dns_proof' : [] | [DnsProofBundle],
  'address' : string,
}
export type EmailChallengeError = { 'EmailVerificationFailed' : string } |
  { 'DkimLeafMismatch' : null } |
  { 'InternalCanisterError' : string } |
  { 'NonceUnknown' : null } |
  { 'DohFetchFailed' : DohFailureReason } |
  { 'NoDkimLeafExpected' : null } |
  { 'LimitReached' : { 'limit' : number } } |
  { 'DomainNotSupported' : string } |
  { 'AddressNotRegistered' : null } |
  { 'EmptyDkimLeafHops' : null } |
  { 'Unauthorized' : Principal } |
  { 'NonceExpired' : null } |
  { 'AddressMismatch' : null } |
  { 'InvalidEmailAddress' : string } |
  { 'SubjectNotSigned' : null } |
  { 'AddressAlreadyRegistered' : null };
export interface EmailChallengeResolveViaDohArg { 'nonce' : string }
export type EmailChallengeStatus = { 'Failed' : EmailChallengeError } |
  { 'ResolvingDoh' : null } |
  { 'NeedDkimLeaf' : { 'selector' : string } } |
  {
    'RecoveryReady' : {
      'user_key' : UserKey,
      'expiration' : Timestamp,
      'anchor_number' : IdentityNumber,
    }
  } |
  { 'RegistrationSucceeded' : null } |
  { 'Expired' : null } |
  { 'Pending' : null };
export interface EmailChallengeSubmitDkimLeafArg {
  'extra_chains' : Array<DelegationChain>,
  'hops' : Array<SignedRRset>,
  'nonce' : string,
}
export interface EmailRecoveryCredential {
  'created_at' : Timestamp,
  'address' : string,
  'last_used' : [] | [Timestamp],
}
export interface EmailRecoveryGetDelegationArgs {
  'session_key' : SessionKey,
  'expiration' : Timestamp,
  'nonce' : string,
}
export type EnableNotificationAppError = { 'NoNotificationApp' : null } |
  { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'NotReachable' : null };
export interface EnableNotificationAppRequest { 'anchor_number' : UserNumber }
export type ForgetApplicationsError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface ForgetApplicationsRequest {
  'origins' : Array<FrontendHostname>,
  'anchor_number' : UserNumber,
}
export type FormFactor = { 'Unknown' : null } |
  { 'Tablet' : null } |
  { 'Desktop' : null } |
  { 'Mobile' : null };
export type FrontendHostname = string;
export type GetAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  {
    'NoSuchAccount' : {
      'origin' : FrontendHostname,
      'anchor_number' : UserNumber,
    }
  };
export interface GetAccountSessionRequest {
  'session_id' : bigint,
  'session_key' : SessionKey,
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'expiration' : Timestamp,
  'identity_number' : UserNumber,
}
export interface GetAccountSessionResponse {
  'signed_delegation' : SignedDelegation,
}
export type GetAccountsError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type GetAttributesError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface GetAttributesRequest {
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'attributes' : Array<[string, Uint8Array | number[]]>,
  'issued_at_timestamp_ns' : Timestamp,
  'identity_number' : IdentityNumber,
}
export type GetDefaultAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  { 'NoSuchAnchor' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type GetDelegationResponse = { 'no_such_delegation' : null } |
  { 'signed_delegation' : SignedDelegation };
export type GetIcrc3AttributeError = { 'AuthorizationError' : Principal } |
  { 'NoSuchSignature' : null } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface GetIcrc3AttributeRequest {
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'message' : Uint8Array | number[],
  'identity_number' : IdentityNumber,
}
export interface GetIcrc3AttributeResponse {
  'signature' : Uint8Array | number[],
}
export type GetIdAliasError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NoSuchCredentials' : string };
export interface GetIdAliasRequest {
  'rp_id_alias_jwt' : string,
  'issuer' : FrontendHostname,
  'issuer_id_alias_jwt' : string,
  'relying_party' : FrontendHostname,
  'identity_number' : IdentityNumber,
}
export interface GetNotificationAppStatusRequest {
  'anchor_number' : UserNumber,
}
export interface GetNotificationDelegationRequest {
  'session_key' : SessionKey,
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'expiration' : Timestamp,
  'anchor_number' : UserNumber,
}
export interface GetNotificationDelegationResponse {
  'sender_info_signature' : Uint8Array | number[],
  'signed_delegation' : SignedDelegation,
}
export type GetNotificationError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string };
export type GetNotificationPathStatusError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string };
export interface GetNotificationPathStatusRequest {
  'path' : NotificationPath,
  'anchor_number' : UserNumber,
}
export interface GetNotificationRequest {
  'inbox_notification_id' : InboxNotificationId,
  'browser_id' : number,
  'anchor_number' : UserNumber,
}
export interface GetNotificationResponse {
  'notification' : [] | [NotificationToShow],
}
export interface GetSsoDiscoveryStatusRequest {
  'target_app_origin' : [] | [FrontendHostname],
  'org_domain' : string,
}
export interface GetWebPushSubscriptionStatusRequest {
  'anchor_number' : UserNumber,
}
export type HeaderField = [string, string];
export interface HttpRequest {
  'url' : string,
  'method' : string,
  'body' : Uint8Array | number[],
  'headers' : Array<HeaderField>,
  'certificate_version' : [] | [number],
}
export interface HttpResponse {
  'body' : Uint8Array | number[],
  'headers' : Array<HeaderField>,
  'upgrade' : [] | [boolean],
  'status_code' : number,
}
export type Icrc3Value = { 'Int' : bigint } |
  { 'Map' : Array<[string, Icrc3Value]> } |
  { 'Nat' : bigint } |
  { 'Blob' : Uint8Array | number[] } |
  { 'Text' : string } |
  { 'Array' : Array<Icrc3Value> };
export interface IdAliasCredentials {
  'rp_id_alias_credential' : SignedIdAlias,
  'issuer_id_alias_credential' : SignedIdAlias,
}
export interface IdRegFinishArg {
  'name' : [] | [string],
  'authn_method' : AuthnMethodData,
}
export type IdRegFinishError = { 'SsoNormalLoginRequired' : null } |
  { 'NoRegistrationFlow' : null } |
  { 'UnexpectedCall' : { 'next_step' : RegistrationFlowNextStep } } |
  { 'InvalidAuthnMethod' : string } |
  { 'StorageError' : string };
export interface IdRegFinishResult { 'identity_number' : bigint }
export interface IdRegNextStepResult { 'next_step' : RegistrationFlowNextStep }
export type IdRegStartError = { 'InvalidCaller' : null } |
  { 'AlreadyInProgress' : null } |
  { 'RateLimitExceeded' : null };
export interface IdentityAnchorInfo {
  'name' : [] | [string],
  'created_at' : [] | [Timestamp],
  'devices' : Array<DeviceWithUsage>,
  'openid_credentials' : [] | [Array<OpenIdCredential>],
  'device_registration' : [] | [DeviceRegistrationInfo],
}
export interface IdentityAuthnInfo {
  'authn_methods' : Array<AuthnMethod>,
  'recovery_authn_methods' : Array<AuthnMethod>,
}
export interface IdentityForNotification {
  'name' : [] | [string],
  'anchor_number' : UserNumber,
}
export interface IdentityInfo {
  'authn_methods' : Array<AuthnMethodData>,
  'verified_emails' : [] | [Array<VerifiedEmail>],
  'metadata' : MetadataMapV2,
  'name' : [] | [string],
  'email_recovery' : [] | [Array<EmailRecoveryCredential>],
  'created_at' : [] | [Timestamp],
  'browsers' : [] | [Array<BrowserInfo>],
  'mcp_config' : [] | [McpConfig],
  'authn_method_registration' : [] | [AuthnMethodRegistrationInfo],
  'openid_credentials' : [] | [Array<OpenIdCredential>],
}
export type IdentityInfoError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type IdentityMetadataReplaceError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal } |
  {
    'StorageSpaceExceeded' : {
      'space_required' : bigint,
      'space_available' : bigint,
    }
  };
export type IdentityNumber = bigint;
export interface IdentityPropertiesReplace { 'name' : [] | [string] }
export type IdentityPropertiesReplaceError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : { 'limit' : bigint } } |
  {
    'StorageSpaceExceeded' : {
      'space_required' : bigint,
      'space_available' : bigint,
    }
  };
export type InboxNotificationId = bigint;
export interface InstalledAppsPath {
  'origin' : FrontendHostname,
  'frontend_origin' : [] | [FrontendHostname],
  'account_principal' : Principal,
}
export interface InternetIdentityInit {
  'doh_config' : [] | [[] | [DohConfig]],
  'is_production' : [] | [boolean],
  'backend_canister_id' : [] | [Principal],
  'enable_dapps_explorer' : [] | [boolean],
  'assigned_user_number_range' : [] | [[bigint, bigint]],
  'new_flow_origins' : [] | [Array<string>],
  'dnssec_config' : [] | [[] | [DnssecConfig]],
  'notifications_allow_insecure_endpoint' : [] | [boolean],
  'notifications_enabled' : [] | [boolean],
  'archive_config' : [] | [ArchiveConfig],
  'canister_creation_cycles_cost' : [] | [bigint],
  'analytics_config' : [] | [[] | [AnalyticsConfig]],
  'enable_dnssec_email_recovery' : [] | [boolean],
  'related_origins' : [] | [Array<string>],
  'openid_configs' : [] | [Array<OpenIdConfig>],
  'backend_origin' : [] | [string],
  'captcha_config' : [] | [CaptchaConfig],
  'mcp_official_url' : [] | [[] | [string]],
  'dummy_auth' : [] | [[] | [DummyAuthConfig]],
  'notifications_allow_insecure_sender_list' : [] | [boolean],
  'sso_allow_insecure_discovery' : [] | [boolean],
  'register_rate_limit' : [] | [RateLimitConfig],
}
export interface InternetIdentityStats {
  'storage_layout_version' : number,
  'users_registered' : bigint,
  'assigned_user_number_range' : [bigint, bigint],
  'archive_info' : ArchiveInfo,
  'canister_creation_cycles_cost' : bigint,
  'event_aggregations' : Array<[string, Array<[string, bigint]>]>,
}
export type Iss = string;
export type JWT = string;
export type KeyType = { 'platform' : null } |
  { 'seed_phrase' : null } |
  { 'cross_platform' : null } |
  { 'unknown' : null } |
  { 'browser_storage_key' : null };
export type LinkNotificationAppError = { 'InternalCanisterError' : string } |
  { 'PrincipalAlreadyInUse' : null } |
  { 'NoPendingLink' : null } |
  { 'AppPrincipalIsAnonymous' : null };
export interface LinkNotificationAppRequest {
  'app_principal' : Principal,
  'app_id' : [] | [NotificationAppId],
  'anchor_number' : UserNumber,
}
export interface LinkNotificationAppResponse { 'app_id' : NotificationAppId }
export type ListApplicationsError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface ListApplicationsRequest { 'anchor_number' : UserNumber }
export type ListAvailableAttributesError = {
    'AuthorizationError' : Principal
  } |
  { 'ValidationError' : { 'problems' : Array<string> } };
export interface ListAvailableAttributesRequest {
  'attributes' : [] | [Array<string>],
  'identity_number' : IdentityNumber,
  'include_private_relay_emails' : [] | [boolean],
}
export type ListAvailableAttributesResponse = Array<
  [string, Uint8Array | number[]]
>;
export type LookupByRegistrationIdError = { 'InvalidRegistrationId' : string };
export interface McpConfig { 'url' : [] | [string], 'enabled' : boolean }
export type McpFilterLiveSessionsError = {
    'TooManySessions' : { 'limit' : bigint }
  };
export interface McpFilterLiveSessionsRequest {
  'session_principals' : Array<Principal>,
}
export interface McpFilterLiveSessionsResponse {
  'live_sessions' : Array<McpLiveSession>,
}
export interface McpLiveSession {
  'expiration' : Timestamp,
  'session_principal' : Principal,
}
export interface McpPrepareDelegation {
  'user_key' : UserKey,
  'account_number' : [] | [AccountNumber],
  'expiration' : Timestamp,
}
export interface McpRegistrationV2 {
  'permissions' : Permissions,
  'expiration' : Timestamp,
}
export type MetadataMap = Array<
  [
    string,
    { 'map' : MetadataMap } |
      { 'string' : string } |
      { 'bytes' : Uint8Array | number[] },
  ]
>;
export type MetadataMapV2 = Array<
  [
    string,
    { 'Map' : MetadataMapV2 } |
      { 'String' : string } |
      { 'Bytes' : Uint8Array | number[] },
  ]
>;
export interface NotAccepted {
  'id' : NotificationId,
  'recipient' : Principal,
  'reason' : NotAcceptedReason,
}
export type NotAcceptedReason = { 'NoSuchRecipient' : null } |
  { 'NoChannel' : null } |
  { 'Deferred' : { 'retry_after' : Timestamp } };
export type NotShownReason = { 'PayloadUnreachable' : null } |
  { 'PayloadRejected' : null };
export interface Notification {
  'id' : NotificationId,
  'urgency' : [] | [Urgency],
  'recipient' : Principal,
  'expires_at' : [] | [Timestamp],
}
export interface NotificationAppAnchorsRequest { 'app_id' : NotificationAppId }
export type NotificationAppId = bigint;
export interface NotificationAppInfo {
  'last_seen_ns' : bigint,
  'enabled' : boolean,
  'subscribed' : boolean,
}
export type NotificationAppStatus = { 'Linked' : NotificationAppInfo } |
  { 'NoApp' : null } |
  { 'AwaitingInstall' : bigint };
export interface NotificationConsentGrantedRequest {
  'origin' : string,
  'anchor_number' : UserNumber,
}
export type NotificationDelegationError = { 'NoNotificationAccess' : null } |
  { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string };
export type NotificationEvent = { 'NotificationsOn' : IdentityForNotification };
export type NotificationGrantConsentError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal };
export interface NotificationGrantConsentRequest {
  'origin' : string,
  'anchor_number' : UserNumber,
}
export type NotificationId = bigint;
export type NotificationPath = { 'ThisBrowser' : null } |
  { 'InstalledApps' : InstalledAppsPath };
export interface NotificationPathStatus {
  'subscriptions' : Array<SubscriptionDeliveryStatus>,
}
export type NotificationRevokeConsentError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal };
export interface NotificationRevokeConsentRequest {
  'origin' : string,
  'anchor_number' : UserNumber,
}
export interface NotificationToShow {
  'id' : NotificationId,
  'origin' : [] | [FrontendHostname],
  'canister_id' : Principal,
  'event' : [] | [NotificationEvent],
  'account_number' : [] | [AccountNumber],
}
export type OfferNotificationAppError = { 'NoNotificationApp' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface OfferNotificationAppRequest { 'anchor_number' : UserNumber }
export interface OpenIDRegFinishArg {
  'jwt' : JWT,
  'name' : string,
  'origin' : [] | [string],
  'salt' : Salt,
  'discovery_domain' : [] | [string],
}
export interface OpenIdConfig {
  'auth_uri' : string,
  'jwks_uri' : string,
  'logo' : string,
  'name' : string,
  'fedcm_uri' : [] | [string],
  'email_verification' : [] | [OpenIdEmailVerification],
  'issuer' : string,
  'auth_scope' : Array<string>,
  'seed_jwks' : [] | [Array<Array<[string, string]>>],
  'client_id' : string,
}
export interface OpenIdCredential {
  'aud' : Aud,
  'iss' : Iss,
  'sub' : Sub,
  'metadata' : MetadataMapV2,
  'sso_domain' : [] | [string],
  'sso_name' : [] | [string],
  'last_usage_timestamp' : [] | [Timestamp],
}
export type OpenIdCredentialAddError = {
    'OpenIdCredentialAlreadyRegistered' : null
  } |
  { 'InternalCanisterError' : string } |
  { 'JwtExpired' : null } |
  { 'Unauthorized' : Principal } |
  { 'JwtVerificationFailed' : null };
export type OpenIdCredentialKey = [Iss, Sub, Aud];
export type OpenIdCredentialRemoveError = { 'InternalCanisterError' : string } |
  { 'OpenIdCredentialNotFound' : null } |
  { 'Unauthorized' : Principal };
export type OpenIdDelegationError = {
    'SsoDomainMismatch' : { 'registered_sso_domain' : [] | [string] }
  } |
  { 'NoSuchDelegation' : null } |
  { 'NoSuchAnchor' : null } |
  { 'JwtExpired' : null } |
  { 'JwtVerificationFailed' : null };
export type OpenIdEmailVerification = { 'Google' : null } |
  { 'Unknown' : null } |
  { 'Apple' : null } |
  { 'Microsoft' : null };
export interface OpenIdPrepareDelegationResponse {
  'user_key' : UserKey,
  'expiration' : Timestamp,
  'anchor_number' : UserNumber,
}
export type OperatingSystem = { 'Ios' : null } |
  { 'Linux' : null } |
  { 'Android' : null } |
  { 'Macos' : null } |
  { 'ChromeOs' : null } |
  { 'Windows' : null } |
  { 'Other' : string } |
  { 'Ipados' : null };
export type Permissions = { 'all' : null } |
  { 'queries' : null };
export interface PrepareAccountDelegation {
  'user_key' : UserKey,
  'expiration' : Timestamp,
}
export interface PrepareAccountSessionRequest {
  'permissions' : [] | [Permissions],
  'browser_description' : BrowserDescription,
  'max_idle' : [] | [bigint],
  'session_key' : SessionKey,
  'valid_for' : [] | [bigint],
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'next_browser_key' : PublicKey,
  'next_browser_key_signature' : Uint8Array | number[],
  'current_browser_key_signature' : Uint8Array | number[],
  'current_browser_key' : PublicKey,
  'identity_number' : UserNumber,
}
export interface PrepareAccountSessionResponse {
  'user_key' : PublicKey,
  'browser_id' : number,
  'session_id' : bigint,
  'expiration' : Timestamp,
  'account_principal' : Principal,
}
export type PrepareAttributeError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError };
export interface PrepareAttributeRequest {
  'origin' : FrontendHostname,
  'attribute_keys' : Array<string>,
  'account_number' : [] | [AccountNumber],
  'identity_number' : IdentityNumber,
}
export interface PrepareAttributeResponse {
  'attributes' : Array<[string, Uint8Array | number[]]>,
  'issued_at_timestamp_ns' : Timestamp,
}
export type PrepareIcrc3AttributeError = { 'AuthorizationError' : Principal } |
  { 'ValidationError' : { 'problems' : Array<string> } } |
  { 'GetAccountError' : GetAccountError } |
  { 'AttributeMismatch' : { 'problems' : Array<string> } };
export interface PrepareIcrc3AttributeRequest {
  'unmapped_origin' : [] | [FrontendHostname],
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'attributes' : Array<AttributeSpec>,
  'nonce' : Uint8Array | number[],
  'identity_number' : IdentityNumber,
}
export interface PrepareIcrc3AttributeResponse {
  'message' : Uint8Array | number[],
}
export type PrepareIdAliasError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export interface PrepareIdAliasRequest {
  'issuer' : FrontendHostname,
  'relying_party' : FrontendHostname,
  'identity_number' : IdentityNumber,
}
export interface PrepareMcpRegistrationDelegation {
  'user_key' : UserKey,
  'trusted_url' : string,
  'expiration' : Timestamp,
}
export type PrepareNotificationAppLinkError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'LinkPrincipalIsAnonymous' : null } |
  { 'AppAlreadyDelivering' : null };
export interface PrepareNotificationAppLinkRequest {
  'link_principal' : Principal,
  'anchor_number' : UserNumber,
}
export interface PrepareNotificationDelegationRequest {
  'session_key' : SessionKey,
  'origin' : FrontendHostname,
  'account_number' : [] | [AccountNumber],
  'anchor_number' : UserNumber,
}
export interface PrepareNotificationDelegationResponse {
  'user_key' : UserKey,
  'expiration' : Timestamp,
  'sender_info' : Uint8Array | number[],
}
export interface PrepareSessionDelegation {
  'user_key' : UserKey,
  'expiration' : Timestamp,
}
export type PrepareWebPushSubscriptionError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string };
export interface PrepareWebPushSubscriptionResponse {
  'vapid_public_key' : Uint8Array | number[],
  'transport_public_key' : Uint8Array | number[],
}
export interface PreparedIdAlias {
  'rp_id_alias_jwt' : string,
  'issuer_id_alias_jwt' : string,
  'canister_sig_pk_der' : PublicKey,
}
export type ProbeNotificationAppError = { 'NoNotificationApp' : null } |
  { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'NotReachable' : null };
export interface ProbeNotificationAppRequest { 'anchor_number' : UserNumber }
export type ProbeNotificationPathError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'NotReachable' : null };
export interface ProbeNotificationPathRequest {
  'path' : NotificationPath,
  'anchor_number' : UserNumber,
}
export type PublicKey = Uint8Array | number[];
export interface PublicKeyAuthn { 'pubkey' : PublicKey }
export type Purpose = { 'authentication' : null } |
  { 'recovery' : null };
export interface PwaNotification {
  'id' : NotificationId,
  'canister_id' : Principal,
}
export type PwaNotificationEvent = { 'NotificationsOn' : null };
export interface PwaWebPushSubscription {
  'sealed_auth' : Uint8Array | number[],
  'endpoint' : string,
  'p256dh' : Uint8Array | number[],
  'transport_key' : Uint8Array | number[],
}
export type PwaWebPushSubscriptionStatus = { 'Disabled' : null } |
  { 'Subscribed' : WebPushSubscriptionStatus } |
  { 'NotSubscribed' : null };
export interface RateLimitConfig {
  'max_tokens' : bigint,
  'time_per_token_ns' : bigint,
}
export type RegisterResponse = { 'device_already_used' : null } |
  { 'bad_challenge' : null } |
  { 'canister_full' : null } |
  { 'registered' : { 'user_number' : UserNumber } };
export type RegistrationFlowNextStep = {
    'CheckCaptcha' : { 'captcha_png_base64' : string }
  } |
  { 'Finish' : null };
export type RegistrationId = string;
export type RemoveNotificationError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string };
export interface RemoveNotificationRequest {
  'inbox_notification_id' : InboxNotificationId,
  'browser_id' : number,
  'anchor_number' : UserNumber,
  'not_shown' : [] | [NotShownReason],
}
export type RemoveNotificationResponse = {};
export type RemoveUnansweredPwaWebPushSubscriptionsError = {
    'InvalidBrowserKey' : null
  } |
  { 'InternalCanisterError' : string };
export interface RemoveUnansweredPwaWebPushSubscriptionsRequest {
  'origin' : FrontendHostname,
  'frontend_origin' : [] | [FrontendHostname],
  'account_principal' : Principal,
  'anchor_number' : UserNumber,
}
export type RemoveWebPushSubscriptionError = {
    'InternalCanisterError' : string
  } |
  { 'Unauthorized' : Principal };
export interface RemoveWebPushSubscriptionRequest {
  'browser_id' : number,
  'anchor_number' : UserNumber,
}
export interface RevokeBrowserSessionsRequest {
  'browser_id' : number,
  'identity_number' : UserNumber,
}
export interface Rrsig {
  'algorithm' : number,
  'signature' : Uint8Array | number[],
  'original_ttl' : number,
  'signer_name' : Uint8Array | number[],
  'labels' : number,
  'inception' : number,
  'expiration' : number,
  'key_tag' : number,
  'type_covered' : number,
}
export type Salt = Uint8Array | number[];
export type SameDeviceLinkStatus = { 'OtherPathMayDeliver' : null } |
  { 'Linked' : null } |
  { 'NoOtherPath' : null };
export interface SendNotificationArg {
  'derivation_origin' : [] | [FrontendHostname],
  'notifications' : Array<Notification>,
  'origin' : FrontendHostname,
}
export type SendNotificationError = { 'NoSuchFrontend' : null } |
  { 'TooManyNotifications' : { 'limit' : number } } |
  { 'InternalCanisterError' : string } |
  { 'NoSuchSender' : null };
export interface SendNotificationResponse {
  'not_accepted' : Array<NotAccepted>,
}
export type SessionDelegationError = { 'NoSuchDelegation' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type SessionKey = PublicKey;
export type SessionRevokeError = { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal };
export type SetDefaultAccountError = {
    'NoSuchOrigin' : { 'anchor_number' : UserNumber }
  } |
  { 'NoSuchAnchor' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  {
    'NoSuchAccount' : {
      'origin' : FrontendHostname,
      'anchor_number' : UserNumber,
    }
  };
export type SetWebPushSubscriptionError = { 'InvalidBrowserKey' : null } |
  { 'InternalCanisterError' : string } |
  { 'TransportKeyExpired' : null };
export interface SetWebPushSubscriptionRequest {
  'sealed_auth' : Uint8Array | number[],
  'endpoint' : string,
  'anchor_number' : UserNumber,
  'p256dh' : Uint8Array | number[],
  'transport_key' : Uint8Array | number[],
}
export interface SignedDelegation {
  'signature' : Uint8Array | number[],
  'delegation' : Delegation,
}
export interface SignedIdAlias {
  'credential_jws' : string,
  'id_alias' : Principal,
  'id_dapp' : Principal,
}
export interface SignedRRset {
  'ttl' : number,
  'name' : Uint8Array | number[],
  'rdata' : Array<Uint8Array | number[]>,
  'rrsig' : Rrsig,
  'rtype' : number,
}
export interface SmtpAddress { 'domain' : string, 'user' : string }
export interface SmtpEnvelope {
  'to' : Array<SmtpAddress>,
  'from' : SmtpAddress,
}
export interface SmtpHeader { 'value' : string, 'name' : string }
export interface SmtpMessage {
  'body' : Uint8Array | number[],
  'headers' : Array<SmtpHeader>,
}
export interface SmtpRequest {
  'envelope' : [] | [SmtpEnvelope],
  'message' : [] | [SmtpMessage],
  'gateway_flags' : [] | [Array<string>],
  'message_id' : [] | [string],
}
export interface SmtpRequestError { 'code' : bigint, 'message' : string }
export type SmtpResponse = { 'Ok' : {} } |
  { 'Err' : SmtpRequestError };
export interface SsoDiscovery {
  'scopes' : Array<string>,
  'name' : [] | [string],
  'authorization_endpoint' : string,
  'issuer' : string,
  'resolved_client_id' : [] | [string],
  'discovery_domain' : string,
  'client_id' : string,
  'session_max_age_ns' : bigint,
}
export type SsoDiscoveryStatus = {
    'Failed' : { 'retry_after' : [] | [Timestamp], 'reason' : [] | [string] }
  } |
  { 'Resolved' : SsoDiscovery } |
  { 'Pending' : null };
export interface SsoGetDelegationRequest {
  'jwt' : JWT,
  'session_key' : SessionKey,
  'salt' : Salt,
  'sso_attr_bundle' : Uint8Array | number[],
  'target_app_origin' : FrontendHostname,
  'expiration' : Timestamp,
  'org_domain' : string,
}
export interface SsoGetDelegationResponse {
  'signed_delegation' : SignedDelegation,
  'sso_attr_bundle_signature' : Uint8Array | number[],
}
export interface SsoPrepareDelegationRequest {
  'jwt' : JWT,
  'session_key' : SessionKey,
  'salt' : Salt,
  'target_app_origin' : FrontendHostname,
  'org_domain' : string,
}
export interface SsoPrepareDelegationResponse {
  'user_key' : UserKey,
  'sso_attr_bundle' : Uint8Array | number[],
  'expiration' : Timestamp,
  'anchor_number' : UserNumber,
}
export interface StreamingCallbackHttpResponse {
  'token' : [] | [Token],
  'body' : Uint8Array | number[],
}
export type StreamingStrategy = {
    'Callback' : { 'token' : Token, 'callback' : [Principal, string] }
  };
export type Sub = string;
export interface SubscriptionDeliveryStatus {
  'is_disabled' : [] | [boolean],
  'unanswered_pushes' : [] | [UnansweredPushes],
  'has_probe_had_its_answer_time' : boolean,
  'probe_sent_at_ns' : [] | [Timestamp],
}
export type Timestamp = bigint;
export type Token = {};
export interface UnansweredPushes {
  'first_sent_at_ns' : Timestamp,
  'count' : number,
  'is_past_limit' : boolean,
}
export type UpdateAccountError = { 'AccountLimitReached' : null } |
  { 'InternalCanisterError' : string } |
  { 'Unauthorized' : Principal } |
  { 'NameTooLong' : null };
export type Urgency = { 'Low' : null } |
  { 'High' : null } |
  { 'VeryLow' : null } |
  { 'Normal' : null };
export type UserKey = PublicKey;
export type UserNumber = bigint;
export type VerificationPath = { 'Doh' : null } |
  { 'Dnssec' : null };
export interface VerifiedEmail {
  'is_private_relay' : [] | [boolean],
  'address' : string,
  'verified_at' : Timestamp,
}
export type VerifyTentativeDeviceResponse = {
    'device_registration_mode_off' : null
  } |
  { 'verified' : null } |
  { 'wrong_code' : { 'retries_left' : number } } |
  { 'no_device_to_verify' : null };
export interface WebAuthn {
  'pubkey' : PublicKey,
  'aaguid' : [] | [Aaguid],
  'credential_id' : CredentialId,
}
export interface WebAuthnCredential {
  'pubkey' : PublicKey,
  'credential_id' : CredentialId,
}
export interface WebPushSubscriptionStatus {
  'endpoint' : string,
  'unanswered_pushes' : [] | [UnansweredPushes],
  'probe_sent_at_ns' : [] | [Timestamp],
}
export interface _SERVICE {
  'acknowledge_entries' : ActorMethod<[bigint], undefined>,
  'add' : ActorMethod<[UserNumber, DeviceData], undefined>,
  'add_tentative_device' : ActorMethod<
    [UserNumber, DeviceData],
    AddTentativeDeviceResponse
  >,
  'app_disable_pwa_webpush_subscription' : ActorMethod<
    [AppDisablePwaWebPushSubscriptionRequest],
    { 'Ok' : null } |
      { 'Err' : AppDisablePwaWebPushSubscriptionError } |
      { 'Pending' : null }
  >,
  'app_get_delegation' : ActorMethod<
    [AppGetDelegationRequest],
    { 'Ok' : SignedDelegation } |
      { 'Err' : AppSessionError }
  >,
  'app_get_pwa_notification' : ActorMethod<
    [AppGetPwaNotificationRequest],
    { 'Ok' : AppGetPwaNotificationResponse } |
      { 'Err' : AppGetPwaNotificationError }
  >,
  'app_get_pwa_webpush_subscription_status' : ActorMethod<
    [AppGetPwaWebPushSubscriptionStatusRequest],
    { 'Ok' : PwaWebPushSubscriptionStatus } |
      { 'Err' : AppGetPwaWebPushSubscriptionStatusError }
  >,
  'app_get_same_device_link_status' : ActorMethod<
    [],
    { 'Ok' : SameDeviceLinkStatus } |
      { 'Err' : AppGetSameDeviceLinkStatusError }
  >,
  'app_notification_consent_status' : ActorMethod<
    [],
    { 'Ok' : AppNotificationConsentStatusResponse } |
      { 'Err' : AppNotificationConsentStatusError }
  >,
  'app_prepare_delegation' : ActorMethod<
    [AppPrepareDelegationRequest],
    { 'Ok' : AppPrepareDelegationResponse } |
      { 'Err' : AppSessionError }
  >,
  'app_prepare_pwa_webpush_subscription' : ActorMethod<
    [AppPreparePwaWebPushSubscriptionRequest],
    { 'Ok' : PrepareWebPushSubscriptionResponse } |
      { 'Err' : AppPreparePwaWebPushSubscriptionError } |
      { 'Pending' : null }
  >,
  'app_prepare_same_device_link' : ActorMethod<
    [AppPrepareSameDeviceLinkRequest],
    { 'Ok' : null } |
      { 'Err' : AppPrepareSameDeviceLinkError }
  >,
  'app_probe_pwa_webpush_subscription' : ActorMethod<
    [AppProbePwaWebPushSubscriptionRequest],
    { 'Ok' : null } |
      { 'Err' : AppProbePwaWebPushSubscriptionError }
  >,
  'app_remove_pwa_notification' : ActorMethod<
    [AppRemovePwaNotificationRequest],
    { 'Ok' : RemoveNotificationResponse } |
      { 'Err' : AppRemovePwaNotificationError }
  >,
  'app_revoke_notification_consent' : ActorMethod<
    [],
    { 'Ok' : null } |
      { 'Err' : AppRevokeNotificationConsentError }
  >,
  'app_revoke_session' : ActorMethod<
    [],
    { 'Ok' : null } |
      { 'Err' : AppSessionError }
  >,
  'app_send_notification' : ActorMethod<
    [SendNotificationArg],
    { 'Ok' : SendNotificationResponse } |
      { 'Err' : SendNotificationError }
  >,
  'app_set_pwa_webpush_subscription' : ActorMethod<
    [AppSetPwaWebPushSubscriptionRequest],
    { 'Ok' : null } |
      { 'Err' : AppSetPwaWebPushSubscriptionError }
  >,
  'app_sso_domain_check' : ActorMethod<[string], undefined>,
  'app_sso_domain_status' : ActorMethod<[string], AppSsoDomainStatus>,
  'authn_method_add' : ActorMethod<
    [IdentityNumber, AuthnMethodData],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodAddError }
  >,
  'authn_method_confirm' : ActorMethod<
    [IdentityNumber, string],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodConfirmationError }
  >,
  'authn_method_metadata_replace' : ActorMethod<
    [IdentityNumber, PublicKey, MetadataMapV2],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodMetadataReplaceError }
  >,
  'authn_method_register' : ActorMethod<
    [IdentityNumber, AuthnMethodData],
    { 'Ok' : AuthnMethodConfirmationCode } |
      { 'Err' : AuthnMethodRegisterError }
  >,
  'authn_method_registration_mode_enter' : ActorMethod<
    [IdentityNumber, [] | [RegistrationId]],
    { 'Ok' : { 'expiration' : Timestamp } } |
      { 'Err' : AuthnMethodRegistrationModeEnterError }
  >,
  'authn_method_registration_mode_exit' : ActorMethod<
    [IdentityNumber, [] | [AuthnMethodData]],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodRegistrationModeExitError }
  >,
  'authn_method_remove' : ActorMethod<
    [IdentityNumber, PublicKey],
    { 'Ok' : null } |
      { 'Err' : null }
  >,
  'authn_method_replace' : ActorMethod<
    [IdentityNumber, PublicKey, AuthnMethodData],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodReplaceError }
  >,
  'authn_method_security_settings_replace' : ActorMethod<
    [IdentityNumber, PublicKey, AuthnMethodSecuritySettings],
    { 'Ok' : null } |
      { 'Err' : AuthnMethodSecuritySettingsReplaceError }
  >,
  'authn_method_session_info' : ActorMethod<
    [IdentityNumber],
    [] | [AuthnMethodSessionInfo]
  >,
  'authn_method_session_register' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : AuthnMethodConfirmationCode } |
      { 'Err' : AuthnMethodRegisterError }
  >,
  'browser_get_notification' : ActorMethod<
    [GetNotificationRequest],
    { 'Ok' : GetNotificationResponse } |
      { 'Err' : GetNotificationError }
  >,
  'browser_remove_notification' : ActorMethod<
    [RemoveNotificationRequest],
    { 'Ok' : RemoveNotificationResponse } |
      { 'Err' : RemoveNotificationError }
  >,
  'check_captcha' : ActorMethod<
    [CheckCaptchaArg],
    { 'Ok' : IdRegNextStepResult } |
      { 'Err' : CheckCaptchaError }
  >,
  'check_session' : ActorMethod<[], boolean>,
  'claim_notification_app' : ActorMethod<
    [ClaimNotificationAppRequest],
    { 'Ok' : null } |
      { 'Err' : ClaimNotificationAppError }
  >,
  'claim_same_device_link' : ActorMethod<
    [ClaimSameDeviceLinkRequest],
    { 'Ok' : null } |
      { 'Err' : ClaimSameDeviceLinkError }
  >,
  'config' : ActorMethod<[], InternetIdentityInit>,
  'create_account' : ActorMethod<
    [UserNumber, FrontendHostname, string],
    { 'Ok' : AccountInfo } |
      { 'Err' : CreateAccountError }
  >,
  'create_challenge' : ActorMethod<[], Challenge>,
  'deploy_archive' : ActorMethod<[Uint8Array | number[]], DeployArchiveResult>,
  'disable_notification_app' : ActorMethod<
    [DisableNotificationAppRequest],
    { 'Ok' : null } |
      { 'Err' : DisableNotificationAppError }
  >,
  'discover_sso' : ActorMethod<[string], undefined>,
  'email_challenge_diagnostics' : ActorMethod<
    [string],
    [] | [EmailChallengeDiagnostics]
  >,
  'email_challenge_resolve_via_doh' : ActorMethod<
    [EmailChallengeResolveViaDohArg],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'email_challenge_status' : ActorMethod<[string], EmailChallengeStatus>,
  'email_challenge_submit_dkim_leaf' : ActorMethod<
    [EmailChallengeSubmitDkimLeafArg],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_credential_prepare_add' : ActorMethod<
    [IdentityNumber, EmailChallengeDnsInput],
    { 'Ok' : EmailChallenge } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_credential_remove' : ActorMethod<
    [IdentityNumber, string],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_diagnostics' : ActorMethod<
    [string],
    [] | [EmailChallengeDiagnostics]
  >,
  'email_recovery_get_delegation' : ActorMethod<
    [EmailRecoveryGetDelegationArgs],
    { 'Ok' : SignedDelegation } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_prepare_delegation' : ActorMethod<
    [EmailChallengeDnsInput, SessionKey],
    { 'Ok' : EmailChallenge } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_resolve_via_doh' : ActorMethod<
    [EmailChallengeResolveViaDohArg],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'email_recovery_status' : ActorMethod<[string], EmailChallengeStatus>,
  'email_recovery_submit_dkim_leaf' : ActorMethod<
    [EmailChallengeSubmitDkimLeafArg],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'enable_notification_app' : ActorMethod<
    [EnableNotificationAppRequest],
    { 'Ok' : NotificationId } |
      { 'Err' : EnableNotificationAppError }
  >,
  'enter_device_registration_mode' : ActorMethod<[UserNumber], Timestamp>,
  'exit_device_registration_mode' : ActorMethod<[UserNumber], undefined>,
  'fetch_entries' : ActorMethod<[], Array<BufferedArchiveEntry>>,
  'forget_applications' : ActorMethod<
    [ForgetApplicationsRequest],
    { 'Ok' : null } |
      { 'Err' : ForgetApplicationsError }
  >,
  'get_account_delegation' : ActorMethod<
    [
      UserNumber,
      FrontendHostname,
      [] | [AccountNumber],
      SessionKey,
      Timestamp,
      [] | [Permissions],
    ],
    { 'Ok' : SignedDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'get_account_session' : ActorMethod<
    [GetAccountSessionRequest],
    { 'Ok' : GetAccountSessionResponse } |
      { 'Err' : AccountSessionError }
  >,
  'get_accounts' : ActorMethod<
    [UserNumber, FrontendHostname],
    { 'Ok' : Array<AccountInfo> } |
      { 'Err' : GetAccountsError }
  >,
  'get_anchor_credentials' : ActorMethod<[UserNumber], AnchorCredentials>,
  'get_anchor_info' : ActorMethod<[UserNumber], IdentityAnchorInfo>,
  'get_attributes' : ActorMethod<
    [GetAttributesRequest],
    { 'Ok' : CertifiedAttributes } |
      { 'Err' : GetAttributesError }
  >,
  'get_default_account' : ActorMethod<
    [UserNumber, FrontendHostname],
    { 'Ok' : AccountInfo } |
      { 'Err' : GetDefaultAccountError }
  >,
  'get_delegation' : ActorMethod<
    [UserNumber, FrontendHostname, SessionKey, Timestamp],
    GetDelegationResponse
  >,
  'get_icrc3_attributes' : ActorMethod<
    [GetIcrc3AttributeRequest],
    { 'Ok' : GetIcrc3AttributeResponse } |
      { 'Err' : GetIcrc3AttributeError }
  >,
  'get_id_alias' : ActorMethod<
    [GetIdAliasRequest],
    { 'Ok' : IdAliasCredentials } |
      { 'Err' : GetIdAliasError }
  >,
  'get_mcp_registration_delegation' : ActorMethod<
    [UserNumber, SessionKey, PublicKey, Timestamp],
    { 'Ok' : SignedDelegation } |
      { 'Err' : string }
  >,
  'get_notification_app_status' : ActorMethod<
    [GetNotificationAppStatusRequest],
    NotificationAppStatus
  >,
  'get_notification_delegation' : ActorMethod<
    [GetNotificationDelegationRequest],
    { 'Ok' : GetNotificationDelegationResponse } |
      { 'Err' : NotificationDelegationError }
  >,
  'get_notification_path_status' : ActorMethod<
    [GetNotificationPathStatusRequest],
    { 'Ok' : NotificationPathStatus } |
      { 'Err' : GetNotificationPathStatusError }
  >,
  'get_principal' : ActorMethod<[UserNumber, FrontendHostname], Principal>,
  'get_session_delegation' : ActorMethod<
    [UserNumber, SessionKey, Timestamp],
    { 'Ok' : SignedDelegation } |
      { 'Err' : SessionDelegationError }
  >,
  'get_sso_discovery_status' : ActorMethod<
    [GetSsoDiscoveryStatusRequest],
    SsoDiscoveryStatus
  >,
  'get_webpush_subscription_status' : ActorMethod<
    [GetWebPushSubscriptionStatusRequest],
    [] | [WebPushSubscriptionStatus]
  >,
  'http_request' : ActorMethod<[HttpRequest], HttpResponse>,
  'identity_authn_info' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : IdentityAuthnInfo } |
      { 'Err' : null }
  >,
  'identity_info' : ActorMethod<
    [IdentityNumber],
    { 'Ok' : IdentityInfo } |
      { 'Err' : IdentityInfoError }
  >,
  'identity_metadata_replace' : ActorMethod<
    [IdentityNumber, MetadataMapV2],
    { 'Ok' : null } |
      { 'Err' : IdentityMetadataReplaceError }
  >,
  'identity_properties_replace' : ActorMethod<
    [IdentityNumber, IdentityPropertiesReplace],
    { 'Ok' : null } |
      { 'Err' : IdentityPropertiesReplaceError }
  >,
  'identity_registration_finish' : ActorMethod<
    [IdRegFinishArg],
    { 'Ok' : IdRegFinishResult } |
      { 'Err' : IdRegFinishError }
  >,
  'identity_registration_start' : ActorMethod<
    [],
    { 'Ok' : IdRegNextStepResult } |
      { 'Err' : IdRegStartError }
  >,
  'init_salt' : ActorMethod<[], undefined>,
  'link_notification_app' : ActorMethod<
    [LinkNotificationAppRequest],
    { 'Ok' : LinkNotificationAppResponse } |
      { 'Err' : LinkNotificationAppError }
  >,
  'list_applications' : ActorMethod<
    [ListApplicationsRequest],
    { 'Ok' : Array<ApplicationInfo> } |
      { 'Err' : ListApplicationsError }
  >,
  'list_available_attributes' : ActorMethod<
    [ListAvailableAttributesRequest],
    { 'Ok' : ListAvailableAttributesResponse } |
      { 'Err' : ListAvailableAttributesError }
  >,
  'lookup' : ActorMethod<[UserNumber], Array<DeviceData>>,
  'lookup_by_registration_mode_id' : ActorMethod<
    [RegistrationId],
    [] | [IdentityNumber]
  >,
  'lookup_caller_identity_by_recovery_phrase' : ActorMethod<
    [],
    [] | [IdentityNumber]
  >,
  'lookup_device_key' : ActorMethod<
    [Uint8Array | number[]],
    [] | [DeviceKeyWithAnchor]
  >,
  'mcp_filter_live_sessions' : ActorMethod<
    [McpFilterLiveSessionsRequest],
    { 'Ok' : McpFilterLiveSessionsResponse } |
      { 'Err' : McpFilterLiveSessionsError }
  >,
  'mcp_get_accounts' : ActorMethod<
    [FrontendHostname],
    { 'Ok' : Array<AccountInfo> } |
      { 'Err' : AccountDelegationError }
  >,
  'mcp_get_config' : ActorMethod<[UserNumber], [] | [McpConfig]>,
  'mcp_get_delegation' : ActorMethod<
    [FrontendHostname, [] | [AccountNumber], SessionKey, Timestamp],
    { 'Ok' : SignedDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'mcp_prepare_delegation' : ActorMethod<
    [FrontendHostname, [] | [AccountNumber], SessionKey, [] | [bigint]],
    { 'Ok' : McpPrepareDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'mcp_register_v2' : ActorMethod<
    [SessionKey],
    { 'Ok' : McpRegistrationV2 } |
      { 'Err' : string }
  >,
  'mcp_set_config' : ActorMethod<
    [UserNumber, McpConfig],
    { 'Ok' : null } |
      { 'Err' : string }
  >,
  'notification_app_anchors' : ActorMethod<
    [NotificationAppAnchorsRequest],
    BigUint64Array | bigint[]
  >,
  'notification_consent_granted' : ActorMethod<
    [NotificationConsentGrantedRequest],
    boolean
  >,
  'notification_grant_consent' : ActorMethod<
    [NotificationGrantConsentRequest],
    { 'Ok' : null } |
      { 'Err' : NotificationGrantConsentError }
  >,
  'notification_revoke_consent' : ActorMethod<
    [NotificationRevokeConsentRequest],
    { 'Ok' : null } |
      { 'Err' : NotificationRevokeConsentError }
  >,
  'openid_credential_add' : ActorMethod<
    [IdentityNumber, JWT, Salt, [] | [string]],
    { 'Ok' : null } |
      { 'Err' : OpenIdCredentialAddError } |
      { 'Pending' : null }
  >,
  'openid_credential_remove' : ActorMethod<
    [IdentityNumber, OpenIdCredentialKey],
    { 'Ok' : null } |
      { 'Err' : OpenIdCredentialRemoveError }
  >,
  'openid_get_delegation' : ActorMethod<
    [JWT, Salt, SessionKey, Timestamp, [] | [string]],
    { 'Ok' : SignedDelegation } |
      { 'Err' : OpenIdDelegationError } |
      { 'Pending' : null }
  >,
  'openid_identity_registration_finish' : ActorMethod<
    [OpenIDRegFinishArg],
    { 'Ok' : IdRegFinishResult } |
      { 'Err' : IdRegFinishError } |
      { 'Pending' : null }
  >,
  'openid_prepare_delegation' : ActorMethod<
    [JWT, Salt, SessionKey, [] | [string]],
    { 'Ok' : OpenIdPrepareDelegationResponse } |
      { 'Err' : OpenIdDelegationError } |
      { 'Pending' : null }
  >,
  'prepare_account_delegation' : ActorMethod<
    [
      UserNumber,
      FrontendHostname,
      [] | [AccountNumber],
      SessionKey,
      [] | [bigint],
      [] | [Permissions],
    ],
    { 'Ok' : PrepareAccountDelegation } |
      { 'Err' : AccountDelegationError }
  >,
  'prepare_account_session' : ActorMethod<
    [PrepareAccountSessionRequest],
    { 'Ok' : PrepareAccountSessionResponse } |
      { 'Err' : AccountSessionError }
  >,
  'prepare_attributes' : ActorMethod<
    [PrepareAttributeRequest],
    { 'Ok' : PrepareAttributeResponse } |
      { 'Err' : PrepareAttributeError }
  >,
  'prepare_delegation' : ActorMethod<
    [UserNumber, FrontendHostname, SessionKey, [] | [bigint]],
    [UserKey, Timestamp]
  >,
  'prepare_icrc3_attributes' : ActorMethod<
    [PrepareIcrc3AttributeRequest],
    { 'Ok' : PrepareIcrc3AttributeResponse } |
      { 'Err' : PrepareIcrc3AttributeError }
  >,
  'prepare_id_alias' : ActorMethod<
    [PrepareIdAliasRequest],
    { 'Ok' : PreparedIdAlias } |
      { 'Err' : PrepareIdAliasError }
  >,
  'prepare_mcp_registration_delegation' : ActorMethod<
    [UserNumber, SessionKey, [] | [Permissions], [] | [bigint]],
    { 'Ok' : PrepareMcpRegistrationDelegation } |
      { 'Err' : string }
  >,
  'prepare_notification_app_link' : ActorMethod<
    [PrepareNotificationAppLinkRequest],
    { 'Ok' : null } |
      { 'Err' : PrepareNotificationAppLinkError }
  >,
  'prepare_notification_delegation' : ActorMethod<
    [PrepareNotificationDelegationRequest],
    { 'Ok' : PrepareNotificationDelegationResponse } |
      { 'Err' : NotificationDelegationError }
  >,
  'prepare_session_delegation' : ActorMethod<
    [UserNumber, SessionKey, [] | [bigint]],
    { 'Ok' : PrepareSessionDelegation } |
      { 'Err' : SessionDelegationError }
  >,
  'prepare_webpush_subscription' : ActorMethod<
    [UserNumber],
    { 'Ok' : PrepareWebPushSubscriptionResponse } |
      { 'Err' : PrepareWebPushSubscriptionError } |
      { 'Pending' : null }
  >,
  'probe_notification_app' : ActorMethod<
    [ProbeNotificationAppRequest],
    { 'Ok' : NotificationId } |
      { 'Err' : ProbeNotificationAppError }
  >,
  'probe_notification_path' : ActorMethod<
    [ProbeNotificationPathRequest],
    { 'Ok' : null } |
      { 'Err' : ProbeNotificationPathError }
  >,
  'register' : ActorMethod<
    [DeviceData, ChallengeResult, [] | [Principal]],
    RegisterResponse
  >,
  'remove' : ActorMethod<[UserNumber, DeviceKey], undefined>,
  'remove_unanswered_pwa_webpush_subscriptions' : ActorMethod<
    [RemoveUnansweredPwaWebPushSubscriptionsRequest],
    { 'Ok' : null } |
      { 'Err' : RemoveUnansweredPwaWebPushSubscriptionsError }
  >,
  'remove_webpush_subscription' : ActorMethod<
    [RemoveWebPushSubscriptionRequest],
    { 'Ok' : null } |
      { 'Err' : RemoveWebPushSubscriptionError }
  >,
  'replace' : ActorMethod<[UserNumber, DeviceKey, DeviceData], undefined>,
  'revoke_browser_sessions' : ActorMethod<
    [RevokeBrowserSessionsRequest],
    { 'Ok' : null } |
      { 'Err' : SessionRevokeError }
  >,
  'set_default_account' : ActorMethod<
    [UserNumber, FrontendHostname, [] | [AccountNumber]],
    { 'Ok' : AccountInfo } |
      { 'Err' : SetDefaultAccountError }
  >,
  'set_webpush_subscription' : ActorMethod<
    [SetWebPushSubscriptionRequest],
    { 'Ok' : null } |
      { 'Err' : SetWebPushSubscriptionError }
  >,
  'smtp_request' : ActorMethod<[SmtpRequest], SmtpResponse>,
  'smtp_request_validate' : ActorMethod<[SmtpRequest], SmtpResponse>,
  'sso_get_delegation' : ActorMethod<
    [SsoGetDelegationRequest],
    { 'Ok' : SsoGetDelegationResponse } |
      { 'Err' : OpenIdDelegationError } |
      { 'Pending' : null }
  >,
  'sso_prepare_delegation' : ActorMethod<
    [SsoPrepareDelegationRequest],
    { 'Ok' : SsoPrepareDelegationResponse } |
      { 'Err' : OpenIdDelegationError } |
      { 'Pending' : null }
  >,
  'stats' : ActorMethod<[], InternetIdentityStats>,
  'update' : ActorMethod<[UserNumber, DeviceKey, DeviceData], undefined>,
  'update_account' : ActorMethod<
    [UserNumber, FrontendHostname, [] | [AccountNumber], AccountUpdate],
    { 'Ok' : AccountInfo } |
      { 'Err' : UpdateAccountError }
  >,
  'verified_email_prepare_add' : ActorMethod<
    [IdentityNumber, EmailChallengeDnsInput],
    { 'Ok' : EmailChallenge } |
      { 'Err' : EmailChallengeError }
  >,
  'verified_email_remove' : ActorMethod<
    [IdentityNumber, string],
    { 'Ok' : null } |
      { 'Err' : EmailChallengeError }
  >,
  'verify_tentative_device' : ActorMethod<
    [UserNumber, string],
    VerifyTentativeDeviceResponse
  >,
  'whoami' : ActorMethod<[], Principal>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];

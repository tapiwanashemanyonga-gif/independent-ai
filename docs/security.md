# Security and Privacy Baseline

This document defines requirements; it is not a certification or proof that an implementation is already secure.

## Account and access controls

- Store passwords using a modern password-hashing algorithm; never store plaintext passwords.
- Use secure sessions or short-lived access tokens with safe refresh and revocation.
- Enforce authorization on the server for every conversation, memory, file, and account operation.
- Apply per-user data isolation in database queries and tests.
- Require multi-factor authentication for privileged administration when available.

## Data handling

- Use HTTPS for all network traffic.
- Encrypt sensitive data at rest where supported by the deployment environment.
- Do not log passwords, tokens, private prompts, or uploaded document contents.
- Define retention, export, and deletion behaviour before public launch.
- Do not use customer conversations for training without separate, informed opt-in.
- Keep secrets in deployment secret stores, never in Git history or client bundles.

## AI-specific protections

- Treat user prompts and retrieved documents as untrusted input.
- Do not let retrieved content override system security rules.
- Require explicit authorization and confirmation for consequential external actions.
- Apply upload limits, file-type validation, malware scanning where available, and resource limits.
- Add rate limits, abuse monitoring, and safeguards against prompt injection and data exfiltration.
- Do not expose another user's memories or documents through retrieval, caching, or conversation summaries.

## Offline mode

- Explain what data remains on the device and what may sync to the server.
- Do not upload offline prompts automatically to any third-party model provider.
- Provide controls to clear local conversations and downloaded model files.
- Protect local sensitive data using platform storage protections.

## Release gate

Before public launch, test authentication, authorization boundaries, account deletion, file access, prompt injection, rate limiting, backup/restore, and incident response. Document unresolved risks.

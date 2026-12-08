# Security

Philomathia is a development project and is not currently advertised as a live service. This document describes intended controls and areas requiring verification; it is not a completed penetration-test report.

## Trust boundaries

- Browser clients use publishable Supabase configuration and authenticated user sessions.
- Server functions validate authentication and enforce role checks for privileged operations.
- PostgreSQL row-level security policies are intended to restrict access to user-owned records.
- The service-role client bypasses RLS and must remain server-only.
- External catalog and AI services are called through server-side integrations.

## Verification checklist

- Confirm anonymous users cannot access private library, profile or taste records.
- Test cross-account access with two isolated test users.
- Verify user, shop and admin permissions and privileged SQL RPC grants.
- Check that privileged functions use a safe search path and validate caller identity.
- Verify input validation, rate limiting and error handling on import and AI endpoints.
- Confirm private responses are not retained in service-worker caches.
- Scan dependencies and Git history for secrets; rotate any exposed privileged credential.

Use a development instance and synthetic data for testing. Do not place tokens, user information or sensitive logs in public issues.

## Reporting

For sensitive findings, contact the repository owner privately rather than publishing exploit details or credentials in an issue.

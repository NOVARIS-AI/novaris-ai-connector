# NOVARIS ID

Central identity and OpenID Connect provider for NOVARIS products.

## Runtime
Cloudflare Worker + D1. The Worker serves the login/register pages, session API,
OIDC discovery, JWKS, authorization-code + PKCE flow, and token endpoint.

## Before deployment
1. Create a D1 database named `novaris-id`.
2. Replace the placeholder `database_id` in `wrangler.toml`.
3. Apply `schema.sql` to the D1 database.
4. Deploy this directory as a Worker named `novaris-id`.
5. Set Worker secrets:
   - `ADMIN_EMAIL`: the first administrator email.
   - `OIDC_CLIENTS`: JSON array of trusted relying-party clients, each with
     `client_id`, `name`, `redirect_uris`, and optional `public_client`.
     Register exact HTTPS callback URLs only. Example:
     `[{"client_id":"novaris-forge","name":"NOVARIS FORGE","redirect_uris":["https://YOUR_FORGE_HOST/oidc/callback"],"public_client":true}]`
6. Open the Worker URL and register the administrator account using the
   `ADMIN_EMAIL` address. The first matching account receives the admin role.
7. Configure each NOVARIS app with the issuer URL:
   `https://novaris-id.<your-account-subdomain>.workers.dev`

## OIDC
- Discovery: `/.well-known/openid-configuration`
- JWKS: `/jwks.json`
- Authorization: `/authorize` (authorization code + S256 PKCE)
- Token: `/token`
- UserInfo: `/userinfo`
- Supported scopes: `openid profile email`
- ID tokens use RS256. The signing keypair is generated once and stored in D1;
  restrict database access to the Worker.

## Security notes
Passwords are PBKDF2-HMAC-SHA-256 hashed with per-user random salts.
Session and authorization codes are random, stored as SHA-256 hashes, and
delivered in Secure, HttpOnly, SameSite=Lax cookies / one-time code exchanges.
Redirect URIs must exactly match the registered client allowlist.
This initial release does not implement email verification, password reset,
MFA, social-login federation, or production abuse monitoring. Do not treat
unverified email addresses as proof of ownership. Configure a custom domain
and email verification before broad public rollout.

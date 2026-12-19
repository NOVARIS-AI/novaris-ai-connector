const enc = new TextEncoder();
const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
const unb64 = (value) => Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4)), (c) => c.charCodeAt(0));
const random = (size = 32) => { const bytes = new Uint8Array(size); crypto.getRandomValues(bytes); return b64(bytes); };
const sha = async (value) => b64(await crypto.subtle.digest("SHA-256", enc.encode(value)));
const now = () => Math.floor(Date.now() / 1000);
const baseUrl = (request) => new URL(request.url).origin;
const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });
const sessionCookie = (value, age) => "novaris_sid=" + value + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + age;
const sessionFrom = (request) => (request.headers.get("cookie") || "").split(";").map((part) => part.trim()).find((part) => part.startsWith("novaris_sid="))?.slice(12);
const escapeHtml = (value) => String(value || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function renderPage(title, body, status = 200, extra = {}) {
  const markup = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title + ' · NOVARIS ID</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#09090b;color:#fafafa;font:15px system-ui;display:grid;place-items:center;padding:22px}.card{width:min(100%,430px);background:#151518;border:1px solid #303036;border-radius:20px;padding:28px}.brand{letter-spacing:.16em;color:#9ca3af;font-size:11px;font-weight:800}h1{font-size:27px;margin:12px 0 6px}p{color:#a1a1aa;line-height:1.55}label{display:block;margin:16px 0 6px;color:#d4d4d8;font-size:13px}input{width:100%;padding:13px;border:1px solid #3f3f46;border-radius:10px;background:#09090b;color:white;font:inherit}button{width:100%;margin-top:20px;padding:13px;border:0;border-radius:10px;background:#e5e7eb;color:#09090b;font-weight:800}a{color:#93c5fd}.muted{font-size:12px;color:#71717a}</style><main class="card"><div class="brand">NOVARIS · IDENTITY</div><h1>' + title + '</h1>' + body + '</main></html>';
  return new Response(markup, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...extra } });
}
async function passwordHash(password, salt = random(16)) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: unb64(salt), iterations: 310000, hash: "SHA-256" }, key, 256);
  return salt + "." + b64(bits);
}
async function passwordMatches(password, stored) {
  const salt = String(stored || "").split(".")[0];
  return !!salt && (await passwordHash(password, salt)) === stored;
}
async function currentUser(request, env) {
  const sid = sessionFrom(request);
  if (!sid) return null;
  return env.DB.prepare("SELECT u.id,u.email,u.display_name,u.role,u.email_verified FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.id_hash=? AND s.expires_at>?").bind(await sha(sid), now()).first();
}
async function limitRequest(request, env, kind) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const bucket = await sha(kind + ":" + ip + ":" + Math.floor(now() / 900));
  const row = await env.DB.prepare("SELECT count FROM login_attempts WHERE bucket=?").bind(bucket).first();
  if ((row?.count || 0) >= 20) return false;
  await env.DB.prepare("INSERT INTO login_attempts(bucket,count,window_started) VALUES(?,?,?) ON CONFLICT(bucket) DO UPDATE SET count=count+1").bind(bucket, 1, now()).run();
  return true;
}
async function getSigningKey(env) {
  let row = await env.DB.prepare("SELECT * FROM signing_keys LIMIT 1").first();
  if (row) return row;
  const pair = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const privateJwk = await crypto.subtle.exportKey("jwk", pair.privateKey);
  const publicJwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
  const kid = random(12);
  await env.DB.prepare("INSERT OR IGNORE INTO signing_keys(kid,private_jwk,public_jwk) VALUES(?,?,?)").bind(kid, JSON.stringify(privateJwk), JSON.stringify({ ...publicJwk, kid, use: "sig", alg: "RS256" })).run();
  return env.DB.prepare("SELECT * FROM signing_keys LIMIT 1").first();
}
async function makeIdToken(claims, env) {
  const row = await getSigningKey(env);
  const key = await crypto.subtle.importKey("jwk", JSON.parse(row.private_jwk), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const header = b64(enc.encode(JSON.stringify({ alg: "RS256", typ: "JWT", kid: row.kid })));
  const payload = b64(enc.encode(JSON.stringify(claims)));
  const input = header + "." + payload;
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, enc.encode(input));
  return input + "." + b64(signature);
}
function registeredClients(env) {
  try { return JSON.parse(env.OIDC_CLIENTS || "[]"); } catch { return []; }
}
function safeReturnPath(value, base) {
  try { const target = new URL(value, base); return target.origin === base ? target.pathname + target.search + target.hash : "/"; } catch { return "/"; }
}
async function route(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const base = baseUrl(request);
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": base, "access-control-allow-credentials": "true", "access-control-allow-headers": "content-type,authorization", "access-control-allow-methods": "GET,POST,OPTIONS", "vary": "Origin" } });
  if (path === "/health") return json({ ok: true, service: "novaris-id", database: "connected" });
  if (path === "/.well-known/openid-configuration") {
    const metadata = {
      issuer: base,
      authorization_endpoint: base + "/authorize",
      token_endpoint: base + "/token",
      userinfo_endpoint: base + "/userinfo",
      jwks_uri: base + "/jwks.json",
      response_types_supported: ["code"],
      subject_types_supported: ["public"],
      id_token_signing_alg_values_supported: ["RS256"],
      scopes_supported: ["openid", "profile", "email"],
      grant_types_supported: ["authorization_code"],
      token_endpoint_auth_methods_supported: ["none", "client_secret_post"],
      code_challenge_methods_supported: ["S256"]
    };
    return json(metadata);
  }
  if (path === "/jwks.json") {
    const key = await getSigningKey(env);
    return json({ keys: [JSON.parse(key.public_jwk)] });
  }
  if (path === "/") {
    const user = await currentUser(request, env);
    const body = user
      ? '<p>Signed in as <b>' + escapeHtml(user.email) + '</b> · ' + escapeHtml(user.role) + '</p><form method="post" action="/logout"><button>Sign out</button></form>'
      : '<p>Secure sign-in for the NOVARIS ecosystem.</p><a href="/login">Sign in</a> · <a href="/register">Create account</a>';
    return renderPage("One account. Every NOVARIS product.", body);
  }
  if (path === "/register" && method === "GET") {
    const body = '<p>One account across the NOVARIS ecosystem.</p><form method="post" action="/register"><label>Name</label><input name="name" maxlength="80" required><label>Email</label><input name="email" type="email" maxlength="254" required><label>Password (12+ characters)</label><input name="password" type="password" minlength="12" required><button>Create account</button></form><p class="muted">Private beta: email verification and password recovery are not enabled yet.</p><p><a href="/login">Already registered? Sign in</a></p>';
    return renderPage("Create your account", body);
  }
  if (path === "/register" && method === "POST") {
    if (!await limitRequest(request, env, "register")) return json({ error: "Try again later." }, 429);
    const form = await request.formData();
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    if (!name || name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 12 || password.length > 256) return json({ error: "Check your details. Password must be at least 12 characters." }, 400);
    // Check duplicates explicitly. Do not disguise schema, binding, or database failures as duplicate emails.
    const existing = await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE").bind(email).first();
    if (existing) return json({ error: "That email may already be registered." }, 409);
    let userId;
    let passwordDigest;
    try {
      userId = random(18);
      passwordDigest = await passwordHash(password);
    } catch (error) {
      console.error("NOVARIS ID registration credential preparation failed", error?.message || error);
      return json({ error: "Account setup is temporarily unavailable.", code: "CREDENTIAL_PREPARATION_FAILED" }, 500);
    }
    try {
      await env.DB.prepare("INSERT INTO users(id,email,display_name,password_hash,role) VALUES(?,?,?,?,?)").bind(userId, email, name, passwordDigest, "user").run();
    } catch (error) {
      const message = String(error?.message || error || "");
      const code = /unique|constraint/i.test(message) ? "DATABASE_CONSTRAINT" : /no such table|no column|syntax/i.test(message) ? "DATABASE_SCHEMA" : /binding|parameter/i.test(message) ? "DATABASE_BINDING" : "DATABASE_WRITE_FAILED";
      console.error("NOVARIS ID registration database write failed", code, message);
      return json({ error: "We couldn't create your account right now. Please try again later.", code }, 500);
    }
    return Response.redirect(base + "/login?created=1", 303);
  }
  if (path === "/login" && method === "GET") {
    const notice = url.searchParams.has("created") ? "<p>Your account is ready.</p>" : "";
    const body = notice + '<form method="post" action="/login"><input type="hidden" name="return_to" value="' + escapeHtml(url.searchParams.get("return_to") || "/") + '"><label>Email</label><input name="email" type="email" required><label>Password</label><input name="password" type="password" required><button>Sign in</button></form><p><a href="/register">Create an account</a></p>';
    return renderPage("Welcome back", body);
  }
  if (path === "/login" && method === "POST") {
    if (!await limitRequest(request, env, "login")) return renderPage("Try again later", "<p>Too many attempts. Please wait before trying again.</p>", 429);
    const form = await request.formData();
    const email = String(form.get("email") || "").toLowerCase();
    const password = String(form.get("password") || "");
    const user = await env.DB.prepare("SELECT id,password_hash FROM users WHERE email=?").bind(email).first();
    if (!user || !await passwordMatches(password, user.password_hash)) return renderPage("Sign-in failed", '<p>Email or password is incorrect.</p><p><a href="/login">Try again</a></p>', 401);
    const sid = random(32);
    const ttl = Number(env.SESSION_TTL_SECONDS) || 604800;
    await env.DB.prepare("INSERT INTO sessions(id_hash,user_id,expires_at,created_at) VALUES(?,?,?,?)").bind(await sha(sid), user.id, now() + ttl, now()).run();
    return new Response(null, { status: 303, headers: { location: base + safeReturnPath(String(form.get("return_to") || "/"), base), "set-cookie": sessionCookie(sid, ttl) } });
  }
  if ((path === "/logout" || path === "/api/auth/logout") && method === "POST") {
    const sid = sessionFrom(request);
    if (sid) await env.DB.prepare("DELETE FROM sessions WHERE id_hash=?").bind(await sha(sid)).run();
    if (path === "/logout") return new Response(null, { status: 303, headers: { location: base + "/", "set-cookie": sessionCookie("", 0) } });
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }
  if (path === "/api/auth/me") {
    const user = await currentUser(request, env);
    return user ? json({ authenticated: true, user }) : json({ authenticated: false }, 401);
  }
  if (path === "/authorize" && method === "GET") {
    const query = url.searchParams;
    const client = registeredClients(env).find((item) => item.client_id === query.get("client_id"));
    const redirectUri = query.get("redirect_uri");
    const scopes = (query.get("scope") || "openid").split(" ");
    const valid = client && Array.isArray(client.redirect_uris) && client.redirect_uris.includes(redirectUri) &&
      query.get("response_type") === "code" && query.get("state") && query.get("code_challenge") &&
      query.get("code_challenge_method") === "S256" && scopes.includes("openid") &&
      scopes.every((scope) => ["openid", "profile", "email"].includes(scope));
    if (!valid) return json({ error: "invalid_request" }, 400);
    const user = await currentUser(request, env);
    if (!user) return Response.redirect(base + "/login?return_to=" + encodeURIComponent(url.pathname + url.search), 302);
    const code = random(32);
    await env.DB.prepare("INSERT INTO authorization_codes(code_hash,client_id,user_id,redirect_uri,scope,nonce,code_challenge,expires_at) VALUES(?,?,?,?,?,?,?,?)").bind(await sha(code), client.client_id, user.id, redirectUri, scopes.join(" "), query.get("nonce"), query.get("code_challenge"), now() + 300).run();
    const destination = new URL(redirectUri);
    destination.searchParams.set("code", code);
    destination.searchParams.set("state", query.get("state"));
    return Response.redirect(destination.toString(), 302);
  }
  if (path === "/token" && method === "POST") {
    const form = await request.formData();
    const code = String(form.get("code") || "");
    const clientId = String(form.get("client_id") || "");
    const redirectUri = String(form.get("redirect_uri") || "");
    const verifier = String(form.get("code_verifier") || "");
    const client = registeredClients(env).find((item) => item.client_id === clientId);
    if (!client || String(form.get("grant_type")) !== "authorization_code") return json({ error: "invalid_client" }, 401);
    if (!client.public_client && (!client.client_secret_hash || await sha(String(form.get("client_secret") || "")) !== client.client_secret_hash)) return json({ error: "invalid_client" }, 401);
    const row = await env.DB.prepare("SELECT * FROM authorization_codes WHERE code_hash=? AND client_id=? AND redirect_uri=? AND expires_at>? AND used_at IS NULL").bind(await sha(code), clientId, redirectUri, now()).first();
    if (!row || !verifier || await sha(verifier) !== row.code_challenge) return json({ error: "invalid_grant" }, 400);
    await env.DB.prepare("UPDATE authorization_codes SET used_at=? WHERE code_hash=? AND used_at IS NULL").bind(now(), await sha(code)).run();
    const user = await env.DB.prepare("SELECT id,email,display_name,email_verified FROM users WHERE id=?").bind(row.user_id).first();
    const issued = now();
    const claims = { iss: base, sub: user.id, aud: clientId, iat: issued, exp: issued + 3600, nonce: row.nonce, role: user.role };
    if (row.scope.split(" ").includes("email")) { claims.email = user.email; claims.email_verified = !!user.email_verified; }
    if (row.scope.split(" ").includes("profile")) claims.name = user.display_name;
    const idToken = await makeIdToken(claims, env);
    const accessToken = random(32);
    await env.DB.prepare("INSERT INTO access_tokens(token_hash,user_id,client_id,expires_at,scope) VALUES(?,?,?,?,?)").bind(await sha(accessToken), user.id, clientId, issued + 3600, row.scope).run();
    return json({ access_token: accessToken, token_type: "Bearer", expires_in: 3600, id_token: idToken, scope: row.scope });
  }
  if (path === "/userinfo" && method === "GET") {
    const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "invalid_token" }, 401);
    const row = await env.DB.prepare("SELECT user_id,scope FROM access_tokens WHERE token_hash=? AND expires_at>?").bind(await sha(token), now()).first();
    if (!row) return json({ error: "invalid_token" }, 401);
    const user = await env.DB.prepare("SELECT id,email,display_name,email_verified FROM users WHERE id=?").bind(row.user_id).first();
    const result = { sub: user.id };
    if (row.scope.split(" ").includes("profile")) result.name = user.display_name;
    if (row.scope.split(" ").includes("email")) { result.email = user.email; result.email_verified = !!user.email_verified; }
    return json(result);
  }
  return json({ error: "not_found" }, 404);
}
export default { async fetch(request, env) { try { return await route(request, env); } catch (error) { return json({ error: "internal_error" }, 500); } } };

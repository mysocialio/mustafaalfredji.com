# Deployment and launch

How this site is hosted, what is already done, and the steps still outstanding.

Last verified: 2026-07-31.

---

## Where it runs

| | |
|---|---|
| Cloudflare account | `mustafa@mysocial.io` (`d9478e8ce474dc217ce3a593bf344ced`) |
| Worker | `mustafaalfredji-com` |
| Live (workers.dev) | https://mustafaalfredji-com.mustafa-d94.workers.dev |
| Custom domain | **not attached yet** — see step 2 |
| Deploy command | `npm run deploy` |

Almost everything is prerendered at build time and served from Cloudflare's
edge as static assets. One route runs as a real Worker: `POST /api/apply`,
which needs a server because it holds the Resend key and the Meta CAPI token.

Build output layout:

```
dist/client/   prerendered pages + assets   ← [assets] directory in wrangler.toml
dist/server/   the Worker (adapter-generated)
```

---

## Outstanding steps

### 1. Set the server secrets — the /apply form is dead until you do

The application form currently returns `502 delivery_failed` in production.
That is deliberate: there is no database, so the email **is** the lead record,
and the endpoint refuses to accept an application it cannot deliver rather than
silently dropping it.

Run each of these and paste the value at the prompt:

```bash
npx wrangler secret put RESEND_API_KEY
```

```bash
npx wrangler secret put APPLY_FROM_EMAIL
```

```bash
npx wrangler secret put META_CONVERSIONS_API_TOKEN
```

| Secret | Where it comes from | Notes |
|---|---|---|
| `RESEND_API_KEY` | resend.com → API Keys | Without it the form 502s. |
| `APPLY_FROM_EMAIL` | You choose | Must be on a **domain verified in Resend**, e.g. `Mustafa Alfredji <hello@mustafaalfredji.com>`. An unverified domain gets a 403 from Resend. |
| `META_CONVERSIONS_API_TOKEN` | Events Manager → Data Sources → your pixel → Settings → Conversions API → Generate access token | Without it only the browser pixel fires, so iOS and ad-blocked conversions stay unreported. |

Optional:

- `APPLY_TO_EMAIL` — defaults to `mustafa@mysocial.io`. Only set it to change
  the destination inbox.
- `META_TEST_EVENT_CODE` — set **only** while watching Events Manager → Test
  Events, and remove afterwards. Left in place, live conversions land in the
  test stream instead of the real one.

Secrets take effect immediately; no redeploy needed.

Verify:

```bash
curl -s -X POST https://mustafaalfredji.com/api/apply \
  -H 'Content-Type: application/json' \
  -d '{"intent":"ai","stage":"company","name":"Test","email":"you@example.com","message":"Testing the form."}'
```

`{"ok":true,"eventId":"..."}` means the email sent. Check the inbox.

### 2. Attach the custom domain

The site answers on `workers.dev` but not yet on `mustafaalfredji.com`.

Cloudflare dashboard → **Workers & Pages** → `mustafaalfredji-com` →
**Settings** → **Domains & Routes** → **Add** → **Custom domain** →
`mustafaalfredji.com`, then repeat for `www.mustafaalfredji.com`.

Cloudflare creates the DNS records itself; the domain must already be a zone on
the same account. This needs zone permissions, which the CLI token used for
deploys does not carry — hence the dashboard.

Afterwards, set the canonical origin so sitemap, canonical tags and Open Graph
URLs stop pointing at `localhost`:

```bash
echo 'PUBLIC_SITE_URL=https://mustafaalfredji.com' >> .env
npm run deploy
```

### 3. Point the Meta pixel at production

`PUBLIC_META_PIXEL_ID` is inlined at **build time**, so it must be present in
the environment that runs `npm run build`, not in `wrangler secret put`. Set it
in `.env` (or CI) and redeploy. Until then the browser pixel no-ops and only
the server-side CAPI event fires.

### 4. Confirm the deduplicated Lead in Events Manager

Once steps 1 and 3 are both done, submit a real application and open
Events Manager → your pixel → **Overview**.

You want to see **one** `Lead`, not two, attributed to both Browser and Server.
The browser pixel and the server CAPI call share a single `event_id` generated
by `/api/apply`, which is what makes Meta collapse them. Two separate Leads
means the dedup broke — check that the client is firing the `eventId` returned
in the API response rather than generating its own.

---

## Gotchas worth knowing

**Asset propagation lags the deploy.** For roughly a minute after
`npm run deploy`, some routes 404 or answer inconsistently while Cloudflare
distributes the assets. This is not a broken build — wait and re-check before
debugging.

**Never read a secret through `import.meta.env`.** Vite inlines those at build
time. On a machine without the secret it compiles to `undefined`, the
surrounding `if (!key) return` guard gets constant-folded, and the real work is
deleted from the bundle as dead code — the deployed Worker then fails forever
and `wrangler secret put` cannot fix it, because the code that would read the
secret no longer exists. Use `serverEnv()` from `src/lib/server-env.ts`, which
reads from `cloudflare:workers` at request time. (`Astro.locals.runtime.env`
was the old spelling; Astro v6 removed it.)

**`export const prerender = false` must be literal in the page file.** Astro
finds it by static analysis and cannot follow a re-export. Writing
`export { POST, prerender } from '...'` makes it treat `prerender` as another
handler and prerender the endpoint into a static file that answers nothing.
The build warns if this happens:

```
[router] No API Route handler exists for the method "GET" for the route
"/api/apply". Found handlers: "POST", "prerender"
```

**A `SESSION` KV namespace exists and is unused.** The Cloudflare adapter
enables Astro sessions by default and auto-provisioned
`mustafaalfredji-com-session` on first deploy. Nothing reads it. Harmless, but
do not be surprised to find it in the dashboard.

**Trailing slashes redirect.** `/apply` answers `307` to `/apply/`, which
browsers follow silently. When testing with `curl`, use `-L` or you will
mistake a working route for a broken one.

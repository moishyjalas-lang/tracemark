# Crawler access profiles

Choose one profile. The package reports the choice in the policy file and generates the matching crawler instructions.

| Profile | Crawlers can read public pages | Crawlers can submit forms or buy | Known AI crawler handling | Use when |
|---|---:|---:|---|---|
| `discovery` | Yes | No, unless the application itself mistakenly allows it | Training crawler opt-out in `robots.txt`; search visibility can remain | You want discovery but not model training |
| `read-only` | Yes, through safe HTTP methods | No: named crawlers receive `405` for POST, PUT, PATCH, and DELETE | Server guard blocks named crawler writes; custom blacklist supported | Default for public sites |
| `block-known-ai` | No for listed agents | No | Named documented AI agents and your blacklist receive `403` | You want to deny listed AI crawlers |
| `lockdown` | No public crawler access requested | No | Wildcard robots rule plus listed-agent blocks | A private or gated area; add authentication/WAF too |

## Important separation

A normal browser can still make a purchase only if your application permits it. The crawler kit does **not** make checkout safe by itself. All state-changing routes must require appropriate authentication, authorization, CSRF/anti-automation controls, and server-side validation.

Do not put state-changing actions behind GET links. HTTP standards define GET, HEAD, and OPTIONS as safe methods; POST, PUT, PATCH, and DELETE are not safe by default.

## Custom blacklist

Add known user-agent fragments to `additionalBlockedAgents`. This is useful for a crawler you have verified in your own logs. Do not assume a user-agent string proves who made the request; for critical enforcement use the provider’s published verification process where available and your host/WAF controls.

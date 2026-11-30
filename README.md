# TraceMark&trade; — Original Work Policy Kit

![TraceMark badge preview](assets/tracemark-badge-preview.svg)

A drop-in policy kit for websites that want a small, color-matching public badge plus technical controls for documented AI crawlers.

## What people and AI systems see

- **People see the TraceMark&trade; badge.** It is a small link labelled **TraceMark — Original Work Policy** and opens the site’s policy page.
- **Cooperative AI systems see the technical policy.** The installer produces `/robots.txt`, `/.well-known/ai-use-policy.json`, and optional server-side blocks. The badge image alone is not used as a crawler instruction.
- **The website owner chooses the access profile.** Discovery, read-only, block-known-AI, and lockdown profiles make the permitted behavior explicit.
- **The website owner chooses a content-use level.** For example, `original-alternative` lets systems read and reference public material while drawing a clear line against copying protected original expression.

## What gets installed

- `badge.html` — a small accessible link saying **TraceMark — Original Work Policy**; it inherits the website’s text color, so it blends into light or dark footers.
- `robots.txt` — requests that documented training crawlers do not crawl the site.
- `nginx-ai-block.conf` — optional server-side block for requests that identify themselves using the listed bot user agents.
- `.well-known/ai-use-policy.json` — public machine-policy declaration. This is a project convention, not a universal standard.
- `.well-known/tdmrep.json` — **the EU text-and-data-mining reservation.** Unlike the file above, this one follows a published standard that some operators are legally obliged to look for. See below.
- `_headers` — the same reservation as response headers, in the format Cloudflare Pages and Netlify read.
- `tdm-meta.html` — the same reservation as `<head>` meta tags, for a host that cannot set headers.

## Build

```bash
npm test
npm run build
```

Copy the generated files in `dist/` to the appropriate locations. Merge `dist/robots.txt` into an existing `/robots.txt`; do not replace unrelated rules.

## Badge install

Place the generated `badge.html` in the site footer. It is intentionally small and inherits its surrounding color.

```html
<footer style="color: #5a6472">
  <!-- paste badge.html here -->
</footer>
```

The badge is a human-facing link. It tells visitors that the site has a TraceMark — Original Work Policy. It does **not** claim that every AI system is blocked or that every part of a website is legally protected.

## Controls and limits

- `robots.txt` is honored by cooperative crawler operators. It is not an access-control system.
- The optional Nginx rule actively returns HTTP 403 to requests presenting listed user-agent names. It can block known bot identities at the server, but user-agent strings can be spoofed and provider behavior can change.
- User-directed assistant browsing is separate from automatic crawling. Choose the `block-known-ai` or `lockdown` access profile when you want it blocked, and accept reduced assistant visibility.
- No website package can make every model refuse to copy a page or determine by itself that copying is illegal.

## The EU reservation (TDMRep)

`robots.txt` and the badge are requests. The TDM reservation is the one signal
in this kit with legal machinery behind it: EU law lets a rightsholder reserve
text-and-data-mining rights in a machine-readable form, and TDMRep is the
published way of expressing that.

The generator writes it in all three places the protocol defines, taken from
the W3C Community Group Final Report rather than from memory:

- `/.well-known/tdmrep.json` — a JSON **array** of rule objects (the brackets
  are required even for a single rule), each with a required `location` path
  pattern and a required `tdm-reservation` of `1` or `0`. Any other value is a
  protocol error that agents treat as unset, which would quietly void the
  opt-out, so the build only ever writes `1`.
- `tdm-reservation` and `tdm-policy` **response headers**, via `_headers`.
- `tdm-reservation` and `tdm-policy` **meta tags**, via `tdm-meta.html`.

`tdm-policy` has to be a full URL, so set `siteUrl` in your config. Without it
the field is left out rather than written as a bare path, and the build says so.

## Static hosts

The nginx file and the Node guard need a server you control. Cloudflare Pages,
Netlify, Vercel and GitHub Pages do not give you one.
[STATIC-HOSTS.md](STATIC-HOSTS.md) covers what works on each, which file to put
where, and the one real trap: Cloudflare replaced its single "AI Scrapers and
Crawlers" toggle with separate Search, Training and Agent categories in July
2026, and treats a multi-purpose crawler such as Googlebot by whichever rule is
strictest — so a Training block there can catch Google Search.

## The build refuses to de-index your site by accident

One wrong setting here does more damage than anything an AI crawler could do,
so the generator checks the config **before** it writes any files:

- **`lockdown` will not build** without `"confirmLockdown": true`. It writes
  `User-agent: * / Disallow: /`, which asks Googlebot and bingbot to leave too.
  It has to be asked for twice.
- **`block-known-ai` warns** that it includes `bingbot`, and that it includes
  the user-directed agents — the fetches an assistant makes *because a person
  asked it to look at your page*.
- **Naming `Googlebot` in `additionalBlockedAgents` is a hard error.** That is
  Search, not a training crawler. The build stops and points at
  `Google-Extended` instead.
- **`Google-Extended` gets an explanation, not a warning.** It governs training
  and grounding for Google's Gemini models; it is not the Search crawler.

Warnings print, errors stop the build, and nothing is written on an error.

## When someone copies you anyway

[DMCA-NOTICE.template.md](DMCA-NOTICE.template.md) is a fill-in notice written
to the six elements required by 17 U.S.C. § 512(c)(3)(A), with the penalties
for a false notice under § 512(f) stated plainly next to it. Publishing the
policy early is what removes the "we did not know you objected" answer.

## Legal accuracy

This kit protects neither ideas nor a general page layout. It helps document and communicate restrictions around specific original expression, such as original text, images, artwork, video, and human-authored code. Review the legal pages and any complaint before using them.

[LEGAL-FOUNDATION.md](LEGAL-FOUNDATION.md) turns that boundary into a practical U.S.-focused checklist: when copyright, contracts, DMCA notices, trademark, and server security are relevant—and what each cannot do.

## The words behind the badge

[POLICY-LANGUAGE-RESEARCH.md](POLICY-LANGUAGE-RESEARCH.md) records the provider-by-provider research and the exact sentence types TraceMark generates. The key result is deliberately plain: no text can command every AI model to stay away. TraceMark combines a visible rights notice, machine-readable policy clauses, provider-documented crawler rules, and optional server responses without making a false promise.

## Pick two settings: use level and access profile

[USE-LEVELS.md](USE-LEVELS.md) provides four content-use levels. The recommended default is `original-alternative` + `read-only`: AI systems can read, link, and make an original alternative, but are not granted permission to train on or reproduce protected original expression. The access profile determines whether documented crawler requests are technically allowed; the use level states what the owner permits after access.

## Source maintenance

`src/build.mjs` contains only provider identifiers documented by first-party sources. Re-check official provider crawler pages before release. See `provider-sources.md`.

## License and TraceMark name

MIT applies to this repository’s code and templates. [TRADEMARK-POLICY.md](TRADEMARK-POLICY.md) governs use of the TraceMark name and badge: people can use the code, but may use the TraceMark identity only truthfully and without implying endorsement. A website owner remains responsible for their own content and policies.
## Active blocking in Node sites

For an actual response block in a Node/Next/custom server, use the dependency-free guard:

```js
import { applyAiGuard } from './src/server-guard.mjs';

const server = http.createServer((request, response) => {
  if (applyAiGuard(request, response, { blockUserDirectedAgents: false })) return;
  // normal application handling
});
```

This returns HTTP `403` to a request whose `User-Agent` identifies as one of the documented training crawlers. It is stronger than `robots.txt`, but it still cannot prove who is behind a spoofed user-agent or stop copied content already outside the site.

## Access profiles and read-only behavior

Choose one of the profiles in [ACCESS-PROFILES.md](ACCESS-PROFILES.md). The generator uses `read-only` by default: named crawlers can fetch public pages with `GET`, `HEAD`, or `OPTIONS`, but receive `405` for `POST`, `PUT`, `PATCH`, and `DELETE`.

For checkout, account, upload, subscription, or other state-changing endpoints, enforce authentication, authorization, CSRF/anti-automation protection, and server-side validation for **every** caller. Crawler detection is an additional policy layer, not the security boundary.


## AI assistant behavior request

The kit includes [AI-ASSISTANT-GUIDANCE.md](AI-ASSISTANT-GUIDANCE.md). It gives site owners a plain-language boundary—help build an original alternative, not a clone—alongside the provider-specific crawler controls that can actually be configured.



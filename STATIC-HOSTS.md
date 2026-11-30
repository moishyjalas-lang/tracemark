# Static hosts: Cloudflare Pages, Netlify, Vercel, GitHub Pages

The `nginx-ai-block.conf` file and `src/server-guard.mjs` in this kit both need
a server you control. Most small sites do not have one. Cloudflare Pages,
Netlify, Vercel and GitHub Pages serve files, and there is no request handler to
put a guard into.

This page covers what you *can* do on those hosts, and says plainly what you
cannot.

## What works everywhere

| File | Works on | What it does |
|---|---|---|
| `badge.html` | all | the human-facing link in your footer |
| `robots.txt` | all | asks documented training crawlers to stay out |
| `.well-known/ai-use-policy.json` | all | this project's machine-readable policy |
| `.well-known/tdmrep.json` | all | **the EU text-and-data-mining reservation** |
| `tdm-meta.html` | all | the same reservation as `<head>` meta tags |
| `AI-USE-POLICY.md` | all | the human-readable policy page |

Copy them to the root of your published site. **Merge `robots.txt` into your
existing one — do not replace it.** An existing `robots.txt` usually contains
your sitemap line and your own `Disallow` rules, and losing those does more
damage than the AI rules fix.

## Response headers

TDMRep also travels as an HTTP header, and a header beats the well-known file
in the protocol's own order of precedence. Static hosts can set headers without
a server:

### Cloudflare Pages and Netlify

Both read a file called `_headers` at the root of the published output. The
build writes one for you:

```
/*
  tdm-reservation: 1
  tdm-policy: https://example.com/ai-use-policy
```

### Vercel

Vercel ignores `_headers`. Put the same values in `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "tdm-reservation", "value": "1" },
        { "key": "tdm-policy", "value": "https://example.com/ai-use-policy" }
      ]
    }
  ]
}
```

### GitHub Pages

GitHub Pages cannot set custom response headers at all. Use the well-known file
and the `<head>` meta tags from `tdm-meta.html` instead. Both are part of the
protocol, so nothing is lost except the header layer.

## Actual blocking on a static host

Nothing in this kit returns a 403 on these hosts. If you want requests refused
rather than asked politely, the host has to do it.

**Cloudflare** is the one with a free answer. Historically it was a single
toggle: <q>navigate to the Security > Bots section of the Cloudflare dashboard,
and click the toggle labeled AI Scrapers and Crawlers</q>, available on the free
tier.

As of 1 July 2026 that single toggle has been replaced by **three separate
categories — Search, Training and Agent** — which can be managed independently,
free tier included. From **15 September 2026** Cloudflare began setting new
defaults, blocking Training and Agent bots on ad-monetised pages while leaving
Search crawlers allowed.

> **Read this before you touch those toggles.** Cloudflare's own description of
> the change says a multi-purpose crawler — Googlebot being the example, because
> it both indexes for Search and trains — is treated according to **whichever
> rule is strictest**. So blocking Training can catch Googlebot. If search
> traffic matters to your site, change one category at a time and watch Google
> Search Console for a crawl drop afterwards.

**Netlify, Vercel and GitHub Pages** have no equivalent built-in control. The
options are a proxy in front of the site (Cloudflare can sit in front of any of
them), or moving the pages behind a function where `src/server-guard.mjs` can
run.

## What none of this does

- It does not stop anyone who ignores the rules. `robots.txt`, the policy files
  and the TDM reservation are all requests, and a user-agent string can be
  anything the sender types.
- It does not retrieve content that has already been copied.
- It does not decide that copying you was illegal. That is what
  [LEGAL-FOUNDATION.md](LEGAL-FOUNDATION.md) and
  [DMCA-NOTICE.template.md](DMCA-NOTICE.template.md) are for.

What it does do is leave a dated, public, machine-readable record that
permission was withheld — which is the thing you need to have published *before*
the copying, not after.

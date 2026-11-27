# TraceMark policy-language research

Research date: 2026-11-27. This is a maintenance note for the code and templates, not legal advice.

## The important finding

There is **no sentence that makes every AI model refuse to copy a website**. A sentence in a footer, a badge, or an arbitrary JSON file is not a universal AI instruction format. A reliable package combines: (1) clear human-facing permission language, (2) each provider's documented crawler control, and (3) real server-side protection for private or state-changing areas.

The language emitted by this kit does not overclaim. It says what the owner permits, identifies protected original expression, asks an assistant to make an original alternative, and reserves remedies that the law actually provides where applicable.

## Wording used by the generator

| Purpose | Wording | Why it is used |
| --- | --- | --- |
| Permission boundary | "does not grant permission to reproduce, republish, distribute, or create substantially similar copies of this site's protected original materials without written permission, except where applicable law allows." | Clear permission boundary; preserves lawful exceptions instead of claiming absolute control. |
| Assistant request | "When a system is asked to recreate this site, [owner] requests that it help create a genuinely original alternative rather than copying protected materials from this site." | A clear, practical boundary that an assistant or reviewer can honor. It is a request, not a claim of universal technical enforcement. |
| Scope limit | "This policy does not claim ownership of ideas, functional features, general layouts, standard interface controls, colors, or other unprotectable material." | The U.S. Copyright Office says a web page's layout, format, look and feel, functional design elements, and ideas are generally not protected by copyright. |
| Legal consequence | "Unauthorized use may violate applicable copyright, trademark, contract, or other law. We may pursue remedies available under applicable law." | Serious but honest. It avoids invented fines, automatic liability, or an unsupported threat to sue an AI provider. |

## Provider-control matrix

| Provider / system | Documented technical signal | What it controls | Limit to state honestly |
| --- | --- | --- | --- |
| OpenAI | `GPTBot`, `OAI-SearchBot`, `ChatGPT-User` in `robots.txt` | Training, search, and some user-initiated browsing are distinct controls. | OpenAI says user-initiated `ChatGPT-User` actions may not follow `robots.txt`. |
| Anthropic | `ClaudeBot`, `Claude-SearchBot`, `Claude-User` in `robots.txt` | Training, search, and user retrieval are distinct. | A site preference is not a remedy against unrelated copying. |
| Google | `Google-Extended` plus Google Search controls | Google-Extended communicates preferences for Gemini-related use separate from Search. | Search, snippets, and AI features have separate controls; check the current documentation. |
| Apple | `Applebot-Extended` | Preference related to Apple Intelligence training. | It is a provider-specific preference, not a universal block. |
| Amazon | `Amazonbot`, `Amzn-SearchBot`, `Amzn-User` | Training/product, search, and user-requested access are distinct. | Amazon says user-initiated access may not follow all robots directives. |
| Meta | `meta-externalagent`, `meta-externalfetcher` | Provider-specific automated access. | Verify current identifiers before relying on them. |
| Mistral | `MistralAI-Training`, `MistralAI-Index`, `MistralAI-User` | Training, indexing, and user access are separated. | User actions and indexing have different effects from training. |
| Perplexity | `PerplexityBot`, `Perplexity-User` | Search and user-directed retrieval. | Its published crawler is not a foundation-model training control. |
| Microsoft | `bingbot` plus Bing `noindex`/`noarchive` controls | Bing indexing feeds Bing search, Copilot experiences, and grounding results. | Blocking it has a significant search-visibility cost; user-agent checks should be verified. |
| You.com | `YouBot` | Search indexing; its official documentation says it respects `robots.txt`. | It is a search control, not proof that all models avoid copied content. |
| Kagi | `Kagibot` | Search indexing; its official documentation says it respects `robots.txt`. | Blocking it reduces Kagi discovery. |
| Brave | No differentiated crawler user agent | Brave says it follows Googlebot crawlability. | There is no specific Brave token for this kit to block. |
| Cohere | No active named training crawler | Cohere says it does not currently use bots or user agents to crawl/scrape web content for foundation-model training. | Do not invent a block for a bot that is not in use. |
| xAI / Grok and downloaded models such as Gemma | No verified general website-owner opt-out control was found in the reviewed official materials. | None added by assumption. | Do not falsely claim that TraceMark can control all models or local copies. |

## Standards status

RFC 9309 standardizes `robots.txt`, but explicitly says it is **not access authorization**. IETF AI Preferences work is active and includes draft ways to attach usage preferences to content; it is not yet a universal enforcement system. TraceMark emits ordinary, provider-documented `robots.txt` rules and labels its JSON file as a project-specific declaration. It does not present a draft preference as settled law.

## Legal groundwork before a dispute

1. Preserve dated originals, source files, public pages, and server logs.
2. Identify the specific original expression copied; do not rely on a claim to own a general idea or page layout.
3. Get jurisdiction-specific advice before a takedown, demand, or lawsuit.
4. In the United States, consider copyright registration for valuable original works. The Copyright Office says registration rules affect litigation and remedies. A `TM` symbol can be used for a mark in use, but `®` is for a federally registered mark only.

## How TraceMark stays reusable without losing its name

TraceMark uses the MIT License for the code. MIT requires retention of its copyright and permission notice in copies or substantial portions, but it cannot truthfully force every fork to keep the project name. The project instead keeps brand use separate in `TRADEMARK-POLICY.md`: users can reuse the code, while the TraceMark name and badge are available only for truthful, non-confusing use. This follows the ordinary separation between copyright licensing and trademark source identification. It is not a registration claim and should be reviewed by counsel before commercial rollout.

## Primary sources reviewed

- [OpenAI crawler overview](https://developers.openai.com/api/docs/bots)
- [Anthropic crawler controls](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Google AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [Applebot-Extended](https://support.apple.com/en-us/119829)
- [Amazonbot controls](https://developer.amazon.com/docs/amazonbot/amazonbot.html)
- [Meta web crawlers](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers)
- [Mistral crawlers](https://docs.mistral.ai/robots)
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [IETF AI Preferences working group](https://datatracker.ietf.org/wg/aipref/about/)
- [U.S. Copyright Office Circular 66](https://www.copyright.gov/circs/circ66.pdf)
- [USPTO: trademark basics](https://www.uspto.gov/trademarks/basics/what-trademark)

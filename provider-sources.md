# Provider sources

These sources explain the purposes and controls used by the initial registry. Each entry is a provider-level website access control; it is not a claim about every model made by that provider.

- OpenAI: https://developers.openai.com/api/docs/bots
- Anthropic: https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Google: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Apple: https://support.apple.com/en-us/119829
- Amazon: https://developer.amazon.com/docs/amazonbot/amazonbot.html
- Meta: https://developers.facebook.com/docs/sharing/webmasters/web-crawlers
- Mistral: https://docs.mistral.ai/robots
- Perplexity: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Microsoft Bing / Copilot: https://www2.bing.com/webmasters/help/Webmaster-Guidelines-30fba23a
- You.com: https://you.com/docs/youbot
- Kagi: https://kagi.com/bot
- Cohere: https://docs.cohere.com/docs/cohere-web-crawlers
- Brave: https://search.brave.com/help/brave-search-crawler
- Robots protocol: https://www.rfc-editor.org/rfc/rfc9309
- IETF AI Preferences: https://datatracker.ietf.org/doc/charter-ietf-aipref/01/

The shared `__usage_ai-training` preference is deliberately not emitted by default because it remains draft-stage and provider adoption varies.

The `block-known-ai` profile additionally includes documented Bing, You.com, and Kagi search crawlers and documented user-directed agents from Amazon, Mistral, and Perplexity. This may remove a site from search or AI-answer experiences. Cohere's official page currently says it does not use a bot to crawl or scrape for foundation-model training, so TraceMark does not invent a Cohere rule. Brave does not advertise a differentiated crawler user agent, so there is no specific Brave block to emit.

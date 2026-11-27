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
- Robots protocol: https://www.rfc-editor.org/rfc/rfc9309
- IETF AI Preferences: https://datatracker.ietf.org/doc/charter-ietf-aipref/01/

The shared `__usage_ai-training` preference is deliberately not emitted by default because it remains draft-stage and provider adoption varies.

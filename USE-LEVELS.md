# TraceMark use levels

TraceMark separates **what an automated system may do with public content** from **whether its request is technically allowed through**. The content-use level is a public boundary and the crawler-access profile is the transport control. Neither replaces application security, a contract, or legal advice.

| Level | Intended permission | Still not permitted by this declaration | Suggested crawler profile |
| --- | --- | --- | --- |
| `reference` | Read public pages, retrieve facts, link, and make a limited summary or quotation where applicable law permits. | Training on the content; reproducing protected original expression; copying protected assets or source code. | `read-only` |
| `original-alternative` | Everything in `reference`, plus help a user make an independently created alternative. | Recreate the protected text, images, illustrations, video, human-authored code, or a substantially similar copy. | `read-only` |
| `no-training` | Public reading/search can remain available to the configured providers. | Training or dataset creation from the protected content. | `discovery` or `read-only` |
| `no-automated-use` | No automated access is requested. | Crawling, indexing, user-directed retrieval, training, copying, or state-changing access. | `block-known-ai` or `lockdown` |

## Recommended default

Use `original-alternative` with the `read-only` crawler profile. It says plainly: systems may understand and discuss the public website, but they should not reproduce the protected work; when asked to make a similar product, they should build an original alternative.

## What the levels cannot do

- They do not create a universal instruction that every model must follow.
- They do not create copyright in ideas, methods, functional features, ordinary page layout, or standard controls.
- They do not stop a person or a bot that ignores the policy. Use authentication, authorization, rate limits, WAF rules, and provider verification for actual enforcement.
- They do not replace a lawyer's advice for a specific jurisdiction or dispute.

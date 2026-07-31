# Product usage demos

Drop real media here to replace the animated step sequence on product pages:

| File example | Config |
|---|---|
| `gel-kapa-usage.gif` or `.mp4` | In `config/product-demos.ts`, set `media: { type: "gif", src: "/demos/gel-kapa-usage.gif" }` on the gel-kapa demo |
| `zapestnica-usage.mp4` | `media: { type: "video", src: "/demos/zapestnica-usage.mp4", poster: "/demos/zapestnica-poster.jpg" }` |
| `magnetni-pas-usage.gif` | Same pattern for the neck belt demo |

Until files are added, the PDP shows an auto-playing 3-step visual sequence plus a before/after routine comparison.

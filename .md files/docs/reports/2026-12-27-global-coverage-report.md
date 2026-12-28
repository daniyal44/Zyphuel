# Global coverage & sitemap verification — 2026-12-27

Scope: /global/ country guides, feature pages, sub-pages, country blog indexes/posts,
and /blog/ articles + sub-articles.

## Sitemap validation

- Total URLs: 2363 (all unique)
- /global/ URLs: 2296
- /blog/ URLs (including country blog posts): 973
- Missing dist files: 0
- robots.txt references sitemap.xml: yes

Breakdown: 1 hub + 153 country guides + 306 sub-pages + 153 country blog indexes
+ 765 country posts + 918 feature pages = 2296 /global/ URLs.

## Build & version checks

- `npm run build`: exit 0
- `npm run check:version`: OK — 2.6.4.0.0.508 (build 260400508) current across
  visitor-facing content
- Spot checks: France guide, feature page, blog index, post, delivery sub-page,
  main article, and article sub-article all return 200 and contain v508/build.

## Local smoke test (dist served on 127.0.0.1:8099)

| Path | Status | Version |
| --- | --- | --- |
| / | 200 | v508 |
| /global/ | 200 | v508 |
| /global/france/ | 200 | v508 |
| /global/france/features/doorstep-fuel-delivery/ | 200 | v508 |
| /global/france/blog/ | 200 | v508 |
| /global/france/blog/fuel-delivery-france-model/ | 200 | v508 |
| /global/france/delivery/ | 200 | v508 |
| /blog/future-of-fuel-delivery-lahore/ | 200 | v508 |
| /blog/future-of-fuel-delivery-lahore/sub/future-of-fuel-delivery-lahore-faq/ | 200 | v508 |

## Indexing

- Google/Yandex IndexNow endpoints: accepted in the last build.
- api.indexnow.org and the shared Hub: 403 UserForbiddedToAccessSite (site not verified
  with that hub). Mitigation: log in to Bing Webmaster Tools and use
  "Import from Google Search Console".
- Sitemap is regenerated on every build and committed when URLs change.

## Known limitations

- 135 of the 153 countries use generated template content (country name/region aware),
  so editorial depth varies; priority markets can be enriched manually later.
- Pages are explainers, not coverage claims: operations remain in Lahore, Pakistan.
- No local price, tax or regulation claims are made for countries where Zyphuel does not operate.
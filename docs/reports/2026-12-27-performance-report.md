# Zyphuel performance & SEO score — 2026-12-27

Method: Lighthouse 12 (mobile default emulation), one run per URL, against the live
https://zyphuel.netlify.app site. Lab data, not field/CrUX data. Third-party scripts
(AdSense) make runs vary.

## Scores

| URL | Performance | Accessibility | SEO | Best Practices |
| --- | --- | --- | --- | --- |
| / (home) | 43 | 100 | 92 | 79 |
| /blog/future-of-fuel-delivery-lahore/ | 32 | 100 | 100 | 79 |

## Metrics (Lighthouse)

| Metric | Home | Article |
| --- | --- | --- |
| LCP | 4.8 s | 3.5 s |
| FCP | 4.2 s | 3.4 s |
| Speed Index | 7.6 s | 8.7 s |
| TBT | 1,290 ms | 870 ms |
| CLS | 0.001 | 0.80 |
| TTFB | 621 ms | 408 ms |

## What is hurting performance

- Third-party ads are the biggest cost: Google/Doubleclick = ~267 KB, ~894 ms main-thread
  and ~432–445 ms blocking time (AdSense show_ads_impl 177 KB +adsbygoogle 59 KB).
- Home LCP element is the analytics-consent popup text (4,780 ms), with 73% render delay
  (~3.5 s). The popup is effectively the largest painted element.
- Render-blocking CSS: /assets/index-*.css (17 KB) estimated 543 ms.
- Unused JS: AdSense files (~129 KB + ~25 KB wasted). Unused CSS: Font Awesome all.min.css
  (~21 KB, 96% unused).
- Article page CLS 0.80 — layout shifts (ads/consent/sections without reserved space).
- Other flags: robots.txt is invalid, oversized DOM, images not properly sized, font-display
  and forced-reflow insights, document latency.

## Deployment status (important)

The live deployment is stale:

- Live /sitemap.xml has 31 URLs and 0 /global/ URLs.
- /global/, /global/france/ and the new sub-article route return 404.
- The latest commit (6cfba72) builds 2,363 sitemap URLs (2,296 /global/) in dist, but Netlify
  has not picked it up (or the site is pointing at an older deploy).

So the scores above are for the currently deployed build, not the latest 153-country build.

## Priority fixes

1. Deploy the latest build; verify /sitemap.xml has 2,363 URLs and /global/ returns 200.
2. Fix robots.txt (valid syntax/sitemap reference).
3. Stop the consent popup from being the LCP element: render it after interaction or
   reserve fixed space; do not let it paint first.
4. Defer/limit AdSense: load after idle/interaction, or remove auto ads; this is the
   largest TBT contributor.
5. Inline critical CSS / reduce render-blocking CSS; preload fonts; font-display: swap.
6. Reserve width/height for images and ad slots; lazy-load below-the-fold; serve AVIF/WebP.
7. Reduce DOM size and unused JS/CSS (Font Awesome, AdSense).
8. Re-run Lighthouse and target Performance 60+; CLS under 0.1 on article pages.

## Caveats

Single lab run each; mobile emulation; network/ads vary. Scores are a snapshot, not a
guarantee of field performance.
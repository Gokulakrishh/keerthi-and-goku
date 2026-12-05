# Gokulakrishnan & Kiruthika — original wedding invitation

Independent hosting of the couple's original published Canva invitation, prepared for **gokuwedskeerthi.com**.

## What is preserved

The published export supplies the original layout, typography, responsive rules, photographs, illustrations, videos, and animation code. The wax-seal entrance opens the second page locally. No new layout or substitute invitation wording has been introduced.

The export's base URL and entrance link are changed for this domain. All 444 published assets and dependencies are stored in `_assets/`, including fonts, image variants, runtime chunks, animation videos, and HLS playlists. Guests do not navigate to the original Canva hostname. There is no Canva iframe or redirect.

The earlier original-PDF artwork remains in `assets/original/` as a local design reference/fallback resource; the live export uses `_assets/`. The source PDF and downloaded source responses are excluded from Git. The sample music from the first custom preview is not injected into this export.

## Checks

The `Check original invitation` GitHub Actions workflow runs Chromium at phone and desktop sizes, opens the envelope, scrolls through both event sections, checks images and asset responses, checks horizontal overflow, and saves screenshots and a browser report. Review the workflow result before treating browser checks as passed.

## Local development

Run `python3 -m http.server 4173`, then open `http://localhost:4173`. No build step is required. `/page-2/` contains the same exported application shell for direct navigation.

`scripts/prepare-export.py` reconstructs the hosted files from `.review/canva-source.html` if the original response is present. Generated export files should otherwise be treated as a snapshot; future design updates should come from the couple's original design.

## Custom domain

Hosting: GitHub Pages, `main`, root directory. Domain: `gokuwedskeerthi.com`.

Cloudflare DNS (TTL Auto; DNS only / grey cloud):

| Type | Name | Target |
| --- | --- | --- |
| CNAME | @ | gokulakrishh.github.io |
| CNAME | www | gokulakrishh.github.io |

Cloudflare flattens the apex CNAME. Replace conflicting web records at `@` and `www`, and disable any redirect rule that forwards this domain to Canva. Keep unrelated email and verification records. Once DNS validates and GitHub's certificate is issued, enable Enforce HTTPS in repository Settings → Pages.

The preview asks search engines not to index it. The website and repository are public.

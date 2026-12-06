# Gokulakrishnan & Kiruthika — original wedding invitation

Independent hosting of the couple's original published Canva invitation, prepared for **gokuwedskeerthi.com**.

## What is preserved

The published export supplies the original layout, typography, responsive rules, photographs, illustrations, videos, and animation code. The wax-seal entrance opens the second page locally. The venue names link directly to their Google Maps locations, and “Mangalya Elite Wedding Events” is updated to “Mangalya Heritage Venue.”

The export's base URL and entrance link are changed for this domain. The published assets and dependencies are stored in `_assets/`, including fonts, image variants, runtime chunks, animation videos, and HLS playlists. Guests do not navigate to the original Canva hostname. There is no Canva iframe or redirect.

The earlier original-PDF artwork remains in `assets/original/` as a local design reference; the live export uses `_assets/`. The supplied theme music is included and begins on the reveal interaction. The source PDF and downloaded source responses are excluded from Git.

## Checks

The `Check original invitation` GitHub Actions workflow runs Chromium at phone and desktop sizes, opens the envelope, scrolls through both event sections, checks images and asset responses, checks horizontal overflow, and saves screenshots and a browser report. Review the workflow result before treating browser checks as passed.

## Local development

Run `python3 -m http.server 4173`, then open `http://localhost:4173`. No build step is required. `/page-2/` contains the same exported application shell for direct navigation.

`scripts/prepare-export.py` reconstructs the hosted files from `.review/canva-source.html` if the original response is present. Generated export files should otherwise be treated as a snapshot; future design updates should come from the couple's original design.

## Cloudflare hosting (selected deployment)

Build the upload file with `python3 scripts/package-cloudflare.py`. The ZIP at `dist/gokuwedskeerthi-cloudflare.zip` contains only the static website, without the source PDF, Git history, review files, or test tools. It has fewer than 1,000 files and each asset is under 25 MiB, within Cloudflare Pages dashboard upload limits.

1. Open Cloudflare → Workers & Pages → Create application → Pages → Drag and drop your files (the dashboard may label this “Upload assets”).
2. Name the project `gokuwedskeerthi`, upload the ZIP, and select Deploy site.
3. Open the project → Custom domains → Set up a custom domain.
4. Enter `gokuwedskeerthi.com` and follow the prompts. Because the domain is already in this Cloudflare account, Cloudflare can create its DNS record automatically.
5. Wait for the domain and HTTPS certificate to show Active, then open the HTTPS address on a phone.

Use the Pages **Custom domains** flow; simply adding a DNS record is insufficient. Disable any existing redirect rule that forwards the domain to Canva. Keep unrelated email and verification records.

Cloudflare account access is not available in this workspace, so the upload and custom domain activation must be completed in the owner's dashboard. The domain has not been verified live.

References: [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) and [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

GitHub holds the source and runs browser checks. The older GitHub Pages configuration is not required for Cloudflare hosting. No DNS records need to point to GitHub for this deployment.

The preview asks search engines not to index it. The website and repository are public.

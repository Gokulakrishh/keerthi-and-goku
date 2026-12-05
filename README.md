# Gokulakrishnan & Kiruthika — the original invitation

Independent hosting of the supplied Canva invitation at **gokuwedskeerthi.com**.

## Design fidelity

The visible invitation uses high-resolution rendered artwork from pages 1 and 2 of the user's `invi.pdf`. It preserves the exact typography, wording, layout, colours, photos, peacock feathers, and venue illustrations. Five contiguous image sections keep the original scrolling composition and allow progressive loading. Unused template pages 3 and 4 are excluded.

This replaces the previous redesigned preview. It is an image-based reproduction, not an editable Canva import. A PDF does not contain Canva's animation timing, so the opening transition is recreated; individual Canva effects are not reproduced. The optional instrumental music is an original synthesized sample, not the original soundtrack.

The page has no Canva runtime dependency, iframe, external assets, or redirects to Canva. Cancelling Canva does not affect this independently hosted copy. Artwork is kept at its original aspect ratio; map links overlay the two venue details. Expandable HTML event details provide readable, selectable text and accessible directions. The invitation and map links work without JavaScript.

## Local development

Run `python3 -m http.server 4173`, then open `http://localhost:4173`. No packages or build step are needed. `invi.pdf` and `.review/` stay local and are ignored by Git.

## Custom domain

Hosting: GitHub Pages, `main`, root directory. Domain: `gokuwedskeerthi.com`.

Cloudflare DNS (TTL Auto; DNS only / grey cloud):

| Type | Name | Target |
| --- | --- | --- |
| CNAME | @ | gokulakrishh.github.io |
| CNAME | www | gokulakrishh.github.io |

Cloudflare flattens the apex CNAME. Replace conflicting web records at `@` and `www`, and disable any redirect rule that forwards this domain to Canva. Keep unrelated email and verification records. Once DNS validates and GitHub's certificate is issued, enable Enforce HTTPS in repository Settings → Pages.

The preview remains `noindex, nofollow` until the couple decides it is ready for public search indexing. The repository and website themselves are public.

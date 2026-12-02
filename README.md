# keerthi-and-goku
Gokulakrishnan & Kiruthika — wedding invitation preview, adapted from the supplied Canva PDF.

Preview: https://gokulakrishh.github.io/keerthi-and-goku/

## Content

The teal and gold palette, photos, peacock feathers, illustrations, names, dates, venue addresses, and invitation wording come from `invi.pdf`. Only the actual invitation content is used; unused template pages are excluded. The source PDF stays local and is ignored by Git.

The wedding time is preserved as printed (`8:30–10:00`); the source does not specify AM/PM. The reception is `6:30 pm onwards`. Map buttons search the exact venue names and addresses.

The optional music is an original synthesized instrumental sample. Replace it with the couple's selected music later. No autoplay: guests opt in or press the music control. Music pauses when the tab is hidden.

## Development

Run `python3 -m http.server 4173` and visit `http://localhost:4173`. No build tools or dependencies are required. The invitation works without JavaScript; the envelope and music are progressive enhancements.

## Hosting

GitHub Pages serves the root of `main`. The preview asks search engines not to index it; the site and repository are public. A custom domain can be connected later.

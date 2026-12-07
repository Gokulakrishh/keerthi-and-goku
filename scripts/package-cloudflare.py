"""Build a ZIP containing only the static website for Cloudflare Pages upload."""
import re
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
entries = ["index.html", "page-2/index.html", "styles.css", "invitation.js"]
files = [root / name for name in entries]
references = set(re.findall(r"/_assets/[\w./-]+", "".join(p.read_text() for p in files)))
files.extend(root / path.lstrip("/") for path in sorted(references))
assert len(files) < 1000, "Cloudflare dashboard upload file limit exceeded"
assert all(p.stat().st_size < 25 * 1024 * 1024 for p in files), "Asset exceeds 25 MiB"
output = root / "dist/gokuwedskeerthi-cloudflare.zip"
output.parent.mkdir(exist_ok=True)
with ZipFile(output, "w", ZIP_DEFLATED) as archive:
    for path in files:
        archive.write(path, path.relative_to(root))
    archive.writestr("_headers", "/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n")
print(f"Created {output} ({output.stat().st_size / 1024 / 1024:.1f} MiB; {len(files) + 1} files)")

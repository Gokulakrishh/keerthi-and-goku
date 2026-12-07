"""Package the original invitation and all its locally hosted runtime chunks."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
output = root / 'dist/gokuwedskeerthi-cloudflare.zip'
output.parent.mkdir(exist_ok=True)
entries = ['index.html', 'page-2/index.html', 'guest.js', 'artwork.html']
with ZipFile(output, 'w', ZIP_DEFLATED) as archive:
    for name in entries:
        archive.write(root / name, name)
    for asset in sorted((root / '_assets').rglob('*')):
        if asset.is_file() and not asset.name.startswith('.'):
            archive.write(asset, asset.relative_to(root))
print(output)

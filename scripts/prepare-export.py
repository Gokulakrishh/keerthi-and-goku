"""Prepare the owner's published Canva export for independent static hosting.
The original response is kept in .review/ and is not committed.
"""
from pathlib import Path
import re
source=Path('.review/canva-source.html').read_text()
old='https://owl-4pf52t.my.canva.site/you-are-invited'
source=source.replace('<base href="/you-are-invited/">','<base href="/">')
source=source.replace(old+'/page-2','/page-2/')
source=source.replace(old+'/_assets/','https://gokuwedskeerthi.com/_assets/')
source=source.replace('<head>','<head><meta name="robots" content="noindex, nofollow"><link rel="canonical" href="https://gokuwedskeerthi.com/">',1)
# Keep both URLs used by the exported router available on static hosting.
Path('index.html').write_text(source)
Path('page-2').mkdir(exist_ok=True)
Path('page-2/index.html').write_text(source.replace('href="https://gokuwedskeerthi.com/"','href="https://gokuwedskeerthi.com/page-2/"'))
assert old not in source
print('Prepared original export at / and /page-2/.')

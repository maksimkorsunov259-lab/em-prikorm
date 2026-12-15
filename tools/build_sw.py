from pathlib import Path
import hashlib,json
p=Path(__file__).resolve().parents[1]
# Cache only published artwork. Keep the original PNG files available at their old URLs.
assets = [
    'assets/author.webp',
    'assets/choking-ru.pdf',
    'assets/family-180.png',
    'assets/family-192.png',
    'assets/family-512.png',
    'assets/family-maskable-512.png',
    'assets/image-9bfbd99af1d3.png',
]
files=['app-qr.svg','index.html','styles.css','app.css','family-ui.css','family-header.css','family-header.js','family-author.css','family-controls.css','family-calendar.css','family-calendar.js','family-about.js','family-data.js','update-check.js','family-patients.css','family-patients.js','catalog.js','clinical-rules.js','model.js','storage.js','app.js','runtime.js','manifest.webmanifest'] + assets
build=hashlib.sha256(b''.join((p/f).read_bytes() for f in files)).hexdigest()[:12]
s=(p/'sw.js').read_text()
import re
s=re.sub(r"const CACHE=PREFIX\+'[^']+';","const CACHE=PREFIX+'"+build+"';",s);s=re.sub(r'const FILES=\[.*?\];','const FILES='+json.dumps(['./'+f for f in files])+';',s)
(p/'sw.js').write_text(s)
print('SW build',build,len(files),'resources')

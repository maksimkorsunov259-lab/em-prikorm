from pathlib import Path
import hashlib,json
p=Path(__file__).resolve().parents[1]
files=['app-qr.svg','index.html','styles.css','app.css','family-ui.css','family-header.css','family-header.js','family-author.css','family-controls.css','family-calendar.css','family-calendar.js','family-about.js','family-data.js','update-check.js','family-patients.css','family-patients.js','catalog.js','clinical-rules.js','clinical-rules-v1.1.json','model.js','storage.js','app.js','runtime.js','manifest.webmanifest']+sorted(str(f.relative_to(p)) for f in (p/'assets').glob('*') if not f.name.startswith('icon-') and f.name!='icon.svg')
build=hashlib.sha256(b''.join((p/f).read_bytes() for f in files)).hexdigest()[:12]
s=(p/'sw.js').read_text()
import re
s=re.sub(r"const CACHE=PREFIX\+'[^']+';","const CACHE=PREFIX+'"+build+"';",s);s=re.sub(r'const FILES=\[.*?\];','const FILES='+json.dumps(['./'+f for f in files])+';',s)
(p/'sw.js').write_text(s)
print('SW build',build,len(files),'resources')

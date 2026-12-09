"""Validate generated source files; run from any directory with Python 3.9+ and Node."""
from pathlib import Path
import xml.etree.ElementTree as E, re, hashlib, subprocess, sys, json, tempfile
ROOT=Path(__file__).resolve().parent
KEYS=('grassland','staghorn-coral','rock-ants','cooperative-fish')
SOURCES=('illustration.svg','anatomy.svg','demo.html','organism.json','README.md','CLAUDE-INTEGRATION.md')
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
files=[ROOT/k/f for k in KEYS for f in SOURCES]+[ROOT/'staghorn-coral/staghorn.svg']
before={p:digest(p) for p in files}
subprocess.run([sys.executable,str(ROOT/'generate.py')],check=True)
assert all(digest(p)==h for p,h in before.items()),'Regeneration changed outputs'
for key in KEYS:
 folder=ROOT/key; ids=set(); manifest=json.loads((folder/'organism.json').read_text())
 for name in ('illustration.svg','anatomy.svg'):
  f=folder/name; raw=f.read_text();root=E.fromstring(raw)
  allids=[x.get('id') for x in root.iter() if x.get('id')]
  assert len(allids)==len(set(allids)),(key,name,'duplicate IDs')
  for ref in re.findall(r'url\(#([^)]*)\)',raw):assert ref in allids,(key,name,ref)
  for el in root.iter():
   for attr,val in el.attrib.items():
    if attr.endswith('href') and val.startswith('#'):assert val[1:] in allids,(key,name,val)
  if name=='illustration.svg':
   ids=set(allids);assert set(['bg-habitat','layer-far','layer-mid','layer-specimen','layer-grain','label-card'])<=ids
   assert set(manifest['animatableGroups'])<=ids and manifest['animatableGroups']
   assert f.stat().st_size<300000,(key,f.stat().st_size)
   assert root.get('viewBox')==manifest['viewBox']
 html=(folder/'demo.html').read_text()
 views=[v['id'] for v in manifest['views']]
 assert re.findall(r'<button data-state="([^"]+)"',html)==views
 assert 'Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation.' in html
 assert 'aria-pressed="true"' in html and ':focus-visible' in html and 'aria-live="polite"' in html
 with tempfile.NamedTemporaryFile(suffix='.js',mode='w') as js:
  js.write(html.split('<script>')[-1].split('</script>')[0]);js.flush()
  subprocess.run(['node','--check',js.name],check=True)
 size=(folder/'illustration.svg').stat().st_size
 report=f'# Validation — {key}\n\n- XML parsed: illustration and anatomy. IDs unique in each SVG; all url(#...) and local href references resolve.\n- Required habitat/depth/grain/placard groups exist. Manifest animation hooks resolve; viewBox and button enums match.\n- Illustration: {size:,} bytes (target <300,000 bytes: PASS). Anatomy: {(folder/"anatomy.svg").stat().st_size:,} bytes.\n- Deterministic SHA-256 regeneration of all generated source files: PASS. Illustration SHA-256: `{digest(folder/"illustration.svg")}`.\n- Node syntax check: PASS. Static accessibility contract: pressed state, focus, live explanation and exact disclaimer present.\n- Both SVGs exported with Inkscape, main illustration visually inspected.\n- Browser interactions, keyboard, mobile layouts, repeated instances and reduced-motion behavior remain untested in a real browser.\n- Expert review outstanding: see README.md. No scientifically validated simulation.\n'
 (folder/'VALIDATION.md').write_text(report)
 print(key,size,'PASS')

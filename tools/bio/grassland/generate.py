from pathlib import Path
import random, math, json, html, shutil
base=Path('Nexus_Biological_Illustration_Library')
# Shared generator copied verbatim into each kit; CLI selects kit by folder name.
source=Path(__file__).read_text()
def g(id,body,cls='',transform=''):
 return f'<g id="{id}" class="{cls}" transform="{transform}">{body}</g>'
def path(d,fill='none',stroke='none',w=1,extra=''):
 return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def ellipse(x,y,rx,ry,fill,extra=''):
 return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" {extra}/>'
def circle(x,y,r,fill,extra=''): return ellipse(x,y,r,r,fill,extra)
def txt(x,y,t,size=15,fill='#f5e8cc'):
 return f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{size}" fill="{fill}">{html.escape(t)}</text>'
def svg(body,title,defs='',view='0 0 940 600'):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" role="img" aria-label="{html.escape(title)}"><title>{html.escape(title)}</title><defs>{defs}</defs>{body}</svg>'
def grad(id,a,b,c):
 return f'<linearGradient id="{id}" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="{a}"/><stop offset=".45" stop-color="{b}"/><stop offset="1" stop-color="{c}"/></linearGradient>'
def stone(x,y,w,h,r):
 points=[(x+math.cos(i*math.tau/9)*w*random.uniform(.8,1.1),y+math.sin(i*math.tau/9)*h*random.uniform(.8,1.1)) for i in range(9)]
 d='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in points)+'Z'
 return path(d,'url(#'+r+')','#645c53',1)+path(f'M{x-w*.7} {y-h*.3} Q{x} {y-h*.9} {x+w*.65} {y-h*.25}','none','#b7ad91',1.6)
def grass():
 random.seed(41)
 defs=grad('grass-soil','#b88659','#79553d','#422e28')+grad('grass-sky','#173e43','#386c65','#789287')
 body='<rect width="940" height="600" rx="18" fill="url(#grass-sky)"/>'+path('M0 249 Q155 220 310 245 T620 244 T940 249 V600 H0Z','url(#grass-soil)')
 for k in range(4):
  y=290+k*80;body+=path(f'M0 {y} Q240 {y-20} 470 {y+3} T940 {y-7}','none','#d4a879',1, 'opacity=".34"')
 for i in range(850):
  x=random.randrange(10,930);y=random.randrange(258,590)
  body+=ellipse(x,y,random.uniform(.4,2.2),random.uniform(.4,1.2),random.choice(['#d0a36c','#3b2927','#b48c60']), 'opacity=".36"')
 def plant(x,kind,i):
  roots=''; leaves=''; seeds=''
  colors=['#a5b779','#738f58','#c1c68b'] if kind=='bunch' else ['#83ac8b','#4e856e','#c0cdb0']
  for j in range(24):
   end=x+random.uniform(-66,66);dep=random.uniform(45,225); mid=x+random.uniform(-37,37)
   roots+=path(f'M{x+random.uniform(-11,11):.1f} 249 Q{mid:.1f} {250+dep*.48:.1f} {end:.1f} {250+dep:.1f}','none','#dec293',random.uniform(.6,1.4),'opacity=".68"')
   if j%3==0:roots+=path(f'M{mid:.1f} {250+dep*.48:.1f} q-18 15 -26 34','none','#c7aa83',.7)
  for j in range(22):
   dx=random.uniform(-78,78);h=random.uniform(45,150);cx=x+dx*.65
   leaves+=path(f'M{x+random.uniform(-6,6):.1f} 250 Q{cx:.1f} {250-h*.5:.1f} {x+dx:.1f} {250-h:.1f} Q{cx+random.uniform(-9,9):.1f} {250-h*.42:.1f} {x+random.uniform(-4,4):.1f} 250Z',random.choice(colors))
  for j in range(4):
   dx=random.uniform(-34,34);h=random.uniform(120,205);xx=x+dx;yy=250-h
   seeds+=path(f'M{x} 250 Q{x+dx*.3} 165 {xx:.1f} {yy:.1f}','none','#c7b477',2)
   for k in range(8):
    sy=yy+k*5
    seeds+=ellipse(round(xx+(-1)**k*4,1),round(sy,1),2.1,5,'#e3cb91',f'transform="rotate({(-1)**k*32} {xx+(-1)**k*4:.1f} {sy:.1f})"')
  return g(f'grass-{kind}-{i}',g(f'grass-roots-{i}',roots,'roots')+g(f'grass-shoots-{i}',leaves+seeds,'shoots'),f'plant {kind}')
 rh=''
 for x in (390,575):
  rh+=path(f'M{x} 265 Q{x+55} 315 {x+165} 290','none','#e3bb75',5)
  for j in range(1,5):
   xx=x+j*29; yy=286+math.sin(j/5*math.pi)*13
   rh+=ellipse(xx,yy,4,5,'#b3864f')
   rh+=path(f'M{xx} {yy} q-17 28 -10 71','none','#e3c69a',1.3)
 body+=g('grass-rhizomes',rh,'rhizomes')
 for i,x in enumerate([95,225,390,575,760,870]):body+=plant(x,'bunch' if i<2 else 'spread',i)
 return svg(body,'Grassland cross section: bunch grasses and rhizomatous grasses',defs), svg(path('M30 100 H570 V310 H30Z','#76543d')+path('M140 100 q-20 90 -60 165 M140 100 q40 90 85 170 M140 100 q5 120 -12 190','none','#e3c79a',3)+path('M330 100 Q350 175 530 145','none','#e0ba75',8)+path('M330 100 Q300 55 285 30 M330 100 Q350 50 390 25 M530 145 V75','none','#87b07b',5)+txt(45,330,'Fibrous roots')+txt(325,330,'Horizontal underground rhizome')+txt(25,355,'Schematic · not to scale',12),'Grass root and rhizome comparison',view='0 0 600 370')
def ant_sprite():
 d=''
 for side in [-1,1]:
  for x,ex,ey in [(-13,-42,28),(0,-7,39),(12,40,30)]:
   d+=path(f'M{x} 0 L{x+side*0+(-12 if x<0 else 12)} {side*18} L{ex} {side*ey} L{ex+7} {side*(ey+7)}','none','#a56d44',2.6)
  d+=path(f'M-34 {side*5} L-53 {side*16} L-64 {side*9}','none','#a56d44',2.1)
 d+=ellipse(27,0,22,14,'url(#ant-body)')+ellipse(8,0,5,5,'#b68553')+ellipse(1,0,4,4,'#855132')+ellipse(-10,0,13,8,'url(#ant-body)')+ellipse(-29,0,12,10,'url(#ant-body)')+circle(-33,-6,2.4,'#30231f')+circle(-33,6,2.4,'#30231f')
 d+=path('M-39 -4 l-7 -4 M-39 4 l-7 4','none','#c99f72',2)
 return d
def ants():
 random.seed(12);defs=grad('ant-stone','#a8a18a','#736f61','#4d4b43')+grad('ant-body','#e4bb7e','#b77e4d','#77452f')
 body='<rect width="940" height="600" rx="18" fill="#263f3d"/>'+path('M0 0 H940 V142 Q800 155 690 110 T440 155 T210 128 T0 160Z','url(#ant-stone)')+path('M0 600 H940 V495 Q790 465 680 505 T440 470 T215 520 T0 490Z','url(#ant-stone)')
 for i in range(65):
  x=random.uniform(0,940);y=random.choice([random.uniform(5,105),random.uniform(510,590)])
  body+=stone(x,y,random.uniform(14,67),random.uniform(8,27),'ant-stone')
 body+=path('M83 162 Q45 300 115 448 Q310 510 510 450 T870 435 Q926 280 855 150 Q680 100 470 160 T83 162Z','#594b39','#b2a58a',2)
 for i in range(650):
  body+=circle(random.uniform(100,840),random.uniform(175,435),random.uniform(.5,2.2),'#bea781','opacity=".18"')
 brood=''
 for i in range(23):
  x=260+random.uniform(-58,58);y=285+random.uniform(-43,43)
  brood+=ellipse(round(x,1),round(y,1),random.uniform(3,7),random.uniform(6,11),'#eadcc0',f'transform="rotate({random.randrange(180)} {x} {y})" stroke="#b9a38a" stroke-width=".7"')
 body+=g('ant-brood',brood,'brood')
 stations=[(155,250,38,'care'),(350,320,-30,'care'),(275,385,95,'care'),(480,215,12,'reserve'),(525,360,185,'reserve'),(625,270,220,'active'),(730,203,-45,'active'),(755,400,130,'active'),(405,420,-15,'reserve')]
 for i,(x,y,a,role) in enumerate(stations):
  body+=g(f'ant-worker-{i}',g(f'ant-sprite-{i}',ant_sprite(),'sprite'),f'worker {role}',f'translate({x} {y}) rotate({a}) scale(.8)')
 # marked destination without implying actual trajectory
 body+=g('ant-demand',ellipse(260,285,85,65,'none','opacity="0" stroke="#e6c88d" stroke-width="3" stroke-dasharray="6 5"'),'demand')
 inset=svg(g('anatomy-ant',ant_sprite(),transform='translate(275 145) scale(3)')+path('M187 113 L110 55 M250 113 L240 38 M354 118 L450 55','none','#c9b38b',1.5)+txt(38,39,'Head')+txt(205,28,'Mesosoma')+txt(449,39,'Gaster')+txt(32,310,'Six legs · elbowed antennae · two waist nodes',14)+txt(32,335,'Worker schematic · not to scale',12),'Rock ant worker anatomy',defs,view='0 0 600 350')
 return svg(body,'Rock crevice nest with workers and brood',defs),inset
def fish_sprite():
 # fish faces right; body, long dorsal/anal fins, forked tail, facial bars
 d=path('M-58 -3 Q-83 -27 -105 -49 Q-97 -12 -86 0 Q-98 15 -105 49 Q-79 27 -55 9Z','url(#fish-fin)','#c8d5c1',1.4)
 d+=path('M-55 -17 Q-30 -39 34 -31 L43 -18 Q-7 -15 -55 -17Z','url(#fish-fin)','#c8d5c1',1.2)
 d+=path('M-52 16 Q-25 39 24 23 L36 15Z','url(#fish-fin)','#c8d5c1',1.1)
 d+=path('M-64 0 Q-45 -23 -10 -25 Q28 -28 60 -5 Q68 0 60 7 Q27 29 -10 25 Q-45 23 -64 0Z','url(#fish-body)','#748679',1)
 for j in range(9):
  for k in range(4):
   x=-44+j*9;y=-14+k*9
   if (x/51)**2+(y/24)**2<.9:d+=path(f'M{x} {y-3} q7 3 0 6','none','#e0dec0',.65,'opacity=".5"')
 d+=path('M36 -17 Q30 -3 36 11 M45 -11 Q42 -2 47 7','none','#334a47',3.7)
 d+=circle(49,-7,5,'#d4b778')+circle(50,-7,2.8,'#172a29')+circle(51,-8,1,'#fff1c9')
 d+=path('M62 0 L57 1','none','#43514b',1.6)
 d+=path('M17 5 Q-3 10 -15 26 Q7 23 22 10Z','#c4bda2','#899589',.8,'opacity=".86"')
 return d
def fish():
 random.seed(31)
 defs=grad('fish-water','#173d48','#37666b','#678b82')+grad('fish-body','#b9c1a9','#d9d5b5','#7e988e')+grad('fish-fin','#6c9b9a','#a5c3bb','#4c777d')+grad('fish-rock','#b1aa91','#777c6b','#4a5550')
 body='<rect width="940" height="600" rx="18" fill="url(#fish-water)"/>'
 for i in range(18):
  body+=path(f'M{random.randrange(940)} 0 L{random.randrange(940)} 440','none','#c6dfd2',random.uniform(1,4),'opacity=".05"')
 body+=path('M0 455 Q230 425 470 484 T940 451 V600 H0Z','#aca385')
 for i in range(400):body+=circle(random.randrange(940),random.randrange(490,600),random.uniform(.4,1.8),'#e3d2ad','opacity=".4"')
 for x,y,w,h in [(75,445,90,75),(165,390,100,93),(275,450,130,70),(530,475,140,80),(710,445,120,105),(850,400,135,105)]:
  body+=stone(x,y,w,h,'fish-rock')
 body+=path('M100 478 Q140 350 246 368 Q324 391 339 478Z','#333e3a','#a29b80',3)
 body+=path('M97 456 Q130 341 215 339 Q292 342 345 432 Q296 395 245 396 Q150 385 97 456Z','url(#fish-rock)','#6e7668',2)
 brood=''
 for i in range(13):brood+=ellipse(178+i%5*11,437+i//5*10,3,5,'#dcc5a0')
 body+=g('fish-brood',brood,'brood')
 stations=[(420,210,1.24,1,'breeder'),(670,320,1.1,-1,'breeder'),(295,415,.63,-1,'care'),(485,440,.7,1,'maintain'),(805,230,.75,1,'defend'),(190,195,.55,-1,'helper')]
 for i,(x,y,s,flip,role) in enumerate(stations):body+=g(f'fish-{i}',g(f'fish-sprite-{i}',fish_sprite(),'sprite'),f'fish {role}',f'translate({x} {y}) scale({s*flip} {s})')
 inset=svg(g('fish-anatomy',fish_sprite(),transform='translate(318 155) scale(2.5)')+path('M315 76 L315 40 M436 120 L490 70 M86 98 L38 63','none','#c9b38b',1.5)+txt(270,28,'Dorsal fin')+txt(425,55,'Facial markings',13)+txt(15,50,'Lyre-like tail')+txt(30,310,'Stylized lateral profile · not to scale',13),'Cooperative cichlid anatomy',defs,view='0 0 600 350')
 return svg(body,'Rocky lake habitat with cooperative cichlid group and breeding shelter',defs),inset
DATA={
'grassland':dict(title='Different forms. Shared functions.',species='Grassland · illustrative bunchgrass and rhizomatous grass forms',strategy='Functional redundancy and response diversity',fn=grass,states=[('normal','Living community','Different grass forms can contribute to overlapping functions, such as ground cover and biomass production.'),('stress','Uneven disturbance','One authored group of shoots is faded. This is an illustrative differential response, not a modeled drought outcome.'),('roots','Explore belowground','Root and rhizome structures are emphasized. Rhizomes are underground stems, distinct from roots.')],css='.stage[data-state=stress] .bunch .shoots{opacity:.24}.stage[data-state=roots] .shoots{opacity:.32}.stage[data-state=roots] .rhizomes{filter:brightness(1.5)}',refs=[('Species asynchrony and response diversity determine multifunctional stability of natural grasslands','https://doi.org/10.1111/1365-2745.13151'),('Species richness effects on grassland recovery from drought depend on community productivity','https://doi.org/10.1111/ele.12848'),('Biodiversity–stability relationships strengthen over time','https://www.nature.com/articles/s41467-022-35189-2')],limit='Growth forms are schematic, not named species or a measured plant community. Functional redundancy is overlap in contributions, whereas response diversity is variation in responses among contributors. Diversity does not guarantee drought resistance or recovery.',question='How might different contributors support the same critical function in different ways?'),
'rock-ants':dict(title='Work shifts. The colony adapts.',species='Rock ants · Temnothorax rugatulus (reference species)',strategy='Distributed responsibilities and flexible task allocation',fn=ants,states=[('normal','Observe colony','Workers and brood are shown in a generalized rock-crevice nest; roles are illustrative.'),('demand','Brood-care demand','The brood area and a subset of nearby workers are emphasized. Studies show that task demand can change worker effort and recruitment.'),('reserve','Explore reserve workers','Previously less-active workers are highlighted as a possible reserve pool. Not every worker switches tasks, and responses depend on the task.')],css='.demand{opacity:0}.stage[data-state=demand] .demand{opacity:1}.stage[data-state=demand] .demand ellipse{opacity:1}.stage[data-state=demand] .worker:not(.care){opacity:.42}.stage[data-state=reserve] .worker:not(.reserve){opacity:.36}.stage[data-state=reserve] .reserve{filter:brightness(1.35)}',refs=[('Who needs lazy workers? Inactive workers act as a reserve labor force','https://doi.org/10.1371/journal.pone.0184074'),('Dynamic task allocation: how and why do social insect workers take on new tasks?','https://www.sciencedirect.com/science/article/pii/S0003347219303136')],limit='Worker paths and roles are authored illustrations, not observed tracks, recruitment rules or timing. The reserve pool is task-dependent; not a claim of universal interchangeability or equal participation. Worker anatomy and nest scale are stylized.',question='How might a team make capacity available when the demands of a task change?'),
'cooperative-fish':dict(title='Care extends beyond the pair.',species='Cooperative cichlid · Neolamprologus pulcher (provisional reference species)',strategy='Shared responsibilities and cooperative breeding',fn=fish,states=[('normal','Observe group','A breeding pair and smaller group members occupy a rocky habitat near a breeding shelter.'),('care','Brood care','A smaller helper near the shelter is emphasized. Helpers can contribute to care of eggs and larvae.'),('territory','Territory tasks','Illustrative maintenance and defense participants are emphasized. Helpers can also help maintain and defend territory.')],css='.stage[data-state=care] .fish:not(.care){opacity:.36}.stage[data-state=care] .brood{filter:brightness(1.4)}.stage[data-state=territory] .fish:not(.maintain):not(.defend){opacity:.36}',refs=[('Experimental evidence for helper effects in a cooperatively breeding cichlid','https://doi.org/10.1093/beheco/ari042'),('The early social environment affects social competence in a cooperative breeder','https://pmc.ncbi.nlm.nih.gov/articles/PMC3328768/'),('Divergence of developmental trajectories in a cooperative breeder','https://pmc.ncbi.nlm.nih.gov/articles/PMC5676887/')],limit='Confirm the reference species against the website case study before publication. Fish roles, sizes, markings, positions and group composition are schematic. Cooperation includes social hierarchy and costs; it does not establish equal or interchangeable responsibilities. No compensation or fry survival is predicted.',question='How might responsibility for a shared outcome extend beyond the primary role holders?')}
def build(folder,key):
 d=DATA[key]; folder.mkdir(exist_ok=True,parents=True); artwork,anatomy=d['fn']()
 (folder/'illustration.svg').write_text(artwork);(folder/'anatomy.svg').write_text(anatomy)
 states=d['states']; buttons=''.join(f'<button data-state="{k}" aria-pressed="{str(i==0).lower()}">{html.escape(label)}</button>' for i,(k,label,_) in enumerate(states))
 template='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>__TITLE__</title><style>
 *{box-sizing:border-box}body{margin:0;background:#f3eee3;color:#263f36;font:16px/1.5 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:24px}h1{font:clamp(30px,5vw,56px)/1.06 Georgia,serif}small{text-transform:uppercase;letter-spacing:.12em}.stage{background:#173f42;border-radius:20px;overflow:hidden}.stage svg{width:100%;display:block;height:auto}.stage g{transition:opacity .45s,filter .45s}.controls{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}button{padding:10px 16px;border:1px solid #41645b;border-radius:24px;font:inherit;background:transparent;color:inherit;cursor:pointer}button[aria-pressed=true]{background:#244f49;color:white}button:focus-visible{outline:3px solid #ab753e;outline-offset:3px}.note{border-left:3px solid #b07c46;background:#eae4d5;padding:12px}.inset{background:#263f3d;border-radius:16px;overflow:hidden;max-width:650px}.inset svg{display:block;width:100%;height:auto}@media(prefers-reduced-motion:reduce){.stage g{transition:none}}@media(max-width:600px){main{padding:14px}} __CSS__
 </style><main><small>Nexus Lab Space / Biological strategies</small><h1>__TITLE__</h1><p>__SPECIES__</p><section class="stage" data-state="normal">__ART__</section><div class="controls" aria-label="Illustrative views">__BUTTONS__</div><p id="description" aria-live="polite">__INITIAL__</p><p class="note"><strong>Conceptual educational illustration.</strong> These selectable views are not a timeline or scientifically validated simulation.</p><h2>Explore anatomy</h2><div class="inset">__ANATOMY__</div><h2>Design invitation</h2><p>__QUESTION__</p><p>__LIMIT__</p></main><script>
 const states=__STATES__; const stage=document.querySelector('.stage'), out=document.querySelector('#description');
 document.querySelectorAll('button[data-state]').forEach(b=>b.addEventListener('click',()=>{stage.dataset.state=b.dataset.state;document.querySelectorAll('button[data-state]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));out.textContent=states[b.dataset.state]}));
 </script></html>'''
 values={'TITLE':d['title'],'SPECIES':d['species'],'CSS':d['css'],'ART':artwork,'ANATOMY':anatomy,'BUTTONS':buttons,'INITIAL':states[0][2],'QUESTION':d['question'],'LIMIT':d['limit'],'STATES':json.dumps({a:c for a,b,c in states})}
 for k,v in values.items():template=template.replace('__'+k+'__',v)
 (folder/'demo.html').write_text(template)
 (folder/'generate.py').write_text(source)
 read=f"# {d['species']}\n\n## {d['strategy']}\n\n{d['limit']}\n\n## Run\nOpen demo.html offline. Run Python 3.9+ with no dependencies: python generate.py. SVGs have named groups; inline artwork for controls. The anatomy inset is separately authored, not a measured zoom.\n\n## States\n"+'\n'.join(f'- **{b}:** {c}' for a,b,c in states)+f"\n\n## Design invitation\n{d['question']}\n\n## References\n"+'\n'.join(f'- [{a}]({b})' for a,b in d['refs'])+"\n\n## Provenance and commercial-use considerations\nOriginal procedural SVG and Python/HTML source; no copied reference photographs, external fonts or textures. References are not sublicensed. Verify commercial-use, attribution and derivative terms before adding third-party material. AI-generated artwork may not receive exclusive copyright protection; no legal clearance guarantee. Expert biological review and browser acceptance tests remain necessary.\n"
 (folder/'README.md').write_text(read)
 (folder/'CLAUDE-INTEGRATION.md').write_text(f"# Integration — {key}\n\nRead README.md and demo.html. Inline illustration.svg; preserve named groups and painter order; scope IDs and CSS per instance. Use anatomy.svg as optional accessible detail. Use existing website design, copy and responsive layout. Maintain three explicit selectable views: "+', '.join(a for a,b,c in states)+". Preserve aria-pressed, keyboard focus and reduced-motion. State changes only highlight authored groups; do not add quantitative behavior, rates or predictions. If adding movement, use gentle decorative transforms only, pauseable and disabled for reduced motion; do not imply measured animal tracks or plant growth. Keep the conceptual disclaimer visible. Test desktop, 320px mobile, keyboard, repeated instances and console errors before publication. Preserve unrelated components.\n")
if __name__=='__main__':
 here=Path(__file__).resolve().parent
 if here.name in DATA: build(here,here.name)
 else:
  for key in DATA:build(base/key,key)

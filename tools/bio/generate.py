"""Nexus biological illustration library v0.2 | Python 3.9+, standard library."""
from pathlib import Path
import random, math, html, json, re, subprocess, sys, xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parent
DISCLAIMER="Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation."
PROVENANCE="Original procedural Python/SVG artwork and HTML/CSS/JS; no third-party images, fonts or textures. References inform the illustrations but are not bundled or sublicensed. Verify commercial-use, attribution and derivative terms for any future external asset. AI-generated elements may not qualify for exclusive copyright; no legal clearance guarantee."
def num(n):return f'{n:.1f}'.rstrip('0').rstrip('.') if isinstance(n,float) else str(n)
def g(id,body,cls='',transform='',extra=''):
 return f'<g id="{id}"'+(f' class="{cls}"' if cls else '')+(f' transform="{transform}"' if transform else '')+(f' {extra}' if extra else '')+'>'+body+'</g>'
def p(d,fill='none',stroke='none',w=1,extra=''):
 return f'<path d="{d}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="{num(w)}" stroke-linecap="round" stroke-linejoin="round"' if stroke!='none' else '')+(f' {extra}' if extra else '')+'/>'
def e(x,y,rx,ry,fill,extra=''):
 return f'<ellipse cx="{num(x)}" cy="{num(y)}" rx="{num(rx)}" ry="{num(ry)}" fill="{fill}"'+(f' {extra}' if extra else '')+'/>'
def c(x,y,r,fill,extra=''):return e(x,y,r,r,fill,extra)
def t(x,y,words,size=15,fill='#FFFDF6',extra=''):
 return f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{size}" fill="{fill}" {extra}>{html.escape(words)}</text>'
def grad(id,a,b,z):
 return f'<linearGradient id="{id}" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="{a}"/><stop offset=".4" stop-color="{b}"/><stop offset="1" stop-color="{z}"/></linearGradient>'
def stone(x,y,w,h,ref):
 pts=[(x+math.cos(i*math.tau/10)*w*random.uniform(.84,1.06),y+math.sin(i*math.tau/10)*h*random.uniform(.83,1.08)) for i in range(10)]
 d='M'+' '.join(f'{a:.1f},{b:.1f}' for a,b in pts)+'Z'
 return p(d,'url(#'+ref+')','#514e44',.8)+p(f'M{x-w*.66:.1f} {y-h*.3:.1f} Q{x:.1f} {y-h*.91:.1f} {x+w*.57:.1f} {y-h*.48:.1f}','none','#e0d7b4',1.3,'opacity=".35"')
def grain(w,h,seed):
 rng=random.Random(seed)
 return g('layer-grain',''.join(c(rng.uniform(8,w-8),rng.uniform(8,h-8),rng.uniform(.2,.65),'#FFFDF6') for _ in range(350)),extra='opacity=".10" pointer-events="none"')
def placard(scientific,common,w=940):
 return g('label-card',f'<rect x="24" y="20" width="300" height="76" rx="4" fill="#FFFDF6" opacity=".94"/>'+t(38,43,common,14,'#12393A','font-weight="600"')+t(38,63,scientific,12,'#12393A','font-style="italic"')+t(38,81,'Conceptual illustration',10,'#12393A')+f'<rect x="24" y="20" width="4" height="76" fill="#B8FF3C"/>',extra='display="none"')
def svg(body,title,defs='',view='0 0 940 600'):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" role="img" aria-label="{html.escape(title)}"><title>{html.escape(title)}</title><defs>{defs}</defs>{body}</svg>'
def scene(far,mid,spec,scientific,common,defs,seed):
 return svg(g('bg-habitat',g('layer-far',far)+g('layer-mid',mid))+g('layer-specimen',spec)+grain(940,600,seed)+placard(scientific,common),common,defs)
def anatomy(body,title,defs=''):
 return svg('<rect width="600" height="350" fill="#FFFDF6"/>'+body,title,defs,'0 0 600 350')
def grass():
 random.seed(41)
 defs=grad('grass-soil','#b89265','#78543f','#44332e')+grad('grass-sky','#12393A','#2E787A','#b3c1ae')
 far='<rect width="940" height="260" fill="url(#grass-sky)"/>'+p('M0 209 Q130 173 280 216 T550 203 T940 215 V260 H0Z','#678b83')+p('M0 232 Q170 205 350 237 T690 219 T940 230 V260 H0Z','#91a99a')
 mid=p('M0 260 Q170 241 340 256 T680 253 T940 260 V600 H0Z','url(#grass-soil)')
 for y in (300,385,480,550):mid+=p(f'M0 {y} Q230 {y-11} 470 {y+6} T940 {y-4}','none','#d6ae80',.8,'opacity=".25"')
 for i in range(560):mid+=c(random.uniform(0,940),random.uniform(265,600),random.uniform(.5,1.8),random.choice(['#d1aa7c','#48382e','#af875b']),'opacity=".32"')
 spec=''
 def roots(x,spread):
  out=''
  for _ in range(27 if not spread else 13):
   dx=random.uniform(-62,62);dep=random.uniform(45,222);mx=x+dx*.23
   out+=p(f'M{x+random.uniform(-8,8):.1f} 260 Q{mx:.1f} {260+dep*.45:.1f} {x+dx:.1f} {260+dep:.1f}','none','#dbbc91',random.uniform(.6,1.3),'opacity=".73"')
  return out
 for i,x in enumerate((120,300)):
  id=f'grass-bunch-{i+1}';leaf='';awn=''
  for _ in range(43):
   dx=random.uniform(-85,85);y=random.uniform(100,223);a=x+dx
   leaf+=p(f'M{x+random.uniform(-14,14):.1f} 260 Q{x+dx*.15:.1f} {y+50:.1f} {a:.1f} {y:.1f}','none',random.choice(['#89965d','#b9bd76','#d1cd91','#687e50']),random.uniform(.7,2.0))
  for j in range(7):
   xx=x+random.uniform(-37,37);yy=random.uniform(44,103)
   awn+=p(f'M{x} 260 Q{x+5} 139 {xx:.1f} {yy+37:.1f}','none','#c8b575',1.4)
   awn+=p(f'M{xx:.1f} {yy+38:.1f} Q{xx-18:.1f} {yy+7:.1f} {xx-41:.1f} {yy:.1f}','none','#e9d9ad',1)
   for k in range(9):
    a=xx-k*4;b=yy+37-k*4
    awn+=p(f'M{a:.1f} {b:.1f} l-12 -8 M{a:.1f} {b:.1f} l2 -12','none','#e9d9ad',.6)
  spec+=g(id,g(id+'-roots',roots(x,False),'roots')+g(id+'-leaves',leaf,'leaves')+g(id+'-awns',awn,'awns'),'plant bunch')
 rh=p('M475 302 Q505 298 535 302 T600 302 T665 302 T730 302 T800 302 T865 302','none','#d9ae71',5)
 for i,x in enumerate((475,535,600,665,730,800,865)):
  y=302;rh+=e(x,y,4.2,5,'#b88a53')+p(f'M{x} {y} q-20 32 -12 65','none','#d7b88e',1)
 spec+=g('grass-rhizomatous-network',rh,'rhizomes')
 for i,x in enumerate((475,535,600,665,730,800,865)):
  id=f'grass-rhizomatous-{i+1}';leaf='';h=random.uniform(100,174);tip=260-h
  for j in range(6):
   dx=random.choice([-1,1])*random.uniform(19,47);yy=260-random.uniform(31,118)
   leaf+=p(f'M{x} 260 Q{x+dx*.3:.1f} {yy+18:.1f} {x+dx:.1f} {yy:.1f} Q{x+dx*.2+7:.1f} {yy+28:.1f} {x} 260Z',random.choice(['#acc6c0','#c4d3c0','#719493']))
  spike=p(f'M{x} 260 V{tip:.1f}','none','#b1c1aa',1.8)
  for k in range(10):spike+=e(x+(-1)**k*2,tip+k*3.2,1.7,3.6,'#d1c49a')
  spec+=g(id,g(id+'-roots',roots(x,True),'roots')+p(f'M{x} 302 V260','none','#dec99b',2)+g(id+'-leaves',leaf,'leaves')+g(id+'-awns',spike,'awns'),'plant rhizomatous')
 spec+=g('grass-structure-labels',p('M104 414 L72 471 M663 304 L690 390','none','#B8FF3C',1.3)+t(30,490,'Fibrous roots',13)+t(690,409,'Rhizome (stem)',13),extra='display="none"')
 a=anatomy(p('M28 105 H572 V282 H28Z','#8b6449')+p('M140 105 q-20 90 -60 165 M140 105 q40 90 85 170 M140 105 q5 120 -12 170','none','#e5c99b',2)+p('M330 144 Q420 175 530 144','none','#e0ba75',6)+p('M330 144 V65 M530 144 V65','none','#6b9692',4)+c(430,158,5,'#b98b57')+p('M430 158 q-10 40 4 70','none','#e3c79a',2)+t(40,312,'Fibrous roots',15,'#12393A')+t(322,312,'Rhizome: underground stem',15,'#12393A')+t(30,335,'Schematic · not to scale',11,'#12393A'),'Grass structures',defs)
 return scene(far,mid,spec,'Leymus / Stipa types','Inner Mongolian steppe',defs,41),a
def larva(x,y,rot,s=1.0):
 """Plump, curved (C-shaped) ant larva: tapered crescent body with a small head and faint segment lines. Schematic, not to scale."""
 R=3.4;pts_o=[];pts_i=[];seg=''
 for k in range(15):
  a=math.radians(160+k*14);th=4.4-2.2*k/14
  pts_o.append((math.cos(a)*(R+th),math.sin(a)*(R+th)));pts_i.append((math.cos(a)*max(R-th*.75,.4),math.sin(a)*max(R-th*.75,.4)))
  if 2<=k<=12 and k%2==0:seg+=f'M{num(round(math.cos(a)*(R-th*.4),1))} {num(round(math.sin(a)*(R-th*.4),1))}L{num(round(math.cos(a)*(R+th*.85),1))} {num(round(math.sin(a)*(R+th*.85),1))}'
 ring=pts_o+pts_i[::-1];d='M'+' L'.join(f'{num(round(px,1))} {num(round(py,1))}' for px,py in ring)+'Z'
 ha=math.radians(160);hx=math.cos(ha)*(R+1.2);hy=math.sin(ha)*(R+1.2)
 body=p(d,'url(#ant-larva-fill)','#b39a76',.7)+p(seg,'none','#c9b28d',.55)+c(round(hx-1.6,1),round(hy+.3,1),2.4,'#e9d6b0','stroke="#a98e6a" stroke-width=".6"')
 return f'<g class="larva" transform="translate({num(round(x,1))} {num(round(y,1))}) rotate({rot}) scale({num(round(s,2))})">'+body+'</g>'
def ant_sprite(id,pose=0):
 # Dorsal silhouette with two waist nodes, lateral propodeal spines, clubs.
 legs='';anten=''
 for side in (-1,1):
  for j,(x,ex,ey) in enumerate([(-13,-43,28),(0,-8,38),(12,39,30)]):
   dx=math.sin(pose+j)*5
   legs+=p(f'M{x} 0 L{x-8+j*10} {side*17} L{ex+dx:.1f} {side*ey} L{ex+7+dx:.1f} {side*(ey+6)}','none','#af8055',2.1)
  ax=-65+math.sin(pose)*4;ay=side*(12+math.cos(pose)*3)
  anten+=p(f'M-33 {side*4} L-52 {side*17} L{ax:.1f} {ay:.1f}','none','#b98b5c',1.8)+e(ax,ay,3.3,1.6,'#b98b5c')
 body=e(31,0,21,13,'url(#ant-body)')+e(9,0,4.2,4.6,'#be8a53')+e(1,0,3.8,4.2,'#8c5d39')+e(-10,0,13,7.5,'url(#ant-body)')+p('M-2 -5 L9 -10 L4 -3 M-2 5 L9 10 L4 3','#a36a42')+e(-30,0,12,9,'url(#ant-body)')+c(-34,-6,2,'#34291e')+c(-34,6,2,'#34291e')+p('M-40 -3 l-5 -3 M-40 3 l-5 3','none','#d3a979',1.8)
 return g(id+'-legs',legs,'legs')+g(id+'-antennae',anten,'antennae')+g(id+'-body',body)
def ants():
 random.seed(12);defs=grad('ant-stone','#b7ad97','#777365','#46483f')+grad('ant-body','#e7c58b','#b98a52','#795035')+grad('ant-larva-fill','#fbf3df','#efdfbd','#d9c39b')
 far='<rect width="940" height="600" fill="#4e5146"/>'+p('M0 0 H940 V135 Q600 96 300 140 T0 142Z','#777b70')
 mid=p('M0 0 H940 V175 Q790 149 680 184 T400 166 T0 188Z','url(#ant-stone)')+p('M0 600 H940 V435 Q730 470 520 438 T0 452Z','url(#ant-stone)')+p('M0 188 Q210 160 400 166 T680 184 T940 175 V435 Q730 470 520 438 T0 452Z','#65513d')
 for i in range(78):
  x=random.uniform(0,940);y=random.choice([random.uniform(-10,144),random.uniform(475,610)])
  mid+=stone(x,y,random.uniform(19,75),random.uniform(7,26),'ant-stone')
 for i in range(570):
  x=random.uniform(0,940);y=random.uniform(0,600)
  mid+=c(x,y,random.uniform(.5,1.7),random.choice(['#363b36','#c2b8a0','#a18a6d']),'opacity=".24"')
 # Brood clusters of different life stages, no counts implied.
 eggs='';larvae='';pupae=''
 for i in range(12):eggs+=e(225+random.uniform(-26,26),284+random.uniform(-23,23),2.4,4.6,'#fff0ce')
 for i in range(9):
  x=272+random.uniform(-23,23)*1.25;y=312+random.uniform(-20,20)*1.15
  larvae+=larva(x,y,(i*137)%360,.92+(i%3)*.08)
 for i in range(8):
  x=305+random.uniform(-20,20);y=269+random.uniform(-20,20)
  pupae+=e(x,y,5,9,'#dfcda9','stroke="#a68f70" stroke-width=".7"')+p(f'M{x-3:.1f} {y:.1f} h6','none','#a99172',.8)
 spec=g('ant-brood',g('ant-brood-eggs',eggs)+g('ant-brood-larvae',larvae)+g('ant-brood-pupae',pupae),'brood')
 for i,(x,y,a,role) in enumerate([(143,253,-12,'nurse'),(345,320,10,'nurse'),(260,389,90,'nurse'),(500,225,20,'inactive'),(525,376,165,'inactive'),(660,269,210,'forager'),(784,222,-30,'forager'),(800,390,145,'forager'),(412,409,-30,'inactive')]):
  id=f'ant-{role}-{i+1}';spec+=g(id,ant_sprite(id,i),f'worker {role}',f'translate({x} {y}) rotate({a}) scale(.8)')
 spec+=g('ant-demand',e(267,291,92,75,'none','stroke="#B8FF3C" stroke-width="1.5" stroke-dasharray="5 4"'),extra='display="none"')
 a=anatomy(g('anatomy-ant',ant_sprite('anatomy-worker',1),transform='translate(285 155) scale(3)')+p('M195 125 L95 60 M255 125 L250 45 M385 126 L475 65','none','#2E787A',1.3)+t(35,47,'Head',15,'#12393A')+t(200,35,'Mesosoma',15,'#12393A')+t(475,55,'Gaster',15,'#12393A')+t(32,310,'Six legs · antenna clubs · two waist nodes · propodeal spines',13,'#12393A')+t(32,332,'Worker schematic · not to scale',11,'#12393A'),'Rock ant anatomy',defs)
 return scene(far,mid,spec,'Temnothorax albipennis','Rock ants',defs,12),a
def fish_sprite(id):
 tail=p('M-72 -4 Q-96 -25 -122 -57 Q-111 -21 -98 0 Q-111 21 -122 57 Q-96 25 -72 4Z','url(#fish-fin)','#5FC9C0',1.1)+p('M-121 -55 Q-134 -68 -139 -73 M-121 55 Q-134 68 -139 73','none','#9ad0d1',1)
 fins=p('M-70 -13 Q-43 -33 40 -25 L48 -13 Q-12 -10 -70 -13Z','url(#fish-fin)','#5FC9C0',1.1)+p('M-64 13 Q-32 33 26 20 L40 12Z','url(#fish-fin)','#5FC9C0',1)
 body=p('M-80 0 Q-52 -17 -10 -19 Q31 -20 65 -5 Q72 0 65 6 Q31 21 -10 19 Q-52 17 -80 0Z','url(#fish-body)','#80948c',.9)
 for j in range(11):
  for k in range(3):
   x=-55+j*9;y=-8+k*8
   if (x/66)**2+(y/18)**2<.9:body+=p(f'M{x} {y-3} q6 3 0 6','none','#f2e4be',.55,'opacity=".45"')
 body+=p('M39 -14 Q33 -1 39 10','none','#394c48',3.4)+c(54,-6,4.7,'#cbb27b')+c(55,-6,2.6,'#102e30')+c(56,-7,1,'#fff5da')+p('M67 0 L62 1','none','#53665d',1.4)
 fins+=p('M18 4 Q-4 9 -19 22 Q6 22 22 10Z','#c5c6af','#779d9d',.8,'opacity=".85"')
 return g(id+'-tail',tail,'tail')+g(id+'-body',body)+g(id+'-fins',fins,'fins')
def fish():
 random.seed(31)
 defs=grad('fish-water','#12393A','#2E787A','#75a29d')+grad('fish-body','#e5d8b8','#c8b995','#8a988b')+grad('fish-fin','#b9d0c8','#91b8b6','#638f91')+grad('fish-rock','#b9b39b','#777d70','#48534e')
 far='<rect width="940" height="600" fill="url(#fish-water)"/>'
 for i in range(7):
  x=35+i*125;far+=p(f'M{x} 0 L{x+42} 0 L{x+205} 450 L{x+130} 450Z','#b8e0d5',extra='opacity=".045"')
 far+=p('M0 390 Q130 320 250 390 T530 410 T940 375 V600 H0Z','#5f8f8d',extra='opacity=".55"')
 mid=p('M0 458 Q230 425 470 484 T940 451 V600 H0Z','#b2a789')
 for x,y,w,h in [(75,445,90,75),(165,390,100,93),(275,450,130,70),(530,475,140,80),(710,445,120,105),(850,400,135,105)]:mid+=stone(x,y,w,h,'fish-rock')
 for i in range(150):mid+=stone(random.uniform(0,940),random.uniform(510,610),random.uniform(2,14),random.uniform(1,5),'fish-rock')
 mid+=p('M95 477 Q140 350 246 368 Q324 391 339 477Z','#343d37','#a39d82',2)+p('M97 456 Q130 341 215 339 Q292 342 345 432 Q296 395 245 396 Q150 385 97 456Z','url(#fish-rock)','#6e7668',1.6)
 brood=''.join(e(177+i%5*11,437+i//5*10,2.8,4.5,'#ddc8a3') for i in range(13))
 spec=g('fish-brood',brood,'brood')
 for id,x,y,s,flip,role in [('fish-breeder-f',415,310,1.03,-1,'breeder'),('fish-breeder-m',635,235,1.17,-1,'breeder'),('fish-helper-1',295,415,.53,-1,'care'),('fish-helper-2',505,446,.62,-1,'maintain'),('fish-helper-3',805,328,.73,1,'defend'),('fish-helper-4',170,185,.43,1,'helper')]:
  spec+=g(id,g(id+'-hover',fish_sprite(id),'hover'),f'fish {role}',f'translate({x} {y}) scale({s*flip} {s})')
 a=anatomy(g('anatomy-fish',fish_sprite('anatomy-fish-profile'),transform='translate(320 155) scale(1.8)')+p('M300 112 L300 42 M390 140 L470 75 M104 26 L55 58','none','#2E787A',1.3)+t(260,30,'Dorsal fin',15,'#12393A')+t(420,63,'Dark eye stripe',14,'#12393A')+t(15,75,'Lyre tail',14,'#12393A')+t(30,310,'Elongated body · filamented tail · pale blue fin edges',13,'#12393A')+t(30,332,'Stylized lateral profile · not to scale',11,'#12393A'),'Cooperative cichlid anatomy',defs)
 return scene(far,mid,spec,'Neolamprologus pulcher','Cooperative breeding fish',defs,31),a
def ref(title,journal,year,doi=None,url=None,role='secondary'):
 return dict(title=title,journal=journal,year=year,role=role,**({'doi':doi} if doi else {'url':url}))
def view(id,label,explanation):return dict(id=id,label=label,explanation=explanation)
DATA={
'grassland':dict(scientificName='Leymus chinensis type / Stipa type',commonName='Inner Mongolian steppe grasses',lens='Functional redundancy',title='Different forms. Shared functions.',fn=grass,views=[view('normal','Living community','Perennial rhizomatous grasses and perennial bunchgrasses can contribute to overlapping ecosystem functions.'),view('removal','One plant group removed','The bunchgrass group fades to represent an illustrative removal, not a modeled outcome. No compensatory change is shown.'),view('roots','Explore belowground','Fibrous roots and horizontal rhizomes are highlighted separately. Rhizomes are underground stems, not roots.')],css='.stage[data-state=removal] .bunch{opacity:.14}.stage[data-state=roots] .leaves,.stage[data-state=roots] .awns{opacity:.28}.stage[data-state=roots] #grass-structure-labels{display:inline}',references=[ref('Effects of functional diversity loss on ecosystem functions are influenced by compensation','Ecology',2016,'10.1002/ecy.1460',role='primary'),ref('Species asynchrony and response diversity determine multifunctional stability of natural grasslands','Journal of Ecology',2019,'10.1111/1365-2745.13151'),ref('Species richness effects on grassland recovery from drought depend on community productivity in a multisite experiment','Ecology Letters',2017,'10.1111/ele.12848'),ref('Biodiversity–stability relationships strengthen over time in a long-term grassland experiment','Nature Communications',2022,url='https://www.nature.com/articles/s41467-022-35189-2')],limit='Exact species in the 2016 Ecology experiment must be confirmed against the full paper and supplement. Leymus chinensis and Stipa are illustrative growth-form references, not verified study taxa. Functional redundancy refers to overlapping contributions, not guaranteed replacement. Drought and stability studies are secondary background.',question='How might different contributors support the same critical function in different ways?',hooks=['#grass-bunch-*-leaves','#grass-bunch-*-awns','#grass-rhizomatous-*-leaves','#grass-rhizomatous-*-awns']),
'rock-ants':dict(scientificName='Temnothorax albipennis',commonName='Rock ants',lens='Distributed responsibility',title='Work shifts. The colony adapts.',fn=ants,views=[view('normal','Observe colony','Workers respond to changing demands for foraging and brood care. Individual characteristics and encounters with tasks can influence how workers shift effort.'),view('demand','Changing task demands','Brood-care workers and foragers are highlighted as examples of tasks with changing demand. Individual characteristics and encounters with tasks influence allocation.'),view('reserve','Explore less-active workers','Less-active workers are highlighted. A related-species study of T. rugatulus investigated reserve workers; this is not a claim that every T. albipennis worker is interchangeable.')],css='.stage[data-state=demand] #ant-demand{display:inline}.stage[data-state=demand] .inactive{opacity:.30}.stage[data-state=reserve] .worker:not(.inactive){opacity:.35}',references=[ref('Flexible task allocation and the organization of work in ants','Proceedings of the Royal Society B',2009,'10.1098/rspb.2009.1244',role='primary'),ref('Who needs “lazy” workers? Inactive workers act as a “reserve” labor force replacing active workers, but inactive workers are not replaced when they are removed (related species: T. rugatulus)','PLOS ONE',2017,'10.1371/journal.pone.0184074'),ref('Dynamic task allocation: how and why do social insect workers take on new tasks? (related species: T. rugatulus)','Animal Behaviour',2020,url='https://www.sciencedirect.com/science/article/pii/S0003347219303136')],limit='Review worker morphology, nest and brood stages against species-specific specimens. Roles and poses are authored, not measured, fixed roles or walking tracks. The reserve-worker evidence is from a related species, not direct evidence for T. albipennis.',question='How might a team make capacity available when task demands change?',hooks=['#ant-forager-*-antennae','#ant-forager-*-legs','#ant-nurse-*-antennae','#ant-nurse-*-legs','#ant-inactive-*-antennae','#ant-inactive-*-legs']),
'cooperative-fish':dict(scientificName='Neolamprologus pulcher',commonName='Cooperative breeding cichlid',lens='Adaptive role allocation',title='Care extends beyond the pair.',fn=fish,views=[view('normal','Observe group','A breeding pair and smaller helpers occupy a rocky habitat near a breeding shelter. Helpers contribute to care, defense and maintenance.'),view('care','Brood care','A helper near the breeding shelter is emphasized. Helpers contribute to care of eggs and larvae.'),view('territory','Territory tasks','Illustrative maintenance and defense participants are emphasized.'),view('helper-absent','One helper absent','One helper is faded and the breeding pair and remaining helpers near the brood are highlighted. Experiments found only partial compensation when help declined. No amount of compensation is shown or implied.')],css='.stage[data-state=care] .fish:not(.care){opacity:.35}.stage[data-state=territory] .fish:not(.maintain):not(.defend){opacity:.35}.stage[data-state=helper-absent] #fish-helper-4{opacity:.12}.stage[data-state=helper-absent] #fish-helper-3{opacity:.35}.stage[data-state=helper-absent] #fish-brood{filter:brightness(1.18)}',references=[ref('Experimental evidence for helper effects in a cooperatively breeding cichlid','Behavioral Ecology',2005,'10.1093/beheco/ari042',role='primary'),ref('Partial brood care compensation by female breeders in response to experimental manipulation of alloparental care','Animal Behaviour',2013,'10.1016/j.anbehav.2013.03.045',role='primary'),ref('The early social environment affects social competence in a cooperative breeder','Proceedings of the Royal Society B',2012,url='https://pmc.ncbi.nlm.nih.gov/articles/PMC3328768/'),ref('Divergence of developmental trajectories is triggered interactively by early social and ecological experience in a cooperative breeder','PNAS',2017,url='https://pmc.ncbi.nlm.nih.gov/articles/PMC5676887/')],limit='Review species-specific fin and facial morphology, grouping, shelter and brood. Roles and apparent sex are schematic; positions and relative sizes are not diagnostic. The studies do not establish universal compensation or interchangeability.',question='How might responsibility for a shared outcome extend beyond primary role holders?',hooks=['#fish-breeder-f-hover','#fish-breeder-m-hover','#fish-helper-*-hover','#fish-*-tail','#fish-*-fins']),
'staghorn-coral':dict(scientificName='Acropora cervicornis',commonName='Staghorn coral',lens='Modular organization',title='Many modules. One colony.',views=[view('normal','Living colony','A colony contains many connected polyps. Repeated skeletal cups are represented along branches and at their growing tips.'),view('loss','Localized tissue loss','An authored patch represents exposed skeleton after localized tissue loss. The remaining colony is shown unchanged for comparison, not as a prediction of survival.'),view('pale','Bleaching illustration','Reduced pigmentation represents bleaching while living tissue may remain. Bleaching is distinct from tissue loss and can have different outcomes.')],css='.stage[data-state=loss] .loss-patch{opacity:1}.stage[data-state=pale] .tissue{fill:#ead9ba}.stage[data-state=pale] .radial-corallites{opacity:.43}',references=[ref('Staghorn Coral','NOAA Fisheries',None,url='https://www.fisheries.noaa.gov/species/staghorn-coral',role='primary'),ref('Acropora cervicornis species factsheet','Corals of the World',None,url='https://www.coralsoftheworld.org/species_factsheets/species_factsheet_summary/acropora-cervicornis/',role='primary'),ref('Coral Species Framework','NOAA Fisheries',None,url='https://media.fisheries.noaa.gov/2022-09/Coral-Species-Framework.pdf'),ref('What is coral bleaching?','NOAA National Ocean Service',None,url='https://oceanservice.noaa.gov/facts/coral_bleach.html'),ref('Are corals animals or plants?','NOAA National Ocean Service',None,url='https://oceanservice.noaa.gov/facts/coral.html')],limit='Preserved branch geometry and painter order, with decorative surface-speck radius rounding only. Corallites are skeletal cups, not polyps. Expert review of axial and radial anatomy and illustrative tissue states is outstanding. No rates, survival or recovery claims.',question='What might a system gain by organizing work into connected modules rather than relying on a single point of continuity?',hooks=['#coral-particles','#coral-light-pattern'])
}
def build(key):
 d=DATA[key];folder=ROOT/key
 if key=='staghorn-coral':
  subprocess.run([sys.executable,str(folder/'generate.py')],check=True)
  artwork=(folder/'illustration.svg').read_text(); inset=(folder/'anatomy.svg').read_text()
 else:
  artwork,inset=d['fn']()
  (folder/'illustration.svg').write_text(artwork);(folder/'anatomy.svg').write_text(inset)
 views=d['views'];buttons=''.join(f'<button data-state="{v["id"]}" aria-pressed="{str(i==0).lower()}">{html.escape(v["label"])}</button>' for i,v in enumerate(views))
 # Enumerated hooks in manifest, with actual IDs rather than glob selectors.
 ids=[el.get('id') for el in ET.fromstring(artwork).iter() if el.get('id')]
 import fnmatch
 hooks=[id for id in ids if any(fnmatch.fnmatch('#'+id,p) for p in d['hooks'])]
 manifest=dict(id=key,scientificName=d['scientificName'],commonName=d['commonName'],lens=d['lens'],caseStudyLensLabel=d['lens'],views=views,references=d['references'],animatableGroups=hooks,viewBox=ET.fromstring(artwork).get('viewBox'),provenance=PROVENANCE,reviewStatus='expert review outstanding',tier='conceptual illustration',viewCss=d['css'])
 (folder/'organism.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n')
 template='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>__TITLE__</title><style>
 *{box-sizing:border-box}body{margin:0;background:#F4F7F8;color:#12393A;font:16px/1.5 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:24px}h1{font:clamp(30px,5vw,56px)/1.06 Georgia,serif}small{text-transform:uppercase;letter-spacing:.12em}.stage{background:#12393A;overflow:hidden}.stage svg{width:100%;display:block;height:auto}.stage g,.stage .loss-patch{transition:opacity .35s,filter .35s}.controls{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}button{padding:10px 16px;border:1px solid #2E787A;border-radius:24px;font:inherit;background:transparent;color:inherit;cursor:pointer}button[aria-pressed=true]{background:#12393A;color:white}button:focus-visible{outline:3px solid #2E787A;outline-offset:3px}.note{border-left:3px solid #2E787A;background:#FFFDF6;padding:12px}.inset{background:#FFFDF6;overflow:hidden;max-width:650px}.inset svg{display:block;width:100%;height:auto}@media(prefers-reduced-motion:reduce){.stage g,.stage .loss-patch{transition:none}}@media(max-width:600px){main{padding:14px}} __CSS__
 </style><main><small>Nexus Lab Space / __LENS__</small><h1>__TITLE__</h1><p><i>__SPECIES__</i></p><section class="stage" data-state="normal">__ART__</section><div class="controls" aria-label="Illustrative views">__BUTTONS__</div><p id="description" aria-live="polite">__INITIAL__</p><p class="note"><strong>__DISCLAIMER__</strong></p><h2>Explore anatomy</h2><div class="inset">__ANATOMY__</div><h2>Design invitation</h2><p>__QUESTION__</p><p>__LIMIT__</p></main><script>
 const views=Object.freeze(__STATES__); const stage=document.querySelector('.stage'), out=document.querySelector('#description');
 let currentView='normal';
 function setView(id){if(!Object.prototype.hasOwnProperty.call(views,id))return;currentView=id;stage.dataset.state=id;document.querySelectorAll('button[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===id)));out.textContent=views[id]}
 document.querySelectorAll('button[data-state]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.state)));setView(currentView);
 </script></html>'''
 if key=='staghorn-coral':
  buttons+='<button id="motion" aria-pressed="false">Pause ambient motion</button>'
  template=template.replace('__CSS__','__CSS__ @keyframes water-drift{from{transform:translate(0,0)}to{transform:translate(8px,-12px)}} @media(prefers-reduced-motion:no-preference){.stage #coral-particles{animation:water-drift 8s ease-in-out infinite alternate}.stage.paused #coral-particles{animation-play-state:paused}}')
  template=template.replace('setView(currentView);','setView(currentView); const motion=document.querySelector("#motion");motion.addEventListener("click",()=>{const paused=stage.classList.toggle("paused");motion.setAttribute("aria-pressed",String(paused));motion.textContent=paused?"Resume ambient motion":"Pause ambient motion"});')
 values={'TITLE':d['title'],'LENS':d['lens'],'SPECIES':d['scientificName'],'CSS':d['css'],'ART':artwork,'ANATOMY':inset,'BUTTONS':buttons,'INITIAL':views[0]['explanation'],'DISCLAIMER':DISCLAIMER,'QUESTION':d['question'],'LIMIT':d['limit'],'STATES':json.dumps({v['id']:v['explanation'] for v in views})}
 for k,v in values.items():template=template.replace('__'+k+'__',v)
 (folder/'demo.html').write_text(template)
 read=f"# {d['commonName']} — {d['lens']}\n\nScientific reference: *{d['scientificName']}*.\n\n{d['limit']}\n\n## Run\nOpen demo.html offline. From the library root run python generate.py (Python 3.9+, standard library only). Inline illustration.svg; preserve painter order. Anatomy is a separately authored schematic, not a measured zoom.\n\n## Views\n"+'\n'.join(f"- **{v['label']}** ({v['id']}): {v['explanation']}" for v in views)+f"\n\n{DISCLAIMER}\n\n## Design invitation\n{d['question']}\n\n## Animation hooks\n"+', '.join(d['hooks'])+". Actual IDs are enumerated in organism.json. Animate only these local groups, with gentle decorative motions; no measured tracks, growth or time. Honor reduced motion, pause offscreen; no animation inside SVG. Do not infer views from animation progress. Keep specimen transforms scoped to groups; coral skeleton never moves.\n\n## Layers\n#bg-habitat contains #layer-far and #layer-mid; #layer-specimen contains organisms. Hide #layer-grain or #label-card independently (placard is hidden by default). Transparent outer SVG; no rounded baked background.\n\n## References\n"+'\n'.join(f"- **{r['role']}** — {r['title']}. {r['journal']} ({r['year'] or 'undated'}). "+('https://doi.org/'+r['doi'] if 'doi' in r else r['url']) for r in d['references'])+f"\n\n## Provenance and commercial use\n{PROVENANCE}\n\n## Scientific review\nExpert review outstanding. {d['limit']}\n"
 (folder/'README.md').write_text(read)
 old=(folder/'CLAUDE-INTEGRATION.md').read_text() if key=='staghorn-coral' else ''
 if key=='staghorn-coral': old=old.split('\n## v0.2')[0]
 (folder/'CLAUDE-INTEGRATION.md').write_text(old+f"\n## v0.2 integration — {d['lens']}\nRead README.md, organism.json, VALIDATION.md and demo.html. Use illustration.svg; scope every ID, URL and CSS per instance. Preserve named groups, painter order and anatomy.svg. Explicit view enum: "+', '.join(v['id'] for v in views)+f". Preserve aria-pressed, visible focus, explanations and exact visible disclaimer: {DISCLAIMER}\nOnly fade/highlight authored groups. Use manifest animation hooks for decorative, pauseable local movement; no measured tracks, growth or time. Do not animate coral skeleton. Site may replace #bg-habitat, toggle #layer-grain and #label-card. Preserve existing layout and site styling. Test all views in any order, keyboard, reduced motion, 320px mobile, repeated instances, no console errors and no external requests. Do not publish without review.\n")
if __name__=='__main__':
 for key in DATA:build(key)

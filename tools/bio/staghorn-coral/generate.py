"""Original stylized Acropora cervicornis plate. Python 3 standard library only."""
from pathlib import Path
import math, random, html, sys
sys.path.insert(0,str(Path(__file__).resolve().parent.parent))
from generate import g, grain, placard, p as shape, c as dot
ROOT=Path(__file__).resolve().parent
random.seed(37)
# Cubic Bezier centerlines: root, two controls, tip, basal radius, distal radius.
# Painter order deliberately places rear branches first.
branches=[
("rear-left",[(463,537),(397,424),(299,340),(245,187)],17,10),
("rear-left-fork",[(335,363),(278,325),(178,314),(130,246)],11,8),
("rear-left-upper",[(285,291),(306,230),(301,175),(286,122)],11,8),
("rear-center",[(474,535),(515,406),(490,248),(513,113)],20,11),
("rear-center-fork",[(506,308),(563,263),(601,196),(604,143)],12,8),
("rear-right",[(483,548),(572,467),(674,339),(703,208)],18,10),
("rear-right-fork",[(643,366),(716,352),(778,296),(799,227)],12,8),
("far-right-tip",[(685,275),(666,229),(644,194),(654,151)],10,7),
("left-main",[(473,557),(349,504),(210,458),(195,321)],24,13),
("left-side",[(318,476),(222,492),(148,442),(109,380)],15,9),
("left-upright",[(273,453),(277,380),(237,338),(225,282)],13,9),
("left-tip",[(214,400),(162,369),(145,320),(151,287)],11,8),
("right-main",[(481,554),(613,522),(720,458),(738,330)],23,12),
("right-side",[(621,503),(726,512),(800,475),(838,405)],14,9),
("right-upright",[(674,475),(648,414),(640,359),(651,310)],13,9),
("front-main",[(468,568),(435,465),(400,341),(417,204)],27,13),
("front-fork",[(419,393),(351,354),(335,286),(344,237)],15,10),
("front-right",[(449,490),(530,452),(564,360),(554,280)],18,11),
("front-right-fork",[(537,416),(595,395),(610,347),(608,318)],11,8),
("front-short",[(479,555),(511,522),(520,479),(514,443)],19,11),
]
def point(p,t):
    u=1-t
    return tuple(u**3*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t**3*p[3][i] for i in (0,1))
def frame(p,t):
    x,y=point(p,t); a=point(p,max(0,t-.001)); b=point(p,min(1,t+.001))
    dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy)
    return x,y,-dy/l,dx/l,math.degrees(math.atan2(dy,dx))
def xy(x,y): return f'{x:.2f},{y:.2f}'
def outline(p,r0,r1):
    sides=[[],[]]
    for k in range(51):
        t=k/50;x,y,nx,ny,_=frame(p,t);r=r0+(r1-r0)*t
        for j,sign in enumerate((1,-1)): sides[j].append(xy(x+sign*r*nx,y+sign*r*ny))
    return 'M'+' '.join(sides[0]+sides[1][::-1])+'Z'
defs=['''<linearGradient id="nl-body" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#72452c"/><stop offset=".28" stop-color="#b87943"/><stop offset=".55" stop-color="#e0ab67"/><stop offset="1" stop-color="#9d6139"/></linearGradient>
<linearGradient id="nl-tip" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#cc9a62"/><stop offset="1" stop-color="#fff4d6"/></linearGradient>
<radialGradient id="nl-cup"><stop stop-color="#583c2d"/><stop offset=".45" stop-color="#96704b"/><stop offset=".7" stop-color="#e3ba7e"/><stop offset="1" stop-color="#b78350"/></radialGradient>
<radialGradient id="nl-water"><stop stop-color="#275b5b"/><stop offset="1" stop-color="#102f36"/></radialGradient>''']
groups=[]
cup_defs={}
for name,p,r0,r1 in branches:
    path=outline(p,r0,r1)
    mx,my,nx,ny,_=frame(p,.5)
    rr=(r0+r1)/2
    defs.append(f'<linearGradient id="nl-shade-{name}" gradientUnits="userSpaceOnUse" x1="{mx-nx*rr:.2f}" y1="{my-ny*rr:.2f}" x2="{mx+nx*rr:.2f}" y2="{my+ny*rr:.2f}"><stop stop-color="#81502f"/><stop offset=".24" stop-color="#ad7140"/><stop offset=".48" stop-color="#e3b277"/><stop offset=".73" stop-color="#c88f51"/><stop offset="1" stop-color="#88532f"/></linearGradient>')
    defs.append(f'<path id="nl-outline-{name}" d="{path}"/><clipPath id="nl-clip-{name}"><use href="#nl-outline-{name}"/></clipPath>')
    lengths=sum(math.dist(point(p,j/100),point(p,(j+1)/100)) for j in range(100))
    cups=[]; specks=[]
    for k in range(int(lengths/8)):
        t=(k+.7)/(int(lengths/8)+1); x,y,nx,ny,a=frame(p,t);r=r0+(r1-r0)*t
        for lane in (-.65,0,.65):
            tt=max(.03,min(.96,t+random.uniform(-.014,.014))); x,y,nx,ny,a=frame(p,tt)
            off=(lane+random.uniform(-.15,.15))*r
            x+=off*nx;y+=off*ny
            rx=random.uniform(2.4,3.6); ry=rx*random.uniform(.65,.9)
            cups.append(f'<g transform="translate({x:.2f} {y:.2f}) rotate({a+random.uniform(-25,25):.1f})"><ellipse rx="{rx+1:.1f}" ry="{ry+1:.1f}" fill="#80512e" opacity=".55"/><ellipse rx="{rx:.1f}" ry="{ry:.1f}" fill="url(#nl-cup)" stroke="#f0c68a" stroke-width=".55"/><path d="M{-rx*.6:.1f},0 Q0,{-ry*.9:.1f} {rx*.7:.1f},0" fill="none" stroke="#f6d7a0" stroke-width=".45"/></g>')
        for _ in range(4):
            off=random.uniform(-.9,.9)*r
            specks.append(f'<circle cx="{x+off*nx:.1f}" cy="{y+off*ny:.1f}" r="{random.uniform(.25,.7):.2f}" fill="#f9deb1" opacity=".48"/>')
    x,y,nx,ny,a=frame(p,1)
    # Axial corallite, separate pale rim and cavity, aligned to distal axis.
    tip=f'<g class="axial" transform="translate({x:.2f} {y:.2f}) rotate({a+90:.2f})"><ellipse rx="{r1:.1f}" ry="{r1*.65:.1f}" fill="url(#nl-tip)" stroke="#ead7ac" stroke-width="1"/><ellipse rx="{r1*.45:.1f}" ry="{r1*.31:.1f}" fill="#8a7054" stroke="#fff3d7" stroke-width="1.8"/><ellipse rx="{r1*.22:.1f}" ry="{r1*.14:.1f}" fill="#514333"/></g>'
    # Only one authored illustrative patch, not a modeled disease process.
    px,py,_,_,pa=frame(p,.62)
    patch=f'<ellipse class="loss-patch" cx="{px:.2f}" cy="{py:.2f}" rx="28" ry="{r0:.1f}" transform="rotate({pa:.1f} {px:.2f} {py:.2f})" fill="#f2e2c5" opacity="0"/>' if name=="front-main" else ''
    import re
    for j, cup in enumerate(cups):
        m=re.fullmatch(r'<g transform="([^"]+)">(.*)</g>',cup)
        transform, content=m.groups()
        if content not in cup_defs: cup_defs[content]=f"nc{len(cup_defs)}"
        cups[j]=f'<use href="#{cup_defs[content]}" transform="{transform.replace(chr(41)+chr(32),chr(41))}"/>'
    # Each original circle becomes a round-cap zero-length stroke; centers unchanged, decorative radii rounded to 1 decimal.
    dot_paths={}
    for a in specks:
        x,y,r=re.search(r'cx="([^"]+)" cy="([^"]+)" r="([^"]+)"',a).groups()
        dot_paths.setdefault(f"{float(r):.1f}",[]).append(f'M{x} {y}h0')
    specks=[f'<path d="{"".join(cmds)}" stroke-width="{float(r)*2:.2f}"/>' for r,cmds in dot_paths.items()]
    groups.append(f'<g id="nl-{name}" class="branch"><use class="tissue" href="#nl-outline-{name}" fill="url(#nl-shade-{name})" stroke="#805333" stroke-width="1.2"/><g clip-path="url(#nl-clip-{name})"><g class="radial-corallites">{"".join(cups)}</g><g class="texture" fill="none" stroke="#f9deb1" stroke-opacity=".48" stroke-linecap="round">{"".join(specks)}</g>{patch}</g>{tip}</g>')
defs.extend(f'<g id="{id}">{body}</g>' for body,id in cup_defs.items())
water=g('coral-far', '<rect width="940" height="650" fill="url(#nl-water)" opacity=".8"/>')
# Water effects are behind the specimen, never over it.
lights=g('coral-light-pattern',''.join(shape(f'M{x} 0 L{x+34} 0 L{x+165} 570 L{x+112} 570Z','#5FC9C0',extra='opacity=".035"') for x in range(0,900,150)))
rng=random.Random(12)
particles=g('coral-particles',''.join(dot(rng.uniform(12,928),rng.uniform(8,635),rng.uniform(.5,1.6),'#F4F7F8',extra='opacity=".25"') for _ in range(30)))
floor=g('coral-substrate',shape('M0 590 Q220 568 440 592 T940 580 V650 H0Z','#8e9178',extra='opacity=".65"'))
layers=g('bg-habitat',g('layer-far',water+lights+particles)+g('layer-mid',floor))+g('layer-specimen',g('nl-colony',"".join(groups)))+grain(940,650,37)+placard('Acropora cervicornis','Staghorn coral')
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 650" role="img" aria-labelledby="nl-title nl-desc"><title id="nl-title">Staghorn coral, Acropora cervicornis</title><desc id="nl-desc">Stylized golden branching coral colony, with tubular radial corallites and pale axial growing tips. Not to scale.</desc><defs>{"".join(defs)}</defs>{layers}</svg>'
# x:href keeps Inkscape and older SVG renderers compatible.
# Shorten repeated presentation attributes; maintain exact authored coordinates.
svg=svg.replace(' fill="#80512e" opacity=".55"',' class="nc-shadow"').replace(' fill="url(#nl-cup)" stroke="#f0c68a" stroke-width=".55"',' class="nc-rim"').replace(' fill="none" stroke="#f6d7a0" stroke-width=".45"',' class="nc-highlight"')
svg=svg.replace('<defs>','<defs><style>.nc-shadow{fill:#80512e;opacity:.55}.nc-rim{fill:url(#nl-cup);stroke:#f0c68a;stroke-width:.55}.nc-highlight{fill:none;stroke:#f6d7a0;stroke-width:.45}</style>',1)
# Compact exact coordinate strings (no geometric rounding for coral skeleton).
svg=re.sub(r'(?<=\d)\.00(?=[ ,"<)hZ])','',svg)
svg=re.sub(r'(?<=\d)(\.\d)0(?=[ ,"<)hZ])',r'\1',svg)
svg=svg.replace('<use href=', '<use href=')
(ROOT/'staghorn.svg').write_text(svg)
(ROOT/'illustration.svg').write_text(svg)
# Enlarged anatomy inset; schematic, not measured.
(ROOT/'anatomy.svg').write_text('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 360" role="img" aria-labelledby="a-title"><title id="a-title">Schematic of axial and radial corallites</title><defs><linearGradient id="a-body"><stop stop-color="#a26a42"/><stop offset=".55" stop-color="#e3b678"/><stop offset="1" stop-color="#a26a42"/></linearGradient></defs><rect width="620" height="360" fill="#FFFDF6"/><path d="M100 304 Q139 226 142 161 L150 61 Q175 35 201 61 L214 166 Q213 240 253 304Z" fill="url(#a-body)" stroke="#875c3d" stroke-width="2"/><ellipse cx="175" cy="60" rx="26" ry="16" fill="#f7e9c8" stroke="#9e7952" stroke-width="2"/><ellipse cx="175" cy="60" rx="12" ry="7" fill="#80634b"/><g fill="#c9945d" stroke="#865b3e" stroke-width="2"><path d="M148 112l-17-8 -9 17 24 10Z"/><path d="M202 143l24-8 6 18-23 12Z"/><path d="M144 187l-23-8 -7 18 30 10Z"/><path d="M210 218l25-7 7 18-29 10Z"/></g><g fill="#6c4b36" stroke="#f2d4a1" stroke-width="3"><ellipse cx="128" cy="114" rx="9" ry="7"/><ellipse cx="226" cy="144" rx="9" ry="7"/><ellipse cx="120" cy="189" rx="9" ry="7"/><ellipse cx="236" cy="220" rx="9" ry="7"/></g><g stroke="#38645c" fill="none" stroke-width="1.5"><path d="M188 60H305"/><path d="M235 142H305"/><path d="M207 260H305"/></g><g fill="#23483f" font-family="system-ui,sans-serif" font-size="15"><text x="315" y="55" font-weight="bold">Axial corallite</text><text x="315" y="76">At the growing branch tip</text><text x="315" y="137" font-weight="bold">Radial corallite</text><text x="315" y="158">Along the branch surface</text><text x="315" y="255" font-weight="bold">Living tissue</text><text x="315" y="276">Over the carbonate skeleton</text><text x="25" y="335" font-size="12">Enlarged schematic · not to scale · corallites are skeletal cups, not polyps</text></g></svg>''')
print(f'Generated {len(branches)} named branch groups')

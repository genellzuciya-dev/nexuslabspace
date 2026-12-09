"""One-time migration (Dec 2026) that wrote the Strategy Call and Superpositioning offer blocks into the
Consultancy and Contact pages. Do not rerun: the pages now also hold the Project Scoping block, and this
script would overwrite it. Edit the offer HTML in consultancy/index.html and contact/index.html directly."""
import re, html

PREP = ('After booking, you&rsquo;ll receive a guided questionnaire. Please return it, with any project materials, '
        'research, sketches or references, at least 48 hours before our session.')
OFFERS = {
 'strategy': dict(
   cls='svc-st', kicker='Focused exploration', title='Strategy Call', product='Field Notes',
   tag='One focused question. A fresh perspective. Clear next steps.',
   price='$250', meta='30 minutes + personalized recap',
   img='strategy-call-field-notes.jpg',
   alt='Illustrative Strategy Call Field Notes: a printed cover, an action items page, a tablet showing next steps and notes, and a card reading A fresh perspective.',
   cap='Field Notes, shown as an illustrative representation. Your recap is written for your question.',
   items=['Guided pre-session questionnaire','Advance review of submitted materials','One-on-one strategy session',
          'Strategic guidance','Recommended next steps','Personalized printed and digital Field Notes'],
   note='Book a project with me within 30 days of our call, and your Strategy Call fee is credited toward that engagement.',
   cta='Book a strategy call', href='https://calendly.com/genell/strategy-call'),
 'sp': dict(
   cls='svc-sp', kicker='Multifaceted exploration', title='Superpositioning', product='A Study in Possibilities',
   tag='One idea. Multiple perspectives. New possibilities.',
   price='$750', meta='60 minutes + bespoke research package',
   img='superpositioning-package.jpg',
   alt='Illustrative Superpositioning research package: a printed book titled Superpositioning, A study in possibilities, botanical research prints, Biology, Systems and Invention cards, a tablet showing a research walkthrough and a phone playing an audio recording.',
   cap='A Study in Possibilities, shown as an illustrative representation. Each package is researched and designed for your idea.',
   items=['Guided pre-session questionnaire','Advance review of submitted materials','One-on-one exploratory session',
          'Multidisciplinary research','Biomimicry insights, where applicable','Illustrations and diagrams',
          'Cross-perspective synthesis','Future design possibilities','Curated research references',
          'Personalized printed and digital research dossier','Personalized recorded audio or video walkthrough'],
   note='I prepare your research package after our conversation and deliver it in one to two weeks.',
   cta='Book a superpositioning session', href='https://calendly.com/genell/superpositioning-call'),
}

def block(o, base, extra=''):
    lis=''.join('<li>%s</li>'%i for i in o['items'])
    return ('<div class="svc %(cls)s">'
      '<figure class="svc-media"><img src="%(base)simg/services/%(img)s" width="1200" height="800" loading="lazy" alt="%(alt)s"><figcaption>%(cap)s</figcaption></figure>'
      '<div class="svc-body"><div class="svc-head"><p class="svc-k">%(kicker)s</p><h3 class="svc-t">%(title)s <em>%(product)s</em></h3>'
      '<p class="svc-tag">%(tag)s</p><p class="svc-price"><b>%(price)s</b><span>%(meta)s</span></p></div>'
      '<div class="svc-inc"><p class="svc-ih">Includes</p><ul class="svc-list">%(lis)s</ul></div>'
      '<div class="svc-foot"><p class="svc-prep"><b>Before we meet</b> %(prep)s</p><p class="svc-note">%(note)s</p>%(extra)s'
      '<p class="svc-cta"><a class="btn btn-primary" href="%(href)s" target="_blank" rel="noopener">%(cta)s</a></p></div></div></div>'
      ) % dict(o, base=base, lis=lis, prep=PREP, extra=extra)

WHY=('<details class="svc-why"><summary>Why the name superpositioning?</summary><p>In quantum physics, a system in superposition holds several '
     'possible states at once until it is measured. Quantum biology studies where living things put quantum effects to work, from hydrogen '
     'tunneling in enzymes to the way some migratory birds may sense Earth&rsquo;s magnetic field. While I research your idea, I keep several '
     'possible answers open instead of settling on the first one.</p></details>')
GROUP='<p class="svc-group"><a href="mailto:info@nexuslabspace.com?subject=Group%20superpositioning%20session">Booking for a group? Tell me about it</a></p>'

# Consultancy
p='consultancy/index.html'; s=open(p).read()
i=s.index('<div class="op-detail" id="op-call"'); j=s.index('<div class="op-detail" id="op-strategy"')
s=s[:i]+'<div class="op-detail op-svc" id="op-call" data-k="call" hidden>'+block(OFFERS['sp'],'../',WHY+GROUP)+'</div>'+s[j:]
i=s.index('<div class="op-detail" id="op-strategy"'); j=s.index('</div></div>\n  </div>\n</section>',i)+len('</div>')
s=s[:i]+'<div class="op-detail op-svc" id="op-strategy" data-k="strategy" hidden>'+block(OFFERS['strategy'],'../')+'</div>'+s[j:]
open(p,'w').write(s)

# Contact
p='contact/index.html'; s=open(p).read()
for key,o,ex in [('strategy',OFFERS['strategy'],''),('superpositioning',OFFERS['sp'],GROUP)]:
    i=s.index('<template id="co-t-%s">'%key); j=s.index('</template>',i)
    s=s[:i]+'<template id="co-t-%s">'%key+block(o,'../',ex)+s[j:]
open(p,'w').write(s)
print('ok')

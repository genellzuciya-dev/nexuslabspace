/* Nexus Lab Space biological illustration exhibit
   One component for every organism in assets/bio/organisms/<id>/.

   Usage:
     <figure class="bio-exhibit" data-organism="rock-ants" data-mode="full" data-fig="Fig. 03"></figure>
     <script src="/assets/bio/bio-exhibit.js" defer></script>

   data-mode     full (views, placard, anatomy, sources, disclosure) | ambient (illustration only, normal view)
   data-fig      optional figure label for the placard
   data-placard  "off" hides the placard (ambient heroes that caption it elsewhere)
   data-motion   "external" when the host page provides its own pause control
   data-eager    load immediately instead of when scrolled near

   Every instance gets its own ID prefix, so several exhibits can share a page.
   Views only switch authored groups (from organism.json viewCss); nothing is simulated.
   Decorative motion is limited to authored hook groups, pauses off screen, can be
   paused by the visitor and is off for prefers-reduced-motion. */
(function () {
  'use strict';
  var script = document.currentScript;
  var BASE = (script && script.src ? script.src.replace(/[^/]*$/, '') : '/assets/bio/') + 'organisms/';
  var DISCLOSURE = 'Scientifically informed, conceptual illustrations. Interactive states illustrate biological strategies rather than simulate or predict biological outcomes. Specialist review is forthcoming.';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counter = 0, cssDone = {}, cache = {};

  function get(url, type) {
    if (!cache[url]) cache[url] = fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return type === 'json' ? r.json() : r.text();
    });
    return cache[url];
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* Parse an SVG and give every ID, url(#...) and href="#..." a per-instance prefix.
     The original ID is kept in data-bio-id so view CSS can target it. */
  function scopeSvg(text, pfx) {
    var doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    var svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('not an svg');
    var fix = function (v) { return v.replace(/url\(#([^)]+)\)/g, function (m, id) { return 'url(#' + pfx + id + ')'; }); };
    var all = svg.querySelectorAll('*');
    if (svg.id) { svg.setAttribute('data-bio-id', svg.id); svg.id = pfx + svg.id; }
    for (var i = 0; i < all.length; i++) {
      var n = all[i], attrs = n.attributes;
      if (n.id) { n.setAttribute('data-bio-id', n.id); n.id = pfx + n.id; }
      for (var j = 0; j < attrs.length; j++) {
        var a = attrs[j];
        if (a.name === 'href' || a.name === 'xlink:href') { if (a.value.charAt(0) === '#') n.setAttribute(a.name, '#' + pfx + a.value.slice(1)); }
        else if (a.value.indexOf('url(#') > -1) n.setAttribute(a.name, fix(a.value));
      }
      if (n.nodeName.toLowerCase() === 'style') n.textContent = fix(n.textContent);
    }
    svg.removeAttribute('width'); svg.removeAttribute('height');
    return document.importNode(svg, true);
  }

  /* organism.json viewCss is written for the demo's ".stage[data-state=x]".
     Rewrite selectors (never declarations) for this component. */
  function viewCss(id, css) {
    var out = '';
    css.split('}').forEach(function (rule) {
      var k = rule.indexOf('{'); if (k < 0) return;
      var sel = rule.slice(0, k), decl = rule.slice(k + 1);
      sel = sel.split(',').map(function (s) {
        return s.trim()
          .replace(/\.stage\[data-state=([\w-]+)\]/g, '.bex-stage[data-org="' + id + '"][data-state="$1"]')
          .replace(/#([A-Za-z][\w-]*)/g, '[data-bio-id="$1"]');
      }).join(',');
      out += sel + '{' + decl + '}\n';
    });
    return out;
  }
  function addCss(id, css) {
    if (cssDone[id]) return; cssDone[id] = true;
    var s = document.createElement('style'); s.setAttribute('data-bio-css', id); s.textContent = viewCss(id, css || '');
    document.head.appendChild(s);
  }

  var MOTION = { leaves: 1, awns: 1, antennae: 1, legs: 1, hover: 1, tail: 1, fins: 1 };
  function tagMotion(svg, manifest) {
    (manifest.animatableGroups || []).forEach(function (gid, i) {
      var g = svg.querySelector('[data-bio-id="' + gid + '"]'); if (!g) return;
      var kind = gid === 'coral-particles' ? 'particles' : gid === 'coral-light-pattern' ? 'light' : gid.split('-').pop();
      if (!MOTION[kind] && kind !== 'particles' && kind !== 'light') return;
      g.classList.add('bex-a', 'bex-a-' + kind);
      g.style.setProperty('--bex-d', (-(i * 0.73) % 5).toFixed(2) + 's');
    });
    /* Ants walk a short way along their heading and back. The ant group keeps its own
       transform, so a wrapper carries the walk. Head points to -x in the ant's frame. */
    var REACH = { forager: 45, nurse: 12 };
    [].slice.call(svg.querySelectorAll('g.worker')).forEach(function (ant, i) {
      var role = ant.classList.contains('forager') ? 'forager' : ant.classList.contains('nurse') ? 'nurse' : '';
      if (!REACH[role]) return;
      var m = /rotate\(\s*(-?[\d.]+)/.exec(ant.getAttribute('transform') || ''), a = (m ? +m[1] : 0) * Math.PI / 180;
      var w = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      w.setAttribute('class', 'bex-a bex-a-walk bex-walk-' + role);
      w.style.setProperty('--bx', (-Math.cos(a) * REACH[role]).toFixed(1) + 'px');
      w.style.setProperty('--by', (-Math.sin(a) * REACH[role]).toFixed(1) + 'px');
      w.style.setProperty('--bex-d', (-(i * 1.37) % 6).toFixed(2) + 's');
      ant.parentNode.insertBefore(w, ant); w.appendChild(ant);
    });
  }

  function placard(root, manifest) {
    var p = el('div', 'bex-placard');
    var fig = root.getAttribute('data-fig');
    p.appendChild(el('span', 'bex-tag', (fig ? fig + ' · ' : '') + 'Conceptual illustration'));
    var sci = el('i', 'bex-sci', manifest.scientificName); p.appendChild(sci);
    p.appendChild(el('span', 'bex-common', manifest.commonName + ' · ' + manifest.lens));
    return p;
  }

  function mount(root) {
    if (root.__bx) return; root.__bx = true;
    var id = root.getAttribute('data-organism'), mode = root.getAttribute('data-mode') || 'full';
    var pfx = 'bx' + (++counter) + '-', dir = BASE + id + '/';
    root.classList.add('bex', 'bex-' + mode); root.setAttribute('data-bx', counter);
    var vitrine = el('div', 'bex-vitrine'), stage = el('div', 'bex-stage');
    stage.setAttribute('data-org', id); stage.setAttribute('data-state', 'normal');
    var fallback = el('img', 'bex-fallback'); fallback.alt = ''; fallback.src = dir + 'preview.jpg'; fallback.loading = 'lazy';
    stage.appendChild(fallback); vitrine.appendChild(stage); root.appendChild(vitrine);

    Promise.all([get(dir + 'organism.json', 'json'), get(dir + 'illustration.svg', 'text')]).then(function (r) {
      var m = r[0], svg = scopeSvg(r[1], pfx);
      addCss(id, m.viewCss);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Conceptual illustration of ' + m.commonName + ' (' + m.scientificName + ')');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      tagMotion(svg, m);
      stage.replaceChild(svg, fallback);
      stage.style.aspectRatio = (m.viewBox || '0 0 940 600').split(/\s+/).slice(2).join('/');
      if (root.getAttribute('data-placard') !== 'off') vitrine.appendChild(placard(root, m));
      if (root.getAttribute('data-motion') !== 'external' && !reduce) {
        var mb = el('button', 'bex-motion', 'Pause motion'); mb.type = 'button'; mb.setAttribute('aria-pressed', 'false');
        mb.addEventListener('click', function () { var on = root.classList.toggle('bex-paused'); mb.setAttribute('aria-pressed', on ? 'true' : 'false'); mb.textContent = on ? 'Play motion' : 'Pause motion'; });
        stage.appendChild(mb);
      }
      if (mode === 'full') buildFull(root, m, stage, dir, pfx);
      root.classList.add('bex-ready');
      root.dispatchEvent(new CustomEvent('bx:ready', { bubbles: true, detail: { organism: id } }));
    }).catch(function (e) {
      root.classList.add('bex-error');
      if (window.console) console.warn('[bio-exhibit]', id, e);
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { root.classList.toggle('bex-off', !es[0].isIntersecting); }).observe(root);
  }

  function buildFull(root, m, stage, dir, pfx) {
    var name = m.commonName;
    var group = el('div', 'bex-views'); group.setAttribute('role', 'group'); group.setAttribute('aria-label', 'Illustrated views: ' + name);
    var explain = el('p', 'bex-explain'); explain.setAttribute('aria-live', 'polite');
    var buttons = (m.views || []).map(function (v, i) {
      var b = el('button', 'bex-view', v.label); b.type = 'button'; b.setAttribute('data-view', v.id); b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () { setView(v.id); });
      group.appendChild(b); return b;
    });
    function setView(vid) {
      var v = (m.views || []).filter(function (x) { return x.id === vid; })[0]; if (!v) return;
      stage.setAttribute('data-state', vid);
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === vid ? 'true' : 'false'); });
      explain.textContent = v.explanation;
    }
    var panel = el('div', 'bex-panel');
    panel.appendChild(group); panel.appendChild(explain);
    panel.appendChild(el('p', 'bex-note', root.getAttribute('data-disclosure') || DISCLOSURE));

    var anat = el('details', 'bex-more'); var as = el('summary', null, 'Show anatomy'); anat.appendChild(as);
    var abox = el('div', 'bex-anatomy'); anat.appendChild(abox);
    anat.addEventListener('toggle', function () {
      if (!anat.open || abox.firstChild) return;
      get(dir + 'anatomy.svg', 'text').then(function (t) {
        var a = scopeSvg(t, pfx + 'an-'); a.setAttribute('role', 'img'); a.setAttribute('aria-label', 'Anatomy schematic: ' + name + ', not to scale'); abox.appendChild(a);
      }).catch(function () { abox.textContent = 'Anatomy schematic unavailable.'; });
    });
    var src = el('details', 'bex-more'); src.appendChild(el('summary', null, 'Illustration sources'));
    var ol = el('ol', 'bex-refs');
    (m.references || []).forEach(function (r) {
      var li = el('li'), href = r.doi ? 'https://doi.org/' + r.doi : r.url;
      var a = el('a', null, r.title); a.href = href; a.target = '_blank'; a.rel = 'noopener';
      li.appendChild(a); li.appendChild(document.createTextNode('. ' + r.journal + (r.year ? ' (' + r.year + ')' : '') + (r.role === 'primary' ? ' · primary' : '')));
      ol.appendChild(li);
    });
    src.appendChild(ol);
    src.appendChild(el('p', 'bex-prov', 'Original artwork by Nexus Lab Space LLC. ' + (m.tier ? m.tier.charAt(0).toUpperCase() + m.tier.slice(1) : '') + '; ' + (m.reviewStatus || '') + '.'));
    var more = el('div', 'bex-extra'); more.appendChild(anat); more.appendChild(src);
    panel.appendChild(more);
    root.appendChild(panel);
    setView((m.views && m.views[0] && m.views[0].id) || 'normal');
  }

  function init(scope) {
    var nodes = (scope || document).querySelectorAll('.bio-exhibit[data-organism]');
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es, obs) {
      es.forEach(function (e) { if (e.isIntersecting) { obs.unobserve(e.target); mount(e.target); } });
    }, { rootMargin: '400px 0px' }) : null;
    for (var i = 0; i < nodes.length; i++) {
      if (!io || nodes[i].hasAttribute('data-eager')) mount(nodes[i]); else io.observe(nodes[i]);
    }
  }
  window.BioExhibit = { init: init, mount: mount, DISCLOSURE: DISCLOSURE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})();

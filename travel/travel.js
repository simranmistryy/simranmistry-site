/* Travel Log renderer — builds the index and country pages from data.js.
   You shouldn't need to edit this file to add content. */
(() => {
  const T = window.TRAVEL || { countries: [] };
  const page = document.body.dataset.page; // 'index' | 'country'
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  /* ---------- Shell: background, home badge, nav ---------- */
  const heart = 'M26,47 C9,35 2,25.5 2,15.5 C2,7.5 8,2 15,2 C19.8,2 24,4.8 26,9 C28,4.8 32.2,2 37,2 C44,2 50,7.5 50,15.5 C50,25.5 43,35 26,47 Z';
  const links = [['../work.html', 'Work'], ['../content.html', 'Content'], ['../portfolio.html', 'Portfolio', true], ['../shop.html', 'Shop'], ['../index.html#contact', 'Contact']];
  const ground = el('<div class="tl-ground"></div>');
  ground.innerHTML =
    '<div class="tl-blobs" aria-hidden="true"><div class="a"></div><div class="b"></div><div class="c"></div></div>' +
    `<a class="tl-home" href="../index.html" aria-label="Home"><svg viewBox="0 0 52 52"><path d="${heart}" fill="rgba(255,250,250,0.7)" stroke="rgba(255,255,255,0.9)" stroke-width="1.5"/></svg><span>SM</span></a>` +
    '<div class="tl-navwrap"><nav class="tl-nav">' +
    links.map(([h, t, on]) => `<a href="${h}"${on ? ' class="on"' : ''}>${t}</a>`).join('<span class="dot" aria-hidden="true">•</span>') +
    '</nav></div><main class="tl-main"></main>';
  document.body.prepend(ground);
  const main = ground.querySelector('main');
  const onScroll = () => document.body.classList.toggle('tl-scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Index ---------- */
  if (page === 'index') {
    const cards = T.countries.map((c) => {
      const years = [...new Set(c.trips.map((t) => (t.when.match(/\d{4}/) || [])[0]).filter(Boolean))];
      const yr = years.length ? "'" + years.map((y) => y.slice(2)).join(", '") : '';
      const cities = c.maps.map((m) => m.label).join(' · ');
      const img = c.cover ? `<img src="${esc(c.cover)}" alt="${esc(c.name)}" loading="lazy">` : '<div class="tl-empty">Cover photo — ' + esc(c.name) + '</div>';
      return `<a class="tl-country" href="${esc(c.slug)}.html"><div class="frame">${img}<div class="tl-chip"><span>${esc(c.name)}</span><span>${esc(yr)}</span></div></div>` +
        `<div class="sub">${esc(cities)} — ${plural(c.trips.length, 'trip')}</div></a>`;
    }).join('');
    const trips = T.countries.reduce((n, c) => n + c.trips.length, 0);
    main.innerHTML =
      '<section class="tl-section tl-hero"><div class="tl-kicker"><a href="../portfolio.html#travel">← I am a Traveler</a></div>' +
      '<h1 class="tl-title">The Travel Log</h1>' +
      '<p class="tl-dek">Photo dumps, half-written diaries and every spot I saved — one page per country, one map per city.</p></section>' +
      `<section class="tl-section"><div class="tl-head"><h2>Where I’ve been</h2><span class="meta">${plural(T.countries.length, 'country')} · ${plural(trips, 'trip')}</span></div>` +
      `<div class="tl-grid">${cards}<div class="tl-country tl-soon"><div class="frame"><div class="tl-empty">Next stamp, pending</div></div></div></div></section>` +
      '<div class="tl-sign">SM ♡</div>';
    document.title = 'The Travel Log — Simran Mistry';
    return;
  }

  /* ---------- Country ---------- */
  const c = T.countries.find((x) => x.slug === document.body.dataset.country);
  if (!c) { main.innerHTML = '<section class="tl-section tl-hero"><h1 class="tl-title">Not found</h1><p class="tl-dek"><a href="index.html">Back to the travel log</a></p></section>'; return; }
  document.title = c.name + ' — The Travel Log — Simran Mistry';
  const mapById = Object.fromEntries(c.maps.map((m) => [m.id, m]));

  const mapCard = (m) => {
    const n = m.pins.length;
    const tag = m.url ? 'a' : 'div';
    const attrs = m.url ? ` href="${esc(m.url)}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="tl-map" id="map-${esc(m.id)}"${attrs}><div class="frame"><div class="leaf" data-map="${esc(m.id)}"></div><div class="wash"></div>` +
      `<div class="tl-chip tl">${esc(m.label)}${m.scope === 'country' ? ' · whole country' : ''}</div>` +
      `<div class="tl-chip br">${n ? plural(n, 'spot') : 'Pins coming soon'}</div></div>` +
      `<div class="row"><span class="name">${esc(m.label)}, mapped</span><span class="cta">${m.url ? 'Open in Google Maps →' : 'List link coming soon'}</span></div>` +
      (m.blurb ? `<div class="blurb">${esc(m.blurb)}</div>` : '') + `</${tag}>`;
  };

  const tripHtml = (t, ti) => {
    const m = mapById[t.map];
    const facts = (t.highlights || []).map((h) => `<div><dt>${esc(h.label)}</dt><dd>${esc(h.value)}</dd></div>`).join('');
    const side = facts || m
      ? `<aside class="tl-facts"><dl style="margin:0">${facts || '<div><dt>Where</dt><dd>' + esc(t.title) + '</dd></div>'}</dl>` +
        (m ? `<a class="tl-pill maplink" href="#map-${esc(m.id)}">The ${esc(m.label)} map ↑</a>` : '') + '</aside>'
      : '';
    const photos = t.photos.length
      ? t.photos.map((p, i) => `<figure class="${p.tall ? 'tall' : ''}" data-trip="${ti}" data-i="${i}"><img src="${esc(p.src)}" alt="${esc(p.caption || t.title)}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('')
      : [1, 0, 0, 1, 0, 1].map((tall) => `<div class="tl-empty${tall ? ' tall' : ''}">Photo — ${esc(t.title)}</div>`).join('');
    return `<article class="tl-trip" id="${esc(t.id)}"><div class="when">${esc(t.when)}</div><h3>${esc(t.title)}</h3>` +
      `<div class="body${side ? '' : ' solo'}"><div>${(t.intro || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div>${side}</div>` +
      `<div class="tl-dump">${photos}</div></article>`;
  };

  main.innerHTML =
    `<section class="tl-section tl-hero"><div class="tl-kicker"><a href="index.html">← The Travel Log</a></div>` +
    `<h1 class="tl-title">${esc(c.name)}</h1>` + (c.tagline ? `<p class="tl-dek">${esc(c.tagline)}</p>` : '') + '</section>' +
    `<section class="tl-section"><div class="tl-head"><h2>The map${c.maps.length > 1 ? 's' : ''}</h2><span class="meta">Every spot I saved — tap to open in Google Maps</span></div>` +
    `<div class="tl-maps${c.maps.length === 1 ? ' one' : ''}">${c.maps.map(mapCard).join('')}</div></section>` +
    `<section class="tl-section"><div class="tl-head"><h2>The trips</h2><span class="meta">${plural(c.trips.length, 'visit')}, newest first</span></div>` +
    c.trips.map(tripHtml).join('') + '</section><div class="tl-sign">SM ♡</div>';

  /* ---------- Map previews (Leaflet, view-only) ---------- */
  const drawMaps = () => {
    if (!window.L) return;
    document.querySelectorAll('.leaf[data-map]').forEach((box) => {
      const m = mapById[box.dataset.map];
      const map = L.map(box, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, attributionControl: true })
        .setView(m.center, m.zoom);
      const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
      L.tileLayer(esri + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, attribution: 'Tiles © Esri' }).addTo(map);
      L.tileLayer(esri + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);
      const icon = (cls) => L.divIcon({ className: '', html: `<div class="tl-pin ${cls}"></div>`, iconSize: [18, 18], iconAnchor: [9, 18] });
      if (m.pins.length) {
        const pts = m.pins.map((p) => [p.lat, p.lng]);
        pts.forEach((pt) => L.marker(pt, { icon: icon(''), interactive: false }).addTo(map));
        if (pts.length > 1) map.fitBounds(pts, { padding: [48, 48], maxZoom: 15 });
      } else {
        L.marker(m.center, { icon: icon('center'), interactive: false }).addTo(map);
      }
    });
  };
  if (window.L) drawMaps();
  else {
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    js.onload = drawMaps;
    document.head.appendChild(js);
  }

  /* ---------- Lightbox ---------- */
  const lb = el('<div class="tl-lb" role="dialog" aria-modal="true"><button class="prev" aria-label="Previous">←</button><img alt=""><button class="next" aria-label="Next">→</button><div class="cap"></div></div>');
  document.body.appendChild(lb);
  let cur = null;
  const show = (ti, i) => {
    const ph = c.trips[ti].photos; i = (i + ph.length) % ph.length; cur = [ti, i];
    lb.querySelector('img').src = ph[i].src;
    lb.querySelector('.cap').textContent = ph[i].caption || '';
    lb.classList.add('open');
  };
  main.addEventListener('click', (e) => { const f = e.target.closest('figure[data-trip]'); if (f) show(+f.dataset.trip, +f.dataset.i); });
  lb.addEventListener('click', (e) => {
    if (e.target.classList.contains('prev')) show(cur[0], cur[1] - 1);
    else if (e.target.classList.contains('next')) show(cur[0], cur[1] + 1);
    else lb.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowLeft') show(cur[0], cur[1] - 1);
    if (e.key === 'ArrowRight') show(cur[0], cur[1] + 1);
  });
})();

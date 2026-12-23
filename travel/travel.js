/* Travel Log renderer — builds the index and country pages from data.js.
   You shouldn't need to edit this file to add content. */
(() => {
  const T = window.TRAVEL || { countries: [] };
  const page = document.body.dataset.page; // 'index' | 'country'
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const plural = (n, w, many) => n + ' ' + (n === 1 ? w : many || w + 's');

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
      const trips = c.cities.flatMap((x) => x.trips || []);
      const years = [...new Set(trips.map((t) => ((t.when || '').match(/\d{4}/) || [])[0]).filter(Boolean))];
      const yr = years.length ? "'" + years.map((y) => y.slice(2)).join(", '") : '';
      const cities = c.cities.map((x) => x.name).join(' · ');
      const img = c.cover ? `<img src="${esc(c.cover)}" alt="${esc(c.name)}" loading="lazy">` : '<div class="tl-empty">Cover photo — ' + esc(c.name) + '</div>';
      return `<a class="tl-country" href="${esc(c.slug)}.html"><div class="frame">${img}<div class="tl-chip"><span>${esc(c.name)}</span><span>${esc(yr)}</span></div></div>` +
        `<div class="sub">${esc(cities)}${trips.filter((t) => t.when).length ? ' — ' + plural(trips.filter((t) => t.when).length, 'trip') : ''}</div></a>`;
    }).join('');
    const cityCount = T.countries.reduce((n, c) => n + c.cities.length, 0);
    main.innerHTML =
      '<section class="tl-section tl-hero"><div class="tl-kicker"><a href="../portfolio.html#travel">← I am a Traveler</a></div>' +
      '<h1 class="tl-title">The Travel Log</h1>' +
      '<p class="tl-dek">Photo dumps, half-written diaries and every spot I saved — one page per country, one map per city.</p></section>' +
      `<section class="tl-section"><div class="tl-head"><h2>Where I’ve been</h2><span class="meta">${plural(T.countries.length, 'country', 'countries')} · ${plural(cityCount, 'city', 'cities')}</span></div>` +
      `<div class="tl-grid">${cards}<div class="tl-country tl-soon"><div class="frame"><div class="tl-empty">Next stamp, pending</div></div></div></div></section>` +
      '<div class="tl-sign">SM ♡</div>';
    document.title = 'The Travel Log — Simran Mistry';
    return;
  }

  /* ---------- Country ---------- */
  const c = T.countries.find((x) => x.slug === document.body.dataset.country);
  if (!c) { main.innerHTML = '<section class="tl-section tl-hero"><h1 class="tl-title">Not found</h1><p class="tl-dek"><a href="index.html">Back to the travel log</a></p></section>'; return; }
  document.title = c.name + ' — The Travel Log — Simran Mistry';

  // Guides can live inline (city.guide) or in travel/guides/<city>.js (window.TRAVEL_GUIDES).
  c.cities.forEach((city) => { if (!city.guide) city.guide = (window.TRAVEL_GUIDES || {})[city.id] || []; });
  const placesOf = (city) => (city.guide || []).flatMap((s) => s.places);
  // A guide "tracks" been/not-been only when some place has mine: true.
  const tracks = (city) => placesOf(city).some((p) => p.mine);
  const mapsUrl = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ', ' + (p.addr || ''));
  const two = (n) => String(n).padStart(2, '0');
  const PHOTO_SLOTS = 12;

  /* Carousel: photos mixed with starred favourite spots */
  const carousel = (city, ci) => {
    const photos = (city.photos || []).length
      ? city.photos.map((p, i) => `<figure class="tl-slide photo" data-city="${ci}" data-i="${i}"><img src="${esc(p.src)}" alt="${esc(p.caption || city.name)}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`)
      : Array.from({ length: PHOTO_SLOTS }, (_, i) => `<div class="tl-slide photo tl-empty">Photo ${two(i + 1)}</div>`);
    const stars = placesOf(city).filter((p) => p.star).map((p) => {
      const sect = city.guide.find((s) => s.places.includes(p));
      return `<a class="tl-slide spot" href="${esc(mapsUrl(p))}" target="_blank" rel="noopener">` +
        `<div class="kick"><span>${esc(sect ? sect.tab || sect.title : '')}</span><span>${tracks(city) ? '♡ Fave' : 'Start here'}</span></div>` +
        `<h3>${esc(p.name)}</h3><p>${esc(p.note)}</p>` +
        `<div class="foot"><span>${esc(p.area || '')}</span><span class="go">Maps ↗</span></div></a>`;
    });
    const slides = [];
    for (let i = 0; i < Math.max(photos.length, stars.length); i++) {
      if (photos[i]) slides.push(photos[i]);
      if (stars[i]) slides.push(stars[i]);
    }
    return `<div class="tl-carousel"><div class="tl-track" tabindex="0">${slides.join('')}</div>` +
      '<div class="tl-carnav"><button type="button" class="prev" aria-label="Scroll back">←</button><button type="button" class="next" aria-label="Scroll forward">→</button></div></div>';
  };

  /* Letter (2/3) + trip notes (1/3) */
  const letter = (city) => {
    const body = (city.letter || []).length
      ? city.letter.map((p) => `<p>${esc(p)}</p>`).join('')
      : `<p class="ph">My letter to ${esc(city.name)} goes here: what it felt like, what surprised me, what I’d tell it if it could read.</p>`;
    return `<article class="tl-letter"><div class="dear">Dear ${esc(city.name)},</div><div class="txt">${body}</div><div class="love">Love, Simran</div></article>`;
  };
  const NOTE_ROWS = [['when', 'When'], ['days', 'How long'], ['season', 'Season'], ['stay', 'Stayed'], ['notes', 'Notes']];
  const tripNotes = (city) => {
    const trips = (city.trips || []).length ? city.trips : [{}];
    return '<aside class="tl-notes"><div class="kick">' + (trips.length > 1 ? plural(trips.length, 'trip') : 'The trip') + '</div>' +
      trips.map((t, i) => `<div class="trip">${trips.length > 1 ? `<div class="num">Trip ${two(i + 1)}</div>` : ''}<dl>` +
        NOTE_ROWS.map(([k, label]) => `<div><dt>${label}</dt><dd${t[k] ? '' : ' class="ph"'}>${esc(t[k] || '—')}</dd></div>`).join('') +
        '</dl></div>').join('') + '</aside>';
  };

  /* Full-width map panel */
  const mapPanel = (city, ci) => {
    const all = placesOf(city), mine = all.filter((p) => p.mine).length, url = city.map && city.map.url;
    const tag = url ? 'a' : 'div', attrs = url ? ` href="${esc(url)}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="tl-map" id="map-${esc(city.id)}"${attrs}><div class="frame"><div class="leaf" data-city="${ci}"></div><div class="wash"></div>` +
      `<div class="tl-chip tl">${esc(city.name)}</div>` +
      `<div class="tl-chip tr">${url ? 'Open the list ↗' : 'List link coming soon'}</div>` +
      (!all.length ? '<div class="tl-chip bl">Pins coming soon</div>'
        : tracks(city) ? `<div class="tl-chip bl"><i class="dot mine"></i>Been · ${mine}<i class="dot next"></i>Next time · ${all.length - mine}</div>`
        : `<div class="tl-chip bl"><i class="dot mine"></i>${plural(all.length, 'place')}</div>`) +
      `</div></${tag}>`;
  };

  /* Category list panels */
  const row = (p) => `<li><a class="${p.mine ? 'mine' : 'next'}" href="${esc(mapsUrl(p))}" target="_blank" rel="noopener">` +
    `<div class="l1"><span class="nm">${p.mine ? '<i>♡</i>' : ''}${esc(p.name)}</span><span class="ar">${esc(p.area || '')}</span></div>` +
    `<div class="nt">${esc(p.note)}</div></a></li>`;
  const panel = (s, tracked) => {
    if (!tracked) return `<section class="tl-panel"><div class="kick"><span>${plural(s.places.length, 'place')}</span>` +
      (s.list ? `<a href="${esc(s.list)}" target="_blank" rel="noopener">Open this list ↗</a>` : '') + '</div>' +
      `<h4>${esc(s.title)}</h4><ul>${s.places.map(row).join('')}</ul></section>`;
    const mine = s.places.filter((p) => p.mine), next = s.places.filter((p) => !p.mine);
    return `<section class="tl-panel"><div class="kick"><span>${plural(s.places.length, 'place')}</span>` +
      (s.list ? `<a href="${esc(s.list)}" target="_blank" rel="noopener">Open this list ↗</a>` : '') + '</div>' +
      `<h4>${esc(s.title)}</h4>` +
      (mine.length ? `<ul>${mine.map(row).join('')}</ul>` : '') +
      (next.length ? `<div class="sep">Saved for next time</div><ul>${next.map(row).join('')}</ul>` : '') + '</section>';
  };

  const chapter = (city, ci) =>
    `<section class="tl-city" id="${esc(city.id)}">` +
    (c.cities.length > 1 ? `<div class="tl-section tl-cityhead"><div class="tl-kicker">${two(ci + 1)} / ${two(c.cities.length)}</div><h2>${esc(city.name)}</h2></div>` : '') +
    carousel(city, ci) +
    `<div class="tl-section"><div class="tl-story">${letter(city)}${tripNotes(city)}</div></div>` +
    `<div class="tl-section"><div class="tl-head"><h2>The map</h2><span class="meta">Every spot I saved in ${esc(city.name)} — tap a place to open it in Google Maps</span></div>${mapPanel(city, ci)}` +
    ((city.guide || []).length ? `<div class="tl-panels">${city.guide.map((s) => panel(s, tracks(city))).join('')}</div>` : '') + '</div>' +
    '</section>';

  main.innerHTML =
    `<section class="tl-section tl-hero"><div class="tl-kicker"><a href="index.html">← The Travel Log</a></div>` +
    `<h1 class="tl-title">${esc(c.cities.length === 1 ? c.cities[0].name : c.name)}</h1>` +
    `<p class="tl-dek">${esc(c.cities.length === 1 ? c.name + (c.tagline ? ' — ' + c.tagline : '') : c.tagline || '')}</p>` +
    (c.cities.length > 1 ? `<nav class="tl-citynav">${c.cities.map((x) => `<a class="tl-pill" href="#${esc(x.id)}">${esc(x.name)}</a>`).join('')}</nav>` : '') +
    '</section>' + c.cities.map(chapter).join('') + '<div class="tl-sign">SM ♡</div>';

  /* ---------- Carousel arrows ---------- */
  main.querySelectorAll('.tl-carousel').forEach((car) => {
    const track = car.querySelector('.tl-track');
    const step = (d) => track.scrollBy({ left: d * Math.max(track.clientWidth * 0.8, 280), behavior: 'smooth' });
    car.querySelector('.prev').addEventListener('click', () => step(-1));
    car.querySelector('.next').addEventListener('click', () => step(1));
    const sync = () => {
      car.querySelector('.prev').disabled = track.scrollLeft < 8;
      car.querySelector('.next').disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });

  /* ---------- Map previews (Leaflet, view-only) ---------- */
  const drawMaps = () => {
    if (!window.L) return;
    document.querySelectorAll('.leaf[data-city]').forEach((box) => {
      const city = c.cities[+box.dataset.city], m = city.map || {};
      const map = L.map(box, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, attributionControl: true })
        .setView(m.center || [0, 0], m.zoom || 12);
      const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
      L.tileLayer(esri + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, attribution: 'Tiles © Esri' }).addTo(map);
      L.tileLayer(esri + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);
      const icon = (cls) => L.divIcon({ className: '', html: `<div class="tl-pin ${cls}"></div>`, iconSize: [18, 18], iconAnchor: [9, 18] });
      const pins = placesOf(city).filter((p) => p.lat).map((p) => (tracks(city) ? p : { ...p, mine: true }));
      if (pins.length) {
        pins.filter((p) => !p.mine).forEach((p) => L.marker([p.lat, p.lng], { icon: icon('next'), interactive: false }).addTo(map));
        pins.filter((p) => p.mine).forEach((p) => L.marker([p.lat, p.lng], { icon: icon(''), interactive: false }).addTo(map));
        // Frame the places I've been; far-flung "next time" pins can sit off the edge.
        let core = (pins.some((p) => p.mine) ? pins.filter((p) => p.mine) : pins).map((p) => [p.lat, p.lng]);
        // Ignore stray far-off pins when framing: keep those within 3× the typical distance from the middle.
        if (core.length > 4) {
          const mid = (i) => core.map((c) => c[i]).sort((x, y) => x - y)[core.length >> 1];
          const m0 = mid(0), m1 = mid(1), dist = (c) => Math.hypot(c[0] - m0, (c[1] - m1) * Math.cos(m0 * Math.PI / 180));
          const typical = core.map(dist).sort((x, y) => x - y)[core.length >> 1];
          const kept = core.filter((c) => dist(c) <= Math.max(typical * 3, 0.02));
          if (kept.length >= 3) core = kept;
        }
        if (core.length > 1) map.fitBounds(core, { padding: [48, 48], maxZoom: 15 });
        else map.setView(core[0], 14);
      } else {
        L.marker(m.center || [0, 0], { icon: icon('center'), interactive: false }).addTo(map);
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
  const show = (ci, i) => {
    const ph = c.cities[ci].photos; i = (i + ph.length) % ph.length; cur = [ci, i];
    lb.querySelector('img').src = ph[i].src;
    lb.querySelector('.cap').textContent = ph[i].caption || '';
    lb.classList.add('open');
  };
  main.addEventListener('click', (e) => { const f = e.target.closest('figure[data-city]'); if (f) show(+f.dataset.city, +f.dataset.i); });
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

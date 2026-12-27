/* Renders a card from <body data-theme="..."> */
(function () {
  const key = document.body.dataset.theme, T = THEMES[key], { data: D, shared } = Custom.load(key);
  const royalWeddingTheme = key === 'mor-mahal';
  const palette = royalWeddingTheme ? ['#06332b','#0d5446','#e6c36a','#fbf3dc','#1aa394'] : T.colors;
  const [deep, mid, gold, paper, accent] = palette;
  Object.entries({ deep, mid, gold, paper, accent }).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));
  if (royalWeddingTheme) document.body.classList.add('royal-wedding-theme');
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const eventType = (event) => {
    const name = String(event).toLowerCase().replace(/[^a-z]/g, '');
    if (name.includes('mehendi') || name.includes('mehndi')) return 'mehendi';
    if (name.includes('nikah')) return 'nikah';
    if (name.includes('walima')) return 'walima';
    return '';
  };
  const safe = (u) => /^(https:\/\/|assets\/)/.test(u) ? (u.startsWith('assets/') ? '../../' + u : u) : '';
  const whatsappNumber = String(D.whatsapp || '').replace(/\D/g, '');
  const whatsappReady = whatsappNumber.length >= 8 && whatsappNumber.length <= 15;
  const verb = D.host.includes('&') ? 'invite' : 'invites';
  const names = D.n2 ? `${h(D.n1)} <i>&amp;</i> ${h(D.n2)}` : h(D.n1);
  const emblem = key === 'mor-mahal' ? '✦' : T.icon;
  const initials = ((D.n1[0] || '') + (D.n2 ? '&' + D.n2[0] : '')).toUpperCase();
  const when = new Date(`${D.date}T${D.time || '00:00'}`);
  const nice = (s) => { const d = new Date(s + 'T00:00'); return isNaN(d) ? s : d.toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' }); };
  const clock = (s) => { const [a, b] = String(s).split(':'); return b === undefined ? s : `${(+a % 12) || 12}:${b} ${+a < 12 ? 'am' : 'pm'}`; };
  const map = (v) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v);
  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const cal = isNaN(when) ? '' : 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent(`${T.title}: ${D.n1}${D.n2 ? ' & ' + D.n2 : ''}`) + `&dates=${stamp(when)}/${stamp(new Date(+when + 4 * 36e5))}&location=${encodeURIComponent(D.venue)}`;
  document.title = `${D.n1}${D.n2 ? ' & ' + D.n2 : ''} · ${T.title}`;

  document.body.innerHTML = `
  <div id="opener" class="${royalWeddingTheme || T.opener === 'seal' ? 'royal' : T.opener}">
    ${royalWeddingTheme ? '<div class="opening-envelope-art" aria-hidden="true"></div>' : ''}
    ${royalWeddingTheme ? '<div class="royal-silk silk-l" aria-hidden="true"></div><div class="royal-silk silk-r" aria-hidden="true"></div>' : ''}
    <div class="royal-frame"></div>
    <span class="crown" aria-hidden="true">${emblem}</span>
    <p class="kicker open-kicker">${h(D.host)} ${verb} you</p>
    <h1 class="script open-name couple-names">${names}</h1>
    ${royalWeddingTheme ? `<div class="opening-details">
      <p class="opening-blessing">Bismillah ir-Rahman ir-Raheem</p>
      <p>${h(D.heading)}</p>
      <strong>${h(nice(D.date))}</strong>
      <p>${h(D.venue)} · ${h(clock(D.time))}</p>
    </div>` : ''}
    <button id="open" aria-label="Open invitation">
      ${T.opener === 'envelope' && !royalWeddingTheme ? '<span class="flap"></span><span class="letter"></span>' : ''}
      <span class="seal">${royalWeddingTheme ? `<img class="wax-seal-art" src="../../assets/images/wax-seal.webp" alt=""><span class="seal-initials">${h(initials)}</span>` : h(initials)}</span>
    </button>
    <p class="hint">Tap the ${royalWeddingTheme ? 'seal' : T.opener === 'door' ? 'doors' : T.opener} to open</p>
    ${T.opener === 'door' && !royalWeddingTheme ? '<div class="leaf l"></div><div class="leaf r"></div>' : ''}
  </div>
  <main${royalWeddingTheme ? ' class="royal-wedding-main"' : ''}>
    <section class="hero reveal">
      ${royalWeddingTheme ? '<img class="photo-frame-art" src="../../assets/images/photo-frame.webp" alt="" aria-hidden="true">' : ''}
      <div class="icon">${emblem}</div>
      ${royalWeddingTheme ? `<p class="royal-wedding-host">${h(D.host)} ${verb} you</p>` : ''}
      <p class="kicker">${h(D.heading)}</p>
      <h1 class="script couple-names">${names}</h1>
      ${safe(D.photo) ? `<div class="photo-frame"><img class="photo" src="${h(safe(D.photo))}" alt="Photo"><img class="photo-frame-overlay" src="../../assets/images/photo-frame.webp" alt="" aria-hidden="true"></div>` : ''}
      ${royalWeddingTheme ? `<div class="opening-details">
        <p class="opening-blessing">Bismillah ir-Rahman ir-Raheem</p>
        <strong>${h(nice(D.date))}</strong>
        <p>${h(D.venue)} · ${h(clock(D.time))}</p>
      </div>` : ''}
      <p>${h(D.message)}</p>
      ${royalWeddingTheme ? '<p class="royal-wedding-scroll">Scroll to explore <span aria-hidden="true">⌄</span></p>' : ''}
      <button class="btn ghost secret-trigger" type="button">Find the hidden wish <span aria-hidden="true">✦</span></button>
      <div class="secret-wish" aria-live="polite" hidden>
        <span>${T.icon}</span>
        <strong>${h(D.host)} sends a special blessing</strong>
        <p>May every moment of this celebration bring you joy, love and beautiful memories.</p>
      </div>
    </section>
    <section class="reveal">
      <h2>A little surprise</h2>
      <p>Scratch to reveal the date</p>
      <div class="scratch"><div><strong>${h(nice(D.date))}</strong><br>${h(clock(D.time))}<br>${h(D.venue)}</div><canvas></canvas></div>
      <button class="btn ghost" id="skip">Reveal without scratching</button>
    </section>
    <section class="reveal">
      <h2>Counting down</h2>
      <div id="count"></div>
      ${cal ? `<a class="btn" href="${cal}" target="_blank" rel="noopener">Add to calendar</a>` : ''}
      <a class="btn" href="${map(D.venue)}" target="_blank" rel="noopener">Get directions</a>
    </section>
    ${D.events.length ? `<section class="reveal celebrations"><h2>The celebrations</h2>${D.events.map(e => `
      <article class="wedding-event" data-event-type="${eventType(e.event)}"><h3>${h(e.event)}</h3><p>${h(nice(e.date))} · ${h(clock(e.time))}<br>${h(e.venue)}</p>
      <a href="${map(e.venue)}" target="_blank" rel="noopener">Location</a></article>`).join('')}</section>` : ''}
    <section class="reveal"><h2>Dress code</h2><p>${h(D.dress)}</p><h2>A note</h2><p>${h(D.note)}</p></section>
    <section class="reveal"><h2>Will you join us?</h2>
      <form id="rsvp"><input name="who" placeholder="Your name" required aria-label="Your name">
        <select name="ans" aria-label="Reply"><option>Joyfully accept</option><option>Regretfully decline</option></select>
        <input name="num" type="number" min="1" max="20" value="1" aria-label="Number of guests">
        <button class="btn">Prepare RSVP in WhatsApp</button>
        <p id="whatsapp-status" class="whatsapp-note" role="status" aria-live="polite">${whatsappReady ? 'WhatsApp will open with your RSVP ready. Review it and tap Send.' : 'The host has not added a valid WhatsApp number for RSVPs yet.'}</p>
      </form></section>
    <footer class="reveal"><p class="script">We look forward to celebrating with you</p><p>${h(D.host)}</p>
      <button class="btn" id="share">Share on WhatsApp</button></footer>
  </main>
  ${shared ? '' : '<button id="edit">✎ Personalise</button>'}
  <dialog id="editor"></dialog>`;

  const $ = (s) => document.querySelector(s);
  FX.start(T.fx, T.fx === 'confetti' ? [gold, accent, '#5ce1e6', '#fff'] : [gold, accent, paper]);
  FX.flowers(gold, accent);
  Music.init(safe(D.music), key);
  document.body.classList.add('locked');
  Music.play(); // automatic attempt; browsers usually wait for the first tap

  $('#open').onclick = () => {
    Music.play(); $('#opener').classList.add('open'); FX.opening();
    setTimeout(() => { $('#opener').remove(); document.body.classList.remove('locked'); FX.reveal(); scratch(); }, 1500);
  };
  $('.secret-trigger').onclick = (e) => {
    const wish = $('.secret-wish');
    wish.hidden = false;
    e.currentTarget.hidden = true;
    wish.animate([{ opacity: 0, transform: 'scale(.8) translateY(20px)' }, { opacity: 1, transform: 'scale(1) translateY(0)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
    FX.burst(innerWidth / 2, innerHeight * .35);
  };

  function scratch() {
    const c = $('.scratch canvas'), r = c.parentNode.getBoundingClientRect(), x = c.getContext('2d');
    c.width = r.width; c.height = r.height;
    const g = x.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, gold); g.addColorStop(.5, '#fff1c2'); g.addColorStop(1, gold);
    x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = deep; x.font = '600 18px serif'; x.textAlign = 'center'; x.fillText('✦ Scratch here ✦', c.width / 2, c.height / 2);
    x.globalCompositeOperation = 'destination-out';
    let down = false, moves = 0, done = false;
    const finish = () => { if (done) return; done = true; c.classList.add('gone'); $('#skip').hidden = true; const b = c.getBoundingClientRect(); FX.burst(b.x + b.width / 2, b.y); };
    const rub = (e) => { if (!down) return; const b = c.getBoundingClientRect(); x.beginPath(); x.arc(e.clientX - b.x, e.clientY - b.y, 24, 0, 7); x.fill(); if (++moves > 45) finish(); };
    c.onpointerdown = (e) => { down = true; c.setPointerCapture(e.pointerId); rub(e); };
    c.onpointermove = rub; c.onpointerup = () => down = false;
    $('#skip').onclick = finish;
  }

  function tick() {
    const s = Math.max(0, Math.floor((when - Date.now()) / 1000));
    if (isNaN(s)) return;
    $('#count') && ($('#count').innerHTML = [['Days', s / 86400], ['Hours', s / 3600 % 24], ['Minutes', s / 60 % 60], ['Seconds', s % 60]]
      .map(([l, v]) => `<div><b>${Math.floor(v)}</b><span>${l}</span></div>`).join(''));
  }
  tick(); setInterval(tick, 1000);

  const wa = (text, num = '') => {
    const recipient = String(num).replace(/\D/g, '');
    window.open(`https://wa.me/${recipient}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  const invite = (url) => `${D.host} ${verb} you: ${D.heading} ${D.n1}${D.n2 ? ' & ' + D.n2 : ''}\n${url}`;
  $('#share').onclick = () => wa(invite(Custom.link(D)), '');
  $('#rsvp').onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target);
    const status = $('#whatsapp-status');
    if (!whatsappReady) {
      status.textContent = 'The host WhatsApp number is missing or invalid. Add it in Personalise with country code (for example, 923001234567).';
      return;
    }
    const message = `RSVP: ${D.heading} ${D.n1}${D.n2 ? ' & ' + D.n2 : ''}\nDate: ${nice(D.date)}\nTime: ${clock(D.time)}\nVenue: ${D.venue}\nName: ${f.get('who')}\nReply: ${f.get('ans')}\nGuests: ${f.get('num')}`;
    status.textContent = 'WhatsApp opened with your RSVP ready. Review it and tap Send.';
    wa(message, whatsappNumber);
  };

  if (shared) return;
  const fields = [['n1','First name'],['n2','Second name (optional)'],['host','Hosted by'],['heading','Heading'],['message','Message'],
    ['date','Date','date'],['time','Time','time'],['venue','Venue'],['dress','Dress code'],['note','Note'],
    ['whatsapp','Your WhatsApp for RSVPs (e.g. 923001234567)','tel'],['photo','Photo link (https://… or assets/images/…)'],['music','Music link (https://… or assets/music/…)']];
  const ev = (e = {}) => `<fieldset class="ev">${[['event','text','Event'],['date','date','Date'],['time','time','Time'],['venue','text','Venue']]
    .map(([k, t, l]) => `<input data-k="${k}" type="${t}" value="${h(e[k])}" placeholder="${l}" aria-label="${l}">`).join('')}<button type="button" class="rm">Remove</button></fieldset>`;
  const dlg = $('#editor');
  dlg.innerHTML = `<form method="dialog"><h2>Personalise</h2>${fields.map(([k, l, t]) => `<label>${l}<input name="${k}" type="${t || 'text'}" value="${h(D[k])}"></label>`).join('')}
    <h3>Events</h3><div id="evs">${D.events.map(ev).join('')}</div><button type="button" id="add">+ Add event</button>
    <button class="btn" value="save">Create my link</button><button class="btn ghost" value="cancel" formnovalidate>Close</button></form>`;
  $('#edit').onclick = () => dlg.showModal();
  $('#add').onclick = () => $('#evs').insertAdjacentHTML('beforeend', ev());
  $('#evs').onclick = (e) => e.target.classList.contains('rm') && e.target.parentNode.remove();
  dlg.querySelector('form').onsubmit = (e) => {
    if (e.submitter.value !== 'save') return;
    fields.forEach(([k]) => D[k] = e.target.elements[k].value.trim());
    D.events = [...dlg.querySelectorAll('.ev')].map(f => Object.fromEntries([...f.querySelectorAll('input')].map(i => [i.dataset.k, i.value.trim()]))).filter(x => x.event);
    sessionStorage.setItem('newlink', '1');
    location.hash = Custom.link(D).split('#')[1];
    location.reload();
  };
})();
/* After saving, show the new link to the host */
(function () {
  let fresh; try { fresh = sessionStorage.getItem('newlink'); sessionStorage.removeItem('newlink'); } catch (e) {}
  if (!fresh) return;
  const box = document.createElement('dialog');
  box.innerHTML = '<form method="dialog"><h2>Your link is ready</h2><p>Send this to your guests.</p><input readonly aria-label="Your link"><button type="button" class="btn" id="cp">Copy link</button><button class="btn ghost">Preview card</button></form>';
  document.body.appendChild(box); const i = box.querySelector('input'); i.value = location.href;
  box.querySelector('#cp').onclick = (e) => { i.select(); navigator.clipboard?.writeText(i.value).catch(() => {}); document.execCommand('copy'); e.target.textContent = 'Copied ✓'; };
  box.showModal();
})();

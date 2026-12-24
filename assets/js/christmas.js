/* Christmas theme. site.js loads this file only until the end date set there. */
(() => {
  const home = document.body.dataset.page === 'home';
  document.body.classList.add('xmas');

  /* string of lights under the navbar */
  const head = document.querySelector('.site-header');
  if (head) head.insertAdjacentHTML('beforeend', '<div class="xmas-lights" aria-hidden="true"><i></i><i></i></div>');
  if (!home) return;

  /* greeting */
  const hero = document.querySelector('.hero'), chip = hero.querySelector('.chip');
  chip.textContent = '🎄\u00a0 Merry Christmas from Avora Brands';

  /* Santa */
  const deer = (x, y, nose, late) => `<g transform="translate(${x} ${y})">
      <g class="deer${late ? ' late' : ''}">
        <g stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="5">
          <path class="leg-b" d="M24 56L12 71L0 73" stroke="#6B4226"/><path class="leg-f" d="M64 56L80 66L93 62" stroke="#6B4226"/>
          <path class="leg-b" d="M30 58L22 76L10 82" stroke="#8A5A36"/><path class="leg-f" d="M60 58L72 73L85 75" stroke="#8A5A36"/>
          <path d="M79 16Q72 6 74-6M75 5L65-1M74-1L83-9M85 16Q84 6 91-4M86 6L95 3" stroke="#D9B27C" stroke-width="2.6"/>
        </g>
        <path d="M15 47l-9-7q-1 9 7 12z" fill="#F3E3CD"/>
        <path d="M14 51Q12 39 28 39L58 40L73 21L85 29L76 52Q72 63 58 62L26 63Q15 62 14 51z" fill="#95633D"/>
        <path d="M71 21Q79 11 90 19L100 26Q103 32 95 34L82 34Q71 31 71 21z" fill="#A4714A"/>
        <path d="M75 19l-11-3q3 9 10 9z" fill="#8A5A36"/><circle cx="86" cy="22" r="1.800" fill="#1B1F2A"/><circle cx="99" cy="28" r="3.400" fill="${nose}"/>
        <path d="M63 36L80 46" stroke="#D3202B" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="49" r="3.200" fill="#F4C542"/>
        <path d="M44 40q-4 12 0 23" stroke="#D3202B" stroke-width="4" fill="none"/>
      </g></g>`;
  const bulbs = [[34, 74], [46, 86], [60, 91], [75, 93], [90, 94], [105, 94], [120, 93], [134, 87]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#FFC95C" opacity=".3"/><circle cx="${x}" cy="${y}" r="1.900" fill="#FFE7AE"/>`).join('');
  const sparks = [[-20, 104, 2], [-44, 116, 1.4], [-62, 107, 1.8], [-88, 121, 2.2], [-112, 114, 1.3], [-130, 127, 1.7], [4, 119, 1.5], [-74, 128, 1.2]].map(([x, y, r], i) => `<circle class="spark" style="animation-delay:-${i * .3}s" cx="${x}" cy="${y}" r="${r}" fill="#FFE2A0"/>`).join('');
  hero.insertAdjacentHTML('beforeend', `
  <div class="xmas-sky"><div class="sleigh"><div class="sleigh-bob">
    <svg viewBox="-170 -10 610 150" role="img" aria-label="Santa flying in his sleigh with two reindeer">
      <defs><linearGradient id="xmTrail" x1="0" x2="1"><stop offset="0" stop-color="#FFC95C" stop-opacity="0"/><stop offset="1" stop-color="#FFD98A" stop-opacity=".6"/></linearGradient>
        <linearGradient id="xmSleigh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3202B"/><stop offset="1" stop-color="#8E1119"/></linearGradient></defs>
      <path d="M36 120Q-60 116-168 136Q-70 96 26 92z" fill="url(#xmTrail)"/>${sparks}
      <path d="M36 82C24 62 30 44 44 38c18 4 28 24 24 46z" fill="#8A5A34"/><path d="M36 41q8 5 16 0" stroke="#F4C542" stroke-width="3" stroke-linecap="round" fill="none"/>
      <g class="santa-arm"><path d="M76 62Q62 56 60 42" stroke="#B91823" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M55 41l10-1" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="59" cy="33" r="6" fill="#1E7B4A"/></g>
      <path d="M66 88Q62 50 92 50Q122 52 118 88z" fill="#D3202B"/><path d="M90 50h7v38h-7z" fill="#fff"/><path d="M65 76q27 7 54 0v6q-27 7-54 0z" fill="#1B1F2A"/>
      <g transform="translate(58.700 5.800) scale(.3)"><circle cx="111" cy="94" r="39" fill="#F7C9A8"/>
    <path d="M71 92q-6 62 40 74 46-12 40-74-8 18-22 16-18-6-36 0-14 2-22-16z" fill="#fff"/>
    <path d="M100 125q11 11 22 0-11 4-22 0z" fill="#A3222B"/>
    <path d="M111 112q-14-10-28 2-2 11 12 11 12-1 16-9 4 8 16 9 14 0 12-11-14-12-28-2z" fill="#EDF3FA"/>
    <circle cx="111" cy="106" r="8" fill="#EE9C86"/>
    <circle cx="96" cy="93" r="4.200" fill="#1B1F2A"/><circle cx="126" cy="93" r="4.200" fill="#1B1F2A"/><circle cx="97.500" cy="91.500" r="1.300" fill="#fff"/><circle cx="127.500" cy="91.500" r="1.300" fill="#fff"/>
    <path d="M89 83q7-6 14-2M119 81q7-4 14 2" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="84" cy="104" r="6" fill="#F19A86" opacity=".6"/><circle cx="138" cy="104" r="6" fill="#F19A86" opacity=".6"/>
    <path d="M73 72Q78 18 118 16q32 2 48 40-18-10-24-6 6 12 7 22z" fill="#D3202B"/><path d="M142 50q-10-12-26-14 18 12 26 34h7q-1-10-7-20z" fill="#B0151F"/>
    <rect x="66" y="62" width="90" height="19" rx="9.500" fill="#fff"/><circle cx="168" cy="60" r="11" fill="#fff"/></g>
      <path d="M110 60Q120 68 130 65" stroke="#D3202B" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M129 60l1 10" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><circle cx="136" cy="65" r="5.500" fill="#1E7B4A"/>
      <path d="M138 64Q190 74 238 62M138 66Q220 82 268 58Q310 66 350 54" stroke="#F4C542" stroke-width="1.600" fill="none"/>
      ${deer(196, 20, '#2A1B12', true)}${deer(308, 12, '#F2433F')}
      <path d="M46 104l-5 18M116 104l5 18" stroke="#D9A23A" stroke-width="4"/><path d="M18 122H146Q174 120 172 99Q168 88 159 95" stroke="#E8B64A" stroke-width="4.500" stroke-linecap="round" fill="none"/>
      <path d="M18 60Q13 104 50 105H124Q152 103 153 78Q154 68 163 63Q150 57 142 69Q136 83 118 83H72Q50 82 46 60z" fill="url(#xmSleigh)" stroke="#E8B64A" stroke-width="2.500" stroke-linejoin="round"/>
      <path d="M16 60H48" stroke="#fff" stroke-width="9" stroke-linecap="round"/>${bulbs}
    </svg>
    <div class="santa-hi" aria-hidden="true">Hi! Merry Christmas 👋</div>
  </div></div></div>`);
  const sleigh = hero.querySelector('.sleigh'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const at = x => `translateX(${x}px)`, wait = ms => new Promise(r => setTimeout(r, ms));
  const inView = () => !document.hidden && scrollY < innerHeight * .5;
  const fly = (from, to, ms, easing) => sleigh.animate([{ transform: at(from) }, { transform: at(to) }], { duration: ms, easing, fill: 'forwards' }).finished;
  /* where the sleigh stops, so Santa himself sits near the middle of the screen */
  const stop = () => hero.clientWidth * (hero.clientWidth > 1000 ? .47 : .4) - sleigh.offsetWidth * .43;
  (async () => {
    if (still) { sleigh.style.transform = at(stop()); return; }
    await wait(1600);
    for (let first = true; ; first = false) {
      while (!inView()) await wait(700);
      const start = -sleigh.offsetWidth - 20, end = hero.clientWidth + 20;
      if (first) {
        /* first flight: slow down, wave and say hi once, then fly on */
        const mid = stop();
        await fly(start, mid, 3600, 'cubic-bezier(.2,.7,.3,1)');
        sleigh.classList.add('hi'); await wait(3600); sleigh.classList.remove('hi'); await wait(350);
        await fly(mid, end, 3400, 'cubic-bezier(.6,0,.85,.5)');
      } else await fly(start, end, 9000 + hero.clientWidth * 2, 'linear');
      await wait(12000);
    }
  })();

  /* falling snow over the dark hero only; stops when the hero is off screen */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'), x = c.getContext('2d');
  c.className = 'xmas-snow'; c.setAttribute('aria-hidden', 'true'); hero.append(c);
  let w, h, flakes = [], raf = 0, last = 0;
  const make = y => ({ x: Math.random() * w, y: y ?? Math.random() * h, r: 1 + Math.random() * 2.4, v: 18 + Math.random() * 34, p: Math.random() * 6.3, a: .35 + Math.random() * .5 });
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight;
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = '#fff';
    flakes = Array.from({ length: Math.min(110, Math.round(w / 11)) }, () => make());
  };
  const draw = t => {
    const dt = Math.min((t - last) / 1000, .05); last = t; x.clearRect(0, 0, w, h);
    flakes.forEach((f, i) => {
      f.y += f.v * dt; f.p += dt; f.x += Math.sin(f.p) * 12 * dt;
      if (f.y > h + 5) flakes[i] = f = make(-5);
      x.globalAlpha = f.a; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.3); x.fill();
    });
    raf = requestAnimationFrame(draw);
  };
  size();
  new ResizeObserver(() => { if (hero.clientWidth !== w || Math.abs(hero.clientHeight - h) > 4) size(); }).observe(hero);
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); } }).observe(hero);
})();

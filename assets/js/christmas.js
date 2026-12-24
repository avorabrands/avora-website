/* Christmas theme. site.js loads this file only until the end date set there. */
(() => {
  const home = document.body.dataset.page === 'home';
  document.body.classList.add('xmas');

  /* string of lights under the navbar */
  const head = document.querySelector('.site-header');
  if (head) head.insertAdjacentHTML('beforeend', '<div class="xmas-lights" aria-hidden="true"><i></i><i></i></div>');
  if (!home) return;

  /* greeting */
  const hero = document.querySelector('.hero'), chip = hero.querySelector('.chip'), visual = hero.querySelector('.hero-visual');
  chip.textContent = '🎄\u00a0 Merry Christmas from Avora Brands';

  /* Santa */
  visual.insertAdjacentHTML('beforeend', `
  <svg class="santa" viewBox="0 0 220 280" role="img" aria-label="Santa Claus waving">
    <ellipse cx="108" cy="271" rx="76" ry="7" fill="#020817" opacity=".35"/>
    <path d="M22 262C2 226 10 172 42 156c30 10 50 58 40 106z" fill="#8A5A34"/>
    <path d="M30 262c-14-32-8-74 14-96 14 22 22 60 18 96z" fill="#A06C42"/>
    <path d="M30 150q14 8 27 0l-3 14q-11 5-21 0z" fill="#8A5A34"/><path d="M32 161q11 5 22 0" stroke="#F4C542" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M78 218h30v36H78zM114 218h30v36h-30z" fill="#B3161F"/>
    <path d="M76 246h33v24H66q-2-14 10-15zM113 246h33v9q12 1 10 15h-43z" fill="#1B1F2A"/>
    <rect x="73" y="241" width="38" height="11" rx="5.500" fill="#fff"/><rect x="111" y="241" width="38" height="11" rx="5.500" fill="#fff"/>
    <g class="santa-arm"><path d="M150 152Q182 142 188 104" stroke="#D3202B" stroke-width="27" stroke-linecap="round" fill="none"/>
      <path d="M176 103l25 5" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
      <path d="M180 94q-6-26 10-28 18 0 16 30zM180 92q-12-4-11-12 5-6 13 3z" fill="#1E7B4A"/></g>
    <path d="M70 142q41-22 82 0 18 42 12 90-53 14-106 0-6-48 12-90z" fill="#D3202B"/>
    <path d="M103 134h16v102h-16z" fill="#fff"/>
    <path d="M57 224q54 14 108 0v12q-54 14-108 0z" fill="#fff"/>
    <path d="M58 190q53 13 106 0l1 15q-54 13-108 0z" fill="#1B1F2A"/>
    <rect x="98" y="191" width="26" height="22" rx="4" fill="#F4C542"/><rect x="104" y="197" width="14" height="10" rx="2" fill="#1B1F2A"/>
    <path d="M72 152Q46 166 50 184" stroke="#B91823" stroke-width="26" stroke-linecap="round" fill="none"/>
    <path d="M39 184l24 3" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="48" cy="164" r="0" fill="#1E7B4A"/><path d="M38 190q-2 18 12 18 13-1 12-16z" fill="#1E7B4A"/>
    <circle cx="111" cy="94" r="39" fill="#F7C9A8"/>
    <path d="M71 92q-6 62 40 74 46-12 40-74-8 18-22 16-18-6-36 0-14 2-22-16z" fill="#fff"/>
    <path d="M100 125q11 11 22 0-11 4-22 0z" fill="#A3222B"/>
    <path d="M111 112q-14-10-28 2-2 11 12 11 12-1 16-9 4 8 16 9 14 0 12-11-14-12-28-2z" fill="#EDF3FA"/>
    <circle cx="111" cy="106" r="8" fill="#EE9C86"/>
    <circle cx="96" cy="93" r="4.200" fill="#1B1F2A"/><circle cx="126" cy="93" r="4.200" fill="#1B1F2A"/><circle cx="97.500" cy="91.500" r="1.300" fill="#fff"/><circle cx="127.500" cy="91.500" r="1.300" fill="#fff"/>
    <path d="M89 83q7-6 14-2M119 81q7-4 14 2" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="84" cy="104" r="6" fill="#F19A86" opacity=".6"/><circle cx="138" cy="104" r="6" fill="#F19A86" opacity=".6"/>
    <path d="M73 72Q78 18 118 16q32 2 48 40-18-10-24-6 6 12 7 22z" fill="#D3202B"/><path d="M142 50q-10-12-26-14 18 12 26 34h7q-1-10-7-20z" fill="#B0151F"/>
    <rect x="66" y="62" width="90" height="19" rx="9.500" fill="#fff"/><circle cx="168" cy="60" r="11" fill="#fff"/>
  </svg>`);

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

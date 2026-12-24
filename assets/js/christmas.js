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
  const sparks = [[176, 30, 2.4], [150, 46, 1.6], [128, 32, 2], [98, 52, 2.6], [72, 42, 1.5], [50, 58, 2], [196, 52, 1.8], [112, 64, 1.4]].map(([x, y, r], i) => `<circle class="spark" style="animation-delay:-${i * .3}s" cx="${x}" cy="${y}" r="${r}" fill="#FFE2A0"/>`).join('');
  hero.insertAdjacentHTML('beforeend', `
  <div class="xmas-sky"><div class="sleigh"><div class="sleigh-bob">
    <svg class="sleigh-trail" viewBox="0 0 220 80" aria-hidden="true">
      <defs><linearGradient id="xmTrail" x1="0" x2="1"><stop offset="0" stop-color="#FFC95C" stop-opacity="0"/><stop offset="1" stop-color="#FFD98A" stop-opacity=".6"/></linearGradient></defs>
      <path d="M220 44Q110 46 0 74Q100 20 220 6z" fill="url(#xmTrail)"/>${sparks}</svg>
    <img src="/images/santa-sleigh.webp" width="760" height="506" alt="Santa flying in his sleigh with a reindeer">
    <div class="santa-hi" aria-hidden="true">Hi! Merry Christmas 👋</div>
  </div></div></div>`);
  const sleigh = hero.querySelector('.sleigh'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const at = x => `translateX(${x}px)`, wait = ms => new Promise(r => setTimeout(r, ms));
  const inView = () => !document.hidden && scrollY < innerHeight * .5;
  const fly = (from, to, ms, easing) => sleigh.animate([{ transform: at(from) }, { transform: at(to) }], { duration: ms, easing, fill: 'forwards' }).finished;
  /* where the sleigh stops: the middle of the screen, between the heading and the picture */
  const stop = () => (hero.clientWidth - sleigh.offsetWidth) * (hero.clientWidth > 1000 ? .515 : .5);
  (async () => {
    if (still) { sleigh.style.transform = at(stop()); return; }
    await Promise.all([wait(1600), sleigh.querySelector('img').decode().catch(() => {})]);
    for (let first = true; ; first = false) {
      while (!inView()) await wait(700);
      const start = -sleigh.offsetWidth - 20, end = hero.clientWidth + sleigh.offsetWidth * .7;
      if (first) {
        /* first flight: slow down, say hi once, then fly on */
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

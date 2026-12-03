/**
 * Interactive hero tree: cut it down, grind the stump, grow it back.
 * Decorative only: all content and links work without it.
 * States: standing → cutting → fallen → grinding → cleared → (reset) standing
 */
const hero = document.querySelector('[data-tree-hero]');
if (hero) initTree(hero);

function initTree(hero) {
  const $ = (s) => hero.querySelector(s);
  const stage = $('[data-stage]');
  const ui = $('[data-tree-ui]');
  const upper = $('.layer--upper');
  const stump = $('.layer--stump');
  const ground = $('.layer--ground');
  const kerf = $('.kerf');
  const particles = $('[data-particles]');
  const status = $('[data-tree-status]');
  const cutWrap = $('[data-ui-cut]');
  const grindWrap = $('[data-ui-grind]');
  const done = $('[data-tree-done]');
  const doneTitle = $('[data-done-title]');
  const btnCut = $('[data-action="cut"]');
  const btnGrind = $('[data-action="grind"]');
  const btnReset = $('[data-action="reset"]');
  if (!stage || !ui || !upper || !stump || !btnCut) return;

  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMQ.matches || typeof Element.prototype.animate !== 'function';
  let busy = false;

  // Size the dashed cut line to the trunk (trunk spans ~16% of the stage width).
  const sizeUI = () => stage.style.setProperty('--cut-w', `${Math.round(stage.offsetWidth * 0.09)}px`);
  sizeUI();
  if ('ResizeObserver' in window) new ResizeObserver(sizeUI).observe(stage);
  ui.hidden = false;

  // The cleared-ground layer is only needed after grinding: load it once the page is idle.
  const loadGround = () => {
    if (ground?.dataset.srcset && !ground.srcset) ground.srcset = ground.dataset.srcset;
  };
  if (document.readyState === 'complete') window.setTimeout(loadGround, 1500);
  else window.addEventListener('load', () => window.setTimeout(loadGround, 1500), { once: true });

  const setState = (s) => (hero.dataset.state = s);
  const announce = (msg) => {
    status.textContent = '';
    window.setTimeout(() => (status.textContent = msg), 60);
  };
  const wait = (ms) => new Promise((r) => window.setTimeout(r, ms));
  /** Run a Web Animation and resolve when finished (or after a safety timeout). */
  const run = (el, frames, opts) =>
    new Promise((resolve) => {
      let anim;
      try {
        anim = el.animate(frames, { fill: 'forwards', ...opts });
      } catch {
        return resolve(null);
      }
      const t = window.setTimeout(() => resolve(anim), (opts.duration || 0) + (opts.delay || 0) + 400);
      anim.finished.then(() => { window.clearTimeout(t); resolve(anim); }).catch(() => resolve(anim));
    });
  const clearAnims = (...els) => els.forEach((el) => el.getAnimations?.().forEach((a) => a.cancel()));

  /* ---------- particles ---------- */
  const rand = (a, b) => a + Math.random() * (b - a);
  function burst({ x, y, count = 18, spread = 140, up = 90, dir = 0, duration = [600, 1100], dust = 0.35 }) {
    if (reduced()) return;
    const w = stage.offsetWidth;
    const scale = Math.max(0.7, Math.min(1.25, w / 1500));
    for (let i = 0; i < count; i++) {
      const isDust = Math.random() < dust;
      const el = document.createElement('span');
      el.className = isDust ? 'dust' : 'chip';
      if (!isDust) {
        el.style.backgroundPositionX = `${-12 * Math.floor(Math.random() * 8)}px`;
        const s = rand(0.7, 1.3) * scale;
        el.style.width = el.style.height = `${12 * s}px`;
        el.style.backgroundSize = `${96 * s}px ${12 * s}px`;
        el.style.backgroundPositionX = `${-12 * s * Math.floor(Math.random() * 8)}px`;
      }
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
      particles.appendChild(el);
      const vx = (dir ? dir * rand(0.3, 1) : rand(-1, 1)) * spread * scale;
      const vy = -rand(0.3, 1) * up * scale;
      const fall = rand(60, 140) * scale;
      const rot = rand(-540, 540);
      const d = rand(duration[0], duration[1]);
      el.animate(
        [
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
          { transform: `translate(${vx * 0.55}px, ${vy}px) rotate(${rot * 0.5}deg)`, opacity: 1, offset: 0.45 },
          { transform: `translate(${vx}px, ${vy + fall}px) rotate(${rot}deg)`, opacity: 0 },
        ],
        { duration: d, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' }
      ).finished.then(() => el.remove()).catch(() => el.remove());
    }
  }

  /* ---------- stage 2: cut ---------- */
  async function cut() {
    if (busy || hero.dataset.state !== 'standing') return;
    busy = true;
    loadGround();
    btnCut.disabled = true;
    setState('cutting');
    announce('Cutting down the tree.');
    if (reduced()) {
      await run(upper, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
    } else {
      cutWrap.style.transition = 'opacity .25s';
      cutWrap.style.opacity = '0';
      // saw kerf grows across the trunk while sawdust sprays out
      run(kerf, [{ opacity: 1, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)' }], { duration: 650, easing: 'ease-in-out' });
      const spray = window.setInterval(() => burst({ x: 89, y: 68.9, count: 5, spread: 120, up: 40, dir: 1, duration: [450, 800], dust: 0.5 }), 70);
      await wait(380);
      await run(
        upper,
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-0.35deg)' },
          { transform: 'rotate(0.45deg)' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: 300, easing: 'ease-in-out', fill: 'none' }
      );
      window.clearInterval(spray);
      run(kerf, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
      burst({ x: 82, y: 68.9, count: 16, spread: 90, up: 70, duration: [600, 1000], dust: 0.4 });
      // lean, then accelerate and fall to the right, out of the scene
      window.setTimeout(() => burst({ x: 97, y: 92, count: 14, spread: 160, up: 60, dir: -1, duration: [700, 1100], dust: 0.6 }), 1050);
      await run(
        upper,
        [
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
          { transform: 'translate(0,0) rotate(3deg)', opacity: 1, offset: 0.22 },
          { transform: 'translate(2%, 6%) rotate(38deg)', opacity: 1, offset: 0.6 },
          { transform: 'translate(5%, 20%) rotate(78deg)', opacity: 1, offset: 0.88 },
          { transform: 'translate(7%, 30%) rotate(86deg)', opacity: 0 },
        ],
        { duration: 1350, easing: 'cubic-bezier(.45,0,.75,.55)' }
      );
    }
    setState('fallen');
    clearAnims(upper, kerf);
    cutWrap.hidden = true;
    cutWrap.style.opacity = '';
    grindWrap.hidden = false;
    btnGrind.disabled = false;
    btnGrind.focus({ preventScroll: true });
    announce('The tree is down and a stump remains. Next: Grind the stump.');
    busy = false;
  }

  /* ---------- stage 3: grind ---------- */
  async function grind() {
    if (busy || hero.dataset.state !== 'fallen') return;
    busy = true;
    btnGrind.disabled = true;
    setState('grinding');
    announce('Grinding the stump.');
    grindWrap.hidden = true;
    if (reduced()) {
      run(ground, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      await run(stump, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
    } else {
      const D = 1800;
      const t0 = performance.now();
      const chips = window.setInterval(() => {
        const p = Math.min(1, (performance.now() - t0) / D);
        const top = 66 + p * 29; // follow the shrinking stump top (in % of the stage)
        burst({ x: rand(77, 89), y: top, count: 6, spread: 130, up: 80 - p * 40, duration: [500, 900], dust: 0.45 });
      }, 60);
      run(ground, [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: D, easing: 'ease-in' });
      const frames = [];
      const steps = 24;
      for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        const jitter = i === steps ? 0 : (i % 2 ? 1 : -1) * 0.12;
        frames.push({
          clipPath: `inset(${(63 + p * 36).toFixed(1)}% 0 0 0)`,
          transform: `translate(${jitter}%, ${(p * 3).toFixed(2)}%)`,
          opacity: p > 0.9 ? 1 - (p - 0.9) * 10 : 1,
        });
      }
      await run(stump, frames, { duration: D, easing: 'linear' });
      window.clearInterval(chips);
    }
    setState('cleared');
    clearAnims(stump, ground);
    done.hidden = false;
    doneTitle.focus({ preventScroll: true });
    announce('The stump is gone and the ground is clear.');
    busy = false;
  }

  /* ---------- reset ---------- */
  async function reset() {
    if (busy) return;
    busy = true;
    done.hidden = true;
    grindWrap.hidden = true;
    particles.replaceChildren();
    setState('standing');
    clearAnims(upper, stump, ground, kerf);
    if (!reduced()) {
      run(stump, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: 'none' });
      await run(
        upper,
        [
          { opacity: 0, transform: 'scale(0.92)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'none' }
      );
    }
    cutWrap.hidden = false;
    btnCut.disabled = false;
    btnCut.focus({ preventScroll: true });
    announce('The tree has grown back.');
    busy = false;
  }

  btnCut.addEventListener('click', cut);
  btnGrind?.addEventListener('click', grind);
  btnReset?.addEventListener('click', reset);
}

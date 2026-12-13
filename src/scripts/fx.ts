// Efeitos globais: granulado, rastro do cursor, revelação em cascata, contagem de indicadores.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function grain() {
  const el = document.getElementById('grain');
  if (!el) return;
  // Tile 160×160 desenhado UMA vez; o navegador repete. Nada é redesenhado por frame nem no resize.
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() * 60 - 30);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 18;
  }
  ctx.putImageData(img, 0, 0);
  el.style.backgroundImage = `url(${c.toDataURL()})`;
}

function trail() {
  if (reduced || !matchMedia('(pointer: fine)').matches) return;
  const POOL = 120;
  const pool: HTMLElement[] = [];
  for (let i = 0; i < POOL; i++) {
    const d = document.createElement('div');
    d.className = 'dab';
    d.setAttribute('aria-hidden', 'true');
    document.body.appendChild(d);
    pool.push(d);
  }
  let idx = 0, lx: number | null = null, ly = 0;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (lx !== null) {
      const dx = e.clientX - lx, dy = e.clientY - ly;
      if (dx * dx + dy * dy < 15) return;
    }
    lx = e.clientX; ly = e.clientY;
    const el = pool[idx]; idx = (idx + 1) % POOL;
    const size = 7 + Math.random() * 5, rot = Math.random() * 40 - 20;
    const x = e.clientX - size / 2, y = e.clientY - size / 2;
    el.style.transition = 'none';
    el.style.width = el.style.height = size + 'px';
    el.style.opacity = '.85';
    el.style.transform = `translate(${x}px,${y}px) scale(1) rotate(${rot}deg)`;
    void el.offsetWidth; // reinicia a transição
    el.style.transition = 'transform .5s var(--ease-trail), opacity .5s ease';
    el.style.transform = `translate(${x}px,${y}px) scale(.15) rotate(${rot}deg)`;
    el.style.opacity = '0';
  }, { passive: true });
}

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (reduced || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in-view')); return; }
  // Títulos começam recortados (clip-path), e o observer não enxerga área recortada:
  // observa o elemento pai e revela o título por ele.
  const owner = new Map<Element, HTMLElement[]>();
  els.forEach((e) => {
    const t = e.classList.contains('section-title') && e.parentElement ? e.parentElement : e;
    owner.set(t, [...(owner.get(t) ?? []), e]);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      owner.get(en.target)?.forEach((e) => e.classList.add('in-view'));
      io.unobserve(en.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' }); // dispara quando o topo passa de 88% da tela
  owner.forEach((_, t) => io.observe(t));
}

function countUp() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  const fmt = (n: number, suf: string) => n.toLocaleString('pt-BR') + suf;
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count), suf = el.dataset.suffix || '';
    if (reduced) { el.textContent = fmt(target, suf); return; }
    const DUR = 1400; let t0: number | null = null;
    const step = (ts: number) => {
      t0 ??= ts;
      const p = Math.min(1, (ts - t0) / DUR);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))), suf);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { els.forEach((e) => (e.textContent = fmt(Number(e.dataset.count), e.dataset.suffix || ''))); return; }
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { run(en.target as HTMLElement); io.unobserve(en.target); } }), { threshold: 0.4 });
  els.forEach((e) => io.observe(e));
}

export function initFx() { grain(); trail(); reveal(); countUp(); }

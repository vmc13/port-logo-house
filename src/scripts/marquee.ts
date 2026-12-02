// Faixas contínuas: CSS animation (transform) + arraste com retomada sem salto + pausa + fora da tela pausa.
// Velocidade em px/s: a duração é calculada pela largura real do percurso (half / speed).
export function initMarquees() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((root) => {
    root.classList.add(reduced ? 'is-static' : 'is-live');
    if (reduced) return; // apresentação estática: sem clones, sem animação (CSS)
    setup(root);
  });
}

function setup(root: HTMLElement) {
  const view = root.querySelector<HTMLElement>('.viewport')!;
  const track = root.querySelector<HTMLElement>('.track')!;
  const pauseBtn = root.querySelector<HTMLButtonElement>('.pause');
  const speedDesktop = Number(root.dataset.speed || 40);
  const speedMobile = Number(root.dataset.speedMobile || speedDesktop);
  const originals = [...track.children] as HTMLElement[];
  let half = 0, duration = 0, userPaused = false, visible = true, dragging = false;

  const speed = () => (matchMedia('(max-width: 640px)').matches ? speedMobile : speedDesktop);
  const tx = () => {
    const m = getComputedStyle(track).transform;
    return m && m !== 'none' ? new DOMMatrix(m).m41 : 0;
  };
  const progress = () => (half ? (((-tx() % half) + half) % half) / half : 0);

  const build = () => {
    const prog = half ? progress() : 0;
    [...track.children].forEach((c) => { if (c.hasAttribute('data-clone')) c.remove(); });
    const base = originals.reduce((w, el) => w + el.offsetWidth + parseFloat(getComputedStyle(el).marginRight), 0);
    const copies = Math.max(1, Math.ceil((view.clientWidth * 1.25) / Math.max(base, 1)));
    const clone = (el: HTMLElement) => {
      const c = el.cloneNode(true) as HTMLElement;
      c.setAttribute('data-clone', '');
      c.setAttribute('aria-hidden', 'true');
      c.setAttribute('inert', '');
      return c;
    };
    // metade A = originais + (copies-1) cópias; metade B = igual. Cópias ficam escondidas dos leitores de tela.
    for (let k = 0; k < copies - 1; k++) originals.forEach((o) => track.appendChild(clone(o)));
    const setA = [...track.children] as HTMLElement[];
    setA.forEach((o) => track.appendChild(clone(o)));
    half = track.scrollWidth / 2;
    duration = half / speed();
    track.style.animation = 'none';
    void track.offsetWidth;
    track.style.animation = `marquee ${duration}s linear infinite`;
    track.style.animationDelay = `${-prog * duration}s`;
    apply();
  };

  const apply = () => { if (!dragging) track.style.animationPlayState = userPaused || !visible ? 'paused' : 'running'; };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; apply(); }).observe(root);
  let rt: number;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(build, 200); });
  addEventListener('load', build);
  build();

  pauseBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    pauseBtn.textContent = userPaused ? 'Retomar' : 'Pausar';
    apply();
  });

  // arraste (mouse e touch). touch-action: pan-y preserva a rolagem vertical.
  let down = false, moved = false, sx = 0, st = 0;
  view.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; st = tx();
  });
  const move = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 4) {
      moved = true; dragging = true;
      track.style.animation = 'none';
      view.classList.add('dragging');
    }
    if (moved) track.style.transform = `translateX(${((((st + dx) % half) - half) % half)}px)`;
  };
  const end = () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    dragging = false;
    view.classList.remove('dragging');
    const prog = progress();
    track.style.transform = '';
    track.style.animation = `marquee ${duration}s linear infinite`;
    track.style.animationDelay = `${-prog * duration}s`;
    apply();
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  view.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  view.addEventListener('dragstart', (e) => e.preventDefault());
}

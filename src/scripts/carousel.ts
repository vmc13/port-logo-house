// Carrossel: scroll horizontal nativo + snap; setas; arraste só com mouse (touch usa o swipe nativo).
export function initCarousel() {
  const grid = document.querySelector<HTMLElement>('[data-carousel]');
  if (!grid) return;
  const root = grid.closest('section')!;
  const prev = root.querySelector<HTMLButtonElement>('.prev')!;
  const next = root.querySelector<HTMLButtonElement>('.next')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
  const cards = () => [...grid.children] as HTMLElement[];
  const step = () => {
    const c = cards();
    return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : grid.clientWidth * 0.8;
  };

  const sync = () => {
    prev.classList.toggle('visible', grid.scrollLeft > 8);
    const end = grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 8;
    next.setAttribute('aria-disabled', String(end));
  };
  grid.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();

  prev.addEventListener('click', () => grid.scrollBy({ left: -step(), behavior }));
  next.addEventListener('click', () => { if (next.getAttribute('aria-disabled') !== 'true') grid.scrollBy({ left: step(), behavior }); });

  // Arraste com mouse. Passou de 4px = arraste; o clique seguinte é engolido para não abrir o link.
  let down = false, moved = false, sx = 0, sl = 0;
  grid.addEventListener('dragstart', (e) => e.preventDefault());
  grid.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = grid.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 4) { moved = true; grid.classList.add('dragging'); }
    if (moved) grid.scrollLeft = sl - dx;
  });
  const end = () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    grid.classList.remove('dragging');
    // encaixa no card mais próximo
    const target = cards().reduce((a, c) => (Math.abs(c.offsetLeft - grid.scrollLeft) < Math.abs(a.offsetLeft - grid.scrollLeft) ? c : a));
    grid.scrollTo({ left: target.offsetLeft - cards()[0].offsetLeft, behavior });
  };
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  grid.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}

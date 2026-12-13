// Cabeçalho: contraste sobre fundos claros/escuros + menu móvel acessível.
export function initHeader() {
  const bar = document.getElementById('masthead');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const r = bar.getBoundingClientRect();
    const mid = r.top + Math.min(r.height, 62) / 2;
    let light = false;
    document.querySelectorAll<HTMLElement>('[data-theme="light"]').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (mid >= b.top && mid <= b.bottom) light = true;
    });
    bar.classList.toggle('on-light', light);
    bar.classList.toggle('scrolled', scrollY > 8);
  };
  update();
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);

  const btn = bar.querySelector<HTMLButtonElement>('.burger')!;
  const menu = document.getElementById('menu')!;
  const set = (open: boolean, restoreFocus = false) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
    if (open) menu.querySelector<HTMLElement>('a')?.focus();
    else if (restoreFocus) btn.focus();
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') set(false, true);
    // foco preso no cabeçalho enquanto o menu está aberto
    if (e.key === 'Tab' && btn.getAttribute('aria-expanded') === 'true') {
      const f = [btn, ...menu.querySelectorAll<HTMLElement>('a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', (e) => {
    if (btn.getAttribute('aria-expanded') === 'true' && !bar.contains(e.target as Node)) set(false);
  });
  matchMedia('(min-width: 761px)').addEventListener('change', (m) => { if (m.matches) set(false); });
}

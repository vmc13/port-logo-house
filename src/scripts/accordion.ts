// Acordeão de soluções: começa fechado, um item aberto por vez, troca a mídia do painel; fechar restaura o padrão.
export function initAccordion() {
  const root = document.querySelector<HTMLElement>('[data-accordion]');
  if (!root) return;
  const items = [...root.querySelectorAll<HTMLElement>('.item')];
  const layers = [...root.querySelectorAll<HTMLElement>('[data-layer]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vídeo padrão: só aparece se o arquivo carregar (senão fica o placeholder).
  const dv = root.querySelector<HTMLVideoElement>('[data-default-video]');
  if (dv) {
    dv.addEventListener('playing', () => dv.classList.add('shown'));
    dv.querySelector('source')?.addEventListener('error', () => dv.classList.remove('shown'));
    if (!reduced) { dv.preload = 'metadata'; dv.play().catch(() => {}); }
  }

  const show = (key: string) => {
    layers.forEach((l) => {
      const on = l.dataset.layer === key;
      l.classList.toggle('is-on', on);
      l.querySelectorAll<HTMLVideoElement>('video').forEach((v) => {
        if (v.hasAttribute('data-default-video') && reduced) return;
        if (on) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else if (!v.hasAttribute('data-default-video')) v.pause();
      });
    });
  };

  const setOpen = (item: HTMLElement | null, open: boolean) => {
    if (!item) return;
    const btn = item.querySelector<HTMLButtonElement>('.toggle')!;
    const panel = item.querySelector<HTMLElement>('.panel')!;
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
    panel.toggleAttribute('inert', !open);
  };
  const closeAll = () => { items.forEach((i) => setOpen(i, false)); show('default'); };

  items.forEach((item, idx) => {
    item.querySelector('.toggle')!.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      items.forEach((o) => { if (o !== item) setOpen(o, false); });
      setOpen(item, willOpen);
      show(willOpen ? String(idx) : 'default');
    });
  });

  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('[data-accordion]')) closeAll(); });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const open = root.querySelector<HTMLElement>('.item.open .toggle'); closeAll(); open?.focus(); } });
}

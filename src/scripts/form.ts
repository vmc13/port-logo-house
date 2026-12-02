// Formulário de orçamento: preenchimento → validação → envio → sucesso | falha.
// O destino vem de PUBLIC_FORM_ENDPOINT; em `astro dev` cai no mock local (integrations/mock-form.mjs).
type Rule = (v: string, f: HTMLFormElement) => string;
const rules: Record<string, Rule> = {
  nome: (v) => (v.trim().length < 2 ? 'Informe seu nome.' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Informe um e-mail válido.'),
  telefone: (v) => (v && v.replace(/\D/g, '').length < 10 ? 'Informe DDD + número.' : ''),
  servico: (v) => (v ? '' : 'Escolha uma opção.'),
  mensagem: (v) => (v.trim().length < 10 ? 'Conte um pouco mais (mínimo 10 caracteres).' : ''),
};

export function initQuoteForm() {
  const root = document.querySelector<HTMLElement>('[data-quote]');
  if (!root) return;
  const form = root.querySelector<HTMLFormElement>('form')!;
  const status = root.querySelector<HTMLElement>('#form-status')!;
  const done = root.querySelector<HTMLElement>('.done')!;
  const btn = form.querySelector<HTMLButtonElement>('.submit')!;
  const endpoint = root.dataset.endpoint || '';

  const setErr = (name: string, msg: string) => {
    const el = form.elements.namedItem(name) as HTMLElement | null;
    const out = form.querySelector<HTMLElement>(`#e-${name}`);
    if (!el || !out) return;
    el.setAttribute('aria-invalid', String(!!msg));
    if (msg) el.setAttribute('aria-describedby', out.id); else el.removeAttribute('aria-describedby');
    out.textContent = msg; out.hidden = !msg;
  };
  const validate = (name: string) => {
    const el = form.elements.namedItem(name) as HTMLInputElement | null;
    if (!el) return true;
    const msg = name === 'aceite' ? (el.checked ? '' : 'É necessário concordar para enviar.') : (rules[name]?.(el.value, form) ?? '');
    setErr(name, msg);
    return !msg;
  };
  const names = [...Object.keys(rules), 'aceite'];
  names.forEach((n) => {
    const el = form.elements.namedItem(n) as HTMLElement | null;
    el?.addEventListener('blur', () => validate(n));
    el?.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(n); });
  });

  const say = (msg: string, err = false) => { status.textContent = msg; status.classList.toggle('error', err); if (err) status.setAttribute('role', 'alert'); else status.setAttribute('role', 'status'); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    say('');
    const bad = names.filter((n) => !validate(n));
    if (bad.length) {
      (form.elements.namedItem(bad[0]) as HTMLElement).focus();
      say(`Corrija ${bad.length === 1 ? 'o campo destacado' : 'os campos destacados'} para enviar.`, true);
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) { showDone(); return; } // honeypot: finge sucesso, não envia
    if (!endpoint) { say('O envio ainda não está configurado neste ambiente. Fale conosco pelo Instagram, logo abaixo.', true); return; }

    btn.disabled = true; form.setAttribute('aria-busy', 'true');
    say('Enviando…');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      showDone();
    } catch {
      say('Não foi possível enviar agora. Seus dados continuam aqui — tente novamente ou fale conosco pelo Instagram.', true);
    } finally {
      btn.disabled = false; form.removeAttribute('aria-busy');
    }
  });

  function showDone() {
    form.hidden = true;
    done.hidden = false;
    done.classList.add('sent'); // a animação só roda após um sucesso real
    done.focus({ preventScroll: false });
  }
}

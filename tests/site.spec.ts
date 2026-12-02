import { test, expect, type Page } from '@playwright/test';

const skipIntro = async (p: Page) => {
  const intro = p.locator('#intro');
  if (await intro.count()) {
    await p.locator('#intro .skip').click();
    await expect(intro).toHaveCount(0, { timeout: 3000 });
  }
};
const isMobile = (p: Page) => (p.viewportSize()?.width ?? 1440) < 761;

test.describe('rotas e escopo', () => {
  for (const [path, h1] of [['/', /marcas autênticas/], ['/cases/', /Cases/], ['/cases/case-02/', /Nome do cliente 02/], ['/orcamento/', /Dê uma casa/]] as const) {
    test(`abre direto ${path}`, async ({ page }) => {
      const r = await page.goto(path);
      expect(r?.status()).toBe(200);
      await expect(page.locator('h1')).toContainText(h1);
    });
  }
  test('home sem Metodologia / A chegada ao topo / escalada', async ({ page }) => {
    await page.goto('/');
    const html = await page.content();
    for (const t of ['Metodologia', 'chegada ao topo', 'climb']) expect(html).not.toContain(t);
    await expect(page.locator('#depoimentos')).toBeAttached(); // depoimentos permanecem
  });
  test('voltar/avançar/recarregar numa rota de case', async ({ page }) => {
    await page.goto('/cases/case-03/');
    await page.getByRole('link', { name: /Próximo/ }).click();
    await expect(page).toHaveURL(/case-04/);
    await page.goBack();
    await expect(page).toHaveURL(/case-03/);
    await page.goForward();
    await expect(page).toHaveURL(/case-04/);
    await page.reload();
    await expect(page.locator('h1')).toContainText('Nome do cliente 04');
  });
});

test.describe('intro', () => {
  test('pula por clique e por teclado; sai para cima', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#intro')).toBeVisible();
    await expect(page.locator('#app')).toHaveJSProperty('inert', true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#intro')).toHaveClass(/hide/);
    await expect(page.locator('#intro')).toHaveCount(0, { timeout: 2500 });
    await expect(page.locator('#app')).toHaveJSProperty('inert', false);
  });
  test('sai sozinha após ~3,4 s mesmo sem vídeo', async ({ page }) => {
    await page.addInitScript(() => {
      new MutationObserver((_, o) => {
        const el = document.getElementById('intro');
        if (el?.classList.contains('hide')) { (window as any).__hideAt = performance.now(); o.disconnect(); }
      }).observe(document, { subtree: true, attributes: true, childList: true });
    });
    await page.goto('/');
    await expect.poll(() => page.evaluate(() => (window as any).__hideAt), { timeout: 6000 }).toBeTruthy();
    const t = await page.evaluate(() => (window as any).__hideAt as number);
    expect(t).toBeGreaterThan(3300);
    expect(t).toBeLessThan(4300); // 3,4 s + carga
  });
  test('movimento reduzido: não há intro', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('#intro')).toHaveCount(0);
    await expect(page.locator('.hero h1')).toHaveCSS('opacity', '1');
  });
  test('âncora direta não mostra intro', async ({ page }) => {
    await page.goto('/#cases');
    await expect(page.locator('#intro')).toHaveCount(0);
  });
});

test.describe('home', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); await skipIntro(page); });

  test('soluções: fechado → abre um por vez → fecha restaura', async ({ page }) => {
    const items = page.locator('.service-item, [data-accordion] .item');
    await expect(items.locator('.toggle[aria-expanded="true"]')).toHaveCount(0);
    const t = page.locator('[data-accordion] .toggle');
    await t.nth(1).scrollIntoViewIfNeeded();
    await t.nth(1).click();
    await expect(t.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-layer="1"]')).toHaveClass(/is-on/);
    await t.nth(2).click();
    await expect(t.nth(1)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('[data-layer="2"]')).toHaveClass(/is-on/);
    await t.nth(2).click();
    await expect(page.locator('[data-layer="default"]')).toHaveClass(/is-on/);
  });

  test('cases: arrastar não abre o link; clique abre', async ({ page }) => {
    test.skip(isMobile(page), 'arraste com mouse é desktop');
    const grid = page.locator('[data-carousel]');
    await grid.scrollIntoViewIfNeeded();
    const box = (await page.locator('[data-carousel] a').first().boundingBox())!;
    await page.mouse.move(box.x + 200, box.y + 100);
    await page.mouse.down();
    await page.mouse.move(box.x - 150, box.y + 100, { steps: 8 });
    await page.mouse.up();
    await expect(page).toHaveURL(/\/$/);
    expect(await grid.evaluate((e) => e.scrollLeft)).toBeGreaterThan(50);
    await expect(page.locator('.prev')).toHaveClass(/visible/);
    await page.locator('[data-carousel] a').nth(2).click();
    await expect(page).toHaveURL(/\/cases\/case-0\d\//);
  });

  test('cases: seta avança o carrossel', async ({ page }) => {
    const grid = page.locator('[data-carousel]');
    await grid.scrollIntoViewIfNeeded();
    await page.locator('.next').click();
    await expect.poll(() => grid.evaluate((e) => e.scrollLeft)).toBeGreaterThan(100);
  });

  test('faixas: cópias escondidas, pausa e duração por largura', async ({ page }) => {
    const m = page.locator('[data-marquee]').first();
    await m.scrollIntoViewIfNeeded();
    expect(await m.locator('[data-clone]').count()).toBeGreaterThan(0);
    expect(await m.locator('[data-clone]:not([aria-hidden="true"])').count()).toBe(0);
    const dur = await m.locator('.track').evaluate((e) => parseFloat(getComputedStyle(e).animationDuration));
    expect(dur).toBeGreaterThan(5);
    await m.locator('.pause').click();
    await expect(m.locator('.track')).toHaveCSS('animation-play-state', 'paused');
  });

  test('faixa: arraste retoma sem salto', async ({ page }) => {
    test.skip(isMobile(page));
    const m = page.locator('[data-marquee]').first();
    await m.scrollIntoViewIfNeeded();
    const v = (await m.locator('.viewport').boundingBox())!;
    await page.mouse.move(v.x + 400, v.y + 20); await page.mouse.down();
    await page.mouse.move(v.x + 200, v.y + 20, { steps: 6 }); await page.mouse.up();
    await expect(m.locator('.viewport')).not.toHaveClass(/dragging/);
    await expect(m.locator('.track')).toHaveCSS('animation-play-state', 'running');
  });

  test('sobre: indicador chega ao valor final e é acessível', async ({ page }) => {
    const n = page.locator('[data-count]').first();
    await n.scrollIntoViewIfNeeded();
    await expect(n).toHaveText('160+', { timeout: 3000 });
    await expect(page.locator('.stat .sr-only').first()).toHaveText('160+');
  });

  test('movimento reduzido: faixas estáticas e sem cópias', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const m = page.locator('[data-marquee]').first();
    await expect(m).toHaveClass(/is-static/);
    expect(await m.locator('[data-clone]').count()).toBe(0);
    await expect(m.locator('.pause')).toBeHidden();
  });

  test('menu móvel: abre, Escape fecha e devolve foco, link fecha', async ({ page }) => {
    test.skip(!isMobile(page));
    const b = page.locator('.burger');
    await b.click();
    await expect(b).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(b).toBeFocused();
    await b.click();
    await page.locator('#menu a', { hasText: 'Soluções' }).click();
    await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#solucoes/);
    const top = await page.locator('#solucoes').evaluate((e) => e.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(60); // abaixo do cabeçalho
  });
});

test.describe('orçamento', () => {
  const fill = async (p: Page, email: string) => {
    await p.getByLabel(/^Nome/).fill('Teste Automatizado');
    await p.getByLabel(/^E-mail/).fill(email);
    await p.getByLabel(/O que você precisa/).selectOption('Branding');
    await p.getByLabel(/Conte sobre o projeto/).fill('Briefing de teste com mais de dez caracteres.');
    await p.getByRole('checkbox').check();
  };
  test('validação mostra erros e foca o primeiro', async ({ page }) => {
    await page.goto('/orcamento/');
    await page.getByRole('button', { name: /Enviar/ }).click();
    await expect(page.locator('#e-nome')).toBeVisible();
    await expect(page.getByLabel(/^Nome/)).toBeFocused();
    await expect(page.locator('#form-status')).toHaveAttribute('role', 'alert');
  });
  test('sucesso (mock local) mostra confirmação com animação', async ({ page }) => {
    await page.goto('/orcamento/');
    await fill(page, 'ok@teste.local');
    await page.getByRole('button', { name: /Enviar/ }).click();
    await expect(page.getByRole('button', { name: /Enviar/ })).toBeDisabled();
    await expect(page.locator('.done')).toBeVisible();
    await expect(page.locator('.done')).toHaveClass(/sent/);
    await expect(page.getByRole('heading', { name: /Solicitação enviada/ })).toBeVisible();
  });
  test('falha mantém os dados e permite nova tentativa', async ({ page }) => {
    await page.goto('/orcamento/');
    await fill(page, 'falha@teste.local');
    await page.getByRole('button', { name: /Enviar/ }).click();
    await expect(page.locator('#form-status.error')).toContainText('Não foi possível enviar');
    await expect(page.getByLabel(/Conte sobre o projeto/)).toHaveValue(/Briefing de teste/);
    await expect(page.locator('.done')).toBeHidden();
    await page.getByLabel(/^E-mail/).fill('ok@teste.local');
    await page.getByRole('button', { name: /Enviar/ }).click();
    await expect(page.locator('.done')).toBeVisible();
  });
  test('FAQ abre um item por vez', async ({ page }) => {
    await page.goto('/orcamento/');
    const d = page.locator('details');
    await d.nth(0).locator('summary').click();
    await d.nth(1).locator('summary').click();
    await expect(d.nth(0)).not.toHaveAttribute('open', '');
    await expect(d.nth(1)).toHaveAttribute('open', '');
  });
});

test('mídia indisponível não quebra o conteúdo principal', async ({ page }) => {
  await page.route('**/assets/**', (r) => r.abort());
  await page.goto('/');
  await skipIntro(page);
  await expect(page.locator('.hero h1')).toBeVisible();
  await expect(page.locator('[data-layer="default"] [data-placeholder]')).toBeAttached();
});

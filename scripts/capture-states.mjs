// Estados interativos e sequências de movimento da implementação local.
import { chromium } from '@playwright/test';
const B = process.argv[2] || 'http://localhost:4322';
const OUT = 'docs/implementation';
const b = await chromium.launch({ channel: 'msedge' });
const skip = async p => { const s = p.locator('#intro .skip'); if (await s.count()) { await s.click(); await p.waitForTimeout(1300); } };

// desktop
let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
let p = await ctx.newPage();
// 1) sequência da intro + entrada do hero
await p.goto(B + '/');
for (const t of [150, 900, 1800, 3000, 3600, 4000, 4500, 5200]) {
  await p.waitForTimeout(t - (p._last || 0)); p._last = t;
  await p.screenshot({ path: `${OUT}/seq-intro-${String(t).padStart(4, '0')}.png`, scale: 'css', clip: { x: 0, y: 0, width: 1440, height: 900 } });
}
// 2) cases após arrastar
await p.evaluate(() => document.getElementById('cases').scrollIntoView());
await p.waitForTimeout(1500);
const a = (await p.locator('[data-carousel] a').first().boundingBox());
await p.mouse.move(a.x + 300, a.y + 120); await p.mouse.down(); await p.mouse.move(a.x - 200, a.y + 120, { steps: 10 }); await p.mouse.up();
await p.waitForTimeout(900);
await p.screenshot({ path: `${OUT}/1440-3-cases-apos-arrastar.png` });
// 3) soluções aberto
await p.evaluate(() => document.getElementById('solucoes').scrollIntoView());
await p.waitForTimeout(1200);
await p.locator('[data-accordion] .toggle').nth(1).click();
await p.waitForTimeout(800);
await p.screenshot({ path: `${OUT}/1440-3-solucoes-aberto.png` });
// 4) velocidade percebida das faixas (px/s medidos)
for (const [sel, name] of [['.clients-marquee', 'clientes'], ['.testi-marquee', 'depoimentos']]) {
  const m = p.locator(sel + ' .track'); await m.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  const x1 = await m.evaluate(e => new DOMMatrix(getComputedStyle(e).transform).m41); await p.waitForTimeout(1000);
  const x2 = await m.evaluate(e => new DOMMatrix(getComputedStyle(e).transform).m41);
  console.log(`faixa ${name}: ${(x1 - x2).toFixed(1)} px/s`);
}
// 5) orçamento + caso
await p.goto(B + '/orcamento/'); await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/1440-4-orcamento.png`, fullPage: true });
await p.goto(B + '/cases/case-01/'); await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/1440-4-case.png`, fullPage: true });
await ctx.close();

// mobile
ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
p = await ctx.newPage();
await p.goto(B + '/'); await skip(p);
await p.locator('.burger').click(); await p.waitForTimeout(400);
await p.screenshot({ path: `${OUT}/390-3-menu.png` });
await p.keyboard.press('Escape');
await p.goto(B + '/orcamento/'); await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/390-4-orcamento.png`, fullPage: true });
await ctx.close();
await b.close();

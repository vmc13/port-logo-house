// Captura estados da referência (somente leitura, sem enviar formulários).
import { chromium } from '@playwright/test';
const URL = process.argv[2] || 'https://mountdsgn.com/';
const OUT = process.argv[3] || 'docs/reference';
const sizes = [[1440,900],[1100,800],[768,1024],[390,844]];
const b = await chromium.launch({ channel: 'msedge' });
for (const [w,h] of sizes) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, hasTouch: w<500, isMobile: w<500 });
  const p = await ctx.newPage();
  await p.goto(URL);
  await p.waitForTimeout(600);
  await p.screenshot({ path:`${OUT}/${w}-0-intro-600ms.png` });
  await p.waitForTimeout(4500);
  await p.screenshot({ path:`${OUT}/${w}-1-hero.png` });
  const m = await p.evaluate(()=>{
    const q=s=>document.querySelector(s); const r=e=>e&&Math.round(e.getBoundingClientRect().width);
    const cs=(s,pr)=>{const e=q(s);return e&&getComputedStyle(e)[pr]};
    return { container:r(q('.hero .container')), h1:cs('.hero h1','fontSize'), h2:cs('#cases h2','fontSize'),
      cardW:r(q('.showcase-card')), pad:cs('.container','paddingLeft'), docH:document.documentElement.scrollHeight };
  });
  console.log(w, JSON.stringify(m));
  for (const id of ['cases','servicos','sobre','depoimento']) {
    await p.evaluate(i=>document.getElementById(i)?.scrollIntoView(), id);
    await p.waitForTimeout(1400);
    await p.screenshot({ path:`${OUT}/${w}-2-${id}.png` });
  }
  await ctx.close();
}
await b.close();

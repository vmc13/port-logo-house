// Captura os mesmos estados da referência na implementação local.
import { chromium } from '@playwright/test';
const URL = process.argv[2] || 'http://localhost:4322/';
const OUT = process.argv[3] || 'docs/implementation';
const sizes = [[1440,900],[1100,800],[768,1024],[390,844]];
const b = await chromium.launch({ channel: 'msedge' });
for (const [w,h] of sizes) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, hasTouch: w<500, isMobile: w<500 });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(URL);
  await p.waitForTimeout(600);
  await p.screenshot({ path:`${OUT}/${w}-0-intro-600ms.png` });
  await p.waitForTimeout(4500);
  await p.screenshot({ path:`${OUT}/${w}-1-hero.png` });
  for (const id of ['cases','solucoes','sobre','depoimentos']) {
    await p.evaluate(i=>document.getElementById(i)?.scrollIntoView(), id);
    await p.waitForTimeout(1600);
    await p.screenshot({ path:`${OUT}/${w}-2-${id}.png` });
  }
  console.log(w, 'docH', await p.evaluate(()=>document.documentElement.scrollHeight), 'errors', JSON.stringify(errs));
  await ctx.close();
}
await b.close();

// Gera a imagem de compartilhamento (public/og.png) e os ícones PNG a partir do favicon.svg.
// Rodar de novo quando mudar o logo ou a frase: node scripts/make-share-assets.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const pub = new URL('../public/', import.meta.url);
// fonte embutida em base64: a página gerada não tem permissão para ler arquivos locais
const font = 'data:font/woff2;base64,' + readFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2').toString('base64');
const mark = '<svg viewBox="150 105 530 635" style="height:.74em;margin:0 .03em 0 .05em;color:#ffd400"><path fill="currentColor" fill-rule="evenodd" d="M170 295 490 125 660 210V720L490 610H170ZM290 365V495H540L625 550V320L490 255Z"/></svg>';

// Mesma composição da hero: wordmark gigante + chamada e frase embaixo.
const og = `<html><head><style>
@font-face { font-family: Inter; src: url(${font}); font-weight: 100 900; }
body { margin: 0; width: 1200px; height: 630px; background: #0f0f0f; color: #fff; font-family: Inter; display: flex; flex-direction: column; }
.wm { flex: 1; display: flex; align-items: center; justify-content: center; font-size: 148px; font-weight: 500; letter-spacing: -0.06em; }
.row { display: flex; justify-content: space-between; align-items: end; padding: 0 64px 56px; }
.eb { font-size: 16px; font-weight: 500; text-transform: uppercase; letter-spacing: .08em; color: #ffd400; margin-bottom: 10px; }
.h { font-size: 26px; font-weight: 500; line-height: 1.3; max-width: 22ch; }
.url { font-size: 18px; color: #9a9990; }
</style></head><body>
<div class="wm">LOGO${mark}HOUSE</div>
<div class="row"><div><div class="eb">Estúdio de branding e rebranding</div><div class="h">Marcas autênticas, construídas com estratégia, propósito e personalidade.</div></div><div class="url">Peça seu orçamento</div></div>
</body></html>`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge' }); // usa o Edge instalado; PW_CHANNEL=chrome para o Chrome
const page = await browser.newPage();
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('og.png', pub).pathname.slice(1) });

// Ícones: o favicon.svg em PNG nos tamanhos que iPhone, Android e Google usam.
const svg = readFileSync(new URL('favicon.svg', pub), 'utf8');
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512], ['favicon-48.png', 48]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await page.screenshot({ path: new URL(name, pub).pathname.slice(1), omitBackground: true });
}
await browser.close();
console.log('ok');

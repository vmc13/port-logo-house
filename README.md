# Logo House — site institucional e portfólio

Astro + TypeScript + CSS. Sem biblioteca de animação: CSS (transform/opacity), IntersectionObserver e pointer events.
Referência de ritmo/comportamento: mountdsgn.com (apenas observada; nada foi copiado ou enviado para lá).

## Rodar

```powershell
npm install
npm run dev        # http://localhost:4321 — sem dados demo (clientes/depoimentos/indicadores ocultos)
npm run dev:demo   # com dados DEMO para ver faixas e contadores
npm run check      # tipos (astro check)
npm run build      # gera dist/
npm test           # Playwright (Edge/Chromium): desktop 1440 + mobile Pixel 7
npm run ref:capture   # recaptura a referência em docs/reference
npm run site:capture  # recaptura a implementação em docs/implementation (dev:demo rodando em :4322)
```

Comparação lado a lado: abra `docs/compare.html`. Sequências de movimento: `docs/implementation/seq-intro-*.png`.

## Estrutura

| Onde | O quê |
|---|---|
| `src/styles/tokens.css` | cor, tipografia, espaçamento, movimento (tudo centralizado) |
| `src/data/*.ts` | cases, serviços, clientes, depoimentos, indicadores/sobre, FAQ, site (editar aqui) |
| `src/components/*.astro` | uma por seção (Hero, CasesShowcase, Services, Clients, About, Testimonials, Footer…) |
| `src/scripts/*.ts` | header, fx (grão, rastro, reveal, contagem), carousel, accordion, marquee, form |
| `src/pages/` | `/`, `/cases/`, `/cases/<slug>/`, `/orcamento/`, 404 |
| `integrations/mock-form.mjs` | destino de TESTE do formulário (só em `astro dev`) |

Removidos conforme pedido: “Metodologia” e “A chegada ao topo” (e a escalada). Depoimentos mantidos com título próprio.
A faixa de clientes (branca) segue direto para Sobre (escuro) sem faixa intermediária; a borda inferior da faixa e o `padding` da seção fazem a transição.

## Formulário de orçamento

Envia `POST` JSON para `PUBLIC_FORM_ENDPOINT` (ver `.env.example`).
Em `astro dev` sem a variável, usa o mock local `/__mock/orcamento` (e-mail contendo “falha” devolve 500, para testar o erro).
Em produção **sem** a variável, o envio mostra erro explicando que não está configurado e aponta para o Instagram.
**Falta:** definir `PUBLIC_FORM_ENDPOINT` (Formspree, função serverless, etc.). Opcionais: `PUBLIC_CONTACT_EMAIL`, `PUBLIC_WHATSAPP`.

## Efeitos (gatilho · estado · duração/easing · interrupção · touch/reduzido)

| Efeito | Implementação |
|---|---|
| Intro | Chegada nova ou recarga (não ao navegar de dentro do site; não com `#âncora`). Overlay sai para `translateY(-100%)` aos **3,4 s**, **1,1 s** `cubic-bezier(.76,0,.24,1)`. Pula por clique, Enter, Espaço, Escape ou botão “Pular abertura”. Erro/ausência de vídeo → animação CSS provisória; o timer sai de qualquer forma. Conteúdo fica `inert` durante a intro. Movimento reduzido: sem intro. |
| Hero | `heroIn` 1,1 s `cubic-bezier(.22,.61,.36,1)`, subida 12 px + fade, atrasos .05/.20/.35 s; pausa enquanto a intro está ativa. Reduzido: estático. |
| Cabeçalho | Pílula de vidro sticky; troca para claro quando o centro da barra cruza `[data-theme="light"]`. Menu móvel: Esc fecha e devolve o foco, foco preso, link/clique fora fecha. Âncoras com `scroll-margin-top: 6rem`. |
| Grão / rastro | Tile 160 px desenhado uma vez (sem canvas por frame). Rastro: 120 elementos reutilizados, forma de casa, só `pointer: fine` + mouse, 0,5 s, transform/opacity. |
| Cases | `overflow-x` nativo + `scroll-snap`, setas (anterior aparece após rolar), arraste só com mouse (>4 px; o clique seguinte é engolido), swipe nativo no touch. |
| Soluções | Fechado; um item por vez; troca camada de mídia (fade .5 s); fechar/clicar fora/Esc restaura o padrão. Suporta imagem ou vídeo por serviço. |
| Faixas | CSS `translateX(-50%)` linear infinito; duração = largura do percurso ÷ velocidade (clientes 45 px/s, depoimentos 32 px/s, 24 px/s no mobile; medido: 45,2 e 32,3). Arraste retoma por `animation-delay` negativo (sem salto), `touch-action: pan-y`, cópias `aria-hidden`+`inert`, botão Pausar, pausa fora da tela. Reduzido: lista estática. |
| Sobre | Reveal em cascata (1 s, 14 px, 120 ms por item) e contagem 1,4 s ease-out; valor final em texto `sr-only`. |
| Orçamento | idle → validação por campo (`aria-invalid`, foco no 1º erro) → enviando (botão `disabled`, `aria-busy`) → sucesso (avião anima só após resposta OK) / falha (mantém dados, `role=alert`). |

## Materiais da Logo House que ainda faltam (substituir sem mexer no layout)

- Logo final (SVG) — hoje marca provisória em `src/components/Logo.astro` e `public/favicon.svg`.
- `public/assets/video/logo-intro.mp4` (curto, sem áudio) + `public/assets/img/logo-intro-poster.jpg`.
- Textura/foto do hero: `public/assets/img/…` e `site.heroImage` em `src/data/site.ts`.
- Cases reais: `public/assets/cases/<slug>/` + `cover`/`gallery` em `src/data/cases.ts` (capa 5:4, ≥870×696; galeria 16:9 e 4:3). Remover `placeholder: true`.
- Soluções: mídia por serviço (`media` em `src/data/services.ts`) e `public/assets/video/solucoes-loop.mp4` (de preferência já editado com o trecho reverso, para loop sem salto).
- Logos de clientes (`src/data/clients.ts`), depoimentos autorizados (`testimonials.ts`), indicadores reais e texto/foto do Sobre (`stats.ts`, `site.aboutImage`).
- Textos finais de serviços/FAQ (hoje provisórios a partir da bio do Instagram: “Criando marcas autênticas! Identidade visual estratégica…”).

## Diferenças intencionais e limites

- Identidade: preto `#0a0a09` + amarelo `#ffd400` (cor da casa no avatar do Instagram), marca de casa; rastro em forma de casa em vez de triângulo; Inter local (`@fontsource-variable/inter`).
- Hero usa textura provisória em SVG (volumes em forma de casa) no lugar da foto de rocha da referência.
- Clientes, depoimentos e indicadores **não aparecem** sem dados reais (regra do briefing); `dev:demo` mostra versões marcadas como demo.
- O Instagram exige login: só foi possível ler bio, nome e contagens públicas; nenhuma mídia foi usada.

## Verificação executada

`astro check` (0 erros), `astro build` (9 páginas), Playwright 43 passando / 3 ignorados (arraste com mouse e menu móvel só rodam no projeto aplicável): rotas diretas, voltar/avançar/recarregar em case, intro (clique, teclado, 3,4 s, reduzido, âncora), acordeão, carrossel (arraste não navega, clique navega, seta), faixas (cópias ocultas, pausa, arraste, reduzido), contagem acessível, menu móvel, formulário (validação, sucesso, falha, retentativa), FAQ, mídia indisponível.

**Não executado:** WebKit (não instalado; `npx playwright install webkit`), Chromium do cache do Playwright está corrompido (usa-se Edge via `channel: 'msedge'`), Firefox, testes em dispositivo físico, VoiceOver/NVDA, Lighthouse, envio real do formulário (sem endpoint).

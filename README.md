# Inovavexa Studio

Site do estúdio de criação de sites Inovavexa Studio: preto e roxo, com o logo e
o fundo fornecidos pela marca. Sete telas mais 404 e um style guide. Todo o
texto fica em `src/content.ts`; os formulários postam em rotas validadas do
Worker.

Não há número, preço, prazo, cliente, depoimento, endereço ou pessoa no site:
esses dados entram em `src/content.ts` somente quando a empresa fornecer os
valores reais.

## Páginas (`src/pages`, rotas em `src/App.tsx`)

| Caminho | O que é |
|---|---|
| `/` | Hero, "Para quem construímos", "Por que a Inovavexa?", como um projeto acontece, convite final |
| `/servicos` | Explorador de etapas (hotspots + abas com setas) e princípios de trabalho |
| `/solucoes` | Os dois formatos: site institucional e landing page |
| `/empresa` | Apresentação do estúdio, valores e linha do tempo do projeto |
| `/blog`, `/blog/:slug` | Posts com filtro de categoria e newsletter; artigo com copiar link |
| `/orcamento` | Briefing em três passos (quem, projeto, revisão) com `?segment=` e comprovante salvo |
| `/contato` | Assunto, nome, e-mail e mensagem (`?topic=` preseleciona) |
| `/styleguide` | Style guide vivo |
| qualquer outra | 404 |

O blog nasce vazio (`posts` em `src/content.ts`) e mostra um estado vazio até
existir texto real para publicar.

## Rodar

```sh
bun install
bun run dev        # http://localhost:5303 (Vite + o Worker no workerd)
bun run typecheck
bun run build      # dist/client (assets) + dist/fusion_energy/index.js (Worker)
```

## Editar

- `src/content.ts` guarda todo texto, link e a lista de posts.
- `src/styles.css` tem os tokens (`@theme`); `src/lib/tokens.ts` espelha para o style guide.
- O logo (recortado no símbolo) e o fundo ficam em `public/images/*.webp` (com `srcset` de 900w/1600w) e são usados por `Logo.tsx`, `Hero.tsx` e pelo style guide.
- As prévias de site são desenhadas em código (`src/components/BrowserMockup.tsx`), assim como os feixes de luz (`Streaks.tsx`).

## Formulários

O Worker (`src/worker/index.ts`) valida com as mesmas regras do navegador
(`src/lib/validate.ts`) e responde 400 para corpo inválido, 422 com erros por
campo e 200 quando está tudo certo. Nada é armazenado no servidor.

| Rota | Formulário |
|---|---|
| `POST /api/orcamento` | Orçamento |
| `POST /api/contact` | Contato |
| `POST /api/subscribe` | Newsletter |
| `GET /api/health` | `{ ok: true }` |

Salvo em localStorage (chaves `inovavexa:*`, `src/lib/store.ts`): rascunho e
comprovante do orçamento e o e-mail da newsletter.

## Acessibilidade, movimento e peso

Skip link, foco movido para `<main>` na navegação, anéis de foco visíveis, menu
mobile com foco preso (Esc fecha, foco retorna) e erros ligados aos campos por
`aria-describedby`. Com `prefers-reduced-motion`, os feixes param e as
revelações apenas fazem fade.

Os feixes são desenhados em canvas com gradientes reaproveitados, no máximo 30
quadros por segundo, e a animação para quando a faixa sai da tela. O cabeçalho
usa fundo sólido em vez de `backdrop-filter`, e as páginas internas carregam sob
demanda.

Nenhuma biblioteca de animação é enviada ao navegador: as revelações usam um
`IntersectionObserver` e transições CSS (`src/components/Reveal.tsx`), e a
entrada do hero e o menu mobile são animações CSS em `src/styles.css`.

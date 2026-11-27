# Nexora Digital

Site do estúdio de design e desenvolvimento de sites Nexora Digital: preto e
roxo, com o logo e o fundo fornecidos pela marca. Oito telas mais 404 e um
style guide. Todo o texto e os dados de exemplo ficam em `src/content.ts`;
os formulários postam em rotas validadas do Worker.

## Páginas (`src/pages`, rotas em `src/App.tsx`)

| Caminho | O que é |
|---|---|
| `/` | Hero, "Para quem construímos", "Por que Nexora Digital?", como um projeto acontece, convite final |
| `/servicos` | Explorador de etapas (hotspots + abas com setas), princípios e números do projeto |
| `/solucoes` | Tipos de projeto (institucional, loja, landing/web app) e simulador de prazo e investimento (`#simulador`) |
| `/empresa` | História, números, time, valores, linha do tempo, clientes |
| `/carreiras`, `/carreiras/:slug` | Vagas com busca, filtro por time e vagas salvas; candidatura com rascunho automático |
| `/blog`, `/blog/:slug` | Posts com filtro de categoria e newsletter; artigo com copiar link |
| `/orcamento` | Briefing em três passos (quem, projeto, revisão) com `?segment=` e comprovante salvo |
| `/contato` | Assunto, nome, e-mail, mensagem (`?topic=` preseleciona); estúdio e imprensa |
| `/styleguide` | Style guide vivo |
| qualquer outra | 404 |

## Rodar

```sh
bun install
bun run dev        # http://localhost:5303 (Vite + o Worker no workerd)
bun run typecheck
bun run build      # dist/client (assets) + dist/fusion_energy/index.js (Worker)
```

## Editar

- `src/content.ts` guarda todo texto, número, vaga, post e link.
- `src/styles.css` tem os tokens (`@theme`); `src/lib/tokens.ts` espelha para o style guide.
- O logo (recortado no símbolo) e o fundo ficam em `public/images/nexora-*.jpg` e são usados por `Logo.tsx`, `Hero.tsx` e pelo style guide.
- As prévias de site são desenhadas em código (`src/components/BrowserMockup.tsx`), assim como os feixes de luz (`Streaks.tsx`).

## Formulários

O Worker (`src/worker/index.ts`) valida com as mesmas regras do navegador
(`src/lib/validate.ts`) e responde 400 para corpo inválido, 422 com erros por
campo e 200 quando está tudo certo. Nada é armazenado no servidor.

| Rota | Formulário |
|---|---|
| `POST /api/orcamento` | Orçamento |
| `POST /api/contact` | Contato |
| `POST /api/apply` | Candidatura |
| `POST /api/subscribe` | Newsletter |
| `GET /api/health` | `{ ok: true }` |

Salvo em localStorage (chaves `nexora:*`, `src/lib/store.ts`): vagas salvas e
enviadas, rascunhos de candidatura, rascunho e comprovante do orçamento, e-mail
da newsletter e as escolhas do simulador.

## Acessibilidade e movimento

Skip link, foco movido para `<main>` na navegação, anéis de foco visíveis,
menu mobile com foco preso (Esc fecha, foco retorna) e erros ligados aos campos
por `aria-describedby`. Com `prefers-reduced-motion`, feixes, flutuação e pulsos
param e as revelações apenas fazem fade.

# Inovavexa Studio

Site do estúdio de criação de sites Inovavexa Studio: preto e roxo, com o logo e
o fundo fornecidos pela marca. Todo o texto fica em `src/content.ts`; o catálogo
é uma lista que vira mensagem no WhatsApp.

Uma só voz em toda a copy: o estúdio fala em primeira pessoa do plural ("nós"),
e o leitor é sempre "você" ("o seu negócio", "a sua empresa") — nunca "o
cliente", "a empresa" ou "quem deseja" no lugar de quem está lendo.

Não há número, preço, prazo, cliente, depoimento, endereço ou pessoa inventados
no site: preços e quantidades do catálogo vêm das artes e das tabelas da própria
loja, e o resto entra em `src/content.ts` somente quando a empresa fornecer os
valores reais.

## Páginas (`src/pages`, rotas em `src/App.tsx`)

| Caminho | O que é |
|---|---|
| `/` | Hero, "Três formatos de site para o seu negócio", "Por que a Inovavexa?", como um projeto acontece, convite final |
| `/servicos` | Explorador de etapas (hotspots + abas com setas) e princípios de trabalho |
| `/catalogo` | Seis categorias de site e quatro kits, arte, preço, lista que vira mensagem no WhatsApp, guia por intenção, recomendador e comparativo |
| `/solucoes` | Os dois formatos: site institucional e landing page |
| `/empresa` | Apresentação do estúdio, valores e linha do tempo do projeto |
| `/orcamento` | Briefing em três passos (quem, projeto, revisão) com `?segment=` e `?itens=` |
| `/contato` | Assunto, nome, e-mail e mensagem (`?topic=` preseleciona) |
| `/styleguide` | Style guide vivo (fora do índice e do sitemap) |
| qualquer outra | 404 |

## Catálogo

Cada item é um kit ou pacote fechado, com código, quantidade e preço. Não existe
loja, carrinho nem pagamento: o visitante marca os itens, a lista fica em
`localStorage` (chave `inovavexa:catalog-list`) e o botão abre o WhatsApp com a
lista já escrita, uma linha por item e o total de referência. Cada cartão tem
também um atalho para falar só daquele item.

Os itens marcados vão no endereço (`/catalogo?itens=INV-WEB-001,INV-MOU-007`):
o link reabre a mesma lista, pode ser copiado pelo botão da barra fixa e o
`/orcamento?itens=…` usa a lista para preencher as observações do briefing.

## Busca e compartilhamento

- `index.html` traz `description`, canônica, Open Graph, Twitter card e o JSON-LD
  da organização, com a imagem `public/images/og-inovavexa.jpg` (1200×630).
- Na navegação, `src/lib/seo.ts` reescreve título, descrição, canônica e as tags
  sociais de cada rota com as descrições de `seo` em `src/content.ts`. O 404 e o
  style guide saem com `noindex`.
- `public/sitemap.xml` lista as páginas públicas e `public/robots.txt` aponta
  para ele.
- `public/llms.txt` é o resumo do site para agentes, e
  `public/.well-known/ai-catalog.json` (o mesmo arquivo em `ard.json`) é o
  catálogo ARD que a página declara em `<link rel="ai-catalog">` e que o
  `robots.txt` aponta em `Agentmap:`. O `postbuild` preserva `.well-known` e
  não apaga esse diretório.
- A página de cada plano também imprime: Ctrl+P, ou o botão "Imprimir
  proposta", gera uma folha branca com o escopo, o que não está incluído, o
  valor e as perguntas do plano (as regras estão em `src/styles.css`,
  `@media print`).
- A origem pública (`https://inovavexastudio.vercel.app`) aparece em sete
  arquivos: `src/lib/seo.ts`, `index.html`, `public/robots.txt`,
  `public/sitemap.xml`, `public/llms.txt`, `public/.well-known/ai-catalog.json`
  e `public/.well-known/ard.json` (mais este README). Ao mudar para um domínio
  próprio, troque nos sete. Escolha um endereço só (`www` ou sem `www`) e
  redirecione o outro para ele, para o Google não ver duas cópias do site.

## Rodar

```sh
bun install
bun run dev        # http://localhost:5303 (Vite + o Worker no workerd)
bun run typecheck
bun run build      # dist/client (assets) + o Worker em dist/
```

Os scripts em `scripts/` são executados com `node`:

| Script | Para quê |
|---|---|
| `postbuild.mjs` | Remove do build arquivos ocultos e source maps |
| `catalog-images.mjs` | Gera as artes do catálogo em `public/images/catalog` |
| `brand-logo.mjs` | Recorta o símbolo do logo a partir da arte original |
| `social-assets.mjs` | Gera a imagem de compartilhamento e os ícones (`favicon-32.png`, `apple-touch-icon.png`) |

## Editar

- `src/content.ts` guarda todo texto, link, preço e descrição de rota.
- `src/styles.css` tem os tokens (`@theme`); `src/lib/tokens.ts` espelha para o style guide.
- O logo, o fundo e as artes ficam em `public/images/*`.
- As prévias de site são desenhadas em código (`src/components/BrowserMockup.tsx`), assim como os feixes de luz (`Streaks.tsx`).

## Formulários

O briefing e o contato montam o texto e abrem o WhatsApp (ou o e-mail) do
visitante, que confirma o envio no aplicativo. Antes disso, os dois mandam o
mesmo pedido para `POST /api/lead` (`api/lead.ts`, uma função da Vercel): a
função valida com as mesmas regras do navegador (`src/lib/leadMail.ts` chama
`src/lib/validate.ts`) e envia um aviso por e-mail para o atendimento, para o
pedido não se perder se o visitante fechar o WhatsApp sem enviar.

A cópia nunca bloqueia a janela do WhatsApp: sem destino configurado, a rota
responde 503 e a página funciona como antes. Nada fica em banco de dados — o
aviso é um e-mail na caixa de destino.

| Variável (Vercel) | Para quê |
|---|---|
| `RESEND_API_KEY` | chave do Resend (resend.com), o serviço que entrega o aviso |
| `LEAD_TO` | caixa que recebe os avisos, por exemplo `comercial@inovavexastudio.com` |
| `LEAD_FROM` | remetente verificado no Resend; sem ela, usa `onboarding@resend.dev` |

O Worker (`src/worker/index.ts`) repete as rotas do formulário para o
`bun run dev`: ele valida e imprime o pedido no console, sem enviar e-mail.

| Rota | O que faz |
|---|---|
| `POST /api/lead` | Aviso por e-mail do orçamento e do contato (na Vercel; no Worker, só o log) |
| `POST /api/orcamento` | Valida o orçamento (Worker, `bun run dev`) |
| `POST /api/contact` | Valida o contato (Worker, `bun run dev`) |
| `GET /api/health` | `{ ok: true }` |

Salvo em localStorage (chaves `inovavexa:*`, `src/lib/store.ts`): rascunho e
comprovante do orçamento, comprovante do contato e a lista do catálogo.

O Vercel Analytics conta os eventos do catálogo (`src/lib/analytics.ts`: plano
aberto, WhatsApp por item, por lista e pelo recomendador). Os scripts entram
depois do carregamento, e o evento disparado antes fica na fila até eles
chegarem.

## Acessibilidade, movimento e peso

Skip link, foco movido para `<main>` na navegação, anéis de foco visíveis, menu
mobile com foco preso (Esc fecha, foco retorna) e erros ligados aos campos por
`aria-describedby`. A tabela de preços vira uma lista de linhas no celular, e a
barra da lista respeita a área segura do aparelho. Com `prefers-reduced-motion`,
os feixes param e as revelações apenas fazem fade.

Os feixes são desenhados em canvas com gradientes reaproveitados, no máximo 30
quadros por segundo, e a animação para quando a faixa sai da tela. O cabeçalho
usa fundo sólido em vez de `backdrop-filter`, e as páginas internas carregam sob
demanda.

O fundo (o campo de filamentos) só começa depois do `load`, e o primeiro quadro
é montado em pedaços, alguns passos por quadro: enquanto a página carrega, o
canvas não toma o tempo que ela precisa. Em aparelho lento o laço se espaça
sozinho para não ocupar a thread principal, e o wordmark do rodapé (WebGL) só
roda com o rodapé à vista, a 30 quadros por segundo.

O brilho dentro das janelas é uma luz de borda: ficou em menos da metade da
primeira versão, porque em tela de celular no brilho máximo ela ficava por cima
do texto. O halo do logo e as manchas de luz das seções foram baixados na mesma
medida, com a cor da marca intacta.

Nenhuma biblioteca de animação é enviada ao navegador: as revelações usam um
`IntersectionObserver` e transições CSS (`src/components/Reveal.tsx`), e a
entrada do hero e o menu mobile são animações CSS em `src/styles.css`.

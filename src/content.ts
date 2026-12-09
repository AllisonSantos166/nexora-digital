/*
  Every string on the site lives here. Edit this file first. Pages and sections
  only lay it out.

  Nothing measured lives here: no counters, prices, deadlines, client names,
  testimonials, team or history. Those are filled in only when the studio
  supplies the real figures.

  Voice: one concept, kept in every string. The studio speaks in the first
  person plural ("nós", "desenvolvemos"), and the reader is always "você"
  ("o seu negócio", "a sua empresa"). The reader is never described in the
  third person — "o cliente", "a empresa", "quem deseja" — because that talks
  about the person instead of talking to them. Third person is kept only for
  real third parties: "o visitante" of the reader's site, "depoimentos de
  clientes", "a empresa" when it means Inovavexa itself in a legal text.
*/

export const brand = {
  name: 'Inovavexa Studio',
  short: 'INOVAVEXA',
  suffix: 'STUDIO',
  tagline: 'Sites e soluções para a sua empresa.',
}

/*
  The only contact details on the site. `phone` is the WhatsApp number.
  `email` is sales only: proposals and closing. Everything else (support,
  questions, invoices) goes to `supportEmail`.
*/
export const contactInfo = {
  email: 'inovavexastudio.comercial@gmail.com',
  supportEmail: 'inovavexastudio.suporte@gmail.com',
  phone: '+55 11 94760-2467',
  whatsapp: 'https://wa.me/5511947602467',
  responseWhatsapp: 'até 1 dia útil',
  responseEmail: 'até 2 dias úteis',
}

/* Every image on the site goes through this one map. */
export const photos = {
  logo: '/images/inovavexa-mark.webp',
  background: '/images/inovavexa-bg-1600.webp',
  // The same art at phone width, so small screens do not fetch the full file.
  backgroundSmall: '/images/inovavexa-bg-900.webp',
}
export type PhotoKey = keyof typeof photos

/*
  The description each page shows in search results and in link previews. The
  origin and the share image live in `src/lib/seo.ts`.
*/
export const seo: Record<string, string> = {
  '/': 'Inovavexa Studio é uma empresa de sites e soluções digitais: sites institucionais, landing pages e catálogos digitais, com conteúdo, identidade e materiais personalizados.',
  '/servicos': 'Do conteúdo ao site no ar: estrutura, design e desenvolvimento em código próprio, com cada tela aprovada antes de virar site.',
  '/catalogo': 'Seis categorias de site e quatro kits personalizados, com valores de referência. Monte a sua lista, peça uma simulação de orçamento e fale com a equipe pelo WhatsApp.',
  '/catalogo/:slug': 'O que está incluído em cada categoria de site, o que muda no plano seguinte e o comparativo dos seis planos.',
  '/solucoes': 'Site institucional, landing page ou catálogo digital: três formatos de presença digital, com conteúdo, design e código próprios.',
  '/empresa': 'Uma empresa que resolve a presença digital do seu negócio, com foco em sites: conteúdo, identidade e materiais personalizados.',
  '/orcamento': 'Conte o que você precisa em três passos e receba os próximos passos pelo WhatsApp em até um dia útil, ou por e-mail em até dois dias úteis.',
  '/contato': 'Orçamento, suporte, parceria ou uma dúvida: fale com a Inovavexa Studio pelo WhatsApp ou por e-mail.',
  '/privacidade': 'Como a Inovavexa Studio trata os dados que você envia pelos formulários do site.',
  '/termos': 'As condições de uso do site da Inovavexa Studio e do pedido de orçamento.',
  '/cookies': 'O site da Inovavexa Studio não usa cookies de rastreamento. Veja o que fica no seu navegador.',
}

export const nav = [
  { label: 'Serviços', href: '/servicos' },
  { label: 'Catálogo', href: '/catalogo' },
  { label: 'Soluções', href: '/solucoes' },
  { label: 'Empresa', href: '/empresa' },
]

export const cta = { label: 'Pedir orçamento', href: '/orcamento' }

export const hero = {
  eyebrow: 'Sites e soluções para a sua empresa',
  title: ['Sites que apresentam', 'a sua empresa'],
  body: 'Desenvolvemos o site da sua empresa e cuidamos de tudo o que vem com ele: conteúdo, identidade e materiais personalizados. O site é o centro do projeto; as demais frentes são definidas com você e constam na proposta.',
  primary: { label: 'Pedir orçamento', href: '/orcamento' },
  secondary: { label: 'Ver serviços', href: '/servicos' },
}

export type Segment = 'institucional' | 'landing' | 'catalogo'

export const audiences: Array<{ id: Segment; title: string; body: string; example: string; href: string }> = [
  {
    id: 'institucional',
    title: 'Empresas e negócios locais',
    body: 'Apresentar a sua empresa, os serviços e o contato com clareza — e ser encontrado no Google.',
    example:
      'Exemplo de estrutura: início com apresentação, serviços em blocos, páginas por área de atuação, provas de confiança e contato com formulário.',
    href: '/orcamento?segment=institucional',
  },
  {
    id: 'landing',
    title: 'Campanhas e lançamentos',
    body: 'Uma única página, com um único objetivo: apresentar a sua oferta ou o seu lançamento e gerar contatos qualificados.',
    example:
      'Exemplo de estrutura: promessa no topo, benefícios em sequência, prova de resultado, perguntas objetivas e um único botão de contato.',
    href: '/orcamento?segment=landing',
  },
  {
    id: 'catalogo',
    title: 'Catálogos, cardápios e vitrines',
    body: 'Uma página para apresentar o que você vende e receber pedidos pelo WhatsApp: cardápio, catálogo de produtos ou portfólio.',
    example:
      'Exemplo de estrutura: capa da marca, itens com foto, descrição e preço, filtro por categoria e botão que abre o pedido no WhatsApp.',
    href: '/orcamento?segment=catalogo',
  },
]

/*
  "Por que a Inovavexa?": a single panel of continuous text split into topics,
  written to answer the question a visitor actually asks before choosing a team.
*/
export const why = {
  title: ['Dez motivos para', 'escolher a Inovavexa'],
  lead: 'Não somos a única empresa que desenvolve sites, e não queremos ser escolhidos apenas pelo preço. Queremos ser escolhidos pelo método de trabalho: um projeto conduzido de perto, com conteúdo escrito para o seu negócio e código próprio — sem template genérico e sem cobrança antes de o escopo estar definido.',
  topics: [
    {
      title: 'Código próprio, sem cópia',
      body: 'Se você tem uma referência ou prefere partir de um template, esse material é usado como ponto de partida — nunca como resultado final. O site é desenvolvido em código próprio, ajustado ao seu conteúdo e à sua identidade, e não fica igual ao de outra empresa.',
    },
    {
      title: 'Conteúdo escrito para o seu negócio',
      body: 'Textos genéricos não convertem. Antes de desenhar qualquer tela, entendemos o que o seu negócio faz, para quem você vende e o que o site precisa resolver; a partir disso, escrevemos cada página com você.',
    },
    {
      title: 'Orçamento claro antes de começar',
      body: 'Antes de qualquer cobrança, você recebe por escrito o escopo, o prazo e o valor acordados. O valor de referência do catálogo é o ponto de partida da conversa, não uma promessa: o investimento varia conforme o tamanho do projeto, e essa diferença consta na proposta antes da sua decisão.',
    },
    {
      title: 'Aprovação tela por tela',
      body: 'O desenho de cada página é apresentado e ajustado antes de virar código. Você acompanha o projeto do briefing à publicação, e nada é publicado sem a sua aprovação.',
    },
    {
      title: 'Prazos definidos, etapa por etapa',
      body: 'Um site de uma página ou com poucas seções fica pronto em cerca de duas semanas: uma para entender o negócio e fechar o conteúdo, outra para construir, testar e publicar. Projetos completos levam de três semanas a um mês. O prazo consta na proposta e cada etapa é acompanhada por você.',
    },
    {
      title: 'Rápido no celular, leve no código',
      body: 'Páginas enxutas, imagens otimizadas e pouco script. O site abre rápido no celular e no computador — fator que também favorece o desempenho nos mecanismos de busca.',
    },
    {
      title: 'Atendimento humanizado',
      body: 'O atendimento é feito por quem desenvolve o seu site, no WhatsApp, com resposta em até um dia útil. Sem central de atendimento, sem protocolo e sem robô: dúvidas sobre uma seção são respondidas por quem a desenvolveu.',
    },
    {
      title: 'Preparado para ser encontrado',
      body: 'O site é entregue com endereço próprio por página, títulos e descrições otimizados para o Google, mapa do site e dados estruturados — além de um resumo em texto legível por assistentes de IA. Aparecer na busca começa na estrutura, não no anúncio.',
    },
    {
      title: 'Transparência no processo',
      body: 'Você recebe acesso ao repositório no GitHub para conferir o andamento a qualquer momento, e cada decisão é justificada: por que uma seção existe e por que um botão está naquele ponto.',
    },
    {
      title: 'Suporte pós-venda',
      body: 'O suporte não termina na publicação: ajustes referentes ao que foi entregue ficam cobertos por 30 dias após a entrega. Depois desse prazo, pequenos ajustes seguem no plano mensal, com atendimento em até um dia útil no WhatsApp.',
    },
  ],
}

export type Milestone = { title: string; body: string; current?: boolean }

export const milestones: Milestone[] = [
  { title: 'Briefing', body: 'Reunião de diagnóstico: objetivos, público, concorrência e o que o site precisa resolver.' },
  { title: 'Conteúdo e estrutura', body: 'Mapa do site, jornada do visitante e texto de cada página definidos antes de qualquer tela.' },
  { title: 'Protótipo', body: 'O desenho das páginas é apresentado para aprovação de cada tela antes do código.' },
  {
    title: 'Desenvolvimento e testes',
    body: 'O site vira código e passa por cerca de uma semana de testes: celular, computador, links, formulários e velocidade.',
  },
  { title: 'Publicação', body: 'Site publicado no seu domínio, com os últimos ajustes acordados.' },
]

export const mission = {
  title: ['Vamos construir', 'o seu próximo site?'],
  rows: [
    { title: 'Pedir um orçamento', body: 'Conte o que precisa e receba uma proposta com escopo, prazo e valor.', href: '/orcamento' },
    { title: 'Falar com o estúdio', body: 'Dúvidas, parcerias e indicações: fale diretamente com a nossa equipe.', href: '/contato' },
  ],
}

/* ---------- FAQ ----------

  As perguntas que costumam vir antes do orçamento, respondidas só com o que o
  site já afirma: o preço do catálogo, o prazo do cronograma, o plano mensal e
  a aprovação antes do código. Nada de prazo, número ou condição inventada.
*/

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Dúvidas frequentes antes de realizar um orçamento',
  body: 'Se a sua dúvida não estiver aqui, fale com a nossa equipe no WhatsApp: o atendimento é humanizado — você fala direto com quem faz o seu site.',
  items: [
    {
      q: 'Quanto custa um site?',
      a: 'O valor final depende do escopo do projeto: número de páginas, conteúdo, funcionalidades e prazo. O catálogo lista o valor de referência de cada categoria de site e de cada kit — e a simulação do orçamento é feita com a nossa equipe, no WhatsApp, com escopo, quantidade e prazo confirmados antes de qualquer cobrança.',
    },
    {
      q: 'Qual é o prazo de entrega?',
      a: 'A primeira versão fica pronta em poucos dias. Para um site de uma página ou com poucas seções, o prazo total é de cerca de duas semanas: uma para entender o negócio, definir a estrutura e escrever o conteúdo, e outra para construir, testar (celular, computador, links, formulários e velocidade) e publicar. Projetos mais completos levam de três semanas a um mês. O prazo final é confirmado na proposta, antes de começar.',
    },
    {
      q: 'O que é necessário enviar para começar?',
      a: 'O essencial é o que o seu negócio faz, para quem você vende e o que o site precisa resolver. Logo, cores, fotos e textos ajudam, mas não são obrigatórios: a estrutura e o texto de cada página são desenvolvidos com você.',
    },
    {
      q: 'Tenho uma referência ou um template. Vocês copiam?',
      a: 'O material é usado como ponto de partida, não como cópia. O site é desenvolvido em código próprio e ajustado ao seu conteúdo, com a sua identidade — a referência orienta a direção, não define o resultado.',
    },
    {
      q: 'Quando o site fica pronto?',
      a: 'O desenho de cada página é apresentado e ajustado com você antes de existir código. Só depois da sua aprovação o site é desenvolvido e publicado. Cada etapa do projeto é acompanhada por você, do briefing à publicação.',
    },
    {
      q: 'O valor é único ou tem mensalidade?',
      a: 'O site tem um valor único, pago à vista. Para mantê-lo no ar existe o plano mensal, pago à Inovavexa Studio: ele inclui hospedagem, domínio, manutenção, pequenos ajustes e suporte. O valor é do serviço contínuo, definido na proposta conforme o tamanho do site e o suporte combinado — não é apenas o repasse de hospedagem e domínio. Se preferir ficar com o código, você recebe o repositório completo com 30 dias de garantia; nesse caso, hospedagem e domínio passam a ser por sua conta.',
    },
    {
      q: 'As mudanças após a entrega têm garantia?',
      a: 'Sim. Correções e ajustes referentes ao que foi entregue ficam cobertos por 30 dias a partir da publicação do site. Depois desse prazo, pequenos ajustes continuam no plano mensal e mudanças maiores passam a ser um orçamento de manutenção, sempre acordado antes do início.',
    },
    {
      q: 'É possível editar o site depois?',
      a: 'Sim. Ajustes de texto, foto e contato fazem parte do plano mensal e podem ser solicitados pelo WhatsApp. Mudanças de estrutura, como páginas ou seções novas, entram como novo escopo, com valor acordado previamente.',
    },
    {
      q: 'Qual é o prazo de resposta?',
      a: 'No WhatsApp, em até um dia útil; por e-mail, em até dois dias úteis. Pedidos de orçamento podem levar mais tempo quando exigem uma proposta detalhada, mas a resposta com o próximo passo é enviada em qualquer um dos canais.',
    },
  ],
}

export const footer = {
  blurb: 'Sites, conteúdo e materiais para a sua empresa. O foco é o site.',
  columns: [
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre', href: '/empresa' },
        { label: 'Contato', href: '/contato' },
      ],
    },
    {
      title: 'Serviços',
      links: [
        { label: 'Serviços', href: '/servicos' },
        { label: 'Catálogo', href: '/catalogo' },
        { label: 'Soluções', href: '/solucoes' },
        { label: 'Orçamento', href: '/orcamento' },
        { label: 'Style guide', href: '/styleguide' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacidade', href: '/privacidade' },
        { label: 'Termos de uso', href: '/termos' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ],
  legal: '© 2026 Inovavexa Studio. Todos os direitos reservados.',
}

/* ---------- Serviços ---------- */

export const services = {
  eyebrow: 'Serviços',
  title: 'Do conteúdo ao site no ar',
  body: 'Cada projeto começa pelo que o site precisa resolver. Definimos o conteúdo, desenhamos a experiência e desenvolvemos o site em código próprio — sem excessos e sem peso desnecessário. Como a sua empresa não se resume ao site, também entregamos o que vem junto: identidade, materiais e presença digital.',
  parts: [
    {
      id: 'estrategia',
      name: 'Conteúdo e estrutura',
      body: 'Entendemos o negócio, o público e o que precisa estar no site. Definimos as páginas e escrevemos o texto de cada uma.',
      spec: 'Planejamento',
      x: 26,
      y: 26,
    },
    {
      id: 'design',
      name: 'Design da interface',
      body: 'Direção visual própria, telas desenhadas para o seu conteúdo e um sistema que se mantém coerente nas páginas internas.',
      spec: 'Protótipo',
      x: 72,
      y: 30,
    },
    {
      id: 'dev',
      name: 'Desenvolvimento',
      body: 'O site é construído em código, responsivo, acessível e com animações na medida — nada que pese no celular.',
      spec: 'Implementação',
      x: 54,
      y: 62,
    },
    {
      id: 'entrega',
      name: 'Publicação e acompanhamento',
      body: 'Publicamos o site no seu domínio, conferimos velocidade e acessibilidade e acompanhamos os primeiros ajustes.',
      spec: 'Entrega',
      x: 30,
      y: 84,
    },
  ],
  scope: {
    title: 'Tudo para a sua empresa, começando pelo site',
    body: 'Não somos apenas um estúdio de sites. Somos a empresa que organiza a presença digital do seu negócio: o site é o centro, porque é ele que apresenta e vende, e as demais frentes existem para sustentá-lo.',
    items: [
      {
        title: 'Site e presença digital',
        body: 'Site institucional, landing page ou catálogo digital. Conteúdo, design e código próprios, com o site no ar e funcionando.',
      },
      {
        title: 'Conteúdo e identidade',
        body: 'Textos, direção visual e a aplicação da sua logo no site, nos materiais e nas peças — sem criação de marca.',
      },
      {
        title: 'Materiais personalizados',
        body: 'Brindes, uniformes e peças com a sua marca, dos kits do catálogo ao que a equipe precisa no dia a dia.',
      },
    ],
  },
  principles: [
    { title: 'Transparência no processo', body: 'Você acompanha o projeto de perto, aprova cada tela antes de ela existir em código e tem acesso ao repositório no GitHub para conferir o que está pronto.' },
    { title: 'Design que serve ao negócio', body: 'Cada decisão visual existe para que o visitante entenda o que a sua empresa faz e entre em contato.' },
    { title: 'Desempenho por padrão', body: 'Imagens otimizadas, pouco JavaScript e páginas enxutas. O site abre antes de o visitante abandonar a página.' },
  ],
}

/*
  The legal pages written for a client's site. Every site that collects a
  name, an e-mail or a phone number needs these pages, and they are written
  with the LGPD in view — the reason is explained, not the legal text quoted.
*/
export const legalDocs = {
  eyebrow: 'Documentos do site',
  title: 'Política de privacidade, termos de uso e cookies',
  body: 'Um site que recebe nome, e-mail ou telefone precisa dizer por escrito o que faz com esses dados. Escrevemos essas páginas junto com o site, com base na Lei Geral de Proteção de Dados (LGPD): a política de privacidade, os termos de uso e a política de cookies.',
  items: [
    {
      title: 'Política de privacidade',
      body: 'Quais dados o site recebe, para quê, onde ficam e por quanto tempo, e como o visitante pede acesso, correção ou exclusão do que enviou.',
    },
    {
      title: 'Termos de uso',
      body: 'As regras de uso do site e do pedido de orçamento, o que a proposta combina e o que cada lado pode esperar.',
    },
    {
      title: 'Política de cookies',
      body: 'O que fica guardado no navegador do visitante e para quê — e, quando o site não rastreia ninguém, a página diz isso com clareza.',
    },
  ],
  note: 'As três páginas fazem parte do escopo quando o site é desenvolvido conosco. Se o seu site já está no ar e ainda não tem esses documentos, eles são escritos como escopo à parte, acordado antes do início.',
}

/* ---------- Soluções ---------- */

/*
  The plain-language explainer for the visitor who has never hired a site —
  the micro-entrepreneur who does not know what "código próprio" means and
  should not have to. No jargon, and nothing promised beyond what the site
  already says about price, support and the monthly plan.
*/
export const howSiteWorks = {
  eyebrow: 'Sem termos técnicos',
  title: 'Como um site funciona, em português claro',
  body: 'Se você nunca contratou um site, esta seção foi escrita para você. Nada aqui é obrigatório para contratar: o objetivo é que você entenda o que está sendo contratado e converse de igual para igual com a nossa equipe.',
  items: [
    {
      title: 'Um site são arquivos guardados num computador ligado o dia inteiro',
      body: 'Quando alguém digita o endereço da sua empresa, esse computador entrega os arquivos e o navegador monta a página na tela. É por isso que o site precisa de um lugar para morar — a hospedagem — e de um endereço para ser encontrado.',
    },
    {
      title: 'O endereço é o domínio',
      body: 'suaempresa.com.br é alugado por ano, como a linha de um telefone: o endereço não é comprado para sempre, paga-se o uso. Ele pode permanecer no seu nome mesmo quando a parte técnica é conduzida pela nossa equipe.',
    },
    {
      title: '“Código próprio” quer dizer feito para o seu negócio',
      body: 'Existem dois caminhos. Um é a plataforma pronta, em que você arrasta blocos e paga mensalidade para o site ficar no ar. O outro é o site escrito do zero — o nosso: cada seção é construída para o seu conteúdo, sem bloco genérico, e a página carrega mais rápido porque não carrega o que você não usa.',
    },
    {
      title: 'O que isso representa no investimento e no prazo',
      body: 'Um site desenvolvido do zero exige mais trabalho no início, e isso se reflete no valor. Em contrapartida, não existe a mensalidade de uma plataforma de sites: após a entrega permanecem hospedagem, domínio, manutenção e suporte — no plano mensal, ou por sua conta, caso prefira ficar com o código.',
    },
    {
      title: 'O que é necessário da sua parte',
      body: 'Nenhuma tarefa técnica. Informar o que o seu negócio faz e para quem você vende, enviar fotos e informações quando houver (caso não haja, a nossa equipe resolve), responder ao briefing e aprovar cada tela. Estrutura, texto, design e programação ficam sob nossa responsabilidade.',
    },
  ],
  note: {
    title: 'Ainda em dúvida sobre qual site é o seu?',
    body: 'Apresente o nome do negócio, o que ele vende e o que precisa resolver. A partir disso, indicamos o formato — uma página, um site com várias páginas ou um catálogo — e o plano adequado ao seu momento.',
    cta: 'Pedir uma simulação',
    href: '/orcamento',
  },
}

export const solutions = {
  eyebrow: 'Soluções',
  title: 'Três formatos de site',
  body: 'Site institucional, landing page ou catálogo digital — o mesmo cuidado com conteúdo, design e código próprio.',
  segments: [
    {
      id: 'institucional' as Segment,
      title: 'Sites institucionais',
      body: 'A presença oficial do seu negócio: quem você é, o que você faz, serviços e contato, em páginas organizadas e fáceis de percorrer.',
      points: ['Design ajustado ao seu conteúdo', 'Apresentação da sua empresa e dos serviços', 'Página de contato em destaque'],
    },
    {
      id: 'landing' as Segment,
      title: 'Landing pages',
      body: 'Uma página com um único objetivo: apresentar um lançamento, uma campanha ou uma oferta e conduzir o visitante à ação.',
      points: ['Uma página, foco total', 'Formulário de contato integrado', 'Pronta para receber tráfego pago'],
    },
    {
      id: 'catalogo' as Segment,
      title: 'Catálogos digitais',
      body: 'Uma página para apresentar o que você vende — cardápio, catálogo de produtos, serviços ou portfólio — com o pedido encaminhado diretamente ao WhatsApp.',
      points: ['Itens com foto, descrição e preço', 'Pedido ou lista enviada pelo WhatsApp', 'Fácil de atualizar quando o catálogo muda'],
    },
  ],
  applications: {
    eyebrow: 'Na prática',
    title: 'O que o site resolve no dia a dia',
    body: 'O site não é apenas uma vitrine. Ele organiza o que você vende, responde às dúvidas recorrentes e conduz quem visita à conversa certa.',
    items: [
      { title: 'Cardápio digital', body: 'Menu sempre atualizado, com QR code na mesa e o pedido caindo direto no WhatsApp.' },
      { title: 'Catálogo de produtos', body: 'Fotos, descrições e preços dos itens que você vende, sem depender de enviar foto por foto.' },
      { title: 'Portfólio e vitrine', body: 'Trabalhos, serviços e resultados organizados para quem visita avaliar antes do contato.' },
      { title: 'Pedido pelo WhatsApp', body: 'Quem visita seleciona os itens e a mensagem chega preenchida, com itens e valores.' },
      { title: 'Atualização de preços', body: 'Texto, foto e preço atualizados sem refazer o site — por meio do plano mensal.' },
      { title: 'Presença no Google', body: 'Endereço, horário, telefone e serviços certos para quem procura a sua empresa.' },
    ],
  },
  plan: {
    title: 'Como funciona a entrega',
    body: 'O site é um investimento único. Para mantê-lo no ar existe o plano mensal, pago à Inovavexa Studio, que inclui hospedagem, domínio, manutenção, pequenos ajustes e suporte. Não é repasse de custo: é o serviço de manter o site funcionando e atualizado.',
    points: [
      'Hospedagem e domínio por nossa conta',
      'Manutenção, pequenos ajustes e suporte incluídos',
      '30 dias de garantia nos ajustes do que foi entregue',
      'Depois da garantia, mudanças maiores viram orçamento de manutenção',
    ],
  },
  code: {
    title: 'O código e o repositório',
    body: 'O site é desenvolvido em HTML, CSS e JavaScript, com código próprio. Você recebe acesso ao repositório no GitHub para acompanhar e conferir o projeto. Caso prefira ficar com o código, entregamos o repositório completo com 30 dias de garantia; nesse caso, hospedagem e domínio passam a ser contratados por você.',
  },
}

/* ---------- Catálogo ----------

  The studio's own catalog: six website categories and four personalized kits.
  Names, descriptions, codes, quantities and prices come from   the catalog art
  and the WhatsApp price screenshots — nothing here is estimated. Inovavexa is
  the company; Inovexa is the product name printed on the artwork. Every
  item is a kit or a closed package; there is no shop, just a list that becomes
  a WhatsApp message.
*/

export type CatalogItem = {
  code: string
  name: string
  kind: 'site' | 'kit'
  tagline: string
  body: string
  price: number
  photo: string
  photoAlt: string
  /** Closed quantity and size of the kit, when the item is a physical kit. */
  unit?: string
}

export const catalog = {
  eyebrow: 'Catálogo',
  title: 'Categorias de site e kits personalizados',
  body: 'Seis categorias de site e quatro kits para a sua marca. Os valores abaixo são de referência, para dimensionar o investimento: para uma simulação de orçamento, fale com a nossa equipe — escopo, quantidade e prazo são definidos no atendimento, antes de qualquer cobrança.',
  groups: [
    {
      id: 'sites',
      title: 'Categorias de site',
      body: 'Seis categorias, do site mais direto ao projeto mais completo. Cada uma descreve o tipo de presença digital que ela resolve.',
    },
    {
      id: 'kits',
      title: 'Kits de brindes e uniformes',
      body: 'Quatro kits para levar a sua marca para o dia a dia da equipe, com arte personalizada e quantidade fechada por kit.',
    },
  ],
  notes: [
    {
      title: 'Cada item é um kit fechado',
      body: 'A quantidade de peças está indicada em cada cartão: 5 ou 8 unidades, conforme o kit. O tamanho também vai junto.',
    },
    {
      title: 'Arte 100% personalizada',
      body: 'A arte de cada kit é feita com a sua logo e as suas cores. Você aprova a prévia antes de qualquer produção.',
    },
    {
      title: 'Valores de referência',
      body: 'Os valores do catálogo são uma base, não uma proposta fechada. Escopo, quantidade e prazo são confirmados no atendimento, direto no WhatsApp.',
    },
    {
      title: 'Simulação de orçamento',
      body: 'Para simular o orçamento do seu projeto, entre em contato com a nossa equipe: montamos a proposta com o que o seu site precisa e explicamos cada item.',
    },
    {
      title: 'Sobre os nomes',
      body: 'Inovavexa é o nome da empresa: o site, o atendimento e os projetos. Inovexa é o nome do produto, a linha que aparece nos kits e nas categorias do catálogo.',
    },
  ],
  simulation:
    'Para fazer uma simulação de orçamento do seu projeto, entre em contato com a nossa equipe: o valor final é definido com escopo, quantidade e prazo, sem cobrança antes de tudo combinado.',
  table: {
    title: 'Tabela de referência',
    body: 'Todos os itens do catálogo, com código e valor de referência. Selecione um item para adicioná-lo à lista.',
  },
  list: {
    title: 'Sua lista',
    empty: 'Selecione “Adicionar à lista” nos itens de interesse. A lista fica salva neste dispositivo e vira uma mensagem no WhatsApp.',
    total: 'Total de referência',
    combo: 'Quero orçar o site e o kit juntos, em uma proposta só.',
    note: 'A lista abre no WhatsApp já escrita, com os itens e os valores. Nada é enviado sem você confirmar.',
    share: 'O endereço desta página guarda os itens marcados: copie o link para reabrir ou enviar a mesma lista.',
    quote: 'Pedir orçamento com esta lista',
  },
  item: {
    cta: 'Falar deste item',
    intro: 'Olá! Tenho interesse no item abaixo do catálogo da Inovavexa Studio e gostaria de mais informações sobre escopo, prazo e valores:',
  },
  whatsappIntro: 'Olá! Vim pelo catálogo do site da Inovavexa Studio e gostaria de solicitar um orçamento.',
  items: [
    {
      code: 'INV-WEB-001',
      name: 'Start',
      kind: 'site' as const,
      tagline: 'Minimalista e acessível.',
      body: 'O primeiro passo para a sua presença digital: para você que quer começar na internet com um site profissional, moderno e acessível.',
      price: 789.9,
      photo: '/images/catalog/inovexa-01-start.webp',
      photoAlt: 'Arte “01. Inovexa Start”: notebook aberto mostrando um site claro com o menu Home, Sobre, Serviços e Contato.',
    },
    {
      code: 'INV-WEB-002',
      name: 'Essential',
      kind: 'site' as const,
      tagline: 'Profissional e organizado.',
      body: 'O essencial para destacar o seu negócio: para você que quer apresentar os seus serviços com mais profissionalismo, clareza e credibilidade.',
      price: 1169.9,
      photo: '/images/catalog/inovexa-02-essential.webp',
      photoAlt: 'Arte “02. Inovexa Essential”: notebook mostrando um site institucional com os pilares Confiança, Inovação e Resultados.',
    },
    {
      code: 'INV-WEB-003',
      name: 'Plus',
      kind: 'site' as const,
      tagline: 'Criativo e diferenciado.',
      body: 'Mais possibilidades para a sua presença digital: para você que quer elevar a apresentação da sua marca com uma experiência digital mais completa e personalizada.',
      price: 1547.9,
      photo: '/images/catalog/inovexa-03-plus.webp',
      photoAlt: 'Arte “03. Inovexa Plus”: notebook mostrando um site escuro com uma fita roxa abstrata e o título “Ideias que inspiram”.',
    },
    {
      code: 'INV-WEB-004',
      name: 'Business',
      kind: 'site' as const,
      tagline: 'Elegante e confiável.',
      body: 'O equilíbrio ideal entre qualidade e investimento: para você que quer fortalecer a imagem profissional do seu negócio, transmitir confiança e conquistar oportunidades pela internet.',
      price: 1632.9,
      photo: '/images/catalog/inovexa-04-business.webp',
      photoAlt: 'Arte do catálogo com a faixa “04. Inovexa Business” e um notebook mostrando um site empresarial verde-escuro.',
    },
    {
      code: 'INV-WEB-005',
      name: 'Pro',
      kind: 'site' as const,
      tagline: 'Sofisticado e ousado.',
      body: 'Mais sofisticação para ir além: para você que quer uma presença digital diferenciada, com mais personalização e atenção aos detalhes.',
      price: 1926.9,
      photo: '/images/catalog/inovexa-05-pro.webp',
      photoAlt: 'Arte “05. Inovexa Pro”: notebook mostrando um site preto com ondas douradas e o título “Inovação em cada detalhe”.',
    },
    {
      code: 'INV-WEB-006',
      name: 'Prime',
      kind: 'site' as const,
      tagline: 'Exclusivo e refinado.',
      body: 'O mais alto nível da experiência Inovexa: para você que procura uma presença digital sofisticada, exclusiva e com acabamento superior.',
      price: 2478.9,
      photo: '/images/catalog/inovexa-06-prime.webp',
      photoAlt: 'Arte “06. Inovexa Prime”: notebook mostrando um site escuro com uma montanha ao amanhecer e o título “O ápice da presença digital”.',
    },
    {
      code: 'INV-MOU-007',
      name: 'Mousepad',
      kind: 'kit' as const,
      tagline: 'Sua marca presente em cada detalhe.',
      body: 'Mousepads personalizados com a arte que você escolher, para levar a sua identidade visual às mesas de trabalho, aos escritórios e aos ambientes corporativos.',
      price: 382.9,
      photo: '/images/catalog/inovexa-07-mousepad.webp',
      photoAlt: 'Mousepad roxo e preto com a logo da Inovexa Studio ao lado de um mouse.',
      unit: 'Kit com 8 unidades · 21 × 18 cm',
    },
    {
      code: 'INV-MOU-008',
      name: 'Deskpad',
      kind: 'kit' as const,
      tagline: 'Mais espaço para sua marca se destacar.',
      body: 'Deskpads personalizados com a arte que você escolher: uma área ampla para destacar a sua identidade visual e transformar o ambiente de trabalho.',
      price: 468.9,
      photo: '/images/catalog/inovexa-08-deskpad.webp',
      photoAlt: 'Deskpad grande roxo e preto com a logo da Inovexa Studio, sob teclado e mouse.',
      unit: 'Kit com 8 unidades · 90 × 40 cm',
    },
    {
      code: 'INV-POL-009',
      name: 'Polo',
      kind: 'kit' as const,
      tagline: 'Profissionalismo e identidade em um só uniforme.',
      body: 'Conjunto de 5 camisas polo personalizadas para a sua equipe administrativa: profissionalismo e identidade visual alinhados à sua marca em todos os detalhes.',
      price: 456.9,
      photo: '/images/catalog/inovexa-09-polo.webp',
      photoAlt: 'Camisa polo preta com a logo da Inovexa Studio bordada no peito.',
      unit: 'Kit com 5 peças',
    },
    {
      code: 'INV-UNI-010',
      name: 'Uniforme operacional',
      kind: 'kit' as const,
      tagline: 'Equipe uniformizada, marca fortalecida.',
      body: 'Conjunto de 5 uniformes personalizados (camiseta Dry-Fit + boné) para a sua equipe operacional, com praticidade e identidade visual no dia a dia: a sua equipe identificada e a sua marca presente em cada atividade.',
      price: 468.9,
      photo: '/images/catalog/inovexa-10-uniforme.webp',
      photoAlt: 'Camiseta preta Dry-Fit e boné preto com a logo da Inovexa Studio.',
      unit: 'Kit com 5 conjuntos · camiseta Dry-Fit + boné',
    },
  ] as CatalogItem[],
}

/* ---------- Catálogo: a ficha de cada site ----------

  The catalog card carries one line; the plan's own page carries the rest: who
  it is for, what is included, what changes on the next tier and how the six
  compare side by side. This is the studio's first proposal of scope: the
  prices are the catalog prices, and the features are confirmed at the WhatsApp
  before any charge.
*/

export type CatalogPlan = {
  /** Reference lead time, from briefing to publication. */
  deadline: string
  /** One line for the card in the catalog. */
  summary: string
  /** Who the plan is for, in one sentence. */
  forWho: string
  /** What the plan is meant to achieve. */
  objective: string
  /** What is included, item by item. */
  includes: string[]
  /** What the customer gains by moving up one tier. */
  upgrade: string
}

export const catalogPlans: Record<string, CatalogPlan> = {
  'INV-WEB-001': {
    deadline: 'Cerca de 2 semanas',
    summary: 'A porta de entrada: site essencial, de uma página, para você começar na internet sem grande investimento.',
    forWho: 'Você que tem um pequeno negócio ou atende por conta própria e quer começar a ter presença na internet sem um grande investimento.',
    objective: 'Entregar um site bonito, funcional e acessível que permita a você apresentar o seu negócio na internet.',
    includes: [
      'Site institucional simples, preferencialmente de uma página',
      'Apresentação da sua empresa e dos serviços',
      'Informações de contato',
      'Botão de WhatsApp',
      'Design responsivo para celulares e computadores',
      'Identidade visual básica e organização profissional',
    ],
    upgrade:
      'No Essential o site ganha várias seções ou páginas: sobre a sua empresa, serviços e contato separados, com melhor organização de conteúdo e imagens.',
  },
  'INV-WEB-002': {
    deadline: 'Cerca de 2 semanas',
    summary: 'Site essencial ampliado, com mais seções e páginas para apresentar melhor a sua empresa.',
    forWho: 'Você que precisa apresentar melhor os seus serviços e oferecer mais informação a quem visita o seu site.',
    objective: 'Proporcionar uma apresentação mais completa do seu negócio, para que quem visita conheça melhor a sua empresa.',
    includes: [
      'Site institucional com várias seções ou páginas',
      'Página inicial personalizada',
      'Página sobre a sua empresa',
      'Apresentação dos serviços',
      'Página ou seção de contato',
      'Integração com WhatsApp',
      'Design responsivo',
      'Melhor organização de conteúdo e imagens',
    ],
    upgrade:
      'No Plus entram galeria ou portfólio, formulário de contato, ligação às redes sociais, SEO inicial e animações moderadas.',
  },
  'INV-WEB-003': {
    deadline: 'Cerca de 3 semanas',
    summary: 'Site profissional, com portfólio e mais recursos para apresentar os seus produtos e diferenciais.',
    forWho: 'Você que quer uma presença digital mais elaborada, com maior destaque para produtos, serviços e diferenciais.',
    objective: 'Construir uma presença digital mais atrativa, completa e preparada para apresentar os seus diferenciais.',
    includes: [
      'Site institucional com estrutura ampliada',
      'Páginas personalizadas',
      'Galeria de imagens ou portfólio',
      'Apresentação detalhada dos serviços',
      'Formulário de contato',
      'Integração com WhatsApp e redes sociais',
      'Elementos visuais personalizados',
      'SEO inicial',
      'Animações e efeitos visuais moderados',
    ],
    upgrade:
      'No Business a estrutura fica mais completa: depoimentos de clientes, formulários personalizados e mais cuidado com acabamento e experiência de navegação.',
  },
  'INV-WEB-004': {
    deadline: 'De 3 a 4 semanas',
    summary: 'Site empresarial completo: o carro-chefe, com estrutura, conteúdo e acabamento equilibrados.',
    forWho: 'Você que quer transmitir profissionalismo, fortalecer a sua marca e apresentar os serviços de forma completa.',
    objective:
      'Entregar uma solução empresarial equilibrada, com boa variedade de recursos, apresentação profissional e excelente custo-benefício.',
    includes: [
      'Site institucional personalizado',
      'Estrutura de páginas mais completa',
      'Página inicial com apresentação estratégica',
      'Páginas de serviços e soluções',
      'Galeria ou portfólio de projetos',
      'Depoimentos de clientes',
      'Formulários de contato personalizados',
      'Integração com WhatsApp e redes sociais',
      'Animações e recursos visuais aprimorados',
      'Otimização inicial para mecanismos de busca',
      'Maior cuidado com acabamento e experiência de navegação',
    ],
    upgrade:
      'No Pro entram projeto visual mais elaborado, seções exclusivas, catálogo visual, integrações adicionais e animações avançadas.',
  },
  'INV-WEB-005': {
    deadline: 'De 3 a 4 semanas',
    summary: 'Site avançado, com projeto visual mais elaborado e mais recursos de apresentação.',
    forWho: 'Você que quer uma presença digital diferenciada, com mais personalização, recursos e profundidade de apresentação.',
    objective:
      'Oferecer uma experiência digital mais sofisticada, com recursos adicionais e maior liberdade de apresentação.',
    includes: [
      'Projeto visual mais elaborado e personalizado',
      'Estrutura ampliada de páginas',
      'Seções exclusivas para produtos e serviços',
      'Portfólio ou catálogo visual',
      'Formulários e integrações adicionais',
      'Animações e interações avançadas',
      'Maior refinamento da experiência do visitante',
      'SEO inicial ampliado',
      'Mais possibilidades de personalização de layout',
    ],
    upgrade:
      'No Prime o desenvolvimento visual é totalmente personalizado, com layouts diferenciados, catálogo avançado, interações sofisticadas e atenção especial aos detalhes.',
  },
  'INV-WEB-006': {
    deadline: 'De 3 a 4 semanas',
    summary: 'Solução premium: projeto visual personalizado, catálogo avançado e acabamento superior.',
    forWho:
      'Você que quer um projeto digital com alto nível de personalização, apresentação visual e recursos.',
    objective:
      'Proporcionar uma presença digital premium, com projeto visual diferenciado e maior capacidade de atender às necessidades específicas do seu negócio.',
    includes: [
      'Desenvolvimento visual altamente personalizado',
      'Estrutura ampla de páginas e conteúdos',
      'Seções exclusivas e layouts diferenciados',
      'Catálogo ou portfólio avançado',
      'Integrações adicionais conforme a necessidade',
      'Animações e interações sofisticadas',
      'Experiência de navegação refinada',
      'Otimização de desempenho e SEO inicial',
      'Maior liberdade de personalização',
      'Atenção especial aos detalhes e acabamento',
    ],
    upgrade:
      'O Prime é o topo da linha. Para ir além dele, o caminho é um escopo sob medida, definido no atendimento.',
  },
}

/* The six site plans, feature by feature. Values follow the order of the
   site items in `catalog.items`. */
export const catalogCompare = {
  features: [
    { name: 'Site responsivo', values: ['✓', '✓', '✓', '✓', '✓', '✓'] },
    { name: 'Estrutura de páginas ampliada', values: ['—', '✓', '✓', '✓', '✓', '✓'] },
    { name: 'Portfólio ou galeria', values: ['—', '—', '✓', '✓', '✓', '✓'] },
    { name: 'Formulários', values: ['Básico', 'Básico', '✓', '✓', 'Avançado', 'Avançado'] },
    { name: 'Personalização visual', values: ['Básica', 'Básica', 'Média', 'Alta', 'Alta', 'Premium'] },
    { name: 'Animações', values: ['Básicas', 'Básicas', 'Moderadas', 'Aprimoradas', 'Avançadas', 'Avançadas'] },
    { name: 'Integrações adicionais', values: ['—', '—', 'Básicas', 'Intermediárias', 'Ampliadas', 'Ampliadas'] },
  ],
}

/* The labels on a plan's own page. */
export const catalogDetail = {
  back: 'Voltar ao catálogo',
  all: 'Ver o catálogo completo',
  price: 'Valor de referência',
  deadline: 'Prazo de referência',
  deadlineNote:
    'Contado do briefing à publicação, com a última semana reservada para os testes no celular e no computador. O prazo combinado na proposta é o que vale.',
  forWho: 'Para quem é',
  objective: 'Objetivo do plano',
  includes: 'O que está incluído',
  upgrade: 'O que muda no próximo nível',
  next: 'Próximo plano',
  open: 'Ver o que está incluído',
  openNext: 'Ver este plano',
  compareTitle: 'Comparativo dos seis sites',
  compareBody:
    'O que muda de um plano para o outro, recurso por recurso. A diferença de investimento entre Plus e Business é de R$ 84,70: por esse valor, o Business entrega uma solução empresarial consideravelmente mais completa.',
  compareScroll: 'No celular, deslize a tabela para o lado para ver os outros planos.',
  compareNote:
    'Este comparativo descreve o escopo combinado para cada plano. Nenhum recurso é dado como aprovado antes do orçamento: funcionalidade, quantidade e prazo são confirmados no atendimento.',
  faqTitle: 'Perguntas deste plano',
  excludesTitle: 'O que não está incluído',
  excludes: [
    'Hospedagem, domínio, manutenção e suporte: ficam no plano mensal, fora do valor do site.',
    'Ajustes depois dos 30 dias de garantia: no plano mensal, ou em um orçamento de manutenção quando a mudança for de estrutura.',
    'Páginas ou seções que não estão no escopo deste plano: entram como um novo escopo, combinado antes.',
    'Criação de marca, produção de fotos e campanhas de anúncios: não fazem parte do plano.',
  ],
  validity:
    'Os valores desta página são os valores de referência do catálogo. Escopo, prazo e valor são confirmados por escrito no atendimento, antes de qualquer cobrança.',
  print: 'Imprimir esta proposta',
  notFoundTitle: 'Plano não encontrado',
  notFoundBody: 'Este código não está no catálogo. Veja os seis sites e os quatro kits na página do catálogo.',
}

/* ---------- Catálogo: por intenção, comparativo e recomendador ----------

  Three ways to choose without reading ten cards: what the site has to
  solve, the six plans side by side, and a short set of questions. All of
  them only point to the plans that already exist and their catalog prices
  — nothing is promised beyond the scope on each plan's page.
*/

export const catalogIntent = {
  title: 'Comece pelo que o site precisa resolver',
  body: 'Cada plano responde a uma necessidade diferente. Se ainda estiver em dúvida, o recomendador abaixo indica por onde começar.',
  rows: [
    { need: 'Começar a ter um site, com o essencial', note: 'Uma página, com apresentação, serviços e contato.', code: 'INV-WEB-001' },
    { need: 'Apresentar a sua empresa em mais páginas', note: 'Sobre, serviços e contato separados.', code: 'INV-WEB-002' },
    { need: 'Mostrar portfólio e receber contato por formulário', note: 'Galeria, formulário e SEO inicial.', code: 'INV-WEB-003' },
    { need: 'Passar confiança e vender melhor', note: 'Depoimentos, formulários personalizados e acabamento.', code: 'INV-WEB-004' },
    { need: 'Ter um projeto visual mais elaborado', note: 'Seções exclusivas, catálogo visual e animações avançadas.', code: 'INV-WEB-005' },
    { need: 'Ter o topo da linha, com tudo personalizado', note: 'Projeto visual próprio, catálogo avançado e acabamento superior.', code: 'INV-WEB-006' },
  ],
}

export const catalogCompareTable = {
  title: 'Comparar os seis planos',
  body: 'O que muda de um plano para o outro, recurso por recurso. Selecione o nome do plano para abrir a página correspondente.',
  scroll: 'No celular, deslize a tabela para o lado para ver os outros planos.',
}

export const planFinder = {
  eyebrow: 'Qual plano é o meu?',
  title: 'Três perguntas para chegar ao plano',
  body: 'Responda o que o site precisa resolver. A sugestão é o ponto de partida da conversa, não um orçamento fechado.',
  questions: [
    {
      q: 'O que o site precisa fazer?',
      options: [
        { label: 'Apresentar a sua empresa e o contato', step: 1 },
        { label: 'Mostrar portfólio, produtos ou um catálogo', step: 2 },
        { label: 'Vender e atender com mais recursos', step: 3 },
      ],
    },
    {
      q: 'Quantas páginas o site precisa?',
      options: [
        { label: 'Uma página só', step: 1 },
        { label: 'Algumas seções ou páginas', step: 2 },
        { label: 'Uma estrutura completa, com página para cada serviço', step: 3 },
      ],
    },
    {
      q: 'Quanta personalização visual?',
      options: [
        { label: 'Seguir o padrão, com a nossa direção', step: 1 },
        { label: 'Ajustar a identidade da sua empresa', step: 2 },
        { label: 'Projeto visual sob medida, com detalhes próprios', step: 3 },
      ],
    },
  ],
  resultTitle: 'Plano sugerido',
  resultBody: 'Este é o plano que costuma atender esse conjunto. Escopo e valor são confirmados no atendimento.',
  open: 'Ver este plano',
  reset: 'Responder de novo',
  whatsapp: 'Falar no WhatsApp',
  share: 'Copiar link deste resultado',
  shared: 'Link copiado',
}

/* The two questions that come up on each plan's own page. Every answer
   restates something the page already says: the scope of this plan, the
   one above it, or the guarantee. */
export const planFaq: Record<string, Array<{ q: string; a: string }>> = {
  'INV-WEB-001': [
    {
      q: 'O Start tem uma página para cada serviço?',
      a: 'Não: o Start é pensado como uma página, com a apresentação, os serviços e o contato no mesmo lugar. A partir do Essential o site ganha mais seções ou páginas.',
    },
    {
      q: 'É possível adicionar páginas depois?',
      a: 'Sim, como novo escopo acordado no atendimento. Mudança de estrutura não está incluída nos pequenos ajustes do plano mensal.',
    },
  ],
  'INV-WEB-002': [
    {
      q: 'Qual é a diferença do Essential para o Start?',
      a: 'O Essential separa a apresentação, os serviços e o contato em mais seções ou páginas; o Start concentra tudo em uma página.',
    },
    {
      q: 'O Essential já tem portfólio?',
      a: 'Não. Galeria ou portfólio entram a partir do Plus.',
    },
  ],
  'INV-WEB-003': [
    {
      q: 'O Plus inclui formulário de contato?',
      a: 'Sim. O Plus inclui formulário de contato, galeria ou portfólio, ligação com as redes sociais e SEO inicial.',
    },
    {
      q: 'O Plus tem catálogo de produtos?',
      a: 'Não. Catálogo visual e seções exclusivas entram a partir do Pro.',
    },
  ],
  'INV-WEB-004': [
    {
      q: 'Por que o Business custa pouco mais que o Plus?',
      a: 'Por R$ 84,70 a mais, o Business soma depoimentos de clientes, formulários personalizados e mais cuidado com acabamento e experiência de navegação sobre a estrutura do Plus.',
    },
    {
      q: 'O Business já tem catálogo visual?',
      a: 'Não. Catálogo visual, seções exclusivas e integrações adicionais entram no Pro.',
    },
  ],
  'INV-WEB-005': [
    {
      q: 'O que o Pro tem que o Business não tem?',
      a: 'Projeto visual mais elaborado, seções exclusivas, catálogo visual, integrações adicionais e animações avançadas.',
    },
    {
      q: 'O Pro já é o topo da linha?',
      a: 'Não: o Prime é o topo, com desenvolvimento visual totalmente personalizado.',
    },
  ],
  'INV-WEB-006': [
    {
      q: 'O Prime é sob medida?',
      a: 'É o nível mais personalizado da linha: desenvolvimento visual próprio, catálogo avançado, interações sofisticadas e acabamento superior.',
    },
    {
      q: 'E se eu precisar de algo além do Prime?',
      a: 'O caminho é um escopo sob medida, definido no atendimento, antes de qualquer cobrança.',
    },
  ],
}

/* The window on the home page that opens the catalog. */
export const catalogCallout = {
  eyebrow: 'Catálogo',
  title: 'Conheça nossos produtos',
  body: 'Seis categorias de site e quatro kits personalizados. Cada categoria tem a sua própria página, com o que está incluído e o que muda no plano seguinte.',
  button: 'Ver o catálogo completo',
  href: '/catalogo',
  note: 'Valores de referência, sem loja e sem carrinho: a lista vira uma mensagem pronta no WhatsApp. Para simular o orçamento, fale com a equipe.',
}

/* ---------- Empresa ---------- */

export const company = {
  eyebrow: 'Empresa',
  title: 'Um estúdio de criação de sites',
  body: 'A Inovavexa Studio foi fundada em 2026, em São Paulo, por dois sócios: uma empresa online, sem endereço fixo, que atende de onde estiver. Não somos apenas um estúdio de sites. Somos a empresa que resolve a presença digital do seu negócio — site, conteúdo, identidade e materiais personalizados — com o site no centro de tudo. Cada projeto é desenvolvido do conteúdo ao código.',
  values: [
    { title: 'Atenção ao detalhe', body: 'Um espaçamento incorreto ou um botão lento custa confiança. Revisamos tudo antes de publicar.' },
    { title: 'Clareza antes do estilo', body: 'Se o visitante não entende o que o seu negócio faz em cinco segundos, nenhum efeito visual resolve.' },
    { title: 'Parceria no projeto', body: 'Explicamos o critério de cada escolha e entregamos o projeto pronto para a sua equipe dar continuidade.' },
  ],
}

/* ---------- Formulários ---------- */

export const quote = {
  eyebrow: 'Orçamento',
  title: 'Solicite uma proposta para o seu site',
  body: 'Informe em três passos o que você precisa. Respondemos em até um dia útil no WhatsApp ou em até dois dias úteis por e-mail.',
  steps: ['Sobre você', 'Seu projeto', 'Revisão'],
  segments: [
    { id: 'institucional', label: 'Site institucional', hint: 'Empresa, clínica, escritório' },
    { id: 'landing', label: 'Landing page', hint: 'Campanha ou lançamento' },
    { id: 'catalogo', label: 'Catálogo digital', hint: 'Cardápio, produtos, portfólio' },
  ],
  timelines: ['O quanto antes', 'Em até 1 mês', 'Em 2 a 3 meses', 'Ainda pesquisando'],
  success: {
    title: 'Briefing pronto',
    body: 'Abrimos o WhatsApp com o resumo do seu pedido. Se a janela não abrir, use o botão abaixo: o texto já está preenchido.',
  },
}

export const contact = {
  eyebrow: 'Contato',
  title: 'Fale com a Inovavexa',
  body: 'Orçamento, suporte, parceria ou uma dúvida: conte o que precisa. Respondemos em até um dia útil no WhatsApp e em até dois dias úteis por e-mail.',
  whatsappCta: 'Falar no WhatsApp',
  whatsappMessage:
    'Olá! Gostaria de falar com a Inovavexa Studio sobre um projeto de site para a minha empresa.',
  support: {
    title: 'Suporte e assuntos gerais',
    body: 'Para dúvidas, ajustes e assuntos que não envolvam o fechamento de uma proposta.',
  },
  sales: {
    title: 'Comercial',
    body: 'Exclusivo para propostas e fechamento de projeto, com o time comercial.',
  },
  response: 'WhatsApp: até 1 dia útil · E-mail: até 2 dias úteis',
  topics: [
    { id: 'orcamento', label: 'Orçamento' },
    { id: 'parceria', label: 'Parceria' },
    { id: 'imprensa', label: 'Imprensa' },
    { id: 'outro', label: 'Outro' },
  ],
  success: {
    title: 'Mensagem pronta',
    body: 'Abrimos o WhatsApp com a sua mensagem. Se a janela não abrir, use o botão abaixo ou envie o mesmo texto por e-mail.',
  },
}

/* ---------- Páginas legais ---------- */

type LegalDoc = {
  eyebrow: string
  title: string
  updated: string
  sections: Array<{ title: string; paragraphs: string[] }>
}

export const legal: { privacy: LegalDoc; terms: LegalDoc; cookies: LegalDoc } = {
  privacy: {
    eyebrow: 'Privacidade',
    title: 'Política de privacidade',
    updated: 'Atualizada em dezembro de 2026.',
    sections: [
      {
        title: 'Quais dados coletamos',
        paragraphs: [
          'Coletamos apenas o que você preenche nos formulários do site: nome, e-mail, empresa ou projeto, cargo e o conteúdo da mensagem. Se você informar um telefone ou WhatsApp, ele também é usado para o atendimento.',
          'Os formulários não gravam nada em um banco de dados nosso. Ao concluir, o resumo é montado e aberto no seu WhatsApp (ou no seu aplicativo de e-mail) para você conferir e enviar. Junto com isso, uma cópia do pedido é enviada por e-mail para o nosso atendimento, para não se perder se você fechar a janela antes de enviar.',
          'Essa cópia passa por um serviço de envio de e-mail, que apenas entrega a mensagem para nós e não usa os dados para outra finalidade.',
          'Não pedimos CPF, dados de pagamento ou qualquer informação sensível. O site não cria cadastro nem login.',
        ],
      },
      {
        title: 'Para que usamos',
        paragraphs: [
          'Usamos esses dados para responder ao seu contato, entender o que você precisa e preparar uma proposta. Nada além disso.',
          'Não usamos seus dados para publicidade, não montamos perfil de comportamento e não vendemos nem cedemos informações a terceiros.',
        ],
      },
      {
        title: 'O que fica no seu navegador',
        paragraphs: [
          'Durante o pedido de orçamento, o rascunho das suas respostas e o comprovante do envio ficam salvos no armazenamento local do seu navegador, para você não perder o que escreveu. O mesmo vale para os itens que você marca no catálogo. Esses dados ficam no seu dispositivo e não são enviados a ninguém até você concluir o envio.',
          'Para apagar, basta limpar os dados do site nas configurações do navegador.',
        ],
      },
      {
        title: 'Quem tem acesso',
        paragraphs: [
          'Apenas as pessoas da Inovavexa Studio que atendem o seu contato. O site roda em um serviço de hospedagem que processa as informações necessárias para mantê-lo no ar, e o aviso de formulário passa por um serviço de envio de e-mail, que só entrega a mensagem.',
        ],
      },
      {
        title: 'Por quanto tempo guardamos',
        paragraphs: [
          'Pelo tempo necessário para responder ao contato e manter o histórico do atendimento. Você pode pedir a exclusão dos seus dados a qualquer momento.',
        ],
      },
      {
        title: 'Seus direitos',
        paragraphs: [
          'Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir confirmação, acesso, correção, portabilidade ou exclusão dos seus dados, e revogar o consentimento que deu. Faça o pedido pelo e-mail inovavexastudio.suporte@gmail.com e respondemos em até dois dias úteis.',
        ],
      },
      {
        title: 'Alterações',
        paragraphs: [
          'Se esta política mudar, a data no topo é atualizada. Recomendamos reler a página quando voltar ao site.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Termos',
    title: 'Termos de uso',
    updated: 'Atualizados em novembro de 2026.',
    sections: [
      {
        title: 'Sobre este site',
        paragraphs: [
          'Este é o site de apresentação da Inovavexa Studio. As informações aqui descrevem o que fazemos e não constituem uma oferta comercial fechada.',
        ],
      },
      {
        title: 'Orçamentos e propostas',
        paragraphs: [
          'O pedido de orçamento pelo site é o início de uma conversa. Escopo, prazo e valor são definidos caso a caso, direto com você, e só valem depois de uma proposta aceita pelas duas partes.',
          'Nenhum valor é cobrado pelo envio do formulário ou pelo atendimento inicial.',
        ],
      },
      {
        title: 'Serviços e plano mensal',
        paragraphs: [
          'O site tem um valor único, pago à vista. A manutenção é feita por um plano mensal pago à Inovavexa Studio, que inclui hospedagem, domínio, manutenção, pequenos ajustes e suporte. O valor do plano é definido na proposta conforme o tamanho do site e o suporte combinado.',
          'Textos e identidade visual são produzidos de acordo com o que você precisar e autorizar. Nada é publicado sem a sua aprovação.',
        ],
      },
      {
        title: 'Garantia e manutenção',
        paragraphs: [
          'Correções e ajustes do que foi entregue ficam cobertos por 30 dias a partir da publicação. Depois desse prazo, pequenos ajustes seguem incluídos no plano mensal e mudanças de escopo, como páginas ou seções novas, viram um orçamento de manutenção aprovado antes de começar.',
        ],
      },
      {
        title: 'Código e propriedade',
        paragraphs: [
          'O código do site é da Inovavexa Studio. Você recebe acesso ao repositório no GitHub para acompanhar e conferir o projeto. Se preferir ficar com o código, o repositório é transferido com 30 dias de garantia e a hospedagem passa a ser contratada por você.',
        ],
      },
      {
        title: 'Conteúdo enviado por você',
        paragraphs: [
          'Ao enviar textos, imagens, logotipos ou qualquer material, você declara ter o direito de usá-los. Conteúdo que viole direitos de terceiros pode ser recusado ou removido.',
        ],
      },
      {
        title: 'Disponibilidade e responsabilidade',
        paragraphs: [
          'Trabalhamos para manter o site no ar, mas ele pode ficar indisponível por manutenção ou por falhas de serviços de terceiros, como hospedagem e registro de domínio. Não respondemos por danos indiretos decorrentes dessas interrupções.',
        ],
      },
      {
        title: 'Links externos',
        paragraphs: ['Não somos responsáveis pelo conteúdo de sites de terceiros que eventualmente sejam linkados daqui.'],
      },
      {
        title: 'Lei aplicável',
        paragraphs: [
          'Estes termos seguem a legislação brasileira. Dúvidas sobre eles podem ser enviadas para inovavexastudio.suporte@gmail.com.',
        ],
      },
    ],
  },
  cookies: {
    eyebrow: 'Cookies',
    title: 'Política de cookies',
    updated: 'Atualizada em novembro de 2026.',
    sections: [
      {
        title: 'O que são cookies',
        paragraphs: [
          'Cookies são pequenos arquivos que um site guarda no seu navegador. Também existem tecnologias parecidas, como o armazenamento local, usadas para guardar informações no dispositivo.',
        ],
      },
      {
        title: 'Cookies que usamos',
        paragraphs: [
          'Nenhum. Este site não usa cookies de rastreamento, publicidade ou análise de audiência, e não carrega scripts de terceiros para esse fim.',
        ],
      },
      {
        title: 'Armazenamento local',
        paragraphs: [
          'Usamos o armazenamento local do navegador apenas para guardar o rascunho do pedido de orçamento, o comprovante do envio e a lista de itens marcados no catálogo, para que você não perca o que escolheu se fechar a página. Esses dados ficam no seu dispositivo e não são compartilhados.'
        ],
      },
      {
        title: 'Como apagar',
        paragraphs: [
          'Você pode limpar esses dados a qualquer momento nas configurações do navegador, na opção de limpar dados de navegação do site. O site continua funcionando normalmente.',
        ],
      },
    ],
  },
}

export const notFound = {
  title: 'Página fora do ar',
  body: 'O link que você seguiu não existe ou mudou de lugar. Volte para o início ou escolha um caminho abaixo.',
}

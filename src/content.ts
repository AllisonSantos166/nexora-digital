/*
  Every string, number and seed record on the site lives here. Edit this file
  first. Pages and sections only lay it out.
*/

export const brand = {
  name: 'Nexora Digital',
  short: 'NEXORA',
  suffix: 'DIGITAL',
  tagline: 'Sites que fazem sua marca crescer.',
  email: 'contato@nexoradigital.com.br',
  pressEmail: 'imprensa@nexoradigital.com.br',
  address: ['Estúdio em São Paulo', 'Projetos em todo o Brasil'],
}

/* Every image on the site goes through this one map. */
export const photos = {
  logo: '/images/nexora-logo.jpg',
  background: '/images/nexora-bg.jpg',
}
export type PhotoKey = keyof typeof photos

export const nav = [
  { label: 'Serviços', href: '/servicos' },
  { label: 'Soluções', href: '/solucoes' },
  { label: 'Empresa', href: '/empresa' },
  { label: 'Carreiras', href: '/carreiras' },
  { label: 'Blog', href: '/blog' },
]

export const cta = { label: 'Pedir orçamento', href: '/orcamento' }

export const hero = {
  eyebrow: 'Estúdio de design e desenvolvimento',
  title: ['Sites que fazem', 'sua marca crescer'],
  body: 'Somos a Nexora Digital. Criamos sites institucionais, lojas e aplicações web sob medida — do primeiro rascunho ao ar, com design que vende e código que escala.',
  primary: { label: 'Pedir orçamento', href: '/orcamento' },
  secondary: { label: 'Ver serviços', href: '/servicos' },
  stats: [
    { value: '120', unit: '+', label: 'Sites publicados' },
    { value: '7', unit: 'dias', label: 'Até o primeiro protótipo' },
    { value: '98', unit: '/100', label: 'Performance no Lighthouse' },
  ],
}

export type Segment = 'institucional' | 'loja' | 'landing' | 'app'

export const audiences: Array<{ id: Segment; title: string; body: string; href: string }> = [
  {
    id: 'institucional',
    title: 'Negócios locais',
    body: 'Clínicas, restaurantes e escritórios que precisam aparecer no Google e transformar visita em contato.',
    href: '/orcamento?segment=institucional',
  },
  {
    id: 'landing',
    title: 'Marcas e startups',
    body: 'Produto novo, mercado competitivo: presença digital com identidade forte e pronta para escalar.',
    href: '/orcamento?segment=landing',
  },
]

export const why = {
  title: ['Por que', 'Nexora Digital?'],
  cards: [
    {
      kind: 'team' as const,
      title: 'Um time, do design ao deploy',
      body: 'Design e desenvolvimento trabalham juntos. Nada de repassar o projeto e perder o prazo no meio do caminho.',
    },
    {
      kind: 'prototype' as const,
      title: 'Protótipo em 7 dias',
      body: 'Você navega pelo seu site antes de qualquer linha de código ir para produção. Sem surpresas na entrega.',
    },
    {
      kind: 'volume' as const,
      title: 'Feito para performar',
      body: 'Sites leves, acessíveis e otimizados para o Google desde o primeiro commit.',
      stat: '98',
      unit: '/100',
    },
  ],
  // Client names, set as typographic wordmarks (no real logos).
  pedigree: [
    { name: 'Aurora Labs', style: 'wide' as const },
    { name: 'Vértice', style: 'mono' as const },
    { name: 'Casa Noma', style: 'serif-caps' as const },
    { name: 'Orla', style: 'serif' as const },
  ],
}

export const milestones = [
  { when: 'Dia 1', title: 'Briefing', body: 'Reunião de diagnóstico: objetivos, público, concorrência e o que o site precisa resolver.' },
  { when: 'Dia 3', title: 'Arquitetura', body: 'Mapa do site, jornada do visitante e conteúdo definidos antes do desenho.' },
  { when: 'Dia 7', title: 'Protótipo', body: 'Você recebe um protótipo navegável no Figma para aprovar cada tela.', current: true },
  { when: 'Dia 15', title: 'Desenvolvimento', body: 'Interface em código, animações, integrações e revisão de acessibilidade.' },
  { when: 'Dia 21', title: 'Publicação', body: 'Deploy, monitoramento e 30 dias de suporte incluso para ajustes.' },
]

export const mission = {
  title: ['Vamos construir', 'o seu próximo site?'],
  rows: [
    { title: 'Pedir um orçamento', body: 'Conte o que precisa e receba uma proposta com escopo, prazo e valor.', href: '/orcamento' },
    { title: 'Falar com o estúdio', body: 'Dúvidas, parcerias ou indicações: fale direto com a gente.', href: '/contato' },
    { title: 'Trabalhar com a gente', body: 'Designers e devs que gostam de detalhe: veja as vagas abertas.', href: '/carreiras' },
  ],
}

export const footer = {
  blurb: 'Estúdio de design e desenvolvimento de sites, lojas e aplicações web.',
  columns: [
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre', href: '/empresa' },
        { label: 'Carreiras', href: '/carreiras' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contato', href: '/contato' },
      ],
    },
    {
      title: 'Serviços',
      links: [
        { label: 'Serviços', href: '/servicos' },
        { label: 'Soluções', href: '/solucoes' },
        { label: 'Orçamento', href: '/orcamento' },
        { label: 'Style guide', href: '/styleguide' },
      ],
    },
  ],
  legal: '© 2026 Nexora Digital. Todos os direitos reservados. Site de demonstração: números ilustrativos.',
}

/* ---------- Serviços ---------- */

export const services = {
  eyebrow: 'Serviços',
  title: 'Do site institucional ao produto digital',
  body: 'Cada projeto começa pelo problema, não pelo template. Definimos o que o site precisa fazer, desenhamos a experiência e construímos com tecnologia que o seu time consegue manter.',
  parts: [
    {
      id: 'estrategia',
      name: 'Estratégia e conteúdo',
      body: 'Pesquisa, mapa do site e textos que explicam o seu negócio em segundos — para quem chega e para o Google.',
      spec: 'Semanas 1–2',
      x: 26,
      y: 26,
    },
    {
      id: 'design',
      name: 'Design e identidade',
      body: 'Direção de arte, UI e um sistema visual que continua coerente em cada página, e-mail e anúncio.',
      spec: 'Figma',
      x: 72,
      y: 30,
    },
    {
      id: 'dev',
      name: 'Desenvolvimento',
      body: 'React, Next.js e CMS headless. Código limpo, acessível e fácil de evoluir quando o negócio mudar.',
      spec: 'React + TypeScript',
      x: 54,
      y: 62,
    },
    {
      id: 'performance',
      name: 'Performance e SEO',
      body: 'Core Web Vitals, dados estruturados e analítica configurada para o site ser encontrado e converter.',
      spec: '98/100',
      x: 30,
      y: 84,
    },
  ],
  specs: [
    { label: 'Prazo típico', value: '3 a 6 semanas' },
    { label: 'Páginas', value: '5 a 30' },
    { label: 'Performance', value: '95+ Lighthouse' },
    { label: 'Acessibilidade', value: 'WCAG 2.2 AA' },
    { label: 'Suporte incluso', value: '30 dias' },
    { label: 'Propriedade', value: '100% sua' },
  ],
  principles: [
    { title: 'Sem caixa-preta', body: 'Você acompanha o projeto num painel, com entregas semanais e acesso ao arquivo de design.' },
    { title: 'Design que serve ao negócio', body: 'Cada decisão visual existe para gerar contato, orçamento ou venda — não só para ganhar prêmio.' },
    { title: 'Rápido por padrão', body: 'Imagens otimizadas, pouco JavaScript e hospedagem na edge. O site abre antes do visitante desistir.' },
  ],
}

/* ---------- Soluções ---------- */

export const solutions = {
  eyebrow: 'Soluções',
  title: 'Todo tipo de site. Um padrão de entrega.',
  body: 'Site institucional, loja virtual, landing page ou sistema web: a mesma obsessão com clareza, velocidade e resultado.',
  segments: [
    {
      id: 'institucional' as Segment,
      title: 'Sites institucionais',
      body: 'Para empresas que precisam de presença séria e conteúdo que se atualiza sem depender de programador. Sua história, seus serviços e seus diferenciais em páginas rápidas e fáceis de editar.',
      points: ['Design sob medida, sem template', 'Textos e SEO inclusos', 'CMS para editar sozinho'],
    },
    {
      id: 'landing' as Segment,
      title: 'Landing pages e web apps',
      body: 'Campanhas que precisam converter e produtos digitais que precisam viver. Construímos páginas de lançamento, áreas de cliente e painéis com foco em usabilidade.',
      points: ['Testes A/B desde o início', 'Integração com CRM e automações', 'Deploy contínuo e monitoramento'],
    },
    {
      id: 'loja' as Segment,
      title: 'Lojas virtuais',
      body: 'Catálogo, conteúdo e checkout trabalhando juntos. Desenhamos a vitrine e integro o pagamento, o frete e o estoque para vender sem atrito.',
      points: ['Checkout e pagamentos integrados', 'Catálogo com curadoria', 'Painel de pedidos simples'],
    },
  ],
  calculator: {
    title: 'Quanto tempo e quanto custa?',
    body: 'Escolha o tipo de projeto e o tamanho para ver uma faixa de investimento e prazo. São valores de referência: a proposta final vem depois do briefing.',
    projects: [
      { id: 'institucional', label: 'Site institucional', setup: 4500, perPage: 450, baseWeeks: 3 },
      { id: 'landing', label: 'Landing page', setup: 3500, perPage: 600, baseWeeks: 2 },
      { id: 'loja', label: 'Loja virtual', setup: 12000, perPage: 900, baseWeeks: 6 },
      { id: 'app', label: 'Aplicação web', setup: 22000, perPage: 1400, baseWeeks: 8 },
    ],
    includedPages: 5,
    supportHours: 20,
  },
}

/* ---------- Empresa ---------- */

export const company = {
  eyebrow: 'Empresa',
  title: 'Um estúdio pequeno com padrão grande',
  body: 'A Nexora Digital nasceu em 2019, em uma mesa compartilhada em São Paulo, com uma ideia simples: sites bonitos que também funcionam. Hoje somos um time enxuto que atende marcas de todo o Brasil.',
  stats: [
    { value: '120', label: 'Sites publicados' },
    { value: '38', label: 'Marcas atendidas' },
    { value: '6', label: 'Pessoas no time' },
    { value: '4,9', label: 'Nota média dos clientes' },
  ],
  team: [
    { name: 'Marina Duarte', role: 'Direção de criação', bio: 'Designer de produto com passagem por agências e fintechs. Cuida da identidade de cada projeto.' },
    { name: 'Caio Ferraz', role: 'Direção de tecnologia', bio: 'Desenvolvedor full-stack. Escreve o código que sustenta os sites e as integrações.' },
    { name: 'Luiza Prado', role: 'Design de interface', bio: 'Transforma pesquisa e conteúdo em telas claras, acessíveis e fáceis de usar.' },
    { name: 'Rafael Nunes', role: 'Desenvolvimento front-end', bio: 'React, animação e performance. Obsessivo com cada milissegundo de carregamento.' },
    { name: 'Bianca Rocha', role: 'Conteúdo e SEO', bio: 'Escreve os textos que explicam o negócio e organiza o site para ser encontrado.' },
    { name: 'Diego Matos', role: 'Atendimento e projetos', bio: 'Organiza prazos, prioridades e conversas para o projeto andar sem ruído.' },
  ],
  values: [
    { title: 'Detalhe importa', body: 'Um espaçamento errado ou um botão lento custa confiança. Revisamos tudo antes de publicar.' },
    { title: 'Clareza antes de estilo', body: 'Se o visitante não entende o que você faz em cinco segundos, nenhum efeito visual resolve.' },
    { title: 'Parceria de verdade', body: 'Explicamos o porquê de cada escolha e entregamos o projeto pronto para o seu time tocar.' },
  ],
  clients: ['Aurora Labs', 'Vértice Saúde', 'Casa Noma', 'Orla Café', 'Pulso Fitness'],
}

/* ---------- Carreiras ---------- */

export const teams = ['Design', 'Desenvolvimento', 'Conteúdo'] as const
export type Team = (typeof teams)[number]

export type Job = {
  slug: string
  title: string
  team: Team
  location: string
  type: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const jobs: Job[] = [
  {
    slug: 'designer-ui',
    title: 'Designer de Interface (UI/UX)',
    team: 'Design',
    location: 'Remoto — Brasil',
    type: 'Tempo integral',
    summary: 'Desenhar sites e produtos digitais do wireframe ao protótipo navegável.',
    responsibilities: ['Traduzir briefing em arquitetura e wireframes', 'Criar UI com base no sistema visual do estúdio', 'Apresentar e defender decisões com o cliente'],
    requirements: ['Portfólio com sites ou produtos digitais', 'Domínio de Figma e prototipagem', 'Boa escrita para documentar decisões'],
  },
  {
    slug: 'dev-frontend',
    title: 'Desenvolvedor(a) Front-end',
    team: 'Desenvolvimento',
    location: 'Remoto — Brasil',
    type: 'Tempo integral',
    summary: 'Transformar protótipos em interfaces rápidas, acessíveis e fiéis ao design.',
    responsibilities: ['Implementar interfaces em React e TypeScript', 'Cuidar de performance e acessibilidade', 'Integrar APIs e CMS headless'],
    requirements: ['Experiência com React e CSS moderno', 'Atenção a detalhe visual', 'Noções de acessibilidade e SEO técnico'],
  },
  {
    slug: 'dev-fullstack',
    title: 'Desenvolvedor(a) Full-stack',
    team: 'Desenvolvimento',
    location: 'Híbrido — São Paulo',
    type: 'Tempo integral',
    summary: 'Construir as integrações, painéis e APIs que os projetos precisam.',
    responsibilities: ['Desenvolver APIs e fluxos de dados', 'Integrar pagamentos, CRM e automações', 'Cuidar de deploy e monitoramento'],
    requirements: ['Experiência com Node.js ou equivalente', 'Bancos de dados relacionais', 'Inglês para leitura técnica'],
  },
  {
    slug: 'redator-seo',
    title: 'Redator(a) de Conteúdo e SEO',
    team: 'Conteúdo',
    location: 'Remoto — Brasil',
    type: 'Meio período',
    summary: 'Escrever páginas que explicam o negócio do cliente e rankeiam no Google.',
    responsibilities: ['Pesquisar palavras-chave e concorrência', 'Escrever e revisar textos do site', 'Ajustar títulos, metadados e dados estruturados'],
    requirements: ['Portfólio de textos para web', 'Noções de SEO on-page', 'Português impecável'],
  },
  {
    slug: 'estagio-design',
    title: 'Estágio em Design Digital',
    team: 'Design',
    location: 'Híbrido — São Paulo',
    type: 'Estágio',
    summary: 'Apoiar a equipe de design em pesquisa, referências e produção de telas.',
    responsibilities: ['Organizar referências e moodboards', 'Apoiar a produção de componentes no Figma', 'Participar das revisões com o time'],
    requirements: ['Cursando Design, Comunicação ou área próxima', 'Figma básico', 'Curiosidade e organização'],
  },
]

/* ---------- Blog ---------- */

export const newsCategories = ['Estúdio', 'Processo', 'Tendências'] as const
export type NewsCategory = (typeof newsCategories)[number]

export type Post = {
  slug: string
  title: string
  category: NewsCategory
  date: string
  summary: string
  body: string[]
  tone: 'violet' | 'indigo' | 'steel'
  /** Large text on the cover. */
  cover?: string
}

export const posts: Post[] = [
  {
    slug: 'site-em-21-dias',
    title: 'Como entregamos um site em 21 dias',
    category: 'Processo',
    date: '2026-10-14',
    summary: 'O cronograma que usamos em quase todo projeto, e por que ele começa pelo conteúdo.',
    tone: 'violet',
    cover: '21 dias',
    body: [
      'Todo projeto da Nexora começa com uma pergunta desconfortável: o que esse site precisa fazer pelo negócio? Responder isso antes de abrir o Figma é o que permite entregar em três semanas sem retrabalho.',
      'Na primeira semana definimos arquitetura, conteúdo e referências. Na segunda, desenhamos e validamos o protótipo com você. Na terceira, desenvolvemos, revisamos acessibilidade e publicamos.',
      'O segredo não é pressa: é não desenhar telas que ainda não têm texto, nem programar páginas que ninguém aprovou.',
    ],
  },
  {
    slug: 'performance-que-vende',
    title: 'Performance também é design',
    category: 'Tendências',
    date: '2026-08-02',
    summary: 'Cada segundo de carregamento custa conversão. O que fazemos para manter o site abaixo de 1s.',
    tone: 'indigo',
    body: [
      'Um site bonito que demora quatro segundos para abrir é um site que perde visitante. Tratamos performance como parte do design, não como ajuste final.',
      'Imagens em AVIF e WebP, fontes com subset, JavaScript mínimo e renderização na edge. Medimos com Lighthouse e dados reais de usuários antes de cada publicação.',
      'O resultado aparece nas métricas: menos rejeição, mais tempo de página e mais contatos vindos do orgânico.',
    ],
  },
  {
    slug: 'identidade-digital',
    title: 'Sua marca cabe em uma tela?',
    category: 'Estúdio',
    date: '2026-05-18',
    summary: 'Um roteiro para levar identidade visual de marca para o digital sem perder personalidade.',
    tone: 'steel',
    cover: 'Marca',
    body: [
      'Muitas marcas chegam com um manual de identidade bonito e nenhuma regra para a web. Cores pensadas para impressão, tipografia sem versão de tela e nenhum componente de interface.',
      'Nosso trabalho é traduzir: definir escala tipográfica, estados de botão, grids, imagens e movimento. A marca continua reconhecível, mas agora funciona em qualquer tela.',
      'O sistema vira um arquivo de design organizado — e um conjunto de componentes em código que o cliente pode reutilizar depois.',
    ],
  },
  {
    slug: 'acessibilidade-na-pratica',
    title: 'Acessibilidade não é opcional',
    category: 'Processo',
    date: '2026-02-09',
    summary: 'Contraste, foco visível e navegação por teclado: o mínimo que todo site deveria entregar.',
    tone: 'indigo',
    body: [
      'Acessibilidade começa com decisões simples: contraste suficiente, foco visível, campos com rótulo e uma ordem de leitura que faça sentido.',
      'Testamos cada entrega com teclado, leitor de tela e zoom de 200%. Também revisamos os estados de erro dos formulários, que costumam ser os pontos mais frágeis.',
      'Além de ser o certo, um site acessível é mais fácil de usar para todo mundo — e melhor posicionado no Google.',
    ],
  },
]

/* ---------- Formulários ---------- */

export const quote = {
  eyebrow: 'Orçamento',
  title: 'Vamos tirar seu site do papel',
  body: 'Conte em três passos o que você precisa. Respondemos com uma proposta e os próximos passos em até dois dias úteis.',
  steps: ['Sobre você', 'Seu projeto', 'Revisão'],
  segments: [
    { id: 'institucional', label: 'Site institucional', hint: 'Empresa, clínica, escritório' },
    { id: 'loja', label: 'Loja virtual', hint: 'Vender produtos online' },
    { id: 'landing', label: 'Landing page', hint: 'Campanha ou lançamento' },
    { id: 'app', label: 'Aplicação web', hint: 'Sistema ou área de cliente' },
  ],
  fleetSizes: ['Até R$ 5 mil', 'R$ 5 mil a R$ 10 mil', 'R$ 10 mil a R$ 25 mil', 'Acima de R$ 25 mil'],
  timelines: ['Para o quanto antes', 'Em até 1 mês', 'Em 2 a 3 meses', 'Ainda pesquisando'],
  success: {
    title: 'Briefing recebido',
    body: 'Obrigado! Vamos analisar e responder em até dois dias úteis com os próximos passos.',
  },
}

export const contact = {
  eyebrow: 'Contato',
  title: 'Fale com a Nexora',
  body: 'Orçamento, parceria, imprensa ou uma dúvida rápida: conte o que precisa e encaminhamos para a pessoa certa.',
  topics: [
    { id: 'orcamento', label: 'Orçamento' },
    { id: 'parceria', label: 'Parceria' },
    { id: 'imprensa', label: 'Imprensa' },
    { id: 'outro', label: 'Outro' },
  ],
  offices: [
    { city: 'São Paulo', lines: ['Estúdio em Pinheiros', 'Atendimento com hora marcada'] },
    { city: 'Remoto', lines: ['Projetos em todo o Brasil', 'Seg a sex, 9h às 18h'] },
  ],
}

export const notFound = {
  title: 'Página fora do ar',
  body: 'O link que você seguiu não existe ou mudou de lugar. Volte para o início ou escolha um caminho abaixo.',
}

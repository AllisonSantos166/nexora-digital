/*
  Every string on the site lives here. Edit this file first. Pages and sections
  only lay it out.

  Nothing measured lives here: no counters, prices, deadlines, client names,
  testimonials, team or history. Those are filled in only when the studio
  supplies the real figures.
*/

export const brand = {
  name: 'Inovavexa Studio',
  short: 'INOVAVEXA',
  suffix: 'STUDIO',
  tagline: 'Sites que apresentam a sua empresa.',
}

/* The only contact details on the site. `phone` is the WhatsApp number. */
export const contactInfo = {
  email: 'inovavexastudio.comercial@gmail.com',
  phone: '+55 11 94760-2467',
  whatsapp: 'https://wa.me/5511947602467',
}

/* Every image on the site goes through this one map. */
export const photos = {
  logo: '/images/inovavexa-logo-320.webp',
  background: '/images/inovavexa-bg-1600.webp',
  // The same art at phone width, so small screens do not fetch the full file.
  backgroundSmall: '/images/inovavexa-bg-900.webp',
}
export type PhotoKey = keyof typeof photos

export const nav = [
  { label: 'Serviços', href: '/servicos' },
  { label: 'Soluções', href: '/solucoes' },
  { label: 'Empresa', href: '/empresa' },
]

export const cta = { label: 'Pedir orçamento', href: '/orcamento' }

export const hero = {
  eyebrow: 'Estúdio de criação de sites',
  title: ['Sites que apresentam', 'a sua empresa'],
  body: 'Somos a Inovavexa Studio. Criamos sites institucionais e landing pages feitos sob medida: conteúdo claro, design próprio e código leve.',
  primary: { label: 'Pedir orçamento', href: '/orcamento' },
  secondary: { label: 'Ver serviços', href: '/servicos' },
}

export type Segment = 'institucional' | 'landing'

export const audiences: Array<{ id: Segment; title: string; body: string; href: string }> = [
  {
    id: 'institucional',
    title: 'Empresas e negócios locais',
    body: 'Quem precisa apresentar a empresa, os serviços e o contato com clareza — e ser encontrado no Google.',
    href: '/orcamento?segment=institucional',
  },
  {
    id: 'landing',
    title: 'Campanhas e lançamentos',
    body: 'Uma página só, com um objetivo só: apresentar uma oferta ou um lançamento e receber contatos.',
    href: '/orcamento?segment=landing',
  },
]

export const why = {
  title: ['Por que a', 'Inovavexa?'],
  cards: [
    {
      kind: 'team' as const,
      title: 'Ponto de partida, não cópia',
      body: 'Se você já tem uma referência ou prefere partir de um template, usamos como base — mas o site é montado no nosso código e ajustado ao seu conteúdo.',
    },
    {
      kind: 'prototype' as const,
      title: 'Aprovação antes do código',
      body: 'O desenho de cada página é apresentado e ajustado com você antes de virar site no ar.',
    },
    {
      kind: 'volume' as const,
      title: 'Leve por padrão',
      body: 'Páginas enxutas, imagens otimizadas e pouco script. O site abre rápido no celular e no computador.',
    },
  ],
}

export type Milestone = { title: string; body: string; current?: boolean }

export const milestones: Milestone[] = [
  { title: 'Briefing', body: 'Conversa de diagnóstico: objetivos, público, concorrência e o que o site precisa resolver.' },
  { title: 'Arquitetura', body: 'Mapa do site, jornada do visitante e conteúdo definidos antes de qualquer tela.' },
  { title: 'Protótipo', body: 'O desenho das páginas é apresentado para você aprovar cada tela antes do código.', current: true },
  { title: 'Desenvolvimento', body: 'O site vira código: responsivo, acessível e com o conteúdo revisado.' },
  { title: 'Publicação', body: 'Site no ar no seu domínio, com os últimos ajustes combinados.' },
]

export const mission = {
  title: ['Vamos construir', 'o seu próximo site?'],
  rows: [
    { title: 'Pedir um orçamento', body: 'Conte o que precisa e receba uma proposta com escopo, prazo e valor.', href: '/orcamento' },
    { title: 'Falar com o estúdio', body: 'Dúvidas, parcerias ou indicações: fale direto com a gente.', href: '/contato' },
  ],
}

export const footer = {
  blurb: 'Estúdio de criação de sites institucionais e landing pages.',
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
  body: 'Cada projeto começa pelo que o site precisa resolver. Definimos o conteúdo, desenhamos a experiência e construímos o site em código próprio — sem sobra e sem peso desnecessário.',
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
      body: 'Colocamos o site no ar no seu domínio, conferimos velocidade e acessibilidade e ficamos por perto nos primeiros ajustes.',
      spec: 'Entrega',
      x: 30,
      y: 84,
    },
  ],
  principles: [
    { title: 'Sem caixa-preta', body: 'Você acompanha o projeto de perto, aprova cada tela antes de ela existir em código e tem acesso ao repositório no GitHub para conferir o que está pronto.' },
    { title: 'Design que serve ao negócio', body: 'Cada decisão visual existe para o visitante entender o que você faz e entrar em contato.' },
    { title: 'Rápido por padrão', body: 'Imagens otimizadas, pouco JavaScript e páginas enxutas. O site abre antes de o visitante desistir.' },
  ],
}

/* ---------- Soluções ---------- */

export const solutions = {
  eyebrow: 'Soluções',
  title: 'Site institucional ou landing page',
  body: 'Dois formatos, o mesmo cuidado com conteúdo, design e código próprio.',
  segments: [
    {
      id: 'institucional' as Segment,
      title: 'Sites institucionais',
      body: 'A presença oficial da empresa: quem somos, o que fazemos, serviços e contato, em páginas organizadas e fáceis de percorrer.',
      points: ['Design ajustado ao seu conteúdo', 'Apresentação da empresa e dos serviços', 'Página de contato em destaque'],
    },
    {
      id: 'landing' as Segment,
      title: 'Landing pages',
      body: 'Uma página com um objetivo só: apresentar um lançamento, uma campanha ou uma oferta e levar o visitante a agir.',
      points: ['Uma página, foco total', 'Formulário de contato integrado', 'Pronta para receber tráfego pago'],
    },
  ],
  plan: {
    title: 'Como funciona a entrega',
    body: 'O site sai com um plano mensal que já inclui hospedagem, domínio e manutenção. Você não precisa contratar nada por fora.',
    points: [
      'Hospedagem e domínio por nossa conta',
      'Manutenção e pequenos ajustes incluídos no plano',
      'Textos e identidade visual feitos com você, nada sem a sua autorização',
    ],
  },
  code: {
    title: 'O código e o repositório',
    body: 'O site é construído em HTML, CSS e JavaScript, com código nosso. Você recebe acesso ao repositório no GitHub para acompanhar e conferir o projeto. Se preferir ficar com o código, entregamos o repositório completo e um mês de suporte; nesse caso, hospedagem e domínio passam a ser por sua conta.',
  },
}

/* ---------- Empresa ---------- */

export const company = {
  eyebrow: 'Empresa',
  title: 'Um estúdio de criação de sites',
  body: 'A Inovavexa Studio cria sites institucionais e landing pages para empresas que querem se apresentar bem na internet. Nasceu em 2026, em São Paulo, da ideia de dois amigos: uma empresa online, sem endereço fixo, que atende de onde estiver. Cada projeto é feito do conteúdo ao código.',
  values: [
    { title: 'Detalhe importa', body: 'Um espaçamento errado ou um botão lento custa confiança. Revisamos tudo antes de publicar.' },
    { title: 'Clareza antes de estilo', body: 'Se o visitante não entende o que você faz em cinco segundos, nenhum efeito visual resolve.' },
    { title: 'Parceria de verdade', body: 'Explicamos o porquê de cada escolha e entregamos o projeto pronto para o seu time tocar.' },
  ],
}

/* ---------- Formulários ---------- */

export const quote = {
  eyebrow: 'Orçamento',
  title: 'Vamos tirar seu site do papel',
  body: 'Conte em três passos o que você precisa. Respondemos em até dois dias úteis com os próximos passos.',
  steps: ['Sobre você', 'Seu projeto', 'Revisão'],
  segments: [
    { id: 'institucional', label: 'Site institucional', hint: 'Empresa, clínica, escritório' },
    { id: 'landing', label: 'Landing page', hint: 'Campanha ou lançamento' },
  ],
  timelines: ['Para o quanto antes', 'Em até 1 mês', 'Em 2 a 3 meses', 'Ainda pesquisando'],
  success: {
    title: 'Briefing pronto',
    body: 'Abrimos o WhatsApp com o resumo do seu pedido. Se a janela não abriu, use o botão abaixo: o texto já vai preenchido.',
  },
}

export const contact = {
  eyebrow: 'Contato',
  title: 'Fale com a Inovavexa',
  body: 'Orçamento, parceria ou uma dúvida rápida: conte o que precisa e respondemos em até dois dias úteis.',
  topics: [
    { id: 'orcamento', label: 'Orçamento' },
    { id: 'parceria', label: 'Parceria' },
    { id: 'imprensa', label: 'Imprensa' },
    { id: 'outro', label: 'Outro' },
  ],
  success: {
    title: 'Mensagem pronta',
    body: 'Abrimos o WhatsApp com a sua mensagem. Se a janela não abriu, use o botão abaixo.',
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
    updated: 'Atualizada em novembro de 2026.',
    sections: [
      {
        title: 'Quais dados coletamos',
        paragraphs: [
          'Coletamos apenas o que você preenche nos formulários do site: nome, e-mail, empresa ou projeto, cargo e o conteúdo da mensagem. Se você informar um telefone ou WhatsApp, ele também é usado para o atendimento.',
          'Os formulários não enviam nada para um servidor nosso. Ao concluir, o resumo é montado e aberto no seu WhatsApp (ou no seu aplicativo de e-mail) para você conferir e enviar. O envio só acontece quando você confirma no aplicativo.',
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
          'Durante o pedido de orçamento, o rascunho das suas respostas e o comprovante do envio ficam salvos no armazenamento local do seu navegador, para você não perder o que escreveu. Esses dados ficam no seu dispositivo e não são enviados a ninguém até você concluir o envio.',
          'Para apagar, basta limpar os dados do site nas configurações do navegador.',
        ],
      },
      {
        title: 'Quem tem acesso',
        paragraphs: [
          'Apenas as pessoas da Inovavexa Studio que atendem o seu contato. O site roda em um serviço de hospedagem que processa as informações necessárias para mantê-lo no ar.',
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
          'Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir confirmação, acesso, correção, portabilidade ou exclusão dos seus dados, e revogar o consentimento que deu. Faça o pedido pelo e-mail inovavexastudio.comercial@gmail.com e respondemos em até dois dias úteis.',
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
          'O pedido de orçamento pelo site é o início de uma conversa. Escopo, prazo e valor são definidos caso a caso, direto com o cliente, e só valem depois de uma proposta aceita pelas duas partes.',
          'Nenhum valor é cobrado pelo envio do formulário ou pelo atendimento inicial.',
        ],
      },
      {
        title: 'Serviços e plano mensal',
        paragraphs: [
          'Os sites são entregues com um plano mensal que inclui hospedagem, domínio e manutenção. Textos e identidade visual são produzidos de acordo com o que o cliente precisar e autorizar, nada é publicado sem a aprovação dele.',
        ],
      },
      {
        title: 'Código e propriedade',
        paragraphs: [
          'O código do site é da Inovavexa Studio. O cliente recebe acesso ao repositório no GitHub para acompanhar e conferir o projeto. Se o cliente preferir ficar com o código, o repositório é transferido com um mês de suporte e a hospedagem passa a ser contratada por ele.',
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
          'Estes termos seguem a legislação brasileira. Dúvidas sobre eles podem ser enviadas para inovavexastudio.comercial@gmail.com.',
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
          'Usamos o armazenamento local do navegador apenas para guardar o rascunho do pedido de orçamento e o comprovante do envio, para que você não perca o que escreveu se fechar a página. Esses dados ficam no seu dispositivo e não são compartilhados.',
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

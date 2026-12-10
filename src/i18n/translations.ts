export type Lang = 'pt' | 'en';

const pt = {
  meta: {
    title: 'Luis Borges · Desenvolvedor Full Stack & QA',
  },
  a11y: {
    skip: 'Pular para o conteúdo',
    home: 'Voltar ao início',
    language: 'Idioma',
    mainNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    newTab: '(abre em nova aba)',
    resumeIn: 'Baixar currículo em',
    localTime: 'Horário local em Goiânia',
  },
  nav: {
    projects: 'Projetos',
    skills: 'Stack',
    about: 'Sobre',
    contact: 'Contato',
  },
  resume: 'Currículo',
  /** Nomes dos idiomas dos currículos, escritos no idioma do site. */
  languageNames: { pt: 'Português', en: 'Inglês' },
  header: {
    tagline: 'Full Stack & QA',
    available: 'Disponível p/ oportunidades',
    availableShort: 'Disponível',
  },
  hero: {
    eyebrow: 'Full Stack & QA',
    location: 'Goiânia, GO — Brasil',
    titleLines: ['Desenvolvimento', 'Full Stack &', 'Qualidade de', 'Software'],
    lead: 'Desenvolvedor full stack com raízes em QA. Construo APIs em Java e Spring Boot e interfaces em React e TypeScript, com testes automatizados e CI do primeiro commit até a produção.',
    stackLabel: 'Stack principal',
    stackValue: 'Java, Spring Boot, React & TypeScript',
    cta: 'Ver projetos',
    panel: {
      title: 'Spa Casa Bali · Em produção',
      caseStudy: 'Estudo de caso',
      quality: 'Qualidade & entrega',
      ci: 'CI a cada pull request',
      stats: [
        { value: '600+', label: 'testes automatizados' },
        { value: '37', label: 'migrações Flyway' },
        { value: '2', label: 'filiais no ar' },
      ],
      testsLabel: 'Testes',
      testsValue: 'JUnit 5 + Testcontainers',
      dbLabel: 'Banco',
      dbValue: 'PostgreSQL real',
      architecture: 'Arquitetura',
      integrationsCount: '7 integrações',
      layers: [
        { label: 'Front end', value: 'React 19' },
        { label: 'API REST', value: 'Spring Boot' },
        { label: 'Dados', value: 'PostgreSQL' },
      ],
    },
  },
  project: {
    eyebrow: 'Projetos selecionados',
    title: 'Índice de projetos',
    hint: 'Passe o cursor para ver a prévia · clique para abrir o estudo de caso',
    hintTouch: 'Toque em um projeto para abrir o estudo de caso',
    details: 'Detalhes',
    viewCase: 'Ver caso',
    caseLabel: 'Estudo de caso',
    close: 'Esc / Fechar',
    closeLabel: 'Fechar estudo de caso',
    backToIndex: 'Voltar ao índice',
    screenshot: 'Tela do projeto',
    sections: {
      context: 'Contexto & desafio',
      decisions: 'Decisões técnicas',
      stack: 'Stack & infraestrutura',
    },
    actions: {
      visit: 'Acessar site',
      caseStudy: 'Estudo de caso completo',
      repository: 'Ver repositório',
      bugs: 'Ver bugs',
    },
    /** Textos de cada projeto; as chaves batem com `id` em projects (src/data/site.ts). */
    items: {
      casaBali: {
        title: 'Spa Casa Bali — Agendamento online',
        shortDesc: 'Agendamento, pagamentos e vale-presente para uma rede de spas com várias filiais',
        status: 'Em produção',
        metricBadge: '600+ testes no CI',
        summary:
          'API REST em Java 21 + Spring Boot e site em React 19 + TypeScript com painel administrativo: agendamento por disponibilidade real, carrinho, pagamento online (Pix e cartão) e vale-presente.',
        problem:
          'A rede já controlava a agenda do balcão no Trinks e no Google Agenda. O site precisava vender horários e vales-presente online, com catálogo e preços por filial, sem nunca vender um horário já ocupado.',
        decisions: [
          {
            label: 'Pagamentos',
            text: 'Mercado Pago e Asaas atrás de uma interface comum de gateway, com webhooks idempotentes de confirmação e estorno e credenciais isoladas por filial.',
          },
          {
            label: 'Concorrência',
            text: 'Constraints de exclusão (GiST) no PostgreSQL impedem reservas sobrepostas mesmo com requisições simultâneas; esquema versionado com Flyway.',
          },
          {
            label: 'Agenda',
            text: 'Sincronização com Google Calendar e Trinks, com eventos via AWS SNS e validação de assinatura.',
          },
          {
            label: 'Segurança',
            text: 'Autenticação stateless com JWT, rotação de refresh token, BCrypt e proteção contra força bruta.',
          },
        ],
        metrics: [
          { value: '600+', label: 'testes automatizados' },
          { value: '37', label: 'migrações Flyway' },
          { value: '30+', label: 'telas em React' },
          { value: '2', label: 'filiais no ar' },
        ],
        diagram: {
          title: 'Fluxo de reserva',
          tag: 'Sem dupla marcação',
          nodes: [
            { top: 'Filial', bottom: 'Catálogo' },
            { top: 'Horário', bottom: 'Capacidade' },
            { top: 'Pix/Cartão', bottom: 'Webhook' },
            { top: 'Agenda', bottom: 'Trinks' },
          ],
          active: 1,
          footer: ['Constraint: EXCLUDE (GiST)', 'Reserva: 15 min'],
        },
      },
      damiq: {
        title: 'DAMIQ — Segurança de barragens',
        shortDesc: 'Monitoramento de barragens: leituras de campo, cálculos de engenharia e Plano de Ação de Emergência',
        status: 'Em desenvolvimento',
        metricBadge: '32 cálculos de engenharia',
        summary:
          'Três partes: Central web (Spring Boot, React, PostgreSQL), Desktop que funciona sem internet (Java 21, JavaFX, SQLite) e Motor de Cálculo em Python, integrados por contrato JSON versionado.',
        problem:
          'Leituras de instrumentos de barragens ainda passam por planilhas soltas. O sistema precisava validar as leituras, aplicar os critérios de cada barragem, gerar alertas que não se perdem e conduzir a emergência do PAE, tudo funcionando no campo sem rede.',
        decisions: [
          {
            label: 'Integração',
            text: 'O Motor em Python roda como processo externo, com contrato JSON versionado; os testes do Desktop rodam contra o Motor real.',
          },
          {
            label: 'Arquitetura',
            text: 'DDD + hexagonal em 5 módulos Gradle, com uma tarefa que quebra o build se um módulo depender do que não deve.',
          },
          {
            label: 'Auditoria',
            text: 'Gatilhos no banco registram toda alteração com o antes e o depois, para nenhum caminho do código escapar.',
          },
          {
            label: 'Offline',
            text: 'SQLite em cada aparelho e PostgreSQL na Central; cada aparelho recebe só as barragens dele (LGPD).',
          },
        ],
        metrics: [
          { value: '358', label: 'testes no Motor' },
          { value: '330', label: 'testes no Desktop' },
          { value: '12', label: 'módulos de engenharia' },
          { value: '<1 s', label: '500 leituras' },
        ],
        diagram: {
          title: 'Fluxo do sistema',
          tag: 'Offline primeiro',
          nodes: [
            { top: 'Central', bottom: 'Cadastros' },
            { top: 'Desktop', bottom: 'Leituras' },
            { top: 'Motor', bottom: 'Cálculos' },
            { top: 'Alertas', bottom: 'PAE' },
          ],
          active: 1,
          footer: ['Contrato: JSON 1.0', 'Java + Python'],
        },
      },
      qaEcommerce: {
        title: 'QA de e-commerce — Cupom & frete',
        shortDesc: 'Validação de cupom de desconto e frete grátis, da documentação à automação',
        status: 'Teste técnico',
        metricBadge: '69 testes automatizados',
        summary:
          'Plano de teste, casos em Gherkin, sessões exploratórias, bugs reportados com evidências e automação de interface e API com Playwright no GitHub Actions.',
        problem:
          'Validar uma entrega a partir da documentação e dos critérios de aceite, cobrindo interface e API, e decidir com evidências se ela podia ir para produção.',
        decisions: [
          {
            label: 'Cobertura',
            text: '31 casos de teste em Gherkin derivados dos critérios de aceite, complementados por 9 sessões exploratórias.',
          },
          { label: 'Defeitos', text: '4 bugs reportados com passos, evidência e severidade — 2 deles de severidade alta.' },
          { label: 'Automação', text: '69 testes de interface e API com Playwright, executados no GitHub Actions.' },
        ],
        metrics: [
          { value: '31', label: 'casos em Gherkin' },
          { value: '9', label: 'sessões exploratórias' },
          { value: '4', label: 'bugs reportados' },
          { value: '69', label: 'testes automatizados' },
        ],
        diagram: {
          title: 'Ciclo de teste',
          tag: 'UI + API',
          nodes: [
            { top: 'Critérios', bottom: 'Aceite' },
            { top: 'Gherkin', bottom: '31 casos' },
            { top: 'Playwright', bottom: '69 testes' },
            { top: 'Bugs', bottom: '4 reportes' },
          ],
          active: 2,
          footer: ['Severidade alta: 2', 'CI: GitHub Actions'],
        },
      },
      appRh: {
        title: 'Sistema de RH — Recrutamento',
        shortDesc: 'Portal de vagas e candidatos com Java, Spring Boot e Spring Security',
        status: 'Projeto de estudo',
        metricBadge: 'CRUD + testes E2E',
        summary:
          'Portal centralizado de recrutamento e seleção: criar, editar e publicar vagas e acompanhar o fluxo de candidatos, com acesso controlado e testes automatizados com Selenium.',
        problem:
          'Organizar o processo seletivo em um só lugar, da abertura da vaga ao acompanhamento de cada candidato, com acesso restrito a quem administra.',
        decisions: [
          { label: 'Acesso', text: 'Autenticação e autorização com Spring Security.' },
          { label: 'Domínio', text: 'CRUD completo de vagas e candidaturas organizado em camadas com Spring Boot.' },
          { label: 'Qualidade', text: 'Fluxos principais cobertos por testes automatizados com Selenium.' },
        ],
        metrics: [
          { value: 'CRUD', label: 'vagas e candidatos' },
          { value: 'E2E', label: 'testes com Selenium' },
        ],
        diagram: {
          title: 'Fluxo de recrutamento',
          tag: 'Spring Security',
          nodes: [
            { top: 'Vaga', bottom: 'Cadastro' },
            { top: 'Portal', bottom: 'Publicação' },
            { top: 'Candidatos', bottom: 'Acompanhamento' },
          ],
          active: 1,
          footer: ['Testes: Selenium', 'Java + Spring Boot'],
        },
      },
    },
  },
  skills: {
    eyebrow: 'Competências técnicas',
    title: 'Stack & qualidade',
    note: 'Ferramentas que uso em produção',
    columns: [
      {
        label: 'Back end & dados',
        tag: 'Core',
        title: 'APIs, segurança & persistência',
        text: 'APIs REST com regras de negócio, autenticação stateless e integrações de pagamento e agenda. Regras críticas garantidas pelo próprio banco.',
        items: [
          { name: 'Java 21 / Spring Boot', detail: 'JPA, Hibernate, OpenAPI' },
          { name: 'Spring Security', detail: 'JWT, refresh token, BCrypt' },
          { name: 'PostgreSQL & Flyway', detail: 'Constraints GiST, migrações' },
          { name: 'Oracle SQL & MySQL', detail: 'Investigação N2, causa raiz' },
        ],
      },
      {
        label: 'Front end',
        tag: 'UI/UX',
        title: 'Interfaces tipadas & acessíveis',
        text: 'Mais de 30 telas em produção sem biblioteca de UI, com estado de servidor em cache, renovação automática de sessão e foco em acessibilidade.',
        items: [
          { name: 'React 19 & TypeScript', detail: 'Hooks, componentes tipados' },
          { name: 'Vite & React Router', detail: 'SPA, rotas protegidas' },
          { name: 'TanStack Query', detail: 'Cache, sessão automática' },
          { name: 'CSS Modules', detail: 'Design próprio, ARIA' },
        ],
      },
      {
        label: 'QA & entrega',
        tag: 'QA',
        title: 'Testes, CI/CD & deploy',
        text: 'Testes do unitário ao end-to-end, pipelines a cada pull request e gestão de defeitos — experiência de QA aplicada no próprio código.',
        items: [
          { name: 'JUnit 5 & Testcontainers', detail: 'PostgreSQL real em Docker' },
          { name: 'Playwright & Cypress', detail: 'E2E, regressão, Selenium' },
          { name: 'GitHub Actions', detail: 'CI, Dependabot, Docker' },
          { name: 'Postman & Jira', detail: 'Testes de API, TestRail' },
        ],
      },
    ],
    strip: [
      {
        label: 'Integrações em produção',
        value: 'Mercado Pago · Asaas · Google Calendar API · Trinks · AWS SNS · Resend · Cloudinary · Webhooks',
      },
      { label: 'Infra & método', value: 'Docker · Maven · Railway · Scrum · Kanban' },
      { label: 'Idiomas', value: 'Português nativo · Inglês B2 · Espanhol B1' },
    ],
  },
  about: {
    eyebrow: 'Perfil',
    title: 'Sobre Luis Borges',
    paragraphs: [
      'Comecei em Quality Assurance, validando entregas e investigando falhas antes da produção. Esse olhar mudou meu jeito de programar: escrevo o teste junto com a funcionalidade e coloco no banco as regras que não podem falhar.',
      'Hoje desenvolvo de ponta a ponta — da API em Java e Spring Boot à interface em React — integrando pagamentos, agendas e webhooks em uma plataforma multi-filial em produção.',
    ],
    timeline: [
      { role: 'Service Desk N2', company: 'MáximaTech', period: '2026 — atual', current: true },
      { role: 'Analista de QA', company: 'Facilita Vendas', period: '2025 — 2026', current: false },
      { role: 'Estagiário de QA', company: 'MáximaTech', period: '2025', current: false },
    ],
    paramsTitle: 'Parâmetros',
    params: [
      { label: 'Localização', value: 'Goiânia, GO — Brasil' },
      { label: 'Formação', value: 'Eng. de Software · UNIGOIÁS (2027)' },
      { label: 'Idiomas', value: 'Português, Inglês B2, Espanhol B1' },
      { label: 'Métodos', value: 'Scrum, Kanban, Jira' },
    ],
    repository: 'Repositório',
  },
  caseStudy: {
    metaTitle: 'Spa Casa Bali · Estudo de caso · Luis Borges',
    back: 'Voltar ao portfólio',
    eyebrow: 'Estudo de caso',
    intro:
      'Plataforma de agendamento online, pagamentos e vale-presente para uma rede de spas, construída de ponta a ponta e em produção desde 2026.',
    facts: [
      { label: 'Atuação', value: 'Desenvolvimento full stack' },
      { label: 'Escopo', value: 'Produto, API, front end e deploy' },
      { label: 'Ano', value: '2026' },
      { label: 'Status', value: 'Em produção' },
    ],
    numbers: [
      { value: '2', label: 'unidades, cada uma com agenda, catálogo e preços próprios' },
      { value: '600+', label: 'testes automatizados, com PostgreSQL real via Testcontainers' },
      { value: '37', label: 'migrações de banco versionadas com Flyway' },
      { value: '6', label: 'integrações externas: pagamentos, agendas, e-mail e imagens' },
    ],
    context: {
      eyebrow: 'Contexto',
      title: 'O ponto de partida',
      paragraphs: [
        'O Casa Bali é uma rede de spas com unidades em Goiânia e em Santos. A equipe já controlava a agenda do balcão em ferramentas como o Trinks e o Google Agenda, e o site precisava vender horários sem entrar em conflito com esse fluxo.',
        'O objetivo era permitir que o cliente escolhesse a unidade, conhecesse o catálogo com os preços daquela unidade, reservasse um horário realmente livre e pagasse online, além de comprar vales-presente e pacotes de horas.',
      ],
    },
    features: {
      eyebrow: 'Solução',
      title: 'O que foi construído',
      items: [
        {
          title: 'Catálogo por unidade',
          text: 'Serviços, pacotes e Day Spa organizados por categoria, com busca, filtros por preço e duração e valores da unidade escolhida.',
        },
        {
          title: 'Agendamento com horários reais',
          text: 'Horários calculados a partir da capacidade de cada unidade e da agenda do balcão, sem risco de dupla marcação.',
        },
        {
          title: 'Pagamento online',
          text: 'Pix e cartão pelo Mercado Pago ou Asaas, confirmação por webhook e estorno pela API do gateway, com fila manual como rede de segurança.',
        },
        {
          title: 'Vale-presente e Club de Horas',
          text: 'Vales com um ou vários serviços e pacotes de horas compartilháveis, com resgate controlado pela equipe.',
        },
        {
          title: 'Conta do cliente',
          text: 'Cadastro com verificação de e-mail, recuperação de senha, histórico de reservas e vales em um só lugar.',
        },
        {
          title: 'Painel administrativo',
          text: 'Agenda do dia, baixa de vales e cadastro das faixas de capacidade de cada unidade, sem depender de suporte técnico.',
        },
      ],
    },
    architecture: {
      eyebrow: 'Arquitetura',
      title: 'Como as peças se conectam',
      text: 'Front end e API são projetos separados, publicados de forma independente. A API concentra as regras de negócio, e o front end consome um contrato documentado.',
      layers: [
        { name: 'Front end', detail: 'SPA em React 19 + TypeScript', items: ['Vite', 'React Router', 'TanStack Query'] },
        { name: 'API REST', detail: 'Java 21 + Spring Boot', items: ['Spring Security + JWT', 'JPA / Hibernate', 'OpenAPI'] },
        { name: 'Banco de dados', detail: 'PostgreSQL', items: ['Flyway', 'Constraints EXCLUDE', 'Testcontainers'] },
      ],
      integrationsLabel: 'Integrações',
      integrations: [
        { name: 'Mercado Pago', role: 'Pagamentos e estornos' },
        { name: 'Asaas', role: 'Pix e cartão por filial' },
        { name: 'Trinks', role: 'Agenda do balcão, via AWS SNS' },
        { name: 'Google Agenda', role: 'Agenda por unidade' },
        { name: 'Resend', role: 'E-mails transacionais' },
        { name: 'Cloudinary', role: 'Imagens do catálogo' },
      ],
      hosting: 'Hospedagem no Railway · DNS no Cloudflare · CI no GitHub Actions',
    },
    challenges: {
      eyebrow: 'Desafios técnicos',
      title: 'Problemas que exigiram mais do que CRUD',
      problemLabel: 'Problema',
      solutionLabel: 'Solução',
      items: [
        {
          tag: 'Pagamentos',
          title: 'Confirmar o pagamento pelo lugar certo',
          problem:
            'Voltar do checkout não significa que o pagamento foi aprovado. Além disso, o Mercado Pago usa um identificador para a cobrança e outro para o pagamento, e trocar um pelo outro não gera erro: a reserva paga simplesmente ficava pendente.',
          solution:
            'A confirmação vem só do webhook, que encontra a cobrança por uma referência própria gravada antes de criá-la, na mesma transação. A reserva segura o horário por 15 minutos, e a tela trata "pendente" como "aguardando confirmação", não como falha.',
        },
        {
          tag: 'Integração',
          title: 'Agenda sincronizada sem estourar a cota',
          problem:
            'O site consulta a agenda do balcão (Trinks) para não vender um horário já ocupado, mas essa API tem cota de 5.000 requisições por mês. Um robô variando datas conseguiria esgotá-la em poucas horas.',
          solution:
            'Três camadas de proteção: orçamento diário de consultas por unidade, limite de 30 consultas por minuto por IP e cache de uma hora para datas distantes. O comportamento foi verificado em produção, com resposta 429 e Retry-After.',
        },
        {
          tag: 'Segurança',
          title: 'Sessão com refresh token de uso único',
          problem:
            'Cada renovação de sessão gera um novo refresh token, e reapresentar um token já usado é tratado como roubo, o que derruba a sessão. Quando várias requisições expiravam juntas, o próprio site podia deslogar o usuário.',
          solution:
            'Rotação de tokens com detecção de reuso na API e, no front end, um cliente HTTP que serializa as renovações: só uma fica em andamento, e as demais requisições aguardam o novo token.',
        },
        {
          tag: 'Regras de negócio',
          title: 'Capacidade por período, garantida pelo banco',
          problem:
            'Cada unidade define quantos atendimentos podem acontecer ao mesmo tempo em cada faixa de horário, e um serviço só pode ser oferecido se couber inteiro na faixa. Sob concorrência, checar isso só no código não basta.',
          solution:
            'O cálculo de horários respeita a duração de cada serviço, e constraints EXCLUDE do PostgreSQL impedem faixas sobrepostas e reservas simultâneas na mesma vaga. Por isso os testes de integração rodam em PostgreSQL real, com Testcontainers.',
        },
      ],
    },
    quality: {
      eyebrow: 'Qualidade e entrega',
      title: 'Do código à produção',
      items: [
        {
          title: 'Testes automatizados',
          text: 'Mais de 600 testes com JUnit, incluindo testes de integração em PostgreSQL real com Testcontainers.',
        },
        {
          title: 'Integração contínua',
          text: 'GitHub Actions roda os testes da API e, no front end, auditoria de dependências, checagem de tipos e build.',
        },
        {
          title: 'Banco versionado',
          text: 'Toda mudança de esquema e de dados passa por uma migração Flyway, revisável e reproduzível.',
        },
        {
          title: 'Decisões documentadas',
          text: 'API descrita em OpenAPI e documentos que registram o porquê de cada integração, não só o como.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Telas',
      title: 'O produto em uso',
      home: 'Página inicial da unidade',
      catalog: 'Catálogo com filtros por categoria, preço e duração',
      club: 'Club de Horas, com pacotes de horas compartilháveis',
      mobile: 'Versão para celular',
    },
    learnings: {
      eyebrow: 'Aprendizados',
      title: 'O que levo deste projeto',
      items: [
        'Integração com terceiros precisa ser validada com dados reais: os defeitos mais graves do pagamento só apareceram com a primeira notificação verdadeira.',
        'Regra crítica fica no banco: constraints evitam inconsistências que o código sozinho não garante sob concorrência.',
        'Proteger recursos limitados faz parte do produto: sem a proteção da cota, o site ficaria semanas sem enxergar a agenda do balcão.',
      ],
    },
    cta: {
      title: 'Quer ver funcionando?',
      text: 'O site está no ar e aberto ao público.',
      visit: 'Acessar o site',
    },
  },
  contact: {
    eyebrow: 'Iniciar conversa',
    title: 'Vamos construir algo sólido',
    text: 'Aberto a posições de desenvolvimento full stack, back end ou QA Automation, e a projetos sob medida.',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado!',
    updated: 'Atualizado em',
    updatedValue: 'dez 2026',
  },
  footer: {
    backToTop: 'Voltar ao topo',
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: 'Luis Borges · Full Stack Developer & QA',
  },
  a11y: {
    skip: 'Skip to content',
    home: 'Back to top',
    language: 'Language',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    newTab: '(opens in a new tab)',
    resumeIn: 'Download resume in',
    localTime: 'Local time in Goiânia',
  },
  nav: {
    projects: 'Projects',
    skills: 'Stack',
    about: 'About',
    contact: 'Contact',
  },
  resume: 'Resume',
  languageNames: { pt: 'Portuguese', en: 'English' },
  header: {
    tagline: 'Full Stack & QA',
    available: 'Open to opportunities',
    availableShort: 'Available',
  },
  hero: {
    eyebrow: 'Full Stack & QA',
    location: 'Goiânia, GO — Brazil',
    titleLines: ['Full stack', 'development &', 'software', 'quality'],
    lead: 'Full-stack developer with a background in QA. I build Java and Spring Boot APIs and React and TypeScript front ends, backed by automated tests and CI from the first commit to production.',
    stackLabel: 'Main stack',
    stackValue: 'Java, Spring Boot, React & TypeScript',
    cta: 'See projects',
    panel: {
      title: 'Spa Casa Bali · In production',
      caseStudy: 'Case study',
      quality: 'Quality & delivery',
      ci: 'CI on every pull request',
      stats: [
        { value: '600+', label: 'automated tests' },
        { value: '37', label: 'Flyway migrations' },
        { value: '2', label: 'live locations' },
      ],
      testsLabel: 'Tests',
      testsValue: 'JUnit 5 + Testcontainers',
      dbLabel: 'Database',
      dbValue: 'Real PostgreSQL',
      architecture: 'Architecture',
      integrationsCount: '7 integrations',
      layers: [
        { label: 'Front end', value: 'React 19' },
        { label: 'REST API', value: 'Spring Boot' },
        { label: 'Data', value: 'PostgreSQL' },
      ],
    },
  },
  project: {
    eyebrow: 'Selected projects',
    title: 'Project index',
    hint: 'Hover to preview · click to open the case study',
    hintTouch: 'Tap a project to open the case study',
    details: 'Details',
    viewCase: 'View case study',
    caseLabel: 'Case study',
    close: 'Esc / Close',
    closeLabel: 'Close case study',
    backToIndex: 'Back to index',
    screenshot: 'Screenshot',
    sections: {
      context: 'Context & challenge',
      decisions: 'Technical decisions',
      stack: 'Stack & infrastructure',
    },
    actions: {
      visit: 'Visit site',
      caseStudy: 'Full case study',
      repository: 'View repository',
      bugs: 'View bug reports',
    },
    items: {
      casaBali: {
        title: 'Spa Casa Bali — Online booking',
        shortDesc: 'Booking, payments and gift cards for a spa chain with multiple locations',
        status: 'In production',
        metricBadge: '600+ tests in CI',
        summary:
          'REST API in Java 21 + Spring Boot and a React 19 + TypeScript site with an admin panel: booking based on real availability, cart, online payment (Pix and card) and gift cards.',
        problem:
          'The chain already managed the front-desk schedule in Trinks and Google Calendar. The site had to sell time slots and gift cards online, with catalog and prices per location, without ever selling a slot that was already taken.',
        decisions: [
          {
            label: 'Payments',
            text: 'Mercado Pago and Asaas behind a common gateway interface, with idempotent confirmation and refund webhooks and credentials isolated per location.',
          },
          {
            label: 'Concurrency',
            text: 'PostgreSQL exclusion constraints (GiST) prevent overlapping bookings even under simultaneous requests; schema versioned with Flyway.',
          },
          {
            label: 'Scheduling',
            text: 'Sync with Google Calendar and Trinks, with events delivered via AWS SNS and verified by signature.',
          },
          {
            label: 'Security',
            text: 'Stateless authentication with JWT, refresh token rotation, BCrypt hashing and brute-force protection.',
          },
        ],
        metrics: [
          { value: '600+', label: 'automated tests' },
          { value: '37', label: 'Flyway migrations' },
          { value: '30+', label: 'React screens' },
          { value: '2', label: 'live locations' },
        ],
        diagram: {
          title: 'Booking flow',
          tag: 'No double booking',
          nodes: [
            { top: 'Location', bottom: 'Catalog' },
            { top: 'Time slot', bottom: 'Capacity' },
            { top: 'Pix/Card', bottom: 'Webhook' },
            { top: 'Calendar', bottom: 'Trinks' },
          ],
          active: 1,
          footer: ['Constraint: EXCLUDE (GiST)', 'Hold: 15 min'],
        },
      },
      damiq: {
        title: 'DAMIQ — Dam safety monitoring',
        shortDesc: 'Dam monitoring: field readings, engineering calculations and the Emergency Action Plan',
        status: 'In development',
        metricBadge: '32 engineering calculations',
        summary:
          'Three parts: a web Configuration Hub (Spring Boot, React, PostgreSQL), an offline-first Desktop app (Java 21, JavaFX, SQLite) and a Python Calculation Engine, integrated through a versioned JSON contract.',
        problem:
          'Dam instrument readings still live in scattered spreadsheets. The system had to validate readings, apply each dam’s criteria, raise alerts that never get lost and manage emergency response under the Emergency Action Plan, all working in the field without a network.',
        decisions: [
          {
            label: 'Integration',
            text: 'The Python engine runs as an external process behind a versioned JSON contract; the Desktop’s tests run against the real engine.',
          },
          {
            label: 'Architecture',
            text: 'DDD + hexagonal across 5 Gradle modules, with a build task that fails if a module depends on something it shouldn’t.',
          },
          {
            label: 'Audit',
            text: 'Database triggers record every change with before and after values, so no code path can skip the log.',
          },
          {
            label: 'Offline',
            text: 'SQLite on each device and PostgreSQL at the hub; each device receives only its own dams, in line with Brazil’s LGPD.',
          },
        ],
        metrics: [
          { value: '358', label: 'engine tests' },
          { value: '330', label: 'Desktop tests' },
          { value: '12', label: 'engineering modules' },
          { value: '<1 s', label: '500 readings' },
        ],
        diagram: {
          title: 'System flow',
          tag: 'Offline first',
          nodes: [
            { top: 'Hub', bottom: 'Registry' },
            { top: 'Desktop', bottom: 'Readings' },
            { top: 'Engine', bottom: 'Calculations' },
            { top: 'Alerts', bottom: 'EAP' },
          ],
          active: 1,
          footer: ['Contract: JSON 1.0', 'Java + Python'],
        },
      },
      qaEcommerce: {
        title: 'E-commerce QA — Coupon & shipping',
        shortDesc: 'Validation of a discount coupon and free shipping, from documentation to automation',
        status: 'Technical assessment',
        metricBadge: '69 automated tests',
        summary:
          'Test plan, Gherkin test cases, exploratory sessions, bug reports with evidence, and UI and API automation with Playwright on GitHub Actions.',
        problem:
          'Validate a feature against its documentation and acceptance criteria, covering both UI and API, and decide, based on evidence, whether it was ready for production.',
        decisions: [
          {
            label: 'Coverage',
            text: '31 Gherkin test cases derived from the acceptance criteria, complemented by 9 exploratory sessions.',
          },
          { label: 'Defects', text: '4 bugs reported with steps, evidence and severity — 2 of them high severity.' },
          { label: 'Automation', text: '69 UI and API tests with Playwright, running on GitHub Actions.' },
        ],
        metrics: [
          { value: '31', label: 'Gherkin cases' },
          { value: '9', label: 'exploratory sessions' },
          { value: '4', label: 'bugs reported' },
          { value: '69', label: 'automated tests' },
        ],
        diagram: {
          title: 'Test cycle',
          tag: 'UI + API',
          nodes: [
            { top: 'Acceptance', bottom: 'Criteria' },
            { top: 'Gherkin', bottom: '31 cases' },
            { top: 'Playwright', bottom: '69 tests' },
            { top: 'Bugs', bottom: '4 reports' },
          ],
          active: 2,
          footer: ['High severity: 2', 'CI: GitHub Actions'],
        },
      },
      appRh: {
        title: 'HR System — Recruitment',
        shortDesc: 'Job openings and applicant portal built with Java, Spring Boot and Spring Security',
        status: 'Learning project',
        metricBadge: 'CRUD + E2E tests',
        summary:
          'Central recruitment portal: create, edit and publish job openings and track the applicant pipeline, with access control and automated Selenium tests.',
        problem:
          'Bring the hiring process into one place, from opening a position to tracking each applicant, with access restricted to administrators.',
        decisions: [
          { label: 'Access', text: 'Authentication and authorization with Spring Security.' },
          { label: 'Domain', text: 'Full CRUD for openings and applications, organized in layers with Spring Boot.' },
          { label: 'Quality', text: 'Main flows covered by automated Selenium tests.' },
        ],
        metrics: [
          { value: 'CRUD', label: 'openings and applicants' },
          { value: 'E2E', label: 'Selenium tests' },
        ],
        diagram: {
          title: 'Recruitment flow',
          tag: 'Spring Security',
          nodes: [
            { top: 'Opening', bottom: 'Creation' },
            { top: 'Portal', bottom: 'Publishing' },
            { top: 'Applicants', bottom: 'Tracking' },
          ],
          active: 1,
          footer: ['Tests: Selenium', 'Java + Spring Boot'],
        },
      },
    },
  },
  skills: {
    eyebrow: 'Technical skills',
    title: 'Stack & quality',
    note: 'Tools I use in production',
    columns: [
      {
        label: 'Back end & data',
        tag: 'Core',
        title: 'APIs, security & persistence',
        text: 'REST APIs with business rules, stateless authentication, and payment and scheduling integrations. Critical rules are enforced at the database level.',
        items: [
          { name: 'Java 21 / Spring Boot', detail: 'JPA, Hibernate, OpenAPI' },
          { name: 'Spring Security', detail: 'JWT, refresh token, BCrypt' },
          { name: 'PostgreSQL & Flyway', detail: 'GiST constraints, migrations' },
          { name: 'Oracle SQL & MySQL', detail: 'L2 support, root cause analysis' },
        ],
      },
      {
        label: 'Front end',
        tag: 'UI/UX',
        title: 'Typed & accessible interfaces',
        text: 'Over 30 production screens built without a component library, with cached server state, automatic session renewal and a focus on accessibility.',
        items: [
          { name: 'React 19 & TypeScript', detail: 'Hooks, typed components' },
          { name: 'Vite & React Router', detail: 'SPA, protected routes' },
          { name: 'TanStack Query', detail: 'Caching, session renewal' },
          { name: 'CSS Modules', detail: 'Custom design, ARIA' },
        ],
      },
      {
        label: 'QA & delivery',
        tag: 'QA',
        title: 'Testing, CI/CD & deployment',
        text: 'Unit to end-to-end tests, pipelines on every pull request, and defect management — QA experience applied to my own code.',
        items: [
          { name: 'JUnit 5 & Testcontainers', detail: 'Real PostgreSQL in Docker' },
          { name: 'Playwright & Cypress', detail: 'E2E, regression, Selenium' },
          { name: 'GitHub Actions', detail: 'CI, Dependabot, Docker' },
          { name: 'Postman & Jira', detail: 'API testing, TestRail' },
        ],
      },
    ],
    strip: [
      {
        label: 'Integrations in production',
        value: 'Mercado Pago · Asaas · Google Calendar API · Trinks · AWS SNS · Resend · Cloudinary · Webhooks',
      },
      { label: 'Infra & methods', value: 'Docker · Maven · Railway · Scrum · Kanban' },
      { label: 'Languages', value: 'Portuguese (native) · English B2 · Spanish B1' },
    ],
  },
  about: {
    eyebrow: 'Profile',
    title: 'About Luis Borges',
    paragraphs: [
      'I started in Quality Assurance, validating releases and investigating failures before they reached production. That shaped the way I write code: I write tests alongside each feature and enforce critical rules in the database.',
      'Today I work end to end — from the Java and Spring Boot API to the React interface — integrating payments, calendars and webhooks on a multi-location platform in production.',
    ],
    timeline: [
      { role: 'Service Desk (L2)', company: 'MáximaTech', period: '2026 — present', current: true },
      { role: 'QA Analyst', company: 'Facilita Vendas', period: '2025 — 2026', current: false },
      { role: 'QA Intern', company: 'MáximaTech', period: '2025', current: false },
    ],
    paramsTitle: 'At a glance',
    params: [
      { label: 'Location', value: 'Goiânia, GO — Brazil' },
      { label: 'Education', value: 'Software Engineering · UNIGOIÁS (2027)' },
      { label: 'Languages', value: 'Portuguese, English B2, Spanish B1' },
      { label: 'Methodologies', value: 'Scrum, Kanban, Jira' },
    ],
    repository: 'Repository',
  },
  caseStudy: {
    metaTitle: 'Spa Casa Bali · Case study · Luis Borges',
    back: 'Back to portfolio',
    eyebrow: 'Case study',
    intro:
      'Online booking, payment and gift card platform for a spa chain, built end to end and live in production since 2026.',
    facts: [
      { label: 'Role', value: 'Full-stack development' },
      { label: 'Scope', value: 'Product, API, front end and deployment' },
      { label: 'Year', value: '2026' },
      { label: 'Status', value: 'Live in production' },
    ],
    numbers: [
      { value: '2', label: 'locations, each with its own schedule, catalog and prices' },
      { value: '600+', label: 'automated tests, running against a real PostgreSQL database via Testcontainers' },
      { value: '37', label: 'versioned database migrations with Flyway' },
      { value: '6', label: 'external integrations: payments, calendars, email and images' },
    ],
    context: {
      eyebrow: 'Context',
      title: 'The starting point',
      paragraphs: [
        'Casa Bali is a spa chain with locations in Goiânia and Santos, Brazil. The team already managed the front-desk schedule in tools like Trinks and Google Calendar, and the website had to sell time slots without conflicting with that workflow.',
        'The goal was to let customers pick a location, browse the catalog with that location’s prices, book a slot that is actually available and pay online, as well as buy gift cards and hour packages.',
      ],
    },
    features: {
      eyebrow: 'Solution',
      title: 'What was built',
      items: [
        {
          title: 'Catalog by location',
          text: 'Services, packages and Day Spa experiences grouped by category, with search and price and duration filters, showing the selected location’s prices.',
        },
        {
          title: 'Booking with real availability',
          text: 'Time slots calculated from each location’s capacity and the front-desk schedule, with no risk of double booking.',
        },
        {
          title: 'Online payments',
          text: 'Pix and card payments via Mercado Pago or Asaas, confirmed by webhook, with refunds through the gateway API and a manual queue as a fallback.',
        },
        {
          title: 'Gift cards and Club de Horas',
          text: 'Gift cards covering one or several services and shareable hour packages, with redemption controlled by the team.',
        },
        {
          title: 'Customer account',
          text: 'Sign-up with email verification, password recovery, and booking and gift card history in one place.',
        },
        {
          title: 'Admin panel',
          text: 'Daily schedule, gift card redemption and capacity windows for each location, managed by the team without technical support.',
        },
      ],
    },
    architecture: {
      eyebrow: 'Architecture',
      title: 'How the pieces fit together',
      text: 'Front end and API are separate projects, deployed independently. The API owns the business rules, and the front end consumes a documented contract.',
      layers: [
        { name: 'Front end', detail: 'React 19 + TypeScript SPA', items: ['Vite', 'React Router', 'TanStack Query'] },
        { name: 'REST API', detail: 'Java 21 + Spring Boot', items: ['Spring Security + JWT', 'JPA / Hibernate', 'OpenAPI'] },
        { name: 'Database', detail: 'PostgreSQL', items: ['Flyway', 'EXCLUDE constraints', 'Testcontainers'] },
      ],
      integrationsLabel: 'Integrations',
      integrations: [
        { name: 'Mercado Pago', role: 'Payments and refunds' },
        { name: 'Asaas', role: 'Pix and card per location' },
        { name: 'Trinks', role: 'Front-desk schedule, via AWS SNS' },
        { name: 'Google Calendar', role: 'Per-location calendar' },
        { name: 'Resend', role: 'Transactional email' },
        { name: 'Cloudinary', role: 'Catalog images' },
      ],
      hosting: 'Hosted on Railway · DNS on Cloudflare · CI on GitHub Actions',
    },
    challenges: {
      eyebrow: 'Technical challenges',
      title: 'Problems that went beyond CRUD',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      items: [
        {
          tag: 'Payments',
          title: 'Confirming payment from the right source',
          problem:
            'Returning from checkout does not mean the payment was approved. On top of that, Mercado Pago uses one identifier for the charge and another for the payment, and mixing them up raises no error: paid bookings simply stayed pending.',
          solution:
            'Confirmation comes only from the webhook, which looks up the charge by our own reference, saved in the same transaction before the charge is created. The booking holds the slot for 15 minutes, and the UI treats "pending" as "awaiting confirmation", not as a failure.',
        },
        {
          tag: 'Integration',
          title: 'A synced schedule without exhausting the API quota',
          problem:
            'The site checks the front-desk schedule (Trinks) so it never sells a taken slot, but that API has a quota of 5,000 requests per month. A bot cycling through dates could exhaust it in a few hours.',
          solution:
            'Three layers of protection: a daily query budget per location, a limit of 30 queries per minute per IP, and a one-hour cache for dates further out. Verified in production: excess requests receive a 429 with a Retry-After header.',
        },
        {
          tag: 'Security',
          title: 'Sessions with single-use refresh tokens',
          problem:
            'Every session refresh issues a new refresh token, and presenting a used token again is treated as theft, which revokes the session. When several requests expired at once, the site itself could log the user out.',
          solution:
            'Token rotation with reuse detection on the API and, on the front end, an HTTP client that serializes refreshes: only one runs at a time, and the other requests wait for the new token.',
        },
        {
          tag: 'Business rules',
          title: 'Capacity per time window, enforced by the database',
          problem:
            'Each location sets how many appointments can run at the same time in each time window, and a service can only be offered if it fits entirely inside the window. Under concurrency, checking this in code alone is not enough.',
          solution:
            'Slot calculation accounts for each service’s duration, and PostgreSQL EXCLUDE constraints prevent overlapping windows and simultaneous bookings on the same slot. That is why integration tests run against a real PostgreSQL database with Testcontainers.',
        },
      ],
    },
    quality: {
      eyebrow: 'Quality and delivery',
      title: 'From code to production',
      items: [
        {
          title: 'Automated tests',
          text: 'Over 600 JUnit tests, including integration tests against a real PostgreSQL database with Testcontainers.',
        },
        {
          title: 'Continuous integration',
          text: 'GitHub Actions runs the API test suite and, on the front end, a dependency audit, type checking and the build.',
        },
        {
          title: 'Versioned database',
          text: 'Every schema and data change goes through a Flyway migration, reviewable and reproducible.',
        },
        {
          title: 'Documented decisions',
          text: 'The API is described in OpenAPI, and written docs record why each integration works the way it does, not just how.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Screens',
      title: 'The product in use',
      home: 'Location home page',
      catalog: 'Catalog with category, price and duration filters',
      club: 'Club de Horas, with shareable hour packages',
      mobile: 'Mobile version',
    },
    learnings: {
      eyebrow: 'Takeaways',
      title: 'What I learned from this project',
      items: [
        'Third-party integrations must be validated with real data: the most serious payment bugs only showed up with the first real notification.',
        'Critical rules belong in the database: constraints prevent inconsistencies that code alone cannot guarantee under concurrency.',
        'Protecting limited resources is part of the product: without quota protection, the site could lose access to the front-desk schedule for weeks.',
      ],
    },
    cta: {
      title: 'Want to see it live?',
      text: 'The site is live and open to the public.',
      visit: 'Visit the site',
    },
  },
  contact: {
    eyebrow: 'Start a conversation',
    title: "Let's build something solid",
    text: 'Open to full-stack, back-end and QA automation roles, as well as freelance projects.',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied!',
    updated: 'Updated',
    updatedValue: 'Dec 2026',
  },
  footer: {
    backToTop: 'Back to top',
  },
};

export const dictionaries: Record<Lang, Dictionary> = { pt, en };

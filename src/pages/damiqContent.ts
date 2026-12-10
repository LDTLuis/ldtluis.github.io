import type { Lang } from '../i18n/translations';

/** Textos do estudo de caso do DAMIQ, por idioma. */

type Part = {
  name: string;
  status: string;
  live: boolean;
  summary: string;
  stack: string[];
  points: { title: string; text: string }[];
  architecture: string;
  note?: string;
};

export type DamiqContent = {
  eyebrow: string;
  status: string;
  subtitle: string;
  intro: string;
  shotLabel: string;
  shotAlt: string;
  facts: { label: string; value: string }[];
  numbersLabel: string;
  numbers: { value: string; label: string }[];
  problem: { eyebrow: string; title: string; paragraphs: string[] };
  architecture: {
    eyebrow: string;
    title: string;
    note: string;
    diagramLabel: string;
    central: { label: string; title: string; db: string };
    desktop: { label: string; title: string; items: string[]; db: string };
    motor: { label: string; title: string; items: string[]; db: string };
    links: { registry: string; sync: string; readings: string; results: string };
    flowLabel: string;
    flow: { route: string; text: string; next?: boolean }[];
  };
  parts: { eyebrow: string; title: string; archLabel: string; noteLabel: string; items: Part[] };
  decisions: {
    eyebrow: string;
    title: string;
    problemLabel: string;
    decisionLabel: string;
    whyLabel: string;
    items: { tag: string; title: string; problem: string; decision: string; why: string }[];
  };
  state: { eyebrow: string; title: string; todayLabel: string; nextLabel: string; today: string[]; next: string[] };
  learnings: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  cta: { title: string; text: string; contact: string };
};

const pt: DamiqContent = {
  eyebrow: 'Estudo de caso · 2026',
  status: 'Em desenvolvimento',
  subtitle: 'Monitoramento de segurança de barragens: leituras de campo, cálculos de engenharia e Plano de Ação de Emergência.',
  intro:
    'Três partes que trabalham juntas: uma Central web onde se cadastram barragens, usuários e limites; um Desktop que funciona sem internet no campo, importa as leituras e mostra os alertas; e um Motor de Cálculo em Python que valida as leituras e roda 32 cálculos de engenharia.',
  shotLabel: 'Visão geral',
  shotAlt:
    'Visão geral do DAMIQ Desktop: barragem de demonstração em nível 2 do PAE, com o piezômetro PZ-01 em alerta e a série de pressão passando do limite de 215 kPa',
  facts: [
    { label: 'Status', value: 'Em desenvolvimento' },
    { label: 'Período', value: 'Set 2026 – hoje' },
    { label: 'Papel', value: 'Projeto individual' },
    { label: 'Partes', value: 'Central · Desktop · Motor' },
  ],
  numbersLabel: 'Números',
  numbers: [
    { value: '223', label: 'Classes Java no Desktop' },
    { value: '70', label: 'Classes de teste no Desktop' },
    { value: '330', label: 'Testes no Desktop' },
    { value: '349', label: 'Testes no Motor' },
    { value: '32', label: 'Cálculos de engenharia' },
    { value: '12', label: 'Módulos de engenharia' },
    { value: '<1 s', label: '500 leituras (requisito: 30 s)' },
    { value: '10', label: 'Migrações de banco' },
  ],
  problem: {
    eyebrow: 'O problema',
    title: 'Por que monitorar barragens',
    paragraphs: [
      'Uma barragem é vigiada por instrumentos espalhados pelo maciço: piezômetros medem a pressão da água dentro do solo, réguas medem o nível do reservatório, medidores de vazão acompanham a água que atravessa a estrutura e marcos indicam se algo está se deslocando. Uma leitura fora do esperado, ou uma tendência que só aparece comparando semanas de dados, pode ser o primeiro sinal de um problema sério. A Lei 12.334 exige esse acompanhamento e um Plano de Ação de Emergência (PAE) que diga quem avisar, em que ordem, em cada nível de risco.',
      'Na prática, muitas leituras ainda passam por planilhas soltas, e a interpretação depende de quem está olhando. O DAMIQ organiza esse ciclo: recebe as leituras, confere se fazem sentido, aplica os critérios de cada barragem, gera alertas que não se perdem e, se for preciso, conduz a emergência do PAE, registrando cada passo. Tudo funciona no campo, sem internet.',
    ],
  },
  architecture: {
    eyebrow: 'Arquitetura',
    title: 'Três partes, um sistema',
    note: 'Linha tracejada: a seguir',
    diagramLabel: 'Diagrama da arquitetura do DAMIQ',
    central: { label: '[01] Central', title: 'Configurações', db: 'PostgreSQL · consolidado' },
    desktop: {
      label: '[02] Desktop',
      title: 'Aplicativo de campo',
      items: ['Importa leituras', 'Alertas e notificações', 'Emergência do PAE', 'Auditoria'],
      db: 'SQLite · um por aparelho',
    },
    motor: {
      label: '[03] Motor',
      title: 'Cálculo',
      items: ['Valida leituras', '12 módulos · 32 cálculos', 'Nível do PAE', 'Gráficos'],
      db: 'Processo externo · JSON 1.0',
    },
    links: { registry: 'cadastros e limites', sync: 'sincronização', readings: 'leituras', results: 'resultados e alertas' },
    flowLabel: 'Fluxo',
    flow: [
      { route: 'Central → Desktop', text: 'Cada aparelho recebe só as barragens dele, com usuários, contatos do PAE e limites.' },
      { route: 'Desktop → Motor', text: 'Leituras importadas, com a configuração vigente e o histórico recente.' },
      { route: 'Motor → Desktop', text: 'Resultados, rejeições, lacunas e alertas, gravados numa única transação.' },
      { route: 'Desktop → Central', text: 'A seguir: o que é gerado no campo sobe para o PostgreSQL quando houver conexão.', next: true },
    ],
  },
  parts: {
    eyebrow: 'As partes',
    title: 'O que cada uma faz',
    archLabel: 'Arquitetura',
    noteLabel: 'Estado da interface',
    items: [
      {
        name: 'Central de Configurações',
        status: 'Em desenvolvimento',
        live: false,
        summary:
          'O ponto de administração: onde se cadastram as barragens e quem trabalha nelas, e onde se define o que conta como leitura anormal em cada uma.',
        stack: ['Spring Boot', 'React', 'PostgreSQL'],
        points: [
          { title: 'Cadastro de barragens', text: 'Campos obrigatórios e um catálogo de campos próprios, organizados em grupos por barragem.' },
          { title: 'Usuários e permissões', text: 'Três perfis com permissões ajustáveis por usuário, e os contatos do PAE com a ordem de acionamento.' },
          { title: 'Cadastro de aparelhos', text: 'Cada Desktop recebe só as barragens dele; um aparelho perdido pode ser desativado.' },
        ],
        architecture:
          'Os contratos do cadastro de barragens e de usuários que o Desktop consome já estão definidos, documentados e testados do lado do Desktop. A API e a interface web estão começando.',
      },
      {
        name: 'DAMIQ Desktop',
        status: 'Funcionando',
        live: true,
        summary: 'O aplicativo do dia a dia, usado no escritório da barragem ou no campo, sem depender de internet.',
        stack: ['Java 21', 'JavaFX 21', 'Spring Context', 'SQLite', 'Flyway', 'JUnit 5'],
        points: [
          { title: 'Importação de leituras', text: 'CSV e Excel com títulos flexíveis; cada linha com problema volta com o número e o motivo, e reimportar não duplica nada.' },
          { title: 'Alertas que não se perdem', text: 'Uma notificação aberta por problema, que escala se a situação piorar e só se encerra quando alguém a reconhece.' },
          { title: 'Emergência do PAE', text: 'Declarar, mudar de nível e encerrar, emitir os formulários e registrar cada contato acionado, de forma cumulativa por nível.' },
          { title: 'Acesso e auditoria', text: 'Login conferido no aparelho, bloqueio após 5 tentativas e registro de toda alteração com o antes e o depois.' },
        ],
        architecture:
          'DDD + hexagonal em 5 módulos Gradle (domínio em Java puro, aplicação, infraestrutura, interface e inicialização). Spring Context sem Spring Boot, JDBC puro sem JPA. Telas no padrão FXML + controlador + modelo da tela, testável sem abrir janela.',
        note: 'Já existem as telas de entrada e a Visão geral. As regras de notificações, emergência, cálculos e auditoria estão prontas e testadas; as telas delas são as próximas entregas.',
      },
      {
        name: 'Motor de Cálculo',
        status: 'Versão 1.0.2',
        live: true,
        summary: 'Um programa de linha de comando que recebe JSON e devolve JSON. Não sabe nada de banco nem de telas: só de engenharia.',
        stack: ['Python 3.13', 'Matplotlib', 'pytest', 'JSON Schema'],
        points: [
          { title: '12 módulos, 32 cálculos', text: 'Hidrostática, percolação, estabilidade de taludes (Fellenius e Bishop), hidrologia, classificação pela PNSB e nível do PAE.' },
          { title: 'Resultados explicáveis', text: 'Valor, unidade, status (OK, aviso, alerta, crítico), limite usado, premissas e fonte técnica de cada cálculo.' },
          { title: 'Monitoramento estatístico', text: 'Limites por instrumento, taxa de variação, anomalias por z-score robusto (mediana e MAD) e instrumento travado.' },
        ],
        architecture:
          'Domínio puro por área da engenharia, com unidades SI internas; a linha de comando é o único adapter. Contrato validado por JSON Schema, com um guia em PDF gerado do schema e um teste que falha se ele ficar desatualizado.',
      },
    ],
  },
  decisions: {
    eyebrow: 'Decisões técnicas',
    title: 'Escolhas e porquês',
    problemLabel: 'Problema',
    decisionLabel: 'Decisão',
    whyLabel: 'Por quê',
    items: [
      {
        tag: 'Integração',
        title: 'O Motor roda como processo externo, com contrato JSON versionado',
        problem: 'A engenharia é mais natural em Python; o aplicativo de campo, em Java.',
        decision: 'O Desktop chama o Motor como processo separado, com tempo limite e códigos de saída definidos. O contrato tem versão própria.',
        why: 'Nenhuma parte depende da linguagem ou do ritmo da outra. Os testes de integração rodam contra o Motor real, e no CI a ausência dele derruba o build.',
      },
      {
        tag: 'Arquitetura',
        title: 'Arquitetura conferida no build',
        problem: 'Regras de dependência só documentadas são quebradas aos poucos, sem ninguém perceber.',
        decision: 'Uma tarefa Gradle falha o build se um módulo depender de outro que não deveria; o domínio não pode depender nem de bibliotecas.',
        why: 'A arquitetura hexagonal deixa de ser uma intenção e vira uma regra que o CI cobra.',
      },
      {
        tag: 'Auditoria',
        title: 'Auditoria feita por gatilhos no banco',
        problem: 'Se cada caso de uso precisar lembrar de registrar, algum caminho do código vai escapar.',
        decision: 'Gatilhos do SQLite registram toda alteração e exclusão, com o antes e o depois dos campos que mudaram. A senha nunca é gravada.',
        why: 'O registro acontece no nível mais baixo, onde nenhum código passa por fora, e a auditoria não pode ser alterada.',
      },
      {
        tag: 'Offline',
        title: 'SQLite em cada aparelho, PostgreSQL na Central',
        problem: 'Barragens ficam em lugares sem conexão confiável, e o técnico não pode parar por isso.',
        decision: 'Cada aparelho tem um banco local completo; até a senha é conferida localmente. A sincronização vai usar UUID em todas as tabelas.',
        why: 'O campo nunca depende da rede, e uma leitura por instrumento e horário torna o reenvio ao servidor seguro.',
      },
      {
        tag: 'LGPD',
        title: 'Privacidade desde o desenho',
        problem: 'Um aparelho de campo pode ser perdido, com dados de pessoas dentro.',
        decision: 'O CPF não é coletado, e cada aparelho recebe só as barragens dele, com os usuários e contatos delas.',
        why: 'Menos dados coletados e menos dados expostos se algo der errado.',
      },
    ],
  },
  state: {
    eyebrow: 'Estado atual',
    title: 'Onde está e para onde vai',
    todayLabel: '● Funciona hoje',
    nextLabel: '○ A seguir',
    today: [
      'Desktop e Motor integrados: importação, processamento, alertas, cálculos, emergência do PAE, acesso e auditoria.',
      'Telas de entrada, troca de senha e Visão geral, com importação de leituras pelo painel.',
      'Motor 1.0.2 publicado, com contrato JSON 1.0 e guia de integração para a Central.',
    ],
    next: [
      'Telas de notificações, emergência do PAE, cálculos e auditoria, com avisos em tempo real.',
      'API e interface web da Central, e sincronização dos Desktops com o PostgreSQL.',
      'Relatórios em PDF, exportação de dados e cópia de segurança.',
      'No Motor: busca automática do círculo crítico de ruptura e novos gráficos.',
    ],
  },
  learnings: {
    eyebrow: 'O que aprendi',
    title: 'Aprendizados',
    items: [
      { title: 'Hexagonal na prática', text: 'Separar camadas é fácil no diagrama; manter a separação com prazo é outra coisa. Com a regra no build, o CI lembra por mim.' },
      { title: 'Integrar por contrato', text: 'Tratar o Motor como serviço, e não como biblioteca, me fez pensar em erros, tempo limite e versões desde o primeiro dia.' },
      { title: 'Offline de verdade', text: 'Funcionar sem rede muda a chave das tabelas, a forma de autenticar e o que fazer quando dois aparelhos alteram o mesmo dado.' },
      { title: 'Normas em código', text: 'Decidir o que é fixo e o que cada barragem configura, e mostrar premissas e fonte para que um engenheiro possa conferir.' },
      { title: 'Auditoria e LGPD', text: 'Registrar tudo e coletar pouco: a auditoria guarda cada alteração, mas nunca a senha, e o sistema não pede o que não precisa.' },
    ],
  },
  cta: {
    title: 'Código privado, conversa aberta',
    text: 'O código não é público, mas posso mostrá-lo e explicar as decisões numa entrevista.',
    contact: 'Falar comigo',
  },
};

const en: DamiqContent = {
  eyebrow: 'Case study · 2026',
  status: 'In development',
  subtitle: 'Dam safety monitoring: field readings, engineering calculations and the Emergency Action Plan.',
  intro:
    'Three parts working together: a web Configuration Hub where dams, users and limits are registered; a Desktop app that works offline in the field, imports readings and shows alerts; and a Python Calculation Engine that validates readings and runs 32 engineering calculations.',
  shotLabel: 'Overview',
  shotAlt:
    'DAMIQ Desktop overview (interface in Portuguese): demo dam at Emergency Action Plan level 2, with piezometer PZ-01 in alert and its pressure series crossing the 215 kPa limit',
  facts: [
    { label: 'Status', value: 'In development' },
    { label: 'Period', value: 'Sep 2026 – present' },
    { label: 'Role', value: 'Solo project' },
    { label: 'Parts', value: 'Hub · Desktop · Engine' },
  ],
  numbersLabel: 'Numbers',
  numbers: [
    { value: '223', label: 'Java classes (Desktop)' },
    { value: '70', label: 'Test classes (Desktop)' },
    { value: '330', label: 'Desktop tests' },
    { value: '349', label: 'Engine tests' },
    { value: '32', label: 'Engineering calculations' },
    { value: '12', label: 'Engineering modules' },
    { value: '<1 s', label: '500 readings (requirement: 30 s)' },
    { value: '10', label: 'Database migrations' },
  ],
  problem: {
    eyebrow: 'The problem',
    title: 'Why monitor dams',
    paragraphs: [
      'A dam is watched by instruments spread across its embankment: piezometers measure water pressure inside the soil, staff gauges measure the reservoir level, flow meters track water seeping through the structure and survey markers show whether anything is moving. An unexpected reading, or a trend that only appears when comparing weeks of data, can be the first sign of a serious problem. Brazil’s National Dam Safety Policy (Federal Law 12,334/2010) requires this monitoring and an Emergency Action Plan (EAP) stating who to warn, in what order, at each risk level.',
      'In practice, many readings still live in scattered spreadsheets, and the interpretation depends on who is looking. DAMIQ organizes this cycle: it receives the readings, checks that they make sense, applies each dam’s criteria, raises alerts that never get lost and, when needed, manages the emergency response under the EAP, recording every step. All of it works in the field, with no internet connection.',
    ],
  },
  architecture: {
    eyebrow: 'Architecture',
    title: 'Three parts, one system',
    note: 'Dashed line: coming next',
    diagramLabel: 'DAMIQ architecture diagram',
    central: { label: '[01] Hub', title: 'Configuration', db: 'PostgreSQL · central database' },
    desktop: {
      label: '[02] Desktop',
      title: 'Field app',
      items: ['Imports readings', 'Alerts and notifications', 'EAP emergencies', 'Audit log'],
      db: 'SQLite · one per device',
    },
    motor: {
      label: '[03] Engine',
      title: 'Calculation',
      items: ['Validates readings', '12 modules · 32 calculations', 'EAP level', 'Charts'],
      db: 'External process · JSON 1.0',
    },
    links: { registry: 'registry and limits', sync: 'sync', readings: 'readings', results: 'results and alerts' },
    flowLabel: 'Flow',
    flow: [
      { route: 'Hub → Desktop', text: 'Each device receives only its own dams, with users, EAP contacts and limits.' },
      { route: 'Desktop → Engine', text: 'Imported readings, with the current configuration and recent history.' },
      { route: 'Engine → Desktop', text: 'Results, rejections, gaps and alerts, saved in a single transaction.' },
      { route: 'Desktop → Hub', text: 'Coming next: field data is uploaded to PostgreSQL whenever there is a connection.', next: true },
    ],
  },
  parts: {
    eyebrow: 'The parts',
    title: 'What each one does',
    archLabel: 'Architecture',
    noteLabel: 'Interface status',
    items: [
      {
        name: 'Configuration Hub',
        status: 'In development',
        live: false,
        summary:
          'The administration side: where dams and the people who work on them are registered, and where each dam’s definition of an abnormal reading is set.',
        stack: ['Spring Boot', 'React', 'PostgreSQL'],
        points: [
          { title: 'Dam registry', text: 'Required fields plus a catalog of custom fields, organized in groups per dam.' },
          { title: 'Users and permissions', text: 'Three roles with permissions adjustable per user, and EAP contacts listed in call order.' },
          { title: 'Device registry', text: 'Each Desktop receives only its own dams; a lost device can be deactivated.' },
        ],
        architecture:
          'The dam and user registry contracts consumed by the Desktop are already defined, documented and tested on the Desktop side. The API and the web interface are in early development.',
      },
      {
        name: 'DAMIQ Desktop',
        status: 'Working',
        live: true,
        summary: 'The day-to-day app, used at the dam’s office or in the field, with no internet required.',
        stack: ['Java 21', 'JavaFX 21', 'Spring Context', 'SQLite', 'Flyway', 'JUnit 5'],
        points: [
          { title: 'Importing readings', text: 'CSV and Excel files with flexible column headers; each invalid row is reported with its line number and the reason, and re-importing never duplicates data.' },
          { title: 'Alerts that never get lost', text: 'One open notification per problem, escalating if things get worse and closing only when someone acknowledges it.' },
          { title: 'EAP emergencies', text: 'Declare an emergency, change its level and close it; issue the plan’s forms and log every contact notified, cumulatively by level.' },
          { title: 'Access and audit', text: 'On-device login, lockout after 5 failed attempts and every change logged with before and after values.' },
        ],
        architecture:
          'DDD + hexagonal across 5 Gradle modules (pure-Java domain, application, infrastructure, interface and bootstrap). Spring Context without Spring Boot, plain JDBC without JPA. Screens follow FXML + controller + screen model, testable without opening a window.',
        note: 'The login screens and the Overview are done. The rules for notifications, emergency, calculations and audit are built and tested; their screens are the next deliveries.',
      },
      {
        name: 'Calculation Engine',
        status: 'Version 1.0.2',
        live: true,
        summary: 'A command-line program that takes JSON and returns JSON. It knows nothing about databases or screens: only engineering.',
        stack: ['Python 3.13', 'Matplotlib', 'pytest', 'JSON Schema'],
        points: [
          { title: '12 modules, 32 calculations', text: 'Hydrostatics, seepage, slope stability (Fellenius and Bishop), hydrology, classification under the national dam safety policy and EAP level.' },
          { title: 'Explainable results', text: 'Value, unit, status (OK, warning, alert, critical), the limit used, assumptions and the technical source of each calculation.' },
          { title: 'Statistical monitoring', text: 'Per-instrument limits, rate of change, anomalies via robust z-score (median and MAD) and stuck-instrument detection.' },
        ],
        architecture:
          'A pure domain per engineering area, using SI units internally; the command line is the only adapter. The contract is validated by JSON Schema, with a PDF guide generated from the schema and a test that fails if it goes stale.',
      },
    ],
  },
  decisions: {
    eyebrow: 'Technical decisions',
    title: 'Choices and reasons',
    problemLabel: 'Problem',
    decisionLabel: 'Decision',
    whyLabel: 'Why',
    items: [
      {
        tag: 'Integration',
        title: 'The engine runs as an external process behind a versioned JSON contract',
        problem: 'Engineering is more natural in Python; the field app, in Java.',
        decision: 'The Desktop calls the engine as a separate process, with a timeout and defined exit codes. The contract has its own version.',
        why: 'Neither side is tied to the other’s language or release cycle. Integration tests run against the real engine, and in CI its absence fails the build.',
      },
      {
        tag: 'Architecture',
        title: 'Architecture enforced by the build',
        problem: 'Dependency rules that are only documented erode slowly, without anyone noticing.',
        decision: 'A Gradle task fails the build if a module depends on one it shouldn’t; the domain can’t even depend on libraries.',
        why: 'Hexagonal architecture stops being an intention and becomes a rule CI enforces.',
      },
      {
        tag: 'Audit',
        title: 'Audit log written by database triggers',
        problem: 'If every use case has to remember to log, some code path will slip through.',
        decision: 'SQLite triggers record every update and deletion, with before and after values of the changed fields. Passwords are never stored.',
        why: 'Logging happens at the lowest level, where no code can bypass it, and the audit log can’t be altered.',
      },
      {
        tag: 'Offline',
        title: 'SQLite on each device, PostgreSQL at the hub',
        problem: 'Dams sit in places without reliable connectivity, and field work can’t stop because of it.',
        decision: 'Each device has a full local database; even passwords are checked locally. Sync will use UUIDs in every table.',
        why: 'Field work never depends on the network, and one reading per instrument and timestamp makes retries to the server safe.',
      },
      {
        tag: 'Privacy',
        title: 'Privacy by design',
        problem: 'A field device can be lost with personal data on it, and Brazil’s data protection law (LGPD) applies.',
        decision: 'The CPF (Brazil’s national ID number) is not collected, and each device receives only its own dams, with their users and contacts.',
        why: 'Less data collected and less data exposed if something goes wrong.',
      },
    ],
  },
  state: {
    eyebrow: 'Current status',
    title: 'Where it is and where it’s going',
    todayLabel: '● Working today',
    nextLabel: '○ Coming next',
    today: [
      'Desktop and engine integrated: import, processing, alerts, calculations, EAP emergency, access control and audit.',
      'Login, password change and Overview screens, including importing readings from the dashboard.',
      'Engine 1.0.2 released, with JSON contract 1.0 and an integration guide for the hub.',
    ],
    next: [
      'Notifications, EAP emergency, calculations and audit screens, with real-time alerts.',
      'Hub API and web interface, and Desktop sync with PostgreSQL.',
      'PDF reports, data export and backup.',
      'In the engine: automatic search for the critical slip circle and new charts.',
    ],
  },
  learnings: {
    eyebrow: 'What I learned',
    title: 'Learnings',
    items: [
      { title: 'Hexagonal in practice', text: 'Separating layers is easy on a diagram; keeping them separate under deadlines is another story. With the rule in the build, CI remembers for me.' },
      { title: 'Integrating by contract', text: 'Treating the engine as a service, not a library, made me think about errors, timeouts and versions from day one.' },
      { title: 'Truly offline', text: 'Working without a network changes table keys, how you authenticate and what happens when two devices change the same data.' },
      { title: 'Engineering standards in code', text: 'Deciding what is fixed and what each dam configures, and showing assumptions and sources so an engineer can check them.' },
      { title: 'Audit and privacy', text: 'Log everything, collect little: the audit log keeps every change but never the password, and the system doesn’t ask for what it doesn’t need.' },
    ],
  },
  cta: {
    title: 'Private code, open conversation',
    text: 'The code isn’t public, but I’m happy to walk through it and explain the decisions in an interview.',
    contact: 'Get in touch',
  },
};

export const damiqContent: Record<Lang, DamiqContent> = { pt, en };

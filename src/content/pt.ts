import { contact, stacks } from '../lib/data'

type Experience = {
  period: string
  company: string
  role: string
  description: string
  highlights: { title: string; description: string }[]
  stack: string[]
  current?: boolean
}

type PipelineStep = { role: string; model?: string; task: string }

const experiences: Experience[] = [
  {
    period: 'Dez 2025 — atual',
    company: 'LEVTY',
    role: 'Engenheiro de Software',
    description:
      'Consultoria de implementação da plataforma SYDLE ONE. Trabalho na digitalização de processos jurídicos, fiscais e comerciais.',
    highlights: [
      {
        title: 'De cerca de 28 para cerca de 40 pontos por sprint.',
        description:
          'Implementei agentes de IA (Claude Code e Cursor) como prática padrão em um time de 20 a 25 pessoas, para escrever e revisar código, gerar testes e fazer o code review inicial automatizado.',
      },
      {
        title: 'Triagem de notas fiscais automatizada.',
        description:
          'Construí e coloquei em produção um agente de IA que identifica o projeto e o centro de custo e faz a importação em integração com a SEFAZ/SEFIN. Antes, a triagem era manual.',
      },
      {
        title: 'Estimativas de ISSQN sobre mais de 1 milhão de registros.',
        description:
          'Projetei uma camada stateless em tempo de consulta, com Elasticsearch como datastore de leitura, que cruza dados municipais e do Banco Central para estimar em tempo real a recuperação do imposto.',
      },
      {
        title: 'Processos jurídicos e comerciais rastreáveis.',
        description:
          'Modelei em BPMN e reestruturei na SYDLE ONE fluxos que eram manuais, com middlewares e scripts de automação em JavaScript. Também integrei pagamentos com o Itaú via SFTP.',
      },
    ],
    stack: stacks.levty,
    current: true,
  },
  {
    period: 'Mai 2024 — Dez 2025',
    company: 'Vetta Tecnologia S.A. (SMSGroup)',
    role: 'Estagiário de Engenharia de Software',
    description:
      'Viridis Dynamics e Viridis Dispatch, produtos de simulação que otimizam custo e produção em plantas industriais, com foco em sustentabilidade.',
    highlights: [
      {
        title: 'Mais de 1 segundo a menos por requisição.',
        description:
          'Na principal tela de monitoramento, usada por 100% da base de clientes, substituí o polling a cada 5 segundos por comunicação em tempo real com WebSocket e Kafka.',
      },
      {
        title: 'Cobertura de testes de 35% para mais de 80%.',
        description: 'Resultado alcançado junto ao time, escrevendo testes unitários e de integração de forma contínua.',
      },
      {
        title: 'Componentes usados em vários produtos.',
        description:
          'Construí componentes modulares em React e TypeScript para a biblioteca interna da empresa e desenvolvi a validação visual de modelos com React Flow.',
      },
      {
        title: 'Manutenção e correção em produção.',
        description:
          'Mantive APIs, telas e integrações, incluindo código legado, e corrigi bugs com apoio de logs e consultas ao banco de dados.',
      },
    ],
    stack: stacks.vetta,
  },
  {
    period: 'Jul 2022 — Mai 2024',
    company: 'Amitran Mudanças',
    role: 'Desenvolvedor Fullstack',
    description: 'Meu primeiro trabalho na área, desenvolvendo software para a operação de uma empresa de mudanças.',
    highlights: [
      {
        title: '15% mais reutilização de rotas.',
        description:
          'Desenvolvi de ponta a ponta um sistema de monitoramento de rotas, com APIs REST em Java, Spring Boot e MySQL e interface em React. O resultado foi a redução de custos e de viagens ociosas.',
      },
      {
        title: 'Do papel e das planilhas para o sistema.',
        description:
          'Levantei as necessidades com logística, comercial e financeiro, digitalizei os processos e integrei o sistema ao rastreador dos caminhões, reduzindo as tarefas manuais da operação.',
      },
    ],
    stack: stacks.amitran,
  },
]

const aiTools = [
  'Agentes de IA', 'LangChain', 'LangGraph', 'RAG', 'Claude Code', 'Cursor', 'Gemini', 'APIs de LLMs',
  'Engenharia de Prompt', 'Spec-Driven Development', 'Testes e documentação com IA',
]

const pipelineSteps: PipelineStep[] = [
  { role: 'Analista', model: 'Gemini Flash', task: 'Enriquece o pedido com o contexto atual do sistema.' },
  { role: 'Product Owner', model: 'Claude Haiku', task: 'Transforma o brief em user stories.' },
  { role: 'Arquiteto', model: 'Claude Sonnet', task: 'Define a arquitetura do módulo a partir do que já existe.' },
  { role: 'Desenvolvedor', model: 'Claude Opus', task: 'Implementa o módulo e corrige o que o QA reprovar.' },
  { role: 'QA', task: 'Escreve e roda testes. O ciclo só termina quando todos passam.' },
  { role: 'Validação final', model: 'Claude Sonnet', task: 'O PO testa o resultado no navegador com Playwright.' },
]

export const pt = {
  meta: {
    title: 'Vitor Rebula Nogueira — Engenheiro de Software',
    description:
      'Engenheiro de Software Full Stack em Belo Horizonte. APIs, integrações e interfaces com Node.js, Java e React, e um agente de IA em produção.',
  },
  nav: {
    sections: {
      sobre: 'Sobre',
      trajetoria: 'Trajetória',
      ia: 'IA aplicada',
      skills: 'Stack',
      alem: 'Além do código',
      contato: 'Contato',
    },
    cta: 'Vamos conversar',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    education: 'PUC Minas · Eng. de Software · 2027/1',
    language: 'Idioma',
    useLight: 'Usar tema claro',
    useDark: 'Usar tema escuro',
  },
  hero: {
    badge: 'Disponível para novos desafios',
    portraitAlt: 'Retrato de Vitor Rebula Nogueira',
    intro: {
      before:
        'Engenheiro de software full stack. Desenvolvo APIs, integrações e interfaces com Node.js, Java e React, e coloquei em produção um ',
      strong: 'agente de IA',
      after: ' que faz a triagem de notas fiscais.',
    },
    viewExperience: 'Ver trajetória',
    getInTouch: 'Entrar em contato',
    stats: [
      { value: '3+', label: 'anos de experiência' },
      { value: '28→40', label: 'pontos por sprint, em média aproximada do time' },
      { value: '1M+', label: 'registros em estimativas em tempo real' },
    ],
    terminal: [
      { prompt: 'whoami', output: 'Vitor Rebula Nogueira' },
      { prompt: 'role --current', output: 'Engenheiro de Software @ LEVTY' },
      { prompt: 'stack --core', output: 'React · TypeScript · Node.js · Spring Boot' },
      { prompt: 'focus --ai', output: 'LangChain · LangGraph · RAG · Spec-Driven Dev' },
      { prompt: 'status', output: 'shipping · mentorando · faixa azul' },
    ],
    projects: {
      invoices: {
        title: 'Agente de notas fiscais',
        text: 'Identifica o projeto e o centro de custo e faz a importação com a SEFAZ/SEFIN. Antes, a triagem era manual.',
      },
      issqn: {
        title: 'Estimativas de ISSQN',
        text: 'Cruza dados municipais e do Banco Central em tempo real, sobre mais de 1 milhão de registros.',
      },
      realtime: {
        title: 'Monitoramento em tempo real',
        text: 'WebSocket e Kafka no lugar do polling: mais de 1 segundo a menos por requisição.',
      },
      routes: {
        title: 'Monitoramento de rotas',
        text: 'Sistema feito de ponta a ponta, com 15% mais reutilização de rotas e menos viagens ociosas.',
      },
    },
    bookLabels: {
      open: 'Abrir projeto',
      close: 'Fechar e ver o próximo projeto',
      link: 'Ver os projetos na trajetória',
    },
  },
  about: {
    title: 'Do backend ao frontend, perto de quem usa.',
    paragraphs: [
      'Comecei a trabalhar com desenvolvimento em 2022. De lá para cá, passei por logística, simulação industrial e processos jurídicos e fiscais. Trabalho com APIs REST, integrações, mensageria e interfaces web, e gosto de entender o problema com quem vai usar o sistema.',
      'Estudo Engenharia de Software na PUC Minas desde 2023, com conclusão prevista para 2027/1. Moro em Belo Horizonte e estou aberto a trabalho remoto, híbrido ou presencial.',
    ],
    values: [
      {
        title: 'Qualidade técnica',
        description: 'Código testado e revisado, com atenção aos detalhes e à visão do cliente.',
      },
      {
        title: 'Autonomia',
        description: 'Do levantamento com as áreas de negócio até a solução em produção.',
      },
      {
        title: 'Aprendizado contínuo',
        description: 'Hackathons e projetos pessoais para testar tecnologias novas.',
      },
      {
        title: 'IA usada com responsabilidade',
        description: 'Uso IA todos os dias, com testes e revisão antes de o código ser integrado.',
      },
    ],
  },
  experience: {
    title: 'Da logística à IA aplicada.',
    description:
      'Três empresas, em logística, simulação industrial e processos jurídicos e fiscais. Em cada uma, o que fiz e o resultado.',
    current: 'Atual',
    items: experiences,
  },
  ai: {
    title: 'IA no dia a dia e em produção.',
    description:
      'Uso IA todos os dias para desenvolver, principalmente o Claude Code, e construo sistemas com agentes e modelos de linguagem.',
    pillars: [
      {
        title: 'Agentes como prática de equipe',
        description:
          'Implementei Claude Code e Cursor como prática padrão em um time de 20 a 25 pessoas na LEVTY. A velocity média passou de cerca de 28 para cerca de 40 pontos por sprint.',
      },
      {
        title: 'Agente de notas fiscais em produção',
        description:
          'Dois agentes orquestrados com LangGraph e Gemini Flash, conectados à base de dados e integrados à SEFAZ/SEFIN.',
      },
      {
        title: 'Revisão de código assistida',
        description: 'A IA faz o code review inicial automatizado, como uma camada extra antes do merge.',
      },
      {
        title: 'RAG no chat deste site',
        description:
          'Responde sobre a minha carreira com Gemini Flash e RAG, com escopo restrito, limite de uso e proteções contra prompt injection.',
      },
      {
        title: 'Spec-Driven Development',
        description: 'O pedido vira user stories, depois arquitetura e só então código. As especificações guiam o time e os agentes.',
      },
    ],
    pipelineTitle: 'Pipeline multiagente de desenvolvimento',
    pipelineDescription:
      'Recebe um brief e acrescenta um módulo a um sistema existente. Cada agente tem o papel de alguém de um time de produto e engenharia, com modelos escolhidos pelo custo-benefício de cada etapa.',
    pipelineSteps,
    toolsLabel: 'Ferramentas',
    tools: aiTools,
  },
  skills: {
    title: 'Ferramentas para construir do zero à produção.',
    groups: [
      {
        label: 'Frontend',
        items: [
          'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Styled Components', 'Redux',
          'Context API', 'React Flow', 'react-i18next', 'Interfaces responsivas', 'E-commerce',
        ],
      },
      {
        label: 'Backend & APIs',
        items: [
          'Node.js', 'NestJS', 'Java', 'Spring Boot', 'Python', 'APIs REST', 'Integração de APIs',
          'Autenticação JWT', 'Programação assíncrona',
        ],
      },
      {
        label: 'Mensageria & Arquitetura',
        items: [
          'Kafka', 'RabbitMQ', 'WebSocket', 'Arquitetura orientada a eventos', 'Microsserviços', 'Clean Code',
          'SOLID', 'Design Patterns',
        ],
      },
      {
        label: 'Bancos de dados',
        items: ['PostgreSQL', 'MySQL', 'SQL', 'MongoDB', 'Elasticsearch', 'Prisma'],
      },
      {
        label: 'Infra & Qualidade',
        items: [
          'Docker', 'Git', 'Git Flow', 'CI/CD', 'AWS (básico)', 'Jest', 'React Testing Library', 'Code review',
          'Scrum/Kanban',
        ],
      },
      {
        label: 'IA aplicada',
        items: aiTools,
      },
      {
        label: 'Plataformas',
        items: ['SYDLE ONE', 'BPMN'],
      },
    ],
  },
  beyond: {
    title: 'Curiosidade, ensino e faixa azul.',
    description:
      'Gosto de ensinar no trabalho e no tatame. Também participo de hackathons e desenvolvo projetos pessoais.',
    photoAlt: 'Foto de hackathon',
    items: [
      {
        title: 'Hackathons & projetos pessoais',
        description:
          'Participo de hackathons e desenvolvo projetos pessoais para explorar tecnologias novas fora do trabalho.',
      },
      {
        title: 'Mentoria',
        description:
          'Ajudo estagiários e desenvolvedores em início de carreira, compartilhando conhecimento e apoiando nos problemas mais difíceis.',
      },
      {
        title: 'Jiu-jitsu — faixa azul',
        description:
          'Treino e ajudo a ensinar iniciantes, para que evoluam e ganhem confiança.',
      },
      {
        title: 'Inglês fluente (C1)',
        description:
          'Já trabalhei em times 100% em inglês, tanto em conversas técnicas quanto na documentação.',
      },
    ],
  },
  contact: {
    title: 'Vamos construir algo juntos.',
    description:
      'Busco oportunidades como desenvolvedor full stack, backend, frontend ou em IA aplicada. Moro em Belo Horizonte e avalio propostas em outras cidades.',
    resumes: [
      { label: 'Currículo', href: contact.resumePt },
      { label: 'Resume (EN)', href: contact.resumeEn },
    ],
    footer: 'Belo Horizonte, MG · Engenharia de Software',
  },
  chat: {
    dialog: 'Chat com o assistente do Vitor',
    eyebrow: 'Pergunte à IA',
    title: 'Assistente sobre o Vitor',
    open: 'Abrir chat com a IA',
    close: 'Fechar chat',
    greeting:
      'Oi! Sou uma IA que responde dúvidas sobre o Vitor: experiências, stack, formação e projetos. O que você quer saber?',
    suggestions: [
      'Qual é a experiência atual do Vitor?',
      'Quais tecnologias ele domina?',
      'Como ele usa IA no trabalho?',
    ],
    placeholder: 'Pergunte sobre o Vitor...',
    inputLabel: 'Sua pergunta',
    send: 'Enviar pergunta',
    typing: 'Digitando',
    disclaimer: 'Resposta gerada por IA · pode conter erros',
    pausedTitle: 'IA em pausa',
    pausedText:
      'Este chat foi criado com o pacote gratuito do Gemini e uma base de conhecimento com dados do Vitor. Os tokens gratuitos acabaram por agora, ou o serviço está sobrecarregado. Tente novamente mais tarde.',
    pausedContact: 'Enquanto isso, fale direto com ele:',
    email: 'E-mail',
    errors: {
      rate_limited: 'Muitas perguntas em pouco tempo. Tente novamente em instantes.',
      error: 'Não consegui responder agora. Tente novamente em instantes.',
    },
  },
}

/** O inglês segue este formato: se faltar um texto em en.ts, o TypeScript acusa. */
export type Content = typeof pt

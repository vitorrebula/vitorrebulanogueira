export type Highlight = {
  title: string
  description: string
}

export type Experience = {
  period: string
  years: string
  company: string
  role: string
  description: string
  highlights: Highlight[]
  stack: string[]
  current?: boolean
}

export const experiences: Experience[] = [
  {
    period: 'Dez 2025 — atual',
    years: '0–1',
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
    stack: ['SYDLE ONE', 'JavaScript', 'Elasticsearch', 'LangGraph', 'Gemini Flash', 'BPMN', 'SFTP'],
    current: true,
  },
  {
    period: 'Mai 2024 — Dez 2025',
    years: '1,7',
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
    stack: ['React', 'TypeScript', 'Node.js', 'Kafka', 'WebSocket', 'PostgreSQL', 'RTL', 'Jest'],
  },
  {
    period: 'Jul 2022 — Mai 2024',
    years: '1,10',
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
    stack: ['React', 'Styled Components', 'Java', 'Spring Boot', 'Docker', 'MySQL'],
  },
]

export type SkillGroup = {
  label: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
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
    items: [
      'Agentes de IA', 'LangChain', 'LangGraph', 'RAG', 'Claude Code', 'Cursor', 'Gemini', 'APIs de LLMs',
      'Engenharia de Prompt', 'Spec-Driven Development', 'Testes e documentação com IA',
    ],
  },
  {
    label: 'Plataformas',
    items: ['SYDLE ONE', 'BPMN'],
  },
]

export const aiPillars = [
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
]

export const pipelineSteps = [
  { role: 'Analista', model: 'Gemini Flash', task: 'Enriquece o pedido com o contexto atual do sistema.' },
  { role: 'Product Owner', model: 'Claude Haiku', task: 'Transforma o brief em user stories.' },
  { role: 'Arquiteto', model: 'Claude Sonnet', task: 'Define a arquitetura do módulo a partir do que já existe.' },
  { role: 'Desenvolvedor', model: 'Claude Opus', task: 'Implementa o módulo e corrige o que o QA reprovar.' },
  { role: 'QA', task: 'Escreve e roda testes. O ciclo só termina quando todos passam.' },
  { role: 'Validação final', model: 'Claude Sonnet', task: 'O PO testa o resultado no navegador com Playwright.' },
]

export const beyondCode = [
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
]

export const hackathonPhotos = [
  '/hackathon-team.jpg',
  '/hackathon-pitch.jpg',
  '/hackathon-demo.jpg',
  '/hackathon-panel.jpg',
  '/hackathon-audience.jpg',
]

export const contact = {
  email: 'devrebula@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vitor-rebula-nogueira-b80465260/',
  github: 'https://github.com/vitorrebula',
  location: 'Belo Horizonte, MG',
  resumePt: '/curriculo-vitor-rebula.pdf',
  resumeEn: '/resume-vitor-rebula-en.pdf',
}

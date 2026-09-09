export const LANGUAGES = ["en", "pt"] as const;

export type Language = (typeof LANGUAGES)[number];

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    team: "Team",
  },
  common: {
    learnMore: "Learn more",
    toggleLanguage: "Toggle language",
  },
  topics: {
    ai: "Artificial Intelligence",
    ml: "Machine Learning",
    ds: "Data Science",
  },
  home: {
    title: ["Tech AI League", "from UFPB"],
    hero: {
      eyebrow: "Technology and Artificial Intelligence League",
      meta: "SINCE 2020 · JOÃO PESSOA — PB",
      ctaProjects: "See the projects",
      ctaHead: "Read HEAD",
    },
    description:
      "Community of students and professionals dedicated to the development of Artificial Intelligence.",
    aboutTail: {
      eyebrow: "WHO WE ARE",
      title: "About TAIL",
      description:
        "We are the Technology and Artificial Intelligence League (TAIL), a non-profit organization directed by students. Our journey started in 2020, during the pandemics. We are located at João Pessoa - Paraíba, Brazil, linked to the Artificial Intelligence Applications laboratory, ARIA - UFPB.",
    },
    excellence: {
      eyebrow: "ACHIEVEMENTS",
      title: "Excellence in Student Achievement",
      description:
        "Our members consistently excel in hackathons and competitions across the country. They regularly publish research papers and present at prestigious conferences. Among our community are eight Fellows honored by Fundação Estudar, one of Brazil's most selective scholarship programs. We take great pride in our students' outstanding accomplishments.",
    },
    areas: {
      eyebrow: "RESEARCH AREAS",
      title: "What the league works on.",
      meta: "{count} PROJECTS CATALOGUED · 2023—2026",
      items: [
        {
          tag: "CV",
          count: 8,
          name: "Computer Vision",
          note: "Detection, tracking and image analysis in health, sport and the city.",
        },
        {
          tag: "NLP",
          count: 7,
          name: "Natural Language",
          note: "Classification, summarization and analysis of text and speech.",
        },
        {
          tag: "EDU",
          count: 8,
          name: "Education",
          note: "Python tracks, math for ML and paper reading.",
        },
        {
          tag: "APP",
          count: 5,
          name: "Applications",
          note: "Products and platforms built on top of the league's models.",
        },
        {
          tag: "RL",
          count: 4,
          name: "Reinforcement Learning",
          note: "Agents in simulated environments, pathfinding and optimization.",
        },
        {
          tag: "DATA",
          count: 3,
          name: "Data Science",
          note: "ETL, exploratory analysis and visualization of public datasets.",
        },
        {
          tag: "MUSIC",
          count: 3,
          name: "Music and Audio",
          note: "Chord detection, harmony and voice separation.",
        },
        {
          tag: "ORG",
          count: 1,
          name: "Organization",
          note: "Communication, internal processes and the league's presence.",
        },
      ],
    },
    links: {
      eyebrow: "TIES",
      title: "Where TAIL is.",
      items: [
        {
          tag: "LABORATORY",
          title: "ARIA — UFPB",
          note: "Artificial Intelligence Applications laboratory, which the league is linked to.",
        },
        {
          tag: "HOME",
          title: "Centro de Informática",
          note: "League at CI - UFPB. AI League in Paraíba. AI League in Northeast.",
        },
        {
          tag: "RECOGNITION",
          title: "Fundação Estudar",
          note: "Eight members honored as Fellows by one of Brazil's most selective scholarship programs.",
        },
      ],
    },
    factsTopics: [
      "TAIL is open to the general public, of all courses.",
      "We strongly encourage and develop research and innovation in technology.",
      "Artificial Intelligence is present in many areas of knowledge.",
    ],
  },
  stats: {
    achievements: [
      "League at CI - UFPB",
      "AI League in Paraíba",
      "AI League in Northeast",
    ],
    metrics: [
      "Historic Enrollments",
      "Community Members",
      "Projects",
    ],
  },
  fellows: {
    title: "Estudar Fellows",
  },
  footer: {
    brand: "TAIL — Technology and Artificial Intelligence League",
    tagline: "Research group at UFPB, João Pessoa — PB.",
    site: "Site",
    contact: "Contact",
    admin: "Admin sign-in",
    rights: "All rights reserved.",
  },
  team: {
    eyebrow: "THE LEAGUE",
    meta: "{teachers} PROFESSORS · {founders} FOUNDERS · {cycles} CYCLES",
    title: "Our team",
    description:
      "Meet our team of doctors, masters and students. We are made up of an eclectic group — from advising professors to whoever joined the league this cycle.",
    professors: "Professors",
    founders: "Founders",
    cycleEyebrow: "Cycle",
    cycleTitle: "Who runs the league.",
    presidence: "Presidence",
    directors: "Board",
  },
  projects: {
    eyebrow: "WHAT THE LEAGUE BUILT",
    meta: "{count} PROJECTS · {areas} AREAS · 2023—2024",
    intro:
      "Computer vision, natural language, data, audio and reinforcement learning — built by league members in semester-long work cycles.",
    all: "All",
    allTitle: "All Projects",
    allDescription:
      "Explore our complete collection of {count} projects",
    search: "Search projects by name or description...",
    filters: "Filters",
    sortName: "Name",
    sortType: "Type",
    sortDate: "Date",
    countOne: "project",
    countOther: "projects",
    projectType: "Project Type",
    allTypes: "All types",
    status: "Status",
    allStatuses: "All statuses",
    completed: "Completed",
    inProgress: "In Progress",
    clearFilters: "Clear filters",
    clearAllFilters: "Clear all filters",
    empty: "No projects found with the applied filters.",
    viewProject: "View project",
  },
  notFound: "Page not found!",
};

const pt: typeof en = {
  nav: {
    home: "Início",
    projects: "Projetos",
    team: "Time",
  },
  common: {
    learnMore: "Saiba mais",
    toggleLanguage: "Alternar idioma",
  },
  topics: {
    ai: "Inteligência Artificial",
    ml: "Aprendizado de Máquina",
    ds: "Ciência de Dados",
  },
  home: {
    title: ["Tech AI League", "da UFPB"],
    hero: {
      eyebrow: "Liga de Tecnologia e Inteligência Artificial",
      meta: "DESDE 2020 · JOÃO PESSOA — PB",
      ctaProjects: "Ver os projetos",
      ctaHead: "Ler o HEAD",
    },
    description:
      "Comunidade de estudantes e profissionais dedicada ao desenvolvimento de Inteligência Artificial.",
    aboutTail: {
      eyebrow: "QUEM SOMOS",
      title: "Sobre a TAIL",
      description:
        "Somos a Liga de Tecnologia e Inteligência Artificial (TAIL), uma organização sem fins lucrativos dirigida por estudantes. Nossa jornada começou em 2020, durante a pandemia. Estamos em João Pessoa - Paraíba, Brasil, vinculados ao laboratório de Aplicações de Inteligência Artificial, ARIA - UFPB.",
    },
    excellence: {
      eyebrow: "CONQUISTAS",
      title: "Excelência nas Conquistas dos Estudantes",
      description:
        "Nossos membros se destacam consistentemente em hackathons e competições por todo o país. Publicam artigos de pesquisa com regularidade e apresentam trabalhos em conferências de prestígio. Entre os nossos estão oito Fellows reconhecidos pela Fundação Estudar, um dos programas de bolsas mais seletivos do Brasil. Temos muito orgulho das conquistas dos nossos estudantes.",
    },
    areas: {
      eyebrow: "ÁREAS DE PESQUISA",
      title: "No que a liga trabalha.",
      meta: "{count} PROJETOS CATALOGADOS · 2023—2026",
      items: [
        {
          tag: "CV",
          count: 8,
          name: "Visão Computacional",
          note: "Detecção, rastreamento e análise de imagem em saúde, esporte e cidade.",
        },
        {
          tag: "NLP",
          count: 7,
          name: "Linguagem Natural",
          note: "Classificação, sumarização e análise de texto e discurso.",
        },
        {
          tag: "EDU",
          count: 8,
          name: "Formação",
          note: "Trilhas de Python, matemática para ML e leitura de artigos.",
        },
        {
          tag: "APP",
          count: 5,
          name: "Aplicações",
          note: "Produtos e plataformas construídos em cima dos modelos da liga.",
        },
        {
          tag: "RL",
          count: 4,
          name: "Aprendizado por Reforço",
          note: "Agentes em ambientes simulados, pathfinding e otimização.",
        },
        {
          tag: "DATA",
          count: 3,
          name: "Ciência de Dados",
          note: "ETL, análise exploratória e visualização de bases públicas.",
        },
        {
          tag: "MUSIC",
          count: 3,
          name: "Música e Áudio",
          note: "Detecção de acordes, harmonia e separação de vozes.",
        },
        {
          tag: "ORG",
          count: 1,
          name: "Organização",
          note: "Comunicação, processos internos e presença da liga.",
        },
      ],
    },
    links: {
      eyebrow: "VÍNCULOS",
      title: "Onde a TAIL está.",
      items: [
        {
          tag: "LABORATÓRIO",
          title: "ARIA — UFPB",
          note: "Laboratório de Aplicações de Inteligência Artificial, ao qual a liga é vinculada.",
        },
        {
          tag: "CASA",
          title: "Centro de Informática",
          note: "Liga do CI - UFPB. Liga de IA da Paraíba. Liga de IA do Nordeste.",
        },
        {
          tag: "RECONHECIMENTO",
          title: "Fundação Estudar",
          note: "Oito membros reconhecidos como Fellows por um dos programas de bolsas mais seletivos do Brasil.",
        },
      ],
    },
    factsTopics: [
      "A TAIL é aberta ao público em geral, de todos os cursos.",
      "Incentivamos e desenvolvemos fortemente a pesquisa e a inovação em tecnologia.",
      "A Inteligência Artificial está presente em muitas áreas do conhecimento.",
    ],
  },
  stats: {
    achievements: [
      "Liga do CI - UFPB",
      "Liga de IA da Paraíba",
      "Liga de IA do Nordeste",
    ],
    metrics: [
      "Inscrições Históricas",
      "Membros da Comunidade",
      "Projetos",
    ],
  },
  fellows: {
    title: "Fellows da Estudar",
  },
  footer: {
    brand: "TAIL — Liga de Tecnologia e Inteligência Artificial",
    tagline: "Grupo de pesquisa na UFPB, João Pessoa — PB.",
    site: "Site",
    contact: "Contato",
    admin: "Entrar como admin",
    rights: "Todos os direitos reservados.",
  },
  team: {
    eyebrow: "A LIGA",
    meta: "{teachers} PROFESSORES · {founders} FUNDADORES · {cycles} CICLOS",
    title: "Nosso time",
    description:
      "Conheça nosso time de doutores, mestres e estudantes. Somos formados por um grupo eclético — de professores orientadores a quem entrou na liga neste ciclo.",
    professors: "Professores",
    founders: "Fundadores",
    cycleEyebrow: "Ciclo",
    cycleTitle: "Quem conduz a liga.",
    presidence: "Presidência",
    directors: "Diretoria",
  },
  projects: {
    eyebrow: "O QUE A LIGA CONSTRUIU",
    meta: "{count} PROJETOS · {areas} ÁREAS · 2023—2024",
    intro:
      "Visão computacional, linguagem natural, dados, áudio e aprendizado por reforço — construídos por membros da liga em ciclos de trabalho semestrais.",
    all: "Todos",
    allTitle: "Todos os Projetos",
    allDescription:
      "Explore nossa coleção completa de {count} projetos",
    search: "Busque projetos por nome ou descrição...",
    filters: "Filtros",
    sortName: "Nome",
    sortType: "Tipo",
    sortDate: "Data",
    countOne: "projeto",
    countOther: "projetos",
    projectType: "Tipo de Projeto",
    allTypes: "Todos os tipos",
    status: "Status",
    allStatuses: "Todos os status",
    completed: "Concluído",
    inProgress: "Em Andamento",
    clearFilters: "Limpar filtros",
    clearAllFilters: "Limpar todos os filtros",
    empty: "Nenhum projeto encontrado com os filtros aplicados.",
    viewProject: "Ver projeto",
  },
  notFound: "Página não encontrada!",
};

export type Dictionary = typeof en;

export const dictionaries: Record<Language, Dictionary> = { en, pt };

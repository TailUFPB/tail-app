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
    title: ["Technology and", "Artificial Intelligence", "League from UFPB"],
    description:
      "Community of students and professionals dedicated to the development of Artificial Intelligence.",
    aboutTail: {
      title: "About TAIL",
      description:
        "We are the Technology and Artificial Intelligence League (TAIL), a non-profit organization directed by students. Our journey started in 2020, during the pandemics. We are located at João Pessoa - Paraíba, Brazil, linked to the Artificial Intelligence Applications laboratory, ARIA - UFPB.",
    },
    excellence: {
      title: "Excellence in Student Achievement",
      description:
        "Our members consistently excel in hackathons and competitions across the country. They regularly publish research papers and present at prestigious conferences. Among our community are eight Fellows honored by Fundação Estudar, one of Brazil's most selective scholarship programs. We take great pride in our students' outstanding accomplishments.",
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
    lastUpdated: "Last updated",
  },
  fellows: {
    title: "Estudar Fellows",
  },
  tailTalks: {
    eyebrow: "Community & Knowledge",
    title: "TAIL Talks",
    subtitle:
      "Special editions bringing industry leaders, engineers, and researchers to share real-world experiences in technology.",
    editionsBadge: "Editions",
    guestsBadge: "Invited Speakers",
    dragHint: "Drag to explore",
    viewOnInstagram: "View post on Instagram",
  },
  footer: {
    brand: "TAIL - Technology and Artificial Intelligence League",
    tagline: "Research group at UFPB, João Pessoa - PB.",
    site: "Site",
    contact: "Contact",
    admin: "Admin sign-in",
    rights: "All rights reserved.",
  },
  team: {
    title: "Meet our team of doctors, masters and students.",
    description: "We are made up of an eclectic group",
    professors: "Professors:",
    founders: "Founders:",
    presidence: "Presidence:",
    directors: "Directors:",
    selectCycle: "Select Cycle:",
    selectYear: "Select year",
  },
  projects: {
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
    title: ["Liga de Tecnologia e", "Inteligência Artificial", "da UFPB"],
    description:
      "Comunidade de estudantes e profissionais dedicada ao desenvolvimento de Inteligência Artificial.",
    aboutTail: {
      title: "Sobre a TAIL",
      description:
        "Somos a Liga de Tecnologia e Inteligência Artificial (TAIL), uma organização sem fins lucrativos dirigida por estudantes. Nossa jornada começou em 2020, durante a pandemia. Estamos em João Pessoa - Paraíba, Brasil, vinculados ao laboratório de Aplicações de Inteligência Artificial, ARIA - UFPB.",
    },
    excellence: {
      title: "Excelência nas Conquistas dos Estudantes",
      description:
        "Nossos membros se destacam consistentemente em hackathons e competições por todo o país. Publicam artigos de pesquisa com regularidade e apresentam trabalhos em conferências de prestígio. Entre os nossos estão oito Fellows reconhecidos pela Fundação Estudar, um dos programas de bolsas mais seletivos do Brasil. Temos muito orgulho das conquistas dos nossos estudantes.",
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
    lastUpdated: "Última atualização",
  },
  fellows: {
    title: "Fellows da Estudar",
  },
  tailTalks: {
    eyebrow: "Comunidade & Conhecimento",
    title: "TAIL Talks",
    subtitle:
      "Encontros especiais que conectam líderes da indústria, engenheiros e pesquisadores para compartilhar experiências reais em tecnologia.",
    editionsBadge: "Edições",
    guestsBadge: "Convidados",
    dragHint: "Arraste para explorar",
    viewOnInstagram: "Ver post no Instagram",
  },
  footer: {
    brand: "TAIL - Liga de Tecnologia e Inteligência Artificial",
    tagline: "Grupo de pesquisa na UFPB, João Pessoa - PB.",
    site: "Site",
    contact: "Contato",
    admin: "Entrar como admin",
    rights: "Todos os direitos reservados.",
  },
  team: {
    title: "Conheça nosso time de doutores, mestres e estudantes.",
    description: "Somos formados por um grupo eclético",
    professors: "Professores:",
    founders: "Fundadores:",
    presidence: "Presidência:",
    directors: "Diretores:",
    selectCycle: "Selecione o ciclo:",
    selectYear: "Selecione o ano",
  },
  projects: {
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

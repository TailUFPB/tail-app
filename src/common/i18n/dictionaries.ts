export const LANGUAGES = ["en", "pt"] as const;

export type Language = (typeof LANGUAGES)[number];

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    team: "Team",
    selection: "Selection process",
    apply: "Apply",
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
    metrics: ["Historic Enrollments", "Community Members", "Projects"],
  },
  fellows: {
    title: "Estudar Fellows",
  },
  footer: {
    brand: "TAIL - Technology and Artificial Intelligence League",
    tagline: "Research group at UFPB, João Pessoa - PB.",
    site: "TAIL",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  selection: {
    title: "Selection process",
    description:
      "TAIL opens applications twice a year. Four phases show us what you know, how you work with others, and what you want from the league.",
    status: {
      open: "Applications are open until {date}.",
      upcoming: "Applications open on {date}.",
      closed: "Applications are closed.",
      unannounced: "Dates for the next rotation haven't been announced yet.",
      nextRound:
        "We open twice a year. Follow our Instagram for the next dates.",
      underway:
        "The {label} rotation is under way. See the schedule below for the next phases.",
    },
    opens: "Opens",
    closes: "Closes",
    apply: "Apply now",
    applyOpensOn: "Opens {date}",
    applyClosed: "Applications closed",
    results: "Results",
    phasesTitle: "How it works",
    scheduleFor: "Dates for the {label} rotation, in João Pessoa time.",
    phaseDone: "Done",
    resultsOn: "Final results on {date}.",
    phases: [
      {
        name: "Initial screening",
        focus: "Application",
        text: "Apply through the form while applications are open. We review every application before moving on to the notebooks.",
      },
      {
        name: "Notebook phase",
        focus: "Technical knowledge",
        text: "You get Jupyter notebooks with questions on machine learning, data science, computer vision and more. They show us where you stand in technology and AI.",
      },
      {
        name: "Group phase",
        focus: "Teamwork",
        text: "We form random groups of five and give each one a random topic. Together you shape the idea for an MVP, so we can see how you work as a team, a skill everyone at TAIL needs.",
      },
      {
        name: "Interview",
        focus: "Goals",
        text: "We interview each candidate with questions drawn from what we saw in the first phases, to get to know you and what you want to get out of TAIL.",
      },
    ],
    archiveTitle: "Every rotation",
    archiveDescription:
      "Every phase 2 notebook we've used is public. Open a rotation to see its notebook on GitHub.",
    files: "{label} rotation",
    notebook: "Notebook",
    noFiles: "No files for this rotation.",
    faqTitle: "Frequently asked questions",
    faqDescription: "Everything you need to know before applying to TAIL.",
    faq: [
      {
        q: "Do I have to be a student at UFPB's Centro de Informática to apply?",
        a: "No. TAIL has members studying all over the world, and our meetings are always remote. Twice a year we get together in person for a meetup in João Pessoa, PB.",
      },
      {
        q: "Can I apply if I'm just starting college?",
        a: "Yes. Some people have joined TAIL before they even started college. We're looking for people who are ready to learn and want to make a real impact on AI research and development.",
      },
      {
        q: "Do I need to know AI already?",
        a: "No. The notebook phase shows us where you stand, not whether you're already an expert. Curiosity and willingness to learn matter more than what you know today.",
      },
      {
        q: "How can I prepare for the notebook phase?",
        a: "Every notebook we've used is public. Open any folder under \"Every rotation\" above and practice with it.",
      },
      {
        q: "When will I hear back?",
        a: "Each phase's dates are in the schedule above, and final results come out on the results date shown at the top of the page.",
      },
      {
        q: "Can I apply again if I'm not selected?",
        a: "Yes. You can apply again in any future rotation.",
      },
      {
        q: "How much time does TAIL take each week?",
        a: "Usually one meeting a week, though it depends on the directorate you join.",
      },
      {
        q: "What do members actually do?",
        a: "Each directorate researches the area it focuses on. Members build projects and do research together, and some of our work has recently been published at events.",
      },
      {
        q: "What do I gain from joining TAIL?",
        a: "A community of people who love making an impact and love teaching, and who are always ready to help you whenever you need it.",
      },
    ],
    moreQuestions: "Still have questions?",
    moreQuestionsText:
      "Can't find what you're looking for? Send us an email and we'll get back to you.",
    emailUs: "Email us",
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
    allDescription: "Explore our complete collection of {count} projects",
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
    selection: "Processo seletivo",
    apply: "Inscreva-se",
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
    metrics: ["Inscrições Históricas", "Membros da Comunidade", "Projetos"],
  },
  fellows: {
    title: "Fellows da Estudar",
  },
  footer: {
    brand: "TAIL - Liga de Tecnologia e Inteligência Artificial",
    tagline: "Grupo de pesquisa na UFPB, João Pessoa - PB.",
    site: "TAIL",
    contact: "Contato",
    rights: "Todos os direitos reservados.",
  },
  selection: {
    title: "Processo seletivo",
    description:
      "A TAIL abre inscrições duas vezes por ano. Quatro fases mostram o que você sabe, como trabalha em equipe e o que espera da liga.",
    status: {
      open: "Inscrições abertas até {date}.",
      upcoming: "Inscrições abrem em {date}.",
      closed: "Inscrições encerradas.",
      unannounced: "As datas da próxima rotação ainda não foram divulgadas.",
      nextRound:
        "Abrimos duas vezes por ano. Acompanhe nosso Instagram para as próximas datas.",
      underway:
        "A rotação {label} está em andamento. Veja o cronograma abaixo para as próximas fases.",
    },
    opens: "Abertura",
    closes: "Encerramento",
    apply: "Inscreva-se",
    applyOpensOn: "Abre em {date}",
    applyClosed: "Inscrições encerradas",
    results: "Resultado",
    phasesTitle: "Como funciona",
    scheduleFor: "Datas da rotação {label}, no horário de João Pessoa.",
    phaseDone: "Concluída",
    resultsOn: "Resultado final em {date}.",
    phases: [
      {
        name: "Triagem inicial",
        focus: "Inscrição",
        text: "Inscreva-se pelo formulário enquanto as inscrições estiverem abertas. Analisamos cada inscrição antes da fase dos notebooks.",
      },
      {
        name: "Fase dos notebooks",
        focus: "Conhecimento técnico",
        text: "Você recebe notebooks Jupyter com questões de aprendizado de máquina, ciência de dados, visão computacional e mais. Eles mostram onde você está em tecnologia e IA.",
      },
      {
        name: "Fase em grupo",
        focus: "Trabalho em equipe",
        text: "Formamos grupos aleatórios de cinco pessoas, cada um com um tema sorteado. Juntos, vocês desenvolvem a ideia de um MVP, e assim vemos como você trabalha em equipe, algo essencial para todos na TAIL.",
      },
      {
        name: "Entrevista",
        focus: "Objetivos",
        text: "Entrevistamos cada candidato com perguntas baseadas no que observamos nas fases anteriores, para conhecer você e o que quer levar da TAIL.",
      },
    ],
    archiveTitle: "Todas as rotações",
    archiveDescription:
      "Todos os notebooks da 2ª fase que usamos são públicos. Abra uma rotação para ver o notebook no GitHub.",
    files: "Rotação {label}",
    notebook: "Notebook",
    noFiles: "Sem arquivos para esta rotação.",
    faqTitle: "Perguntas frequentes",
    faqDescription: "Tudo o que você precisa saber antes de se inscrever na TAIL.",
    faq: [
      {
        q: "Preciso ser aluno do Centro de Informática da UFPB para me inscrever?",
        a: "Não. A TAIL tem membros estudando em vários lugares do mundo, e nossas reuniões são sempre remotas. Duas vezes por ano nos encontramos presencialmente em João Pessoa, PB.",
      },
      {
        q: "Posso me inscrever se estou começando a faculdade?",
        a: "Sim. Já tivemos pessoas que entraram na TAIL antes mesmo de entrar na faculdade. Buscamos pessoas prontas para aprender e causar alto impacto em pesquisa e desenvolvimento de IA.",
      },
      {
        q: "Preciso já saber IA?",
        a: "Não. A fase dos notebooks mostra onde você está, não se você já é especialista. Curiosidade e vontade de aprender importam mais do que o que você sabe hoje.",
      },
      {
        q: "Como posso me preparar para a fase dos notebooks?",
        a: "Todos os notebooks que usamos são públicos. Abra qualquer pasta em \"Todas as rotações\" acima e pratique com ela.",
      },
      {
        q: "Quando terei uma resposta?",
        a: "As datas de cada fase estão no cronograma acima, e o resultado final sai na data de resultado mostrada no topo da página.",
      },
      {
        q: "Posso me inscrever de novo se não for selecionado?",
        a: "Sim. Você pode se inscrever novamente em qualquer rotação futura.",
      },
      {
        q: "Quanto tempo a TAIL ocupa por semana?",
        a: "Normalmente uma reunião por semana, mas depende da diretoria da qual você faz parte.",
      },
      {
        q: "O que os membros fazem na prática?",
        a: "Cada diretoria pesquisa a área que propõe. Os membros desenvolvem projetos e pesquisas juntos, e alguns dos nossos trabalhos foram publicados recentemente em eventos.",
      },
      {
        q: "O que eu ganho entrando na TAIL?",
        a: "Uma comunidade de pessoas que amam causar impacto e ensinar, e que estão sempre prontas para ajudar quando você precisar.",
      },
    ],
    moreQuestions: "Ainda tem dúvidas?",
    moreQuestionsText:
      "Não encontrou o que procurava? Mande um e-mail e responderemos.",
    emailUs: "Enviar e-mail",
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
    allDescription: "Explore nossa coleção completa de {count} projetos",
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

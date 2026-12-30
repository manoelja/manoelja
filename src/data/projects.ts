export interface Project {
  id: number;
  title: Record<string, string>;
  category: Record<string, string>;
  description: Record<string, string>;
  problem: Record<string, string>;
  solution: Record<string, string>;
  result: Record<string, string>;
  tags: string[];
  githubUrl: string;
  caseStudyUrl?: string;
  image?: string;
  imageDark?: string;
  imageLight?: string;
  hasPngStep?: boolean;
  featured?: boolean;
  comingSoon?: boolean;
}

/** Texto em um idioma só (string) ou traduzido ({ pt, en, es }). */
export type LocalizedText = string | Record<string, string>;

/**
 * Formato simplificado de cadastro. Todos os campos de texto aceitam
 * uma string (usada em pt/en/es) ou um objeto por idioma.
 * Idiomas omitidos caem automaticamente para o português.
 */
export interface ProjectInput {
  id?: number;
  title: LocalizedText;
  category?: LocalizedText;
  description: LocalizedText;
  problem: LocalizedText;
  solution?: LocalizedText;
  result: LocalizedText;
  tags: string[];
  githubUrl: string;
  caseStudyUrl?: string;
  /** Deriva as imagens: /svg/{slug}.svg, /projetos/dark/{slug}-dark.webp e /projetos/light/{slug}-light.webp */
  slug?: string;
  image?: string;
  imageDark?: string;
  imageLight?: string;
  hasPngStep?: boolean;
  /** Aparece primeiro e na lista inicial (sem filtro). */
  featured?: boolean;
  comingSoon?: boolean;
}

const localize = (value: LocalizedText | undefined): Record<string, string> => {
  if (!value) return {};
  if (typeof value === 'string') return { pt: value, en: value, es: value };
  const pt = value.pt ?? Object.values(value)[0] ?? '';
  return { en: pt, es: pt, ...value, pt };
};

const normalizeProject = (input: ProjectInput, fallbackId: number): Project => {
  const { slug } = input;
  const image = input.image ?? (slug ? `/svg/${slug}.svg` : undefined);
  const imageDark = input.imageDark ?? (slug ? `/projetos/dark/${slug}-dark.webp` : undefined);
  const imageLight = input.imageLight ?? (slug ? `/projetos/light/${slug}-light.webp` : undefined);

  return {
    id: input.id ?? fallbackId,
    title: localize(input.title),
    category: localize(input.category ?? input.title),
    description: localize(input.description),
    problem: localize(input.problem),
    solution: localize(input.solution ?? input.description),
    result: localize(input.result),
    tags: input.tags,
    githubUrl: input.githubUrl,
    caseStudyUrl: input.caseStudyUrl,
    image,
    imageDark,
    imageLight,
    hasPngStep: input.hasPngStep ?? Boolean(imageDark || imageLight),
    featured: input.featured,
    comingSoon: input.comingSoon,
  };
};

const projectInputs: ProjectInput[] = [
  {
    id: 1,
    title: {
      pt: "DB Analysis",
      en: "DB Analysis",
      es: "DB Analysis"
    },
    category: {
      pt: "Data Viz",
      en: "Data Viz",
      es: "Data Viz"
    },
    featured: true,
    description: {
      pt: "Dashboard interativo que visualiza dados de nascidos vivos no Brasil (2019–2023) com dados reais do SINASC/DataSUS, tornando indicadores de saúde pública acessíveis.",
      en: "Interactive dashboard visualizing Brazilian live birth data (2019–2023) from real SINASC/DataSUS records, making public health indicators accessible.",
      es: "Dashboard interactivo que visualiza datos de nacidos vivos en Brasil (2019–2023) con datos reales del SINASC/DataSUS, haciendo accesibles los indicadores de salud pública."
    },
    problem: {
      pt: "Dados brutos de saúde pública são difíceis de analisar: planilhas enormes, registros inconsistentes e ausência de visualizações acessíveis.",
      en: "Raw public health data is hard to analyze: massive spreadsheets, inconsistent records, and a lack of truly accessible visualizations.",
      es: "Los datos brutos de salud pública son difíciles de analizar: hojas de cálculo enormes, registros inconsistentes y falta de visualizaciones accesibles."
    },
    solution: {
      pt: "Dashboard interativo construído com React + TypeScript, processamento de dados em R com persistência em SQLite, e limpeza rigorosa removendo 9,4% de registros inconsistentes.",
      en: "Interactive dashboard built with React + TypeScript, data processing in R with SQLite persistence, and rigorous cleaning removing 9.4% of inconsistent records.",
      es: "Dashboard interactivo construido con React + TypeScript, procesamiento de datos en R con persistencia en SQLite, y limpieza rigurosa eliminando el 9,4% de registros inconsistentes."
    },
    result: {
      pt: "5.510 registros limpos analisados em 7 tipos de gráficos interativos, com suporte a 3 idiomas e cobertura de todos os 27 estados brasileiros.",
      en: "5,510 clean records analyzed across 7 interactive chart types, with support for 3 languages and full coverage of all 27 Brazilian states.",
      es: "5.510 registros limpios analizados en 7 tipos de gráficos interactivos, con soporte a 3 idiomas y cobertura de los 27 estados brasileños."
    },
    tags: ["React", "TypeScript", "R", "SQLite", "DataSUS"],
    githubUrl: "https://github.com/manoelja/data-base-analysis",
    caseStudyUrl: "https://data-base-analysis.vercel.app",
    image: "/svg/data-base-analysis.svg",
    imageDark: "/projetos/dark/data-base-analysis-dark.webp",
    imageLight: "/projetos/light/data-base-analysis-light.webp",
    hasPngStep: true
  },
  {
    id: 3,
    title: {
      pt: "Dataguia",
      en: "Dataguia",
      es: "Dataguia"
    },
    category: {
      pt: "Educação",
      en: "Education",
      es: "Educación"
    },
    featured: true,
    description: {
      pt: "Plataforma educacional gratuita que mapeia todo o universo da área de dados — história, subáreas, profissões, ferramentas e tecnologias — em português brasileiro.",
      en: "Free educational platform that maps the entire data universe — history, subareas, careers, tools and technologies — in Brazilian Portuguese.",
      es: "Plataforma educativa gratuita que mapea todo el universo del área de datos — historia, subáreas, profesiones, herramientas y tecnologías — en portugués brasileño."
    },
    problem: {
      pt: "A área de dados é enorme, fragmentada e intimidadora para quem está começando, e conteúdos desatualizados e dispersos dificultam o aprendizado.",
      en: "The data field is vast, fragmented, and intimidating for beginners, and outdated, scattered content makes learning harder than it should be.",
      es: "El área de datos es enorme, fragmentada e intimidante para quienes empiezan, y contenidos desactualizados y dispersos dificultan el aprendizaje."
    },
    solution: {
      pt: "Recurso centralizado e curado com mais de 15 artigos sobre a história dos dados, perfis de subáreas, guias de carreira, filtro por trilha, tema claro/escuro e animações suaves.",
      en: "Centralized, curated resource with over 15 articles on data history, subarea profiles, career guides, trail filtering, light/dark theme, and smooth animations.",
      es: "Recurso centralizado y curado con más de 15 artículos sobre la historia de los datos, perfiles de subáreas, guías de carrera, filtro por trilha y tema claro/oscuro."
    },
    result: {
      pt: "Plataforma completa com 15+ artigos, 7+ guias de profissões, cobertura da evolução dos dados (estatística à IA) e experiência responsiva.",
      en: "Complete platform with 15+ articles, 7+ career guides, coverage of data evolution (from statistics to AI), and a fully responsive experience.",
      es: "Plataforma completa con 15+ artículos, 7+ guías de profesiones, cobertura de la evolución de los datos (estadística a IA) y experiencia responsiva."
    },
    tags: ["React", "TypeScript", "Vite", "Framer Motion", "SEO"],
    githubUrl: "https://github.com/manoelja/dataguia",
    caseStudyUrl: "https://dataguia.vercel.app",
    image: "/svg/dataguia.svg",
    imageDark: "/projetos/dark/dataguia-dark.webp",
    imageLight: "/projetos/light/dataguia-light.webp",
    hasPngStep: true
  },
  {
    id: 4,
    title: {
      pt: "Cyber Data Security",
      en: "Cyber Data Security",
      es: "Cyber Data Security"
    },
    category: {
      pt: "Segurança",
      en: "Security",
      es: "Seguridad"
    },
    featured: true,
    description: {
      pt: "Hub educacional que explora a dualidade entre cibersegurança e ciência de dados — inteligência defensiva, criptografia, detecção de ameaças e ética digital.",
      en: "Educational hub exploring the duality between cybersecurity and data science — defensive intelligence, cryptography, threat detection, and digital ethics.",
      es: "Hub educativo que explora la dualidad entre ciberseguridad y ciencia de datos — inteligencia defensiva, criptografía, detección de amenazas y ética digital."
    },
    problem: {
      pt: "Falta de conhecimento acessível sobre cibersegurança e análise de dados em um mundo digital onde a informação é o ativo mais valioso e vulnerável.",
      en: "Lack of accessible knowledge about cybersecurity and data analysis in a digital world where information is the most valuable and vulnerable asset.",
      es: "Falta de conocimiento accesible sobre ciberseguridad y análisis de datos en un mundo digital donde la información es el activo más valioso y vulnerable."
    },
    solution: {
      pt: "Site educativo com design imersivo cyberpunk, módulos sobre fundamentos digitais, simbiose entre dados e segurança, currículo educacional e casos de estudo práticos.",
      en: "Educational site with immersive cyberpunk design, modules on digital fundamentals, data-security symbiosis, educational curriculum, and practical case studies.",
      es: "Sitio educativo con diseño inmersivo cyberpunk, módulos sobre fundamentos digitales, simbiosis entre datos y seguridad, currículo educativo y casos de estudio prácticos."
    },
    result: {
      pt: "Plataforma educacional bilíngue com design imersivo, tema claro/escuro, animações fluidas e conteúdo acessível sobre segurança digital e análise de dados.",
      en: "Bilingual educational platform with immersive design, light/dark theme, smooth animations, and accessible content on digital security and data analysis.",
      es: "Plataforma educativa bilingüe con diseño inmersivo, tema claro/oscuro, animaciones fluidas y contenido accesible sobre seguridad digital y análisis de datos."
    },
    tags: ["React", "TypeScript", "Cyber Security", "Data Science", "Education"],
    githubUrl: "https://github.com/manoelja/cyber-data-security",
    caseStudyUrl: "https://cyber-data-security.vercel.app",
    image: "/svg/cyber-data-security.svg",
    imageDark: "/projetos/dark/cyber-data-security-dark.webp",
    imageLight: "/projetos/light/cyber-data-security-light.webp",
    hasPngStep: true
  },
  {
    id: 9,
    title: {
      pt: "DATAONE",
      en: "DATAONE",
      es: "DATAONE"
    },
    category: {
      pt: "Web App",
      en: "Web App",
      es: "Web App"
    },
    description: {
      pt: "Plataforma web que transforma dados brutos em informações úteis — upload de CSV/Excel, limpeza, formatação, análise automática e exportação com poucos cliques.",
      en: "Web platform that turns raw data into useful information — upload CSV/Excel, clean, format, auto-analyze, and export everything in a few clicks.",
      es: "Plataforma web que convierte datos brutos en información útil — carga de CSV/Excel, limpieza, formato, análisis automático y exportación rápida con pocos clics."
    },
    problem: {
      pt: "Dados brutos são difíceis de tratar — planilhas desorganizadas, formatação inconsistente e falta de ferramentas acessíveis para limpeza e análise.",
      en: "Raw data is hard to process — messy spreadsheets, inconsistent formatting, and lack of accessible tools for cleaning and analysis.",
      es: "Los datos brutos son difíciles de procesar — hojas de cálculo desorganizadas, formato inconsistente y falta de herramientas accesibles para limpieza y análisis."
    },
    solution: {
      pt: "Plataforma web com upload inteligente, limpeza de dados, formatação de texto, análise automática com Plotly, central de fórmulas Excel e exportação formatada.",
      en: "Web platform with smart upload, data cleaning, text formatting, automatic analysis with Plotly, an Excel formula hub, and formatted export options for teams.",
      es: "Plataforma web con carga inteligente, limpieza de datos, formato de texto, análisis automático con Plotly, centro de fórmulas Excel y exportación formateada para compartir."
    },
    result: {
      pt: "Ferramenta completa de tratamento de dados que democratiza o acesso à limpeza, formatação e análise para profissionais e empresas brasileiras.",
      en: "Complete data-processing tool that democratizes access to cleaning, formatting, and analysis for Brazilian professionals and businesses.",
      es: "Herramienta completa de tratamiento de datos que democratiza el acceso a la limpieza, el formato y el análisis para profesionales y empresas brasileñas."
    },
    tags: ["Streamlit", "Python", "Pandas", "Plotly", "Data Processing"],
    githubUrl: "https://github.com/manoelja/dataone",
    caseStudyUrl: "https://dataone.streamlit.app",
    image: "/svg/dataone.svg",
    imageDark: "/projetos/dark/dataone-dark.webp",
    imageLight: "/projetos/light/dataone-light.webp",
    hasPngStep: true
  },
  {
    id: 10,
    title: {
      pt: "SAAU",
      en: "SAAU",
      es: "SAAU"
    },
    category: {
      pt: "Web App",
      en: "Web App",
      es: "Web App"
    },
    description: {
      pt: "Sistema de Agendamento de Avaliações Universitárias — plataforma web para gerenciar provas e avaliações acadêmicas com integração institucional e notificações.",
      en: "University Exam Scheduling System — a web platform to manage exams and academic evaluations with institutional integration and notifications.",
      es: "Sistema de Programación de Evaluaciones Universitarias — plataforma web para gestionar exámenes y evaluaciones académicas con integración institucional y notificaciones."
    },
    problem: {
      pt: "Universidades enfrentam dificuldades no gerenciamento de calendários de provas: conflitos de horário, falta de comunicação e processos manuais.",
      en: "Universities struggle to manage exam calendars: schedule conflicts, a lack of centralized communication, and inefficient manual processes.",
      es: "Las universidades tienen dificultades para gestionar calendarios de exámenes: conflictos de horario, falta de comunicación centralizada y procesos manuales."
    },
    solution: {
      pt: "Plataforma web moderna com sistema de agendamento inteligente, notificações automáticas, dashboard administrativo e interface intuitiva para alunos e professores.",
      en: "Modern web platform with intelligent scheduling system, automatic notifications, administrative dashboard, and intuitive interface for students and faculty.",
      es: "Plataforma web moderna con sistema de programación inteligente, notificaciones automáticas, panel administrativo e interfaz intuitiva para estudiantes y profesores."
    },
    result: {
      pt: "Sistema completo de gestão acadêmica com eliminação de conflitos de horário, comunicação automatizada e redução significativa da carga administrativa.",
      en: "Complete academic management system eliminating schedule conflicts, automated communication, and significant reduction in administrative workload.",
      es: "Sistema completo de gestión académica que elimina conflictos de horario, automatiza la comunicación y reduce la carga administrativa de la institución."
    },
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "UI/UX"],
    githubUrl: "https://github.com/manoelja/agendamento-avaliacoes",
    caseStudyUrl: "https://agendamento-avaliacoes-xujc.vercel.app/login",
    image: "/svg/agendamento-avaliacoes.svg",
    imageDark: "/projetos/dark/agendamento-avaliacoes-dark.webp",
    imageLight: "/projetos/light/agendamento-avaliacoes-light.webp",
    hasPngStep: true
  },
  {
    id: 11,
    title: {
      pt: "COVID Goiânia Dashboard",
      en: "COVID Goiânia Dashboard",
      es: "COVID Goiânia Dashboard"
    },
    category: {
      pt: "Data Viz",
      en: "Data Viz",
      es: "Data Viz"
    },
    description: {
      pt: "Dashboard interativo que conta a história da COVID-19 em Goiânia em 2021 a partir de dados oficiais do Ministério da Saúde — quase 290 mil registros de casos e óbitos.",
      en: "Interactive dashboard telling the story of COVID-19 in Goiânia in 2021 using official Ministry of Health data — nearly 290,000 case and death records.",
      es: "Dashboard interactivo que cuenta la historia de la COVID-19 en Goiânia en 2021 a partir de datos oficiales del Ministerio de Salud — casi 290.000 registros de casos y óbitos."
    },
    problem: {
      pt: "Dados reais de saúde chegam com imperfeições: foram corrigidos 6.683 registros (2,3%) sem município, semanas fora do calendário e valores negativos.",
      en: "Real health data arrives with flaws: 6,683 records (2.3%) were fixed for missing municipality, weeks outside the calendar, and negative values.",
      es: "Los datos reales de salud llegan con imperfecciones: se corrigieron 6.683 registros (2,3%) sin municipio, semanas fuera del calendario y valores negativos."
    },
    solution: {
      pt: "Limpeza e organização por município e semana epidemiológica em R, exportadas por Node.js ao navegador, sem backend. A interface React traz 7 gráficos e filtros combináveis.",
      en: "Cleaning and organization by municipality and epidemiological week in R, exported by Node.js to the browser with no backend. The React interface offers 7 charts and filters.",
      es: "Limpieza y organización por municipio y semana epidemiológica en R, exportados por Node.js al navegador, sin backend. La interfaz React ofrece 7 gráficos y filtros combinables."
    },
    result: {
      pt: "289.640 registros limpos em uma base leve que carrega na hora, com terminal interativo, 3 idiomas, tema claro/escuro e layout responsivo.",
      en: "289,640 clean records in a lightweight dataset that loads instantly, with an interactive terminal, 3 languages, light/dark theme, and a responsive layout.",
      es: "289.640 registros limpios en una base ligera que carga al instante, con terminal interactivo, 3 idiomas, tema claro/oscuro y diseño responsivo."
    },
    tags: ["React", "TypeScript", "R", "Data Viz", "COVID-19", "Saúde Pública"],
    githubUrl: "https://github.com/manoelja/r-introduction",
    caseStudyUrl: "https://r-introduction.vercel.app",
    image: "/svg/r-introduction.svg",
    imageDark: "/projetos/dark/r-introduction-dark.webp",
    imageLight: "/projetos/light/r-introduction-light.webp",
    hasPngStep: true
  },
  {
    id: 12,
    title: {
      pt: "SRAG 2026 — Estatística Descritiva",
      en: "SRAG 2026 — Descriptive Statistics",
      es: "SRAG 2026 — Estadística Descriptiva"
    },
    category: {
      pt: "Data Viz",
      en: "Data Viz",
      es: "Data Viz"
    },
    description: {
      pt: "Site de análise descritiva das notificações de SRAG no Brasil em 2026, com dados oficiais do SIVEP-Gripe (SUS) — 170.328 registros em gráficos e filtros acessíveis.",
      en: "Descriptive analysis site for SRAG notifications in Brazil in 2026, using official SIVEP-Gripe (SUS) data — 170,328 records as accessible charts.",
      es: "Sitio de análisis descriptivo de las notificaciones de SRAG en Brasil en 2026, con datos oficiales del SIVEP-Gripe (SUS) — 170.328 registros en gráficos y filtros accesibles."
    },
    problem: {
      pt: "Planilhas gigantes cheias de números soltos dificultam entender como as internações e óbitos por vírus respiratórios se comportaram em 2026.",
      en: "Giant spreadsheets full of disconnected numbers make it hard to understand how hospitalizations and deaths from respiratory viruses behaved in 2026.",
      es: "Hojas de cálculo gigantes llenas de números sueltos dificultan entender cómo se comportaron las internaciones y óbitos por virus respiratorios en 2026."
    },
    solution: {
      pt: "Pipeline sem backend: um script em Node.js lê o CSV bruto e gera os dados consumidos pelo React. São 8 itens de análise descritiva, de tabelas de frequência a box-plots.",
      en: "Backend-free pipeline: a Node.js script reads the raw CSV and generates the data React consumes. There are 8 descriptive analysis items, from frequencies to box-plots.",
      es: "Pipeline sin backend: un script en Node.js lee el CSV bruto y genera los datos que consume React. Son 8 ítems de análisis descriptivo, de tablas de frecuencia a box-plots."
    },
    result: {
      pt: "Análise completa com exportação de relatórios em PDF, laboratório de fórmulas com mini-visualizações SVG, 3 idiomas e tema claro/escuro.",
      en: "Complete analysis with PDF report export, a formula lab with SVG mini-visualizations, 3 languages, and a responsive light/dark theme.",
      es: "Análisis completo con exportación de informes en PDF, laboratorio de fórmulas con mini-visualizaciones SVG, 3 idiomas y tema claro/oscuro."
    },
    tags: ["React", "TypeScript", "Vite", "Data Viz", "Estatística Descritiva", "SIVEP-Gripe"],
    githubUrl: "https://github.com/manoelja/descriptive-statistics",
    caseStudyUrl: "https://descriptive-statistics.vercel.app",
    image: "/svg/descriptive-statistics.svg",
    imageDark: "/projetos/dark/descriptive-statistics-dark.webp",
    imageLight: "/projetos/light/descriptive-statistics-light.webp",
    hasPngStep: true
  },

  // ─────────────────────────────────────────────────────────────
  // NOVOS PROJETOS — adicione novos objetos aqui embaixo.
  // Formato curto (veja COMO_ADICIONAR_PROJETO.md):
  //
  // {
  //   title: "Nome do Projeto",
  //   category: "Web App",
  //   description: "Resumo em uma frase.",
  //   problem: "Qual problema ele resolve.",
  //   result: "Qual foi o resultado/impacto.",
  //   tags: ["React", "TypeScript"],
  //   githubUrl: "", // URL do repositório no GitHub
  //   caseStudyUrl: "", // URL do projeto publicado (opcional)
  //   slug: "nome-do-projeto", // opcional (projetos com tema): busca imagens em public/svg, public/projetos/dark e public/projetos/light
  //   featured: false // opcional: true coloca o projeto em destaque
  // },
  // ─────────────────────────────────────────────────────────────
  {
    title: "Big Data Explorer",
    category: {
      pt: "Big Data",
      en: "Big Data",
      es: "Big Data"
    },
    description: {
      pt: "Painel web que transforma um estudo acadêmico sobre risco de diabetes em uma experiência explorável, com 768 participantes, 7 sinais clínicos, simulador de perfis e ajuste de limiar de decisão.",
      en: "Web dashboard that turns an academic diabetes-risk study into an explorable experience, with 768 participants, 7 clinical signals, a profile simulator, and decision-threshold tuning.",
      es: "Panel web que convierte un estudio académico sobre riesgo de diabetes en una experiencia explorable, con 768 participantes, 7 señales clínicas, simulador de perfiles y ajuste del umbral de decisión."
    },
    problem: {
      pt: "Apresentar um estudo de saúde apenas com tabelas e fórmulas dificulta entender de onde vêm os dados, como o modelo aprende e quais são os seus limites.",
      en: "Presenting a health study only through tables and formulas makes it hard to understand where the data comes from, how the model learns, and what its limits are.",
      es: "Presentar un estudio de salud solo con tablas y fórmulas dificulta entender de dónde vienen los datos, cómo aprende el modelo y cuáles son sus límites."
    },
    solution: {
      pt: "Pipeline com correção de 652 valores impossíveis, exclusão de sinais com mais de 30% de ausência e regressão logística treinada em 537 casos e testada em 231, com simulador clínico, limiar ajustável e glossário de metodologia.",
      en: "Pipeline fixing 652 impossible values, excluding signals with over 30% missing data, and a logistic regression trained on 537 cases and tested on 231, with a clinical simulator, adjustable threshold, and methodology glossary.",
      es: "Pipeline que corrige 652 valores imposibles, excluye señales con más de 30% de ausencia y entrena una regresión logística con 537 casos y prueba con 231, con simulador clínico, umbral ajustable y glosario de metodología."
    },
    result: {
      pt: "Modelo com AUC 0,833 e 75,3% de acerto no teste, identificando 56,0% dos casos de diabetes; todo o processamento roda no navegador, sem enviar nem salvar perfis.",
      en: "Model with 0.833 AUC and 75.3% test accuracy, identifying 56.0% of diabetes cases; all processing runs in the browser without sending or storing profiles.",
      es: "Modelo con AUC 0,833 y 75,3% de acierto en la prueba, que identifica el 56,0% de los casos de diabetes; todo el procesamiento ocurre en el navegador, sin enviar ni guardar perfiles."
    },
    tags: ["Big Data", "Regressão Logística", "Saúde", "Simulador"],
    githubUrl: "https://github.com/manoelja/big-data-explorer",
    caseStudyUrl: "https://big-data-explorer.vercel.app",
    image: "/svg/big-data-explorer.svg",
    imageDark: "/projetos/sem-tema/big-data-explorer.webp",
    imageLight: "/projetos/sem-tema/big-data-explorer.webp",
    hasPngStep: true
  },
  {
    title: "Atlas COVID-19 EUA",
    category: {
      pt: "Big Data",
      en: "Big Data",
      es: "Big Data"
    },
    description: {
      pt: "Mapa interativo que mostra como a COVID-19 avançou em 63 cidades e condados dos Estados Unidos entre maio e outubro de 2020, com 22 semanas, seis capítulos e gráficos complementares.",
      en: "Interactive map showing how COVID-19 spread across 63 US cities and counties between May and October 2020, with 22 weeks, six chapters, and complementary charts.",
      es: "Mapa interactivo que muestra cómo avanzó la COVID-19 en 63 ciudades y condados de Estados Unidos entre mayo y octubre de 2020, con 22 semanas, seis capítulos y gráficos complementarios."
    },
    problem: {
      pt: "Tabelas e números soltos tornam difícil acompanhar a evolução da pandemia no tempo, comparar localidades e perceber as diferenças de letalidade e o recorte racial.",
      en: "Tables and isolated numbers make it hard to follow the pandemic over time, compare locations, and grasp differences in fatality and racial breakdown.",
      es: "Las tablas y los números sueltos dificultan seguir la evolución de la pandemia en el tiempo, comparar localidades y percibir las diferencias de letalidad y el recorte racial."
    },
    solution: {
      pt: "História visual com mapa de círculos proporcionais ao volume de casos e coloridos pela letalidade aparente, navegação por 22 semanas, linha do tempo e laboratório com séries semanais, ranking por estado e explorador de localidades.",
      en: "Visual story with a map of circles sized by case volume and colored by apparent fatality, navigation across 22 weeks, a timeline, and a lab with weekly series, state rankings, and a location explorer.",
      es: "Historia visual con un mapa de círculos proporcionales al volumen de casos y coloreados por la letalidad aparente, navegación por 22 semanas, línea de tiempo y laboratorio con series semanales, ranking por estado y explorador de localidades."
    },
    result: {
      pt: "Retrato de 2.331.545 casos e 64.292 óbitos (letalidade aparente de 2,76%), com seis capítulos de leitura e respostas às perguntas da atividade; o pico de casos ocorreu em 17/07/2020.",
      en: "A portrait of 2,331,545 cases and 64,292 deaths (2.76% apparent fatality), with six reading chapters and answers to the activity questions; cases peaked on 2020-07-17.",
      es: "Retrato de 2.331.545 casos y 64.292 óbitos (letalidad aparente de 2,76%), con seis capítulos de lectura y respuestas a las preguntas de la actividad; el pico de casos fue el 17/07/2020."
    },
    tags: ["Big Data", "COVID-19", "Data Viz", "Saúde Pública", "Mapa Interativo"],
    githubUrl: "https://github.com/manoelja/big-data-insights",
    caseStudyUrl: "https://big-data-insights.vercel.app",
    image: "/svg/big-data-insights.svg",
    imageDark: "/projetos/sem-tema/big-data-insights.webp",
    imageLight: "/projetos/sem-tema/big-data-insights.webp",
    hasPngStep: true
  },
  {
    title: "EducaData Brasil",
    category: {
      pt: "Educação",
      en: "Education",
      es: "Educación"
    },
    description: {
      pt: "Landing page de dados abertos da educação básica brasileira: apresenta Censo Escolar, SAEB/IDEB, IBGE e indicadores de fluxo, e integra um painel interativo do Censo 2022.",
      en: "Landing page for Brazilian basic education open data: presents the School Census, SAEB/IDEB, IBGE, and flow indicators, and includes an interactive 2022 Census dashboard.",
      es: "Landing page de datos abiertos de la educación básica brasileña: presenta el Censo Escolar, SAEB/IDEB, IBGE e indicadores de flujo, e integra un panel interactivo del Censo 2022."
    },
    problem: {
      pt: "Indicadores educacionais públicos ficam espalhados em bases e planilhas técnicas, dificultando o acesso de gestores, professores e pesquisadores.",
      en: "Public education indicators are scattered across technical databases and spreadsheets, making them hard for managers, teachers, and researchers to access.",
      es: "Los indicadores educativos públicos están dispersos en bases y planillas técnicas, lo que dificulta el acceso de gestores, docentes e investigadores."
    },
    solution: {
      pt: "Página com hero animado, seis recortes em destaque, fontes e método, painel do Censo 2022 (IBGE/SIDRA) carregado sob demanda e dois acabamentos de quadro (lousa verde e ardósia escura), com fundo vetorial em CSS/SVG/canvas.",
      en: "Page with an animated hero, six highlighted analyses, data sources and method, an on-demand 2022 Census dashboard (IBGE/SIDRA), and two chalkboard finishes (green board and dark slate) with a CSS/SVG/canvas vector background.",
      es: "Página con hero animado, seis recortes destacados, fuentes y método, panel del Censo 2022 (IBGE/SIDRA) cargado bajo demanda y dos acabados de pizarrón (verde y pizarra oscura), con fondo vectorial en CSS/SVG/canvas."
    },
    result: {
      pt: "Experiência em 3 idiomas (pt/en/es), responsiva e acessível, com indicadores do Censo 2022 por localidade, idade, sexo, cor/raça e grupo etário, e dados carregados sob demanda fora do bundle.",
      en: "A responsive, accessible experience in 3 languages (pt/en/es), with 2022 Census indicators by locality, age, sex, race/color, and age group, and data loaded on demand outside the bundle.",
      es: "Experiencia responsiva y accesible en 3 idiomas (pt/en/es), con indicadores del Censo 2022 por localidad, edad, sexo, color/raza y grupo de edad, y datos cargados bajo demanda fuera del bundle."
    },
    tags: ["React 19", "TypeScript", "Vite", "Framer Motion", "i18next", "Vitest"],
    githubUrl: "https://github.com/manoelja/educa-data",
    caseStudyUrl: "https://educa-data.vercel.app",
    image: "/svg/educa-data.svg",
    imageDark: "/projetos/dark/educa-data-dark.webp",
    imageLight: "/projetos/light/educa-data-light.webp",
    hasPngStep: true
  },
  {
    title: {
      pt: "São Paulo em 3D — SINASC 2023",
      en: "São Paulo in 3D — SINASC 2023",
      es: "São Paulo en 3D — SINASC 2023"
    },
    category: {
      pt: "Data Viz",
      en: "Data Viz",
      es: "Data Viz"
    },
    description: {
      pt: "Diorama urbano interativo que percorre os 96 distritos de São Paulo em 3D e apresenta os 65.535 nascimentos do SINASC 2023 em uma jornada de scroll com seis capítulos.",
      en: "Interactive urban diorama that travels through São Paulo's 96 districts in 3D and presents the 65,535 births from SINASC 2023 in a six-chapter scroll journey.",
      es: "Diorama urbano interactivo que recorre los 96 distritos de São Paulo en 3D y presenta los 65.535 nacimientos del SINASC 2023 en un viaje de scroll con seis capítulos."
    },
    problem: {
      pt: "Dar escala a dados de saúde pública sem abrir a análise com tabelas: a cidade vira o palco e cada nascimento vira um ponto na cena.",
      en: "Give scale to public health data without opening the analysis with tables: the city becomes the stage and each birth becomes a point in the scene.",
      es: "Dar escala a los datos de salud pública sin abrir el análisis con tablas: la ciudad se vuelve el escenario y cada nacimiento, un punto en la escena."
    },
    solution: {
      pt: "Cena Three.js com malha dos 96 distritos, 30.285 edificações e nuvem de 65.535 nascimentos em binários compactos (SPC1/SPB1, ~328 KB para os pontos), câmera interpolada entre oito poses e pipeline offline em Python e Node.",
      en: "Three.js scene with the 96-district mesh, 30,285 buildings, and a 65,535-birth point cloud in compact binaries (SPC1/SPB1, ~328 KB for the points), camera interpolated across eight poses, and an offline Python/Node pipeline.",
      es: "Escena Three.js con la malla de los 96 distritos, 30.285 edificaciones y una nube de 65.535 nacimientos en binarios compactos (SPC1/SPB1, ~328 KB para los puntos), cámara interpolada entre ocho poses y pipeline offline en Python y Node."
    },
    result: {
      pt: "Experiência 100% front-end com capítulos sobre perfil dos nascimentos, cor/raça, peso, tipo de parto e grupos de Robson; funciona sem WebGL com fallback em HTML/SVG e sem backend, API ou banco de dados.",
      en: "A 100% front-end experience covering birth profile, race/color, weight, delivery type, and Robson groups; it works without WebGL via an HTML/SVG fallback and has no backend, API, or database.",
      es: "Experiencia 100% front-end con capítulos sobre perfil de nacimientos, color/raza, peso, tipo de parto y grupos de Robson; funciona sin WebGL con fallback en HTML/SVG y sin backend, API ni base de datos."
    },
    tags: ["React 19", "TypeScript", "Three.js", "Vite 8", "CSS", "Vitest"],
    githubUrl: "https://github.com/manoelja/multi-population-analysis",
    caseStudyUrl: "https://multi-population-analysis.vercel.app",
    image: "/svg/multi-population-analysis.svg",
    imageDark: "/projetos/sem-tema/multi-population-analysis.webp",
    imageLight: "/projetos/sem-tema/multi-population-analysis.webp",
    hasPngStep: true
  },
  {
    title: {
      pt: "Probabilidade & Inferência Estatística",
      en: "Probability & Statistical Inference",
      es: "Probabilidad e Inferencia Estadística"
    },
    category: {
      pt: "Estatística",
      en: "Statistics",
      es: "Estadística"
    },
    description: {
      pt: "Jornada 3D interativa sobre nascidos vivos (SINASC/DataSUS, 2024): probabilidade com Binomial, Poisson e Normal e inferência sobre uma amostra de 200 recém-nascidos diante de 2.389.325 registros.",
      en: "Interactive 3D journey through live births (SINASC/DataSUS, 2024): probability with Binomial, Poisson, and Normal distributions, and inference on a sample of 200 newborns against 2,389,325 records.",
      es: "Viaje 3D interactivo sobre nacidos vivos (SINASC/DataSUS, 2024): probabilidad con Binomial, Poisson y Normal e inferencia sobre una muestra de 200 recién nacidos frente a 2.389.325 registros."
    },
    problem: {
      pt: "Transformar exercícios de probabilidade e inferência em algo além do relatório em PDF, mostrando os cálculos de forma visual, interativa e verificável.",
      en: "Go beyond a PDF report for probability and inference exercises, showing calculations in a visual, interactive, and verifiable way.",
      es: "Llevar los ejercicios de probabilidad e inferencia más allá del informe en PDF, mostrando los cálculos de forma visual, interactiva y verificable."
    },
    solution: {
      pt: "Seis salas 3D com cenas em Three.js, sliders que recalculam as distribuições ao vivo, resolução passo a passo e matemática validada contra o R 4.6.0, com o processamento estatístico feito offline.",
      en: "Six 3D rooms with Three.js scenes, sliders that recalculate distributions live, step-by-step solutions, and math validated against R 4.6.0, with statistical processing done offline.",
      es: "Seis salas 3D con escenas en Three.js, sliders que recalculan las distribuciones en vivo, resolución paso a paso y matemática validada con R 4.6.0, con el procesamiento estadístico hecho offline."
    },
    result: {
      pt: "Trabalho completo com as duas partes da atividade: três questões de probabilidade e duas de inferência (média do APGAR1 e proporção de peso ≥ 2.500 g), com IC de 95% e testes de hipóteses conferidos.",
      en: "A complete assignment covering both parts of the activity: three probability questions and two inference questions (APGAR1 mean and birth-weight ≥ 2,500 g proportion), with 95% confidence intervals and hypothesis tests verified.",
      es: "Trabajo completo con las dos partes de la actividad: tres cuestiones de probabilidad y dos de inferencia (media del APGAR1 y proporción de peso ≥ 2.500 g), con IC del 95% y pruebas de hipótesis verificadas."
    },
    tags: ["React 19", "TypeScript", "Three.js", "Framer Motion", "Vite", "Vitest"],
    githubUrl: "https://github.com/manoelja/statistical-data-analysis",
    caseStudyUrl: "https://statistical-data-analysis.vercel.app",
    image: "/svg/statistical-analysis.svg",
    imageDark: "/projetos/sem-tema/statistical-data-analysis.webp",
    imageLight: "/projetos/sem-tema/statistical-data-analysis.webp",
    hasPngStep: true
  }
];

// Gera ids únicos automaticamente para projetos que não informarem `id`.
const reservedIds = new Set(
  projectInputs.map((p) => p.id).filter((id): id is number => typeof id === 'number')
);
let nextAutoId = 0;

export const projects: Project[] = projectInputs.map((input) => {
  if (typeof input.id === 'number') return normalizeProject(input, input.id);
  do {
    nextAutoId += 1;
  } while (reservedIds.has(nextAutoId));
  reservedIds.add(nextAutoId);
  return normalizeProject(input, nextAutoId);
});

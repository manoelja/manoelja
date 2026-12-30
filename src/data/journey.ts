export type JourneyType = 'education' | 'experience' | 'extension' | 'publication';

export type JourneyLocalizedText = Record<'pt' | 'en' | 'es', string>;

export interface JourneyItem {
  id: string;
  type: JourneyType;
  period: JourneyLocalizedText;
  title: JourneyLocalizedText;
  organization: JourneyLocalizedText;
  description: JourneyLocalizedText;
}

/**
 * Etapas exibidas no fluxograma da seção "Trajetória".
 * A ordem do array é a ordem em que os nós aparecem no fluxo.
 */
export const journeyItems: JourneyItem[] = [
  {
    id: 'graduation',
    type: 'education',
    period: {
      pt: 'Jan 2024 – Dez 2025',
      en: 'Jan 2024 – Dec 2025',
      es: 'Ene 2024 – Dic 2025'
    },
    title: {
      pt: 'Tecnólogo em Gestão da Tecnologia da Informação',
      en: 'Technologist in Information Technology Management',
      es: 'Tecnólogo en Gestión de la Tecnología de la Información'
    },
    organization: {
      pt: 'UniCerrado — Centro Universitário de Goiatuba',
      en: 'UniCerrado — University Center of Goiatuba',
      es: 'UniCerrado — Centro Universitario de Goiatuba'
    },
    description: {
      pt: 'Base sólida em infraestrutura, sistemas e desenvolvimento de software, que sustenta minha transição para a área de dados.',
      en: 'Solid foundation in infrastructure, systems and software development, supporting my transition into data.',
      es: 'Base sólida en infraestructura, sistemas y desarrollo de software, que sustenta mi transición al área de datos.'
    }
  },
  {
    id: 'dsa-certifications',
    type: 'education',
    period: {
      pt: 'Formação complementar',
      en: 'Complementary training',
      es: 'Formación complementaria'
    },
    title: {
      pt: 'Certificações Data Science Academy',
      en: 'Data Science Academy Certifications',
      es: 'Certificaciones Data Science Academy'
    },
    organization: {
      pt: 'Data Science Academy',
      en: 'Data Science Academy',
      es: 'Data Science Academy'
    },
    description: {
      pt: 'Cinco certificações em Fundamentos de Data Science e IA, Engenharia de Dados, Python e Power BI para Business Intelligence.',
      en: 'Five certifications in Data Science & AI Fundamentals, Data Engineering, Python and Power BI for Business Intelligence.',
      es: 'Cinco certificaciones en Fundamentos de Ciencia de Datos e IA, Ingeniería de Datos, Python y Power BI para Business Intelligence.'
    }
  },
  {
    id: 'iel',
    type: 'experience',
    period: {
      pt: 'Mar 2025 – Dez 2025',
      en: 'Mar 2025 – Dec 2025',
      es: 'Mar 2025 – Dic 2025'
    },
    title: {
      pt: 'Estagiário de TI / Suporte e Análise de TI',
      en: 'IT Intern / Support and IT Analysis',
      es: 'Pasante de TI / Soporte y Análisis de TI'
    },
    organization: {
      pt: 'IEL — Edealina, GO',
      en: 'IEL — Edealina, GO',
      es: 'IEL — Edealina, GO'
    },
    description: {
      pt: 'Gestão de dados, planilhas de controle e organização documental, otimizando a consulta rápida de informações.',
      en: 'Data management, control spreadsheets and document organization, streamlining quick access to information.',
      es: 'Gestión de datos, hojas de cálculo de control y organización documental, optimizando la consulta rápida de informaciones.'
    }
  },
  {
    id: 'fesg',
    type: 'experience',
    period: {
      pt: 'Mar 2025 – Dez 2025',
      en: 'Mar 2025 – Dec 2025',
      es: 'Mar 2025 – Dic 2025'
    },
    title: {
      pt: 'Estagiário de TI / Desenvolvedor de Sistemas',
      en: 'IT Intern / Systems Developer',
      es: 'Pasante de TI / Desarrollador de Sistemas'
    },
    organization: {
      pt: 'FESG / UniCerrado — Goiatuba, GO',
      en: 'FESG / UniCerrado — Goiatuba, GO',
      es: 'FESG / UniCerrado — Goiatuba, GO'
    },
    description: {
      pt: 'Idealizei e desenvolvi o SAAU (Sistema de Agendamento de Avaliações da UniCerrado), com gestão de cronograma e garantia de qualidade.',
      en: 'Conceived and developed SAAU (UniCerrado Exam Scheduling System), including schedule management and quality assurance.',
      es: 'Ideé y desarrollé el SAAU (Sistema de Programación de Exámenes de UniCerrado), con gestión de cronograma y aseguramiento de calidad.'
    }
  },
  {
    id: 'pet',
    type: 'extension',
    period: {
      pt: 'Ago 2025 – Dez 2025',
      en: 'Aug 2025 – Dec 2025',
      es: 'Ago 2025 – Dic 2025'
    },
    title: {
      pt: 'PET Saúde Digital: Do Cerrado à Nuvem',
      en: 'PET Digital Health: From the Cerrado to the Cloud',
      es: 'PET Salud Digital: Del Cerrado a la Nube'
    },
    organization: {
      pt: 'Ministério da Saúde',
      en: 'Ministry of Health',
      es: 'Ministerio de Salud'
    },
    description: {
      pt: 'Projeto aprovado pelo Ministério da Saúde, com foco em ferramentas digitais e soluções em nuvem para o SUS.',
      en: "Project approved by the Ministry of Health, focused on digital tools and cloud-based solutions for Brazil's public health system (SUS).",
      es: 'Proyecto aprobado por el Ministerio de Salud, enfocado en herramientas digitales y soluciones en la nube para el SUS.'
    }
  },
  {
    id: 'article',
    type: 'publication',
    period: {
      pt: 'Publicação',
      en: 'Publication',
      es: 'Publicación'
    },
    title: {
      pt: 'Artigo científico na Revista FOCO',
      en: 'Scientific article in FOCO Journal',
      es: 'Artículo científico en la Revista FOCO'
    },
    organization: {
      pt: 'Os Impactos Socioeconômicos das Criptomoedas e da Tecnologia Blockchain no Futuro do Brasil',
      en: 'The Socioeconomic Impacts of Cryptocurrencies and Blockchain Technology on the Future of Brazil',
      es: 'Los Impactos Socioeconómicos de las Criptomonedas y la Tecnología Blockchain en el Futuro de Brasil'
    },
    description: {
      pt: 'Pesquisa sobre inclusão financeira, tokenização de ativos, transparência pública e os desafios regulatórios do blockchain no Brasil.',
      en: 'Research on financial inclusion, asset tokenization, public transparency and the regulatory challenges of blockchain in Brazil.',
      es: 'Investigación sobre inclusión financiera, tokenización de activos, transparencia pública y los desafíos regulatorios del blockchain en Brasil.'
    }
  },
  {
    id: 'edealina',
    type: 'experience',
    period: {
      pt: 'Fev 2026 – Dez 2026',
      en: 'Feb 2026 – Dec 2026',
      es: 'Feb 2026 – Dic 2026'
    },
    title: {
      pt: 'Analista de TI',
      en: 'IT Analyst',
      es: 'Analista de TI'
    },
    organization: {
      pt: 'Prefeitura Municipal de Edealina — GO',
      en: 'Municipal Government of Edealina — GO',
      es: 'Gobierno Municipal de Edealina — GO'
    },
    description: {
      pt: 'Gestão de infraestrutura e sistemas, análise de dados e processos, e suporte técnico aos setores da administração pública.',
      en: 'Infrastructure and systems management, data and process analysis, and technical support for public administration departments.',
      es: 'Gestión de infraestructura y sistemas, análisis de datos y procesos, y soporte técnico a los sectores de la administración pública.'
    }
  },
  {
    id: 'hype-data-ai',
    type: 'extension',
    period: {
      pt: 'Extensão',
      en: 'Extension',
      es: 'Extensión'
    },
    title: {
      pt: 'Extensão Hype Data AI',
      en: 'Hype Data AI Extension Course',
      es: 'Extensión Hype Data AI'
    },
    organization: {
      pt: 'Data Science Academy',
      en: 'Data Science Academy',
      es: 'Data Science Academy'
    },
    description: {
      pt: 'Formação de extensão com foco na aplicação prática de Inteligência Artificial e Ciência de Dados.',
      en: 'Extension course focused on the practical application of Artificial Intelligence and Data Science.',
      es: 'Formación de extensión enfocada en la aplicación práctica de Inteligencia Artificial y Ciencia de Datos.'
    }
  },
  {
    id: 'postgrad',
    type: 'education',
    period: {
      pt: 'Em andamento',
      en: 'In progress',
      es: 'En curso'
    },
    title: {
      pt: 'Pós-Graduação em Data Science e Estatística Aplicada',
      en: 'Postgraduate in Data Science & Applied Statistics',
      es: 'Posgrado en Ciencia de Datos y Estadística Aplicada'
    },
    organization: {
      pt: 'UFG — Universidade Federal de Goiás',
      en: 'UFG — Federal University of Goiás',
      es: 'UFG — Universidad Federal de Goiás'
    },
    description: {
      pt: 'Especialização em modelagem estatística, machine learning e análise de dados aplicada a problemas reais.',
      en: 'Specialization in statistical modeling, machine learning and data analysis applied to real-world problems.',
      es: 'Especialización en modelado estadístico, machine learning y análisis de datos aplicado a problemas reales.'
    }
  }
];

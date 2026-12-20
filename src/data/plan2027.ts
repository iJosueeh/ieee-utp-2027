/**
 * Fuente de verdad tipada extraída íntegramente de `docs/plan-ieee-2027.md`
 * (Plan de Trabajo IEEE Student Branch UTP 2027 — 108 páginas).
 * No contiene fechas, métricas ni nombres inventados.
 */

export type ChapterId = 'CS' | 'RAS' | 'PES' | 'EMBS' | 'AESS' | 'ComSoc';
export type ChapterFilter = 'Todos' | ChapterId;
export type QuarterId = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface CommitteeRoleDetail {
  role: 'Director' | 'Codirector' | 'Secretario';
  responsibility: string;
}

export interface Committee {
  id: string;
  index: string;
  name: string;
  mission: string;
  initiatives: string[];
  expectedResult: string;
  roles: CommitteeRoleDetail[];
}

export interface Congress {
  id: string;
  name: string;
  dates: string;
  duration: string;
  modality: string;
  focus: string;
  leadCommittee: string;
  dailyTracks: string[];
}

export interface Bootcamp {
  id: string;
  index: string;
  name: string;
  chapter: string;
  chapterTags: ChapterId[];
  dates: string;
  duration: string;
  deliverable: string;
}

export interface Hackathon {
  id: string;
  name: string;
  dates: string;
  duration: string;
  focus: string;
  technologies: string[];
}

export interface CampusNode {
  id: string;
  name: string;
  roles: ['Director de Sede', 'Secretario de Sede'];
  focus: string;
}

export interface UniversityNetwork {
  id: string;
  acronym: 'PRN' | 'PBBN';
  name: string;
  spanishName: string;
  foundingDate: string;
  focus: string;
  initiatives: string[];
}

export interface PodcastEpisode {
  number: string;
  month: string;
  date: string;
  title: string;
}

export interface PillarCompanyLine {
  chapter: string;
  chapterId: ChapterId;
  specialization: string;
  status: 'Por definir';
}

export interface SocialProject {
  id: string;
  index: string;
  name: string;
  date: string;
  beneficiaries: string;
  objective: string;
  safeguard: string;
}

export interface ScheduleItem {
  id: string;
  quarter: QuarterId;
  month: string;
  day: string;
  activity: string;
  committee: string;
  chapters: ChapterId[];
  category:
    | 'Institucional'
    | 'Podcast'
    | 'Bootcamp'
    | 'Congreso'
    | 'Hackathon'
    | 'Ponencia'
    | 'Red'
    | 'Social'
    | 'Comunidad';
}

const envListNumber = (import.meta.env.PUBLIC_LISTA_NUMERO ?? '[X]').trim() || '[X]';
const envVoteDate = (import.meta.env.PUBLIC_VOTO_FECHA ?? '21 de diciembre').trim() || '21 de diciembre';
const envVoteDateIso = (import.meta.env.PUBLIC_VOTO_FECHA_ISO ?? '20261221').trim() || '20261221';
const envVoteUrl = (import.meta.env.PUBLIC_VOTO_URL ?? '').trim();
const envVoteCtaText = (import.meta.env.PUBLIC_VOTO_CTA_TEXT ?? '').trim();

export const ELECTION_CONFIG = {
  listNumber: envListNumber,
  badgeLabel: `LISTA ${envListNumber}`,
  electionDate: envVoteDate,
  electionDateIso: envVoteDateIso,
  voteUrl: envVoteUrl,
  voteHeadline: '¿Ya decidiste tu voto?',
  voteSubcopy:
    'Respalda un plan técnico con 06 comités operativos, 16 semanas de bootcamps, 02 congresos y entregas medibles para toda la Rama IEEE UTP.',
  voteCtaLabel: envVoteCtaText || `Vota este ${envVoteDate}`,
} as const;

export const SITE_META = {
  headerLeft: 'ELECCIONES IEEE UTP 2027',
  badgeRight: ELECTION_CONFIG.badgeLabel,
  heroHeadline: 'Menos discurso. Más entregables.',
  heroSubtitle:
    'Un año entero de bootcamps intensivos, congresos, hackathons e investigación aplicada, planificado de enero a diciembre para que salgas con portafolio real, abierto a toda la UTP.',
  manifestoText:
    'No venimos a improvisar. Tenemos 06 comités estructurados, presencia en 03 sedes y 06 líneas de empresas pilares listas para conectar tu talento con la industria.',
  transparencyNote:
    'Documento de propuesta. Las actividades, fechas, denominaciones y colaboraciones quedan sujetas a aprobación institucional, disponibilidad de recursos y coordinación con los órganos correspondientes de IEEE y la UTP.',
  institutionalUrl: 'https://ieee-utp-landing-page.vercel.app/',
  pdfPath: '/plan-de-trabajo-ieee-utp-2027.pdf',
  contactEmail: 'ieeesb.utp@gmail.com',
} as const;

export const VISUAL_MEDIA = {
  innovationLabHero:
    'https://images.unsplash.com/photo-1640955785023-1854685dae05?auto=format&fit=crop&w=1800&q=85',
  panelLab:
    'https://images.unsplash.com/photo-1731400800900-1bce57414c09?auto=format&fit=crop&w=1400&q=85',
  panelHackathons:
    'https://images.unsplash.com/photo-1529465230221-a0d10e46fcbb?auto=format&fit=crop&w=1400&q=85',
  panelCongresses:
    'https://images.unsplash.com/photo-1582192730841-2a682d7375f9?auto=format&fit=crop&w=1400&q=85',
  panelPodcast:
    'https://images.unsplash.com/photo-1532505282875-aff2e0311d4f?auto=format&fit=crop&w=1400&q=85',
  socialHardware:
    'https://images.unsplash.com/photo-1532186773960-85649e5cb70b?auto=format&fit=crop&w=1200&q=80',
  socialStage:
    'https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=1200&q=80',
} as const;

export const COMMITTEES: Committee[] = [
  {
    id: 'investigacion',
    index: '01',
    name: 'Comité de Investigación y Publicaciones',
    mission:
      'Fortalecer la cultura de investigación, la calidad metodológica y la difusión de resultados científicos de la Rama, coordinando con los directores de investigación de los capítulos sin reemplazar sus funciones.',
    initiatives: [
      'IEEE UTP Research Network',
      'Scientific Publishing Program',
      'IEEE UTP Student Research Journal (edición piloto)',
      'Research Monitoring trimestral',
      'Research Seminars',
    ],
    expectedResult:
      'Call for Papers gestionado, Research & Innovation Day, edición piloto de publicación digital estudiantil y 2–4 manuscritos preparados para convocatorias externas.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Establece criterios de calidad científica, dirige el Call for Papers y la línea editorial, y coordina el Research & Innovation Day.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Organiza el acompañamiento metodológico, coordina recepción/revisión de manuscritos y da seguimiento a hitos de investigación.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Administra bases, calendarios, declaraciones de originalidad, autorizaciones y repositorio de publicaciones.',
      },
    ],
  },
  {
    id: 'proyectos',
    index: '02',
    name: 'Comité de Proyectos e Innovación',
    mission:
      'Impulsar la creación, desarrollo, validación y documentación de proyectos tecnológicos digitales y físicos, promoviendo equipos interdisciplinarios y soluciones orientadas a problemas concretos.',
    initiatives: [
      'IEEE UTP Innovation Lab (inicio en formato digital)',
      'Interdisciplinary Projects Program',
      'IEEE UTP Open Projects',
      'IEEE UTP Hackathons 2027 (UrbanTech & HumanTech)',
      'Technology Transfer & Entrepreneurship',
    ],
    expectedResult:
      '3 a 5 proyectos interdisciplinarios con ficha técnica, repositorio y demostración; 2 hackathons ejecutados con ruta de continuidad; y portafolio de capacidades actualizado.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Dirige el portafolio de proyectos, propone criterios de priorización y revisa alcance, pertinencia y entregables.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Acompaña a los equipos en arquitectura, prototipos, simulaciones y pruebas; da seguimiento a hitos y riesgos.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Mantiene fichas de proyecto, repositorios, minutas, control de cambios y registro de entregables.',
      },
    ],
  },
  {
    id: 'alianzas',
    index: '03',
    name: 'Comité de Alianzas y Relaciones Institucionales',
    mission:
      'Construir y mantener relaciones de cooperación con empresas, universidades, centros de investigación, profesionales y organizaciones IEEE, generando oportunidades concretas para los capítulos y la Rama.',
    initiatives: [
      'IEEE UTP Strategic Partners Program (6 líneas)',
      'University Collaboration Network (LEAD UTP, DCS UTP y 9 universidades)',
      'Industry Talent Tracks',
      'Partner Portfolio',
    ],
    expectedResult:
      'Seis líneas de prospección documentadas por capítulo, registro de reuniones y al menos dos actividades piloto colaborativas formalizadas.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Lidera la estrategia de relaciones institucionales, valida propuestas y supervisa acuerdos sin declarar alianzas antes de su formalización.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Identifica organizaciones por especialidad, prepara propuestas de valor y coordina reuniones operativas.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Mantiene el registro institucional de contactos, actas, compromisos y documentación de colaboraciones autorizadas.',
      },
    ],
  },
  {
    id: 'eventos',
    index: '04',
    name: 'Comité de Eventos y Experiencias',
    mission:
      'Planificar y ejecutar eventos institucionales de alcance transversal, garantizando experiencias organizadas, inclusivas y complementarias a las actividades propias de los capítulos.',
    initiatives: [
      'IEEE UTP Tech Week (marco articulador)',
      'IEEE UTP Technology Summits (2 congresos)',
      'IEEE UTP Career & Industry Fair',
      'IEEE UTP Research & Innovation Expo',
      'IEEE UTP Connect Fest e integraciones',
    ],
    expectedResult:
      'Calendario general coordinado, 2 congresos presenciales, 2 hackathons con memoria de resultados y reportes de asistencia y lecciones aprendidas.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Define el calendario transversal, supervisa congresos y verifica que no se dupliquen ni interfieran agendas de capítulos.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Organiza la ejecución logística: espacios, inscripciones, acreditación, flujos, materiales y apoyo temporal de voluntarios.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Mantiene cronogramas, listas de verificación, registros de asistencia, encuestas, evidencias y memorias.',
      },
    ],
  },
  {
    id: 'formacion',
    index: '05',
    name: 'Comité de Formación, Talento y Membresía',
    mission:
      'Promover el desarrollo continuo de los miembros, facilitar su incorporación y permanencia, y conectar el talento estudiantil con oportunidades de aprendizaje, mentoría y desarrollo profesional.',
    initiatives: [
      'IEEE UTP Academy (4 bootcamps = 16 semanas)',
      'IEEE UTP Talent Bridge',
      'IEEE UTP Mentorship',
      'IEEE UTP Global Opportunities',
      'IEEE UTP Open Doors (captación y buddy system)',
    ],
    expectedResult:
      'Ruta de captación y permanencia, 4 bootcamps independientes de 4 semanas, 5 ponencias de desarrollo profesional y programa de reconocimiento basado en evidencias.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Dirige la estrategia de membresía y formación, coordina los 4 bootcamps y define criterios transparentes de reconocimiento.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Organiza convocatorias, bienvenida, coordinación con instructores/mentores y seguimiento de cohortes.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Mantiene registros de postulaciones, asistencia, evaluaciones, finalización, reconocimientos e historial formativo.',
      },
    ],
  },
  {
    id: 'comunicaciones',
    index: '06',
    name: 'Comité de Comunicaciones y Marketing',
    mission:
      'Fortalecer la identidad y posicionamiento de IEEE UTP, comunicar sus iniciativas y acercar la ingeniería, la investigación y las oportunidades de IEEE a la comunidad universitaria y al público externo.',
    initiatives: [
      'IEEE UTP Media (reels, entrevistas y cobertura)',
      'Frecuencia IEEE UTP — Tecnología sin filtros (6 episodios)',
      'IEEE UTP Research Stories',
      'IEEE UTP Campus Connect',
      'IEEE UTP Press & Outreach',
    ],
    expectedResult:
      'Calendario editorial, 6 episodios de Frecuencia IEEE UTP con 3–5 clips derivados por episodio, cobertura audiovisual y archivo reutilizable.',
    roles: [
      {
        role: 'Director',
        responsibility:
          'Dirige la identidad y estrategia de comunicación, aprueba la pauta editorial y supervisa la línea de Frecuencia IEEE UTP.',
      },
      {
        role: 'Codirector',
        responsibility:
          'Coordina producción gráfica y audiovisual, grabación, edición, publicación y cobertura de eventos.',
      },
      {
        role: 'Secretario',
        responsibility:
          'Mantiene calendario editorial, autorizaciones de imagen y voz, créditos, fuentes, métricas y evidencias de difusión.',
      },
    ],
  },
];

export const CONGRESSES: Congress[] = [
  {
    id: 'p2e-2027',
    name: 'P2E Congress 2027 — Physics to Engineering',
    dates: '17 al 21 de mayo de 2027',
    duration: '5 días presenciales',
    modality: 'Presencial (por coordinar con UTP)',
    focus: 'De la física fundamental a las tecnologías del futuro: instrumentación, cuántica, fusión, espacio y materiales.',
    leadCommittee: 'Comité de Eventos y Experiencias',
    dailyTracks: [
      'Día 1: Física de partículas e instrumentación científica',
      'Día 2: Tecnologías cuánticas y fotónica',
      'Día 3: Fusión nuclear, plasma y tecnologías energéticas',
      'Día 4: Espacio, gravitación y cosmología',
      'Día 5: Materiales avanzados y física computacional',
    ],
  },
  {
    id: 'data-ai-summit-2027',
    name: 'IEEE UTP Data & AI Engineering Summit 2027',
    dates: '18 al 22 de octubre de 2027',
    duration: '5 días presenciales',
    modality: 'Presencial (por coordinar con UTP)',
    focus: 'De los datos y modelos fundacionales hasta sistemas evaluados, MLOps/LLMOps y despliegue en ingeniería.',
    leadCommittee: 'Comité de Eventos y Experiencias + apoyo académico de CS',
    dailyTracks: [
      'Día 1: Ingeniería de datos y arquitecturas para toma de decisiones',
      'Día 2: Analítica predictiva e inteligencia para decisiones',
      'Día 3: Machine Learning, modelos fundacionales e IA generativa',
      'Día 4: IA aplicada a la ingeniería (edge AI, robótica, energía, salud)',
      'Día 5: IA confiable, MLOps/LLMOps y despliegue en producción',
    ],
  },
];

export const BOOTCAMPS: Bootcamp[] = [
  {
    id: 'bootcamp-1',
    index: '01',
    name: 'AI Builders Sprint',
    chapter: 'IEEE Computer Society (CS)',
    chapterTags: ['CS'],
    dates: '01–28 de febrero de 2027',
    duration: '4 semanas completas',
    deliverable: 'Aplicación inteligente documentada, evaluada y demostrable.',
  },
  {
    id: 'bootcamp-2',
    index: '02',
    name: 'Aerospace Engineering, Launch Operations & Space Exploration',
    chapter: 'IEEE Aerospace and Electronic Systems Society (AESS)',
    chapterTags: ['AESS'],
    dates: '05 de abril–02 de mayo de 2027',
    duration: '4 semanas completas',
    deliverable: 'Concepto y simulación de misión integrada (arquitectura, operaciones, navegación e instrumentación).',
  },
  {
    id: 'bootcamp-3',
    index: '03',
    name: 'Bioengineering, Biotechnology & Precision Medicine',
    chapter: 'IEEE Engineering in Medicine and Biology Society (EMBS)',
    chapterTags: ['EMBS'],
    dates: '05 de julio–01 de agosto de 2027',
    duration: '4 semanas completas',
    deliverable: 'Caso de estudio reproducible con análisis bioinformático, modelo computacional e in silico.',
  },
  {
    id: 'bootcamp-4',
    index: '04',
    name: 'Digital Twin & Industry 4.0 Sprint',
    chapter: 'IEEE RAS & IEEE PES',
    chapterTags: ['RAS', 'PES'],
    dates: '06 de septiembre–03 de octubre de 2027',
    duration: '4 semanas completas',
    deliverable: 'Gemelo digital demostrable conectado a datos reales o simulados con monitoreo y optimización.',
  },
];

export const HACKATHONS: Hackathon[] = [
  {
    id: 'urbantech',
    name: 'Hackathon 1 — UrbanTech: Smart & Resilient Lima',
    dates: '26–27 de junio de 2027',
    duration: '2 jornadas presenciales + seguimiento',
    focus: 'Soluciones para desafíos de ciudad o campus en movilidad, accesibilidad, energía, ambiente, conectividad y resiliencia.',
    technologies: ['IoT', 'IA', 'Analítica de datos', 'Sistemas embebidos', 'Redes', 'Automatización'],
  },
  {
    id: 'humantech',
    name: 'Hackathon 2 — HumanTech: Assistive & Biomedical Innovation',
    dates: '20–21 de noviembre de 2027',
    duration: '2 jornadas presenciales + seguimiento',
    focus: 'Tecnologías de asistencia, accesibilidad, rehabilitación no clínica, interacción humano-tecnología y bioinformática.',
    technologies: ['Diseño centrado en personas', 'Robótica', 'Sensores', 'Interfaces', 'IA', 'Bioinformática'],
  },
];

export const CAMPUSES: CampusNode[] = [
  {
    id: 'lima-centro',
    name: 'Lima Centro',
    roles: ['Director de Sede', 'Secretario de Sede'],
    focus: 'Coordinación local, captación de voluntarios, disponibilidad de espacios y reportes periódicos a Presidencia.',
  },
  {
    id: 'lima-sur',
    name: 'Lima Sur',
    roles: ['Director de Sede', 'Secretario de Sede'],
    focus: 'Descentralización territorial, logística de eventos transversales y articulación estudiantil en sede.',
  },
  {
    id: 'lima-norte',
    name: 'Lima Norte',
    roles: ['Director de Sede', 'Secretario de Sede'],
    focus: 'Impulso de convocatorias, registro de miembros locales y seguimiento de actividades IEEE UTP.',
  },
];

export const NETWORKS: UniversityNetwork[] = [
  {
    id: 'prn',
    acronym: 'PRN',
    name: 'Peru Robotics Network',
    spanishName: 'Red Peruana de Robótica Universitaria',
    foundingDate: '20 de marzo de 2027',
    focus: 'Robótica móvil, manipuladores, percepción e IA, control, sistemas embebidos, automatización y simulación.',
    initiatives: ['PRN Research & Build Circles', 'PRN Industry & Talent Forum'],
  },
  {
    id: 'pbbn',
    acronym: 'PBBN',
    name: 'Peru Bioengineering & Bioinformatics Network',
    spanishName: 'Red Peruana de Bioingeniería y Bioinformática',
    foundingDate: '12 de junio de 2027',
    focus: 'Genómica computacional, datos ómicos, IA para medicina de precisión, modelado de proteínas y organ-on-a-chip in silico.',
    initiatives: ['BioData Research Circles', 'Bioengineering Research & Talent Forum'],
  },
];

export const PODCAST = {
  title: 'Frecuencia IEEE UTP — Tecnología sin filtros',
  format: 'Podcast audiovisual institucional — 06 episodios en 2027 (3–5 clips por episodio)',
  sections: [
    'Radar Tech',
    'Dentro del laboratorio',
    'Debate sin humo',
    'Proyecto bajo lupa',
    'Chisme Tech Verificado',
    'Lo que viene',
  ],
  episodes: [
    { number: '01', month: 'Enero', date: '22 de enero', title: 'IEEE UTP al aire: comunidad, capítulos y oportunidades' },
    { number: '02', month: 'Marzo', date: '27 de marzo', title: 'Robótica, automatización y sistemas inteligentes' },
    { number: '03', month: 'Mayo', date: '28 de mayo', title: 'Physics to Engineering, energía y tecnologías de frontera' },
    { number: '04', month: 'Julio', date: '30 de julio', title: 'Bioingeniería, IA, genómica y medicina de precisión' },
    { number: '05', month: 'Setiembre', date: '24 de setiembre', title: 'IA, privacidad y controversias tecnológicas verificadas' },
    { number: '06', month: 'Octubre', date: '29 de octubre', title: 'Proyectos, hackathons, innovación y próximos retos' },
  ] satisfies PodcastEpisode[],
};

export const PILLAR_COMPANIES: PillarCompanyLine[] = [
  {
    chapter: 'IEEE RAS',
    chapterId: 'RAS',
    specialization: 'Robótica, automatización, control, simulación, plataformas y herramientas de desarrollo.',
    status: 'Por definir',
  },
  {
    chapter: 'IEEE PES',
    chapterId: 'PES',
    specialization: 'Sistemas eléctricos de potencia, redes, energía renovable, electrónica de potencia y eficiencia energética.',
    status: 'Por definir',
  },
  {
    chapter: 'IEEE EMBS',
    chapterId: 'EMBS',
    specialization: 'Bioingeniería, tecnología clínica, diagnóstico, bioinformática, dispositivos médicos e investigación biomédica.',
    status: 'Por definir',
  },
  {
    chapter: 'IEEE AESS',
    chapterId: 'AESS',
    specialization: 'Ingeniería aeroespacial, aeronáutica, satélites, sistemas de misión, navegación y operaciones espaciales.',
    status: 'Por definir',
  },
  {
    chapter: 'IEEE CS',
    chapterId: 'CS',
    specialization: 'Inteligencia artificial, ciencia de datos, desarrollo de software, cloud, ciberseguridad y arquitectura de sistemas.',
    status: 'Por definir',
  },
  {
    chapter: 'IEEE ComSoc',
    chapterId: 'ComSoc',
    specialization: 'Telecomunicaciones, redes, radiofrecuencia, conectividad, sistemas inalámbricos y comunicaciones satelitales.',
    status: 'Por definir',
  },
];

export const SOCIAL_PROJECTS: SocialProject[] = [
  {
    id: 'alegria',
    index: '01',
    name: 'IEEE UTP — Alegría que Inspira',
    date: '30 de abril de 2027',
    beneficiaries: 'Niños y adolescentes en institución de acogida',
    objective:
      'Brindar una jornada de acompañamiento y alegría mediante donaciones útiles, dinámicas recreativas y demostraciones seguras de robótica y ciencia.',
    safeguard: 'Sin exposición a electricidad/piezas pequeñas ni uso como campaña de reclutamiento; autorización de imagen.',
  },
  {
    id: 'acompanar',
    index: '02',
    name: 'IEEE UTP — Acompañar también es Cuidar',
    date: '23 de julio de 2027',
    beneficiaries: 'Residentes adultos mayores',
    objective:
      'Promover compañía, escucha y bienestar con juegos de memoria, cultura y alfabetización digital básica solicitada.',
    safeguard: 'Sin intervenciones médicas ni invasión de privacidad; respeto pleno de accesibilidad y consentimiento.',
  },
  {
    id: 'ciencia-colegio',
    index: '03',
    name: 'IEEE UTP — Ciencia en tu Colegio',
    date: '21 de agosto de 2027',
    beneficiaries: 'Estudiantes de educación básica',
    objective:
      'Feria tecnológica escolar por estaciones (física/energía, robótica, programación, IA responsable y muestra de proyectos).',
    safeguard: 'Contenidos diferenciados por edad, sin voltajes ni equipos de riesgo; deja material didáctico reutilizable.',
  },
  {
    id: 'raices',
    index: '04',
    name: 'IEEE UTP — Raíces para el Futuro',
    date: '13 de noviembre de 2027',
    beneficiaries: 'Comunidad y espacios verdes autorizados',
    objective:
      'Jornada de arborización con educación ambiental, selección técnica de especies y seguimiento de supervivencia a 30, 60 y 90 días.',
    safeguard: 'Prohibido plantar sin autorización o introducir especies invasoras; registro transparente de supervivencia.',
  },
];

export const SCHEDULE_2027: ScheduleItem[] = [
  // Q1: Enero - Marzo
  {
    id: 'q1-plan',
    quarter: 'Q1',
    month: 'ENERO',
    day: '16 (sáb.)',
    activity: 'Presentación del Plan 2027, lanzamiento de comités y coordinación de Directores/Secretarios de Sede',
    committee: 'Presidencia + Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Institucional',
  },
  {
    id: 'q1-pod1',
    quarter: 'Q1',
    month: 'ENERO',
    day: '22 (vie.)',
    activity: 'Frecuencia IEEE UTP — Ep. 01: IEEE UTP al aire; comunidad, capítulos y oportunidades',
    committee: 'Comunicaciones y Marketing',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Podcast',
  },
  {
    id: 'q1-prof1',
    quarter: 'Q1',
    month: 'ENERO',
    day: '29 (vie.)',
    activity: 'Ponencia de desarrollo profesional 1: Del aula al primer empleo — CV, LinkedIn y portafolio técnico',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q1-boot1',
    quarter: 'Q1',
    month: 'FEBRERO',
    day: '01–28 feb. (4 sem.)',
    activity: 'Bootcamp 1 — AI Builders Sprint (CS): programa independiente de cuatro semanas',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS'],
    category: 'Bootcamp',
  },
  {
    id: 'q1-cfp',
    quarter: 'Q1',
    month: 'FEBRERO',
    day: '12 (vie.)',
    activity: 'Lanzamiento del Call for Papers IEEE UTP 2027',
    committee: 'Investigación y Publicaciones',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Institucional',
  },
  {
    id: 'q1-nicho1',
    quarter: 'Q1',
    month: 'FEBRERO',
    day: '19 (vie.)',
    activity: 'Ponencia de nicho 1: Computación cuántica para ingenieros',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['CS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q1-openhouse',
    quarter: 'Q1',
    month: 'FEBRERO',
    day: '26 (vie.)',
    activity: 'IEEE UTP Open House / Campus Connect y proceso de onboarding',
    committee: 'Formación, Talento y Membresía + Comunicaciones',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q1-nicho2',
    quarter: 'Q1',
    month: 'MARZO',
    day: '12 (vie.)',
    activity: 'Ponencia de nicho 2: Sensores cuánticos y fotónica',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['ComSoc', 'AESS', 'EMBS'],
    category: 'Ponencia',
  },
  {
    id: 'q1-prn',
    quarter: 'Q1',
    month: 'MARZO',
    day: '20 (sáb.)',
    activity: 'Encuentro fundador de Peru Robotics Network (PRN)',
    committee: 'Investigación y Publicaciones + Proyectos e Innovación',
    chapters: ['RAS'],
    category: 'Red',
  },
  {
    id: 'q1-prof2',
    quarter: 'Q1',
    month: 'MARZO',
    day: '26 (vie.)',
    activity: 'Ponencia de desarrollo profesional 2: Liderazgo sin cargo — coordinación, delegación y feedback',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q1-pod2',
    quarter: 'Q1',
    month: 'MARZO',
    day: '27 (sáb.)',
    activity: 'Frecuencia IEEE UTP — Ep. 02: robótica, automatización y sistemas inteligentes',
    committee: 'Comunicaciones y Marketing',
    chapters: ['RAS', 'CS'],
    category: 'Podcast',
  },

  // Q2: Abril - Junio
  {
    id: 'q2-boot2',
    quarter: 'Q2',
    month: 'ABRIL',
    day: '05 abr.–02 may. (4 sem.)',
    activity: 'Bootcamp 2 — Aerospace Engineering, Launch Operations & Space Exploration (AESS)',
    committee: 'Formación, Talento y Membresía',
    chapters: ['AESS'],
    category: 'Bootcamp',
  },
  {
    id: 'q2-nicho3',
    quarter: 'Q2',
    month: 'ABRIL',
    day: '09 (vie.)',
    activity: 'Ponencia de nicho 3: Aceleradores de partículas y detectores',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['AESS', 'PES'],
    category: 'Ponencia',
  },
  {
    id: 'q2-int1',
    quarter: 'Q2',
    month: 'ABRIL',
    day: '16 (vie.)',
    activity: 'Integración 1: salida científica al Planetario Nacional Mutsumi Ishitsuka (IGP)',
    committee: 'Eventos y Experiencias',
    chapters: ['AESS', 'CS', 'RAS', 'PES', 'EMBS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q2-prof3',
    quarter: 'Q2',
    month: 'ABRIL',
    day: '23 (vie.)',
    activity: 'Ponencia de desarrollo profesional 3: Presenta tu proyecto en cinco minutos — storytelling y pitch',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q2-rs1',
    quarter: 'Q2',
    month: 'ABRIL',
    day: '30 (vie.)',
    activity: 'Responsabilidad social 1: IEEE UTP — Alegría que Inspira',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Social',
  },
  {
    id: 'q2-nicho4',
    quarter: 'Q2',
    month: 'MAYO',
    day: '07 (vie.)',
    activity: 'Ponencia de nicho 4: Fusión nuclear y física de plasma',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['PES'],
    category: 'Ponencia',
  },
  {
    id: 'q2-p2e',
    quarter: 'Q2',
    month: 'MAYO',
    day: '17–21 (lun. a vie.)',
    activity: 'P2E Congress 2027 — Physics to Engineering (congreso presencial de cinco días)',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['PES', 'AESS', 'ComSoc', 'CS', 'RAS', 'EMBS'],
    category: 'Congreso',
  },
  {
    id: 'q2-pod3',
    quarter: 'Q2',
    month: 'MAYO',
    day: '28 (vie.)',
    activity: 'Frecuencia IEEE UTP — Ep. 03: Physics to Engineering, energía y tecnologías de frontera',
    committee: 'Comunicaciones y Marketing',
    chapters: ['PES', 'AESS'],
    category: 'Podcast',
  },
  {
    id: 'q2-games',
    quarter: 'Q2',
    month: 'MAYO',
    day: '29 (sáb.)',
    activity: 'IEEE UTP Interchapter Games: deportes, eSports y ajedrez',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q2-nicho5',
    quarter: 'Q2',
    month: 'JUNIO',
    day: '11 (vie.)',
    activity: 'Ponencia de nicho 5: Agujeros negros y ondas gravitacionales',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q2-pbbn',
    quarter: 'Q2',
    month: 'JUNIO',
    day: '12 (sáb.)',
    activity: 'Encuentro fundador de Peru Bioengineering & Bioinformatics Network (PBBN)',
    committee: 'Investigación y Publicaciones + Proyectos e Innovación',
    chapters: ['EMBS'],
    category: 'Red',
  },
  {
    id: 'q2-prof4',
    quarter: 'Q2',
    month: 'JUNIO',
    day: '18 (vie.)',
    activity: 'Ponencia de desarrollo profesional 4: Productividad sostenible — prioridades y gestión de carga',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q2-hack1',
    quarter: 'Q2',
    month: 'JUNIO',
    day: '26–27 (sáb. y dom.)',
    activity: 'IEEE UTP Hackathon 1 — UrbanTech: Smart & Resilient Lima (dos jornadas)',
    committee: 'Proyectos e Innovación + Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'ComSoc'],
    category: 'Hackathon',
  },

  // Q3: Julio - Setiembre
  {
    id: 'q3-rev1',
    quarter: 'Q3',
    month: 'JULIO',
    day: '02 (vie.)',
    activity: 'Revisión post-hackathon 1: evaluación de entregables y selección de equipos para continuidad',
    committee: 'Proyectos e Innovación + Investigación y Publicaciones',
    chapters: ['CS', 'RAS', 'PES', 'ComSoc'],
    category: 'Hackathon',
  },
  {
    id: 'q3-boot3',
    quarter: 'Q3',
    month: 'JULIO',
    day: '05 jul.–01 ago. (4 sem.)',
    activity: 'Bootcamp 3 — Bioengineering, Biotechnology & Precision Medicine (EMBS)',
    committee: 'Formación, Talento y Membresía',
    chapters: ['EMBS'],
    category: 'Bootcamp',
  },
  {
    id: 'q3-nicho6',
    quarter: 'Q3',
    month: 'JULIO',
    day: '09 (vie.)',
    activity: 'Ponencia de nicho 6: Teledetección satelital e IA geoespacial',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['AESS', 'CS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q3-nicho7',
    quarter: 'Q3',
    month: 'JULIO',
    day: '16 (vie.)',
    activity: 'Ponencia de nicho 7: Mecánica orbital y control de actitud',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['AESS'],
    category: 'Ponencia',
  },
  {
    id: 'q3-rs2',
    quarter: 'Q3',
    month: 'JULIO',
    day: '23 (vie.)',
    activity: 'Responsabilidad social 2: IEEE UTP — Acompañar también es Cuidar',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['EMBS', 'CS', 'RAS', 'PES', 'AESS', 'ComSoc'],
    category: 'Social',
  },
  {
    id: 'q3-pod4',
    quarter: 'Q3',
    month: 'JULIO',
    day: '30 (vie.)',
    activity: 'Frecuencia IEEE UTP — Ep. 04: bioingeniería, IA, genómica y medicina de precisión',
    committee: 'Comunicaciones y Marketing',
    chapters: ['EMBS', 'CS'],
    category: 'Podcast',
  },
  {
    id: 'q3-revsem',
    quarter: 'Q3',
    month: 'AGOSTO',
    day: '06 (vie.)',
    activity: 'Revisión semestral de comités y sedes: evaluación de avances, riesgos y ajuste de calendario',
    committee: 'Presidencia + Directores de Comité + Directores de Sede',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Institucional',
  },
  {
    id: 'q3-rs3',
    quarter: 'Q3',
    month: 'AGOSTO',
    day: '21 (sáb.)',
    activity: 'Responsabilidad social 3: IEEE UTP — Ciencia en tu Colegio',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Social',
  },
  {
    id: 'q3-fair',
    quarter: 'Q3',
    month: 'AGOSTO',
    day: '28 (sáb.)',
    activity: 'IEEE UTP Career & Industry Fair — encuentro de talento y oportunidades profesionales',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q3-nicho8',
    quarter: 'Q3',
    month: 'SETIEMBRE',
    day: '03 (vie.)',
    activity: 'Ponencia de nicho 8: Secuenciación NGS y análisis de variantes',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['EMBS'],
    category: 'Ponencia',
  },
  {
    id: 'q3-boot4',
    quarter: 'Q3',
    month: 'SETIEMBRE',
    day: '06 sep.–03 oct. (4 sem.)',
    activity: 'Bootcamp 4 — Digital Twin & Industry 4.0 Sprint (RAS/PES)',
    committee: 'Formación, Talento y Membresía',
    chapters: ['RAS', 'PES'],
    category: 'Bootcamp',
  },
  {
    id: 'q3-prof5',
    quarter: 'Q3',
    month: 'SETIEMBRE',
    day: '10 (vie.)',
    activity: 'Ponencia de desarrollo profesional 5: Del voluntariado al resultado — gestión de proyectos y equipos',
    committee: 'Formación, Talento y Membresía',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Ponencia',
  },
  {
    id: 'q3-int2',
    quarter: 'Q3',
    month: 'SETIEMBRE',
    day: '19 (dom.)',
    activity: 'Integración 2: salida grupal al Circuito Mágico del Agua',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q3-pod5',
    quarter: 'Q3',
    month: 'SETIEMBRE',
    day: '24 (vie.)',
    activity: 'Frecuencia IEEE UTP — Ep. 05: IA, privacidad y controversias tecnológicas verificadas',
    committee: 'Comunicaciones y Marketing',
    chapters: ['CS', 'ComSoc'],
    category: 'Podcast',
  },

  // Q4: Octubre - Diciembre
  {
    id: 'q4-nicho9',
    quarter: 'Q4',
    month: 'OCTUBRE',
    day: '15 (vie.)',
    activity: 'Ponencia de nicho 9: IA para estructura y diseño de proteínas',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['EMBS', 'CS'],
    category: 'Ponencia',
  },
  {
    id: 'q4-summit',
    quarter: 'Q4',
    month: 'OCTUBRE',
    day: '18–22 (lun. a vie.)',
    activity: 'IEEE UTP Data & AI Engineering Summit 2027 — congreso presencial de cinco días',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'ComSoc', 'EMBS', 'RAS', 'PES', 'AESS'],
    category: 'Congreso',
  },
  {
    id: 'q4-pod6',
    quarter: 'Q4',
    month: 'OCTUBRE',
    day: '29 (vie.)',
    activity: 'Frecuencia IEEE UTP — Ep. 06: proyectos, hackathons, innovación y próximos retos',
    committee: 'Comunicaciones y Marketing',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Podcast',
  },
  {
    id: 'q4-minecraft',
    quarter: 'Q4',
    month: 'OCTUBRE',
    day: '30 (sáb.)',
    activity: 'IEEE UTP Block Survival — Interchapter Edition (Minecraft)',
    committee: 'Eventos y Experiencias',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q4-nicho10',
    quarter: 'Q4',
    month: 'NOVIEMBRE',
    day: '05 (vie.)',
    activity: 'Ponencia de nicho 10: Computación neuromórfica y redes SNN',
    committee: 'Eventos y Experiencias + Formación',
    chapters: ['CS', 'RAS'],
    category: 'Ponencia',
  },
  {
    id: 'q4-rs4',
    quarter: 'Q4',
    month: 'NOVIEMBRE',
    day: '13 (sáb.)',
    activity: 'Responsabilidad social 4: IEEE UTP — Raíces para el Futuro (arborización y seguimiento)',
    committee: 'Eventos y Experiencias + Formación, Talento y Membresía',
    chapters: ['PES', 'CS', 'RAS', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Social',
  },
  {
    id: 'q4-hack2',
    quarter: 'Q4',
    month: 'NOVIEMBRE',
    day: '20–21 (sáb. y dom.)',
    activity: 'IEEE UTP Hackathon 2 — HumanTech: Assistive & Biomedical Innovation (dos jornadas)',
    committee: 'Proyectos e Innovación + Eventos y Experiencias',
    chapters: ['EMBS', 'RAS', 'CS'],
    category: 'Hackathon',
  },
  {
    id: 'q4-connect',
    quarter: 'Q4',
    month: 'NOVIEMBRE',
    day: '26 (vie.)',
    activity: 'IEEE UTP Connect Fest — Beyond Engineering',
    committee: 'Eventos y Experiencias + Comunicaciones',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Comunidad',
  },
  {
    id: 'q4-rev2',
    quarter: 'Q4',
    month: 'DICIEMBRE',
    day: '03 (vie.)',
    activity: 'Revisión post-hackathon 2: evaluación de entregables y continuidad de proyectos',
    committee: 'Proyectos e Innovación + Investigación y Publicaciones',
    chapters: ['EMBS', 'RAS', 'CS'],
    category: 'Hackathon',
  },
  {
    id: 'q4-riday',
    quarter: 'Q4',
    month: 'DICIEMBRE',
    day: '10 (vie.)',
    activity: 'IEEE UTP Research & Innovation Day: presentación de trabajos, pósteres y prototipos',
    committee: 'Investigación y Publicaciones + Proyectos e Innovación + Eventos',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Institucional',
  },
  {
    id: 'q4-cierre',
    quarter: 'Q4',
    month: 'DICIEMBRE',
    day: '17 (vie.)',
    activity: 'Publicación piloto de la revista estudiantil y reconocimiento de voluntarios',
    committee: 'Investigación y Publicaciones + Formación + Comunicaciones',
    chapters: ['CS', 'RAS', 'PES', 'EMBS', 'AESS', 'ComSoc'],
    category: 'Institucional',
  },
];

export const CHAPTER_FILTERS: { id: ChapterFilter; label: string }[] = [
  { id: 'Todos', label: 'Todos' },
  { id: 'CS', label: 'CS' },
  { id: 'RAS', label: 'RAS' },
  { id: 'PES', label: 'PES' },
  { id: 'EMBS', label: 'EMBS' },
  { id: 'AESS', label: 'AESS' },
  { id: 'ComSoc', label: 'ComSoc' },
];

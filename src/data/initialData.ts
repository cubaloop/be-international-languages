import { TeacherProfile, Lesson, DiagnosticQuestion, PlatformStats } from '../types';

export const initialTeacher: TeacherProfile = {
  id: 'teacher-carol',
  name: 'Carol Serra',
  title: 'Certified Language Educator & Pedagogist',
  headline: 'Spanish & English Teacher | Certified DELE Examiner (Instituto Cervantes) | EF SET C2 Proficient | TESOL/TEFL',
  bio: 'Enthusiastic Spanish and English Teacher and Certified DELE Examiner with a pedagogical degree. Experienced in teaching children, adolescents, and adults in Dubai & Abu Dhabi. Skilled in communicative methodologies, classroom management, and leveraging EdTech & AI tools to create engaging, student-centered learning environments.',
  avatar: './assets/images/carol-serra.jpg',
  location: 'Dubai & Abu Dhabi, United Arab Emirates (GST / UTC+4)',
  languages: ['Spanish (Native)', 'English (C2 Proficient — EF SET 80/100)'],
  hourlyRate: 18,
  trialRate: 0,
  rating: 5.0,
  reviewsCount: 18,
  hoursTaught: 420,
  qualifications: [
    "Bachelor's Degree in Foreign Languages (English–Spanish) — Pedagogical Specialization (2024)",
    'Certified DELE Examiner — Instituto Cervantes',
    'World TESOL Academy: 120-hour Accredited TESOL/TEFL Certification',
    'EF SET English Certificate: C2 Proficient (80/100)'
  ],
  certifications: [
    'The Spanish School of Abu Dhabi — Spanish Teacher (July 2026 – Present | Children to Adults)',
    'A To Z Language Institute — English & Spanish Teacher, Dubai, UAE (May 2026 – November 2026)',
    'Carlos J. Finlay School / Language Academy — Primary & Secondary Education (2022 – 2025)'
  ],
  videoUrl: 'https://www.youtube.com/embed/1mHjMNZZvFo',
  googleCalendarConnected: true,
  zoomConnected: true,
  zoomMeetingLink: 'https://zoom.us/j/84920194812',
  whatsapp: '+971564317976',
  specialties: [
    'Official DELE Exam Preparation (A1–C1)',
    'Interactive Gamified Spanish (ELE) for Kids & Adults',
    'Conversational Spanish (ELE) for Expats',
    'Business English & Job Interview Prep (STAR)',
    'Accelerated 12-Week Fluency Roadmaps'
  ]
};

export const initialLessons: Lesson[] = [
  {
    id: 'les-en-01',
    title: 'Mastering the STAR Technique for English Job Interviews',
    titleEs: 'Dominando la Técnica STAR para Entrevistas de Trabajo en Inglés',
    description: 'Learn how to structure clear, high-impact answers for behavioral job interviews in international companies.',
    descriptionEs: 'Aprende a estructurar respuestas de alto impacto para entrevistas laborales en empresas internacionales.',
    language: 'English',
    level: 'B2',
    category: 'Business English',
    categoryEs: 'Inglés de Negocios',
    duration: '22 min',
    videoUrl: 'https://www.youtube.com/embed/1mHjMNZZvFo',
    thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    downloadableResourceUrl: '#',
    resourceName: 'STAR_Method_Interview_Cheatsheet.pdf',
    keyTakeaways: [
      'Deconstruct Situation, Task, Action, and Result in under 90 seconds.',
      'Active power verbs for corporate leadership.',
      'How to articulate setbacks positively.'
    ],
    keyTakeawaysEs: [
      'Desglosa Situación, Tarea, Acción y Resultado en menos de 90 segundos.',
      'Verbos de acción para liderazgo corporativo.',
      'Cómo articular lecciones aprendidas de forma positiva.'
    ]
  },
  {
    id: 'les-es-01',
    title: 'Conversational Spanish: Essential Past Tenses (Pretérito vs. Indefinido)',
    titleEs: 'Español Conversacional: El Secreto de los Pasados (Pretérito vs. Imperfecto)',
    description: 'Stop getting confused between imperfecto and indefinido with Carol’s visual storytelling method.',
    descriptionEs: 'Deja de confundirte entre el imperfecto y el indefinido con la técnica visual de narrativa de Carol.',
    language: 'Spanish',
    level: 'B1',
    category: 'Conversational Spanish',
    categoryEs: 'Español Conversacional',
    duration: '18 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80',
    downloadableResourceUrl: '#',
    resourceName: 'Spanish_Past_Tenses_Visual_Map.pdf',
    keyTakeaways: [
      'The "Photo vs. Movie" visual rule for past actions.',
      'Time trigger keywords that unlock the right tense automatically.',
      'Real conversation drills for everyday storytelling.'
    ],
    keyTakeawaysEs: [
      'La regla visual de "Foto vs. Película" para acciones pasadas.',
      'Palabras temporales que activan el tiempo verbal correcto automáticamente.',
      'Ejercicios prácticos de conversación para anécdotas cotidianas.'
    ]
  },
  {
    id: 'les-en-02',
    title: 'Executive English Email & Negotiation Phrasing',
    titleEs: 'Emails Ejecutivos en Inglés y Fórmulas de Negociación',
    description: 'Polite, assertive, and natural professional correspondence for modern corporate environments.',
    descriptionEs: 'Correspondencia profesional educada, asertiva y natural para entornos corporativos globales.',
    language: 'English',
    level: 'B1',
    category: 'Business English',
    categoryEs: 'Inglés de Negocios',
    duration: '25 min',
    videoUrl: 'https://www.youtube.com/embed/mK9K12WlJpM',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    downloadableResourceUrl: '#',
    resourceName: 'Executive_Email_Templates_Pack.pdf',
    keyTakeaways: [
      'Softening phrases to deliver sensitive news diplomatically.',
      'How to follow up without sounding aggressive.',
      'High-converting call to actions for business emails.'
    ],
    keyTakeawaysEs: [
      'Frases diplomáticas para comunicar noticias delicadas con tacto.',
      'Cómo dar seguimiento a propuestas sin sonar insistente.',
      'Llamadas a la acción efectivas para correos comerciales.'
    ]
  },
  {
    id: 'les-es-02',
    title: 'Spanish for Expats: Supermarket, Restaurants & Dubai/Global Living',
    titleEs: 'Español para Expatriados: Supermercado, Restaurantes y Vida Diaria',
    description: 'Practical immersion survival guide for dining out, ordering food, and polite social exchanges in Spanish.',
    descriptionEs: 'Guía práctica de inmersión para pedir en restaurantes, hacer compras y conversar con soltura.',
    language: 'Spanish',
    level: 'A2',
    category: 'Expats & Travel',
    categoryEs: 'Expatriados y Viajes',
    duration: '16 min',
    videoUrl: 'https://www.youtube.com/embed/01j1p5V8a6E',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    downloadableResourceUrl: '#',
    resourceName: 'Expat_Spanish_Dining_PocketGuide.pdf',
    keyTakeaways: [
      'Polite ordering phrases beyond "Quiero...".',
      'Handling dietary restrictions and custom requests.',
      'Cultural nuances and friendly small talk.'
    ],
    keyTakeawaysEs: [
      'Frases educadas para ordenar más allá del "Quiero...".',
      'Cómo pedir adaptaciones dietéticas o platos especiales.',
      'Detalles culturales y cortesía natural.'
    ]
  },
  {
    id: 'les-es-real-01',
    title: 'Pronouns & Ser vs. Estar Mastery',
    titleEs: 'Pronombres y el Secreto de Ser vs. Estar',
    description: 'Clear visual framework contrasting permanent identity (ser) with states, locations, and feelings (estar).',
    descriptionEs: 'Guía visual para dominar la identidad permanente (ser) frente a estados, lugares y emociones (estar).',
    language: 'Spanish',
    level: 'A1',
    category: 'Grammar Lab',
    categoryEs: 'Laboratorio de Gramática',
    duration: '45 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: './assets/images/lolo_welcome.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Play Interactive Deck — Lolo Arcade',
    keyTakeaways: [
      'Subject pronouns in real everyday conversation.',
      'Visual rule: DOCTOR (Ser) vs. PLACE (Estar).',
      'Adjectives that change meaning (ser listo / estar listo).'
    ],
    keyTakeawaysEs: [
      'Pronombres personales en conversación real.',
      'Regla visual: identidad (Ser) vs. estado/lugar (Estar).',
      'Adjetivos que cambian de significado con ser y estar.'
    ]
  },
  {
    id: 'les-es-real-02',
    title: "Stem-Changing 'Boot' Verbs (La Bota) & Reflexive Routines",
    titleEs: "Verbos de 'La Bota' y Rutinas Reflexivas",
    description: "Master e→ie, o→ue, and e→i stem changes visually with Carol's boot diagram and reflexive daily verbs.",
    descriptionEs: 'Domina los cambios vocálicos e→ie, o→ue y e→i con el esquema visual de La Bota y verbos reflexivos.',
    language: 'Spanish',
    level: 'A2',
    category: 'Grammar Lab',
    categoryEs: 'Laboratorio de Gramática',
    duration: '50 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: './assets/images/lolo_thinking.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Practice Boot Verbs — Lolo Arcade',
    keyTakeaways: [
      'Why nosotros/vosotros stay outside the boot.',
      'Reflexive pronouns (me, te, se, nos, os, se) in daily life.',
      'Building a fluent morning-to-night story.'
    ],
    keyTakeawaysEs: [
      'Por qué nosotros y vosotros quedan fuera de la bota.',
      'Pronombres reflexivos en la rutina diaria.',
      'Narrar tu día de principio a fin con fluidez.'
    ]
  },
  {
    id: 'les-es-real-03',
    title: 'Birthday Celebrations & Hispanic Culture (B1.3)',
    titleEs: 'Celebraciones y Cumpleaños en el Mundo Hispano (B1.3)',
    description: 'Communicative speaking workshop exploring celebrations, polite invitations, wishes, and cultural traditions.',
    descriptionEs: 'Taller comunicativo sobre celebraciones, invitaciones, deseos y tradiciones hispanas.',
    language: 'Spanish',
    level: 'B1',
    category: 'Culture & Speaking',
    categoryEs: 'Cultura y Conversación',
    duration: '60 min',
    videoUrl: 'https://www.youtube.com/embed/01j1p5V8a6E',
    thumbnail: './assets/images/lolo_celebrate.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Play Culture Deck — Lolo Arcade',
    keyTakeaways: [
      'Polite invitations & accepting or declining naturally.',
      'Subjunctive wishes: ¡Que cumplas muchos más!',
      'Cultural comparisons across Spain, Latin America & UAE.'
    ],
    keyTakeawaysEs: [
      'Invitar, aceptar y declinar con cortesía natural.',
      'Deseos con subjuntivo: ¡Que lo pases genial!',
      'Comparaciones culturales España, Latinoamérica y EAU.'
    ]
  },
  {
    id: 'les-es-real-04',
    title: 'Travel Conversation Club: Airports, Cities & Culture',
    titleEs: 'Club de Conversación: Viajes, Ciudades y Cultura',
    description: 'Interactive speaking club focused on navigating real travel situations, asking tips, and sharing anecdotes.',
    descriptionEs: 'Club de conversación interactivo para situaciones reales de viaje, recomendaciones y anécdotas.',
    language: 'Spanish',
    level: 'A2',
    category: 'Expats & Travel',
    categoryEs: 'Expatriados y Viajes',
    duration: '60 min',
    videoUrl: 'https://www.youtube.com/embed/01j1p5V8a6E',
    thumbnail: './assets/images/lolo_explorer.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Play Escape Map — Lolo Arcade',
    keyTakeaways: [
      'Asking directions and local recommendations politely.',
      'Role-plays for check-in, hotels & excursions.',
      'Natural connectors for telling travel stories.'
    ],
    keyTakeawaysEs: [
      'Pedir direcciones y recomendaciones locales con soltura.',
      'Role-plays reales de check-in, hotel y excursiones.',
      'Conectores naturales para contar anécdotas de viaje.'
    ]
  },
  {
    id: 'les-es-real-05',
    title: 'Kids Immersion: Hobbies, Alphabet & Play (Ages 5–11)',
    titleEs: 'Inmersión Infantil: Pasatiempos, Alfabeto y Juegos (5–11 años)',
    description: 'Play-based visual lesson helping young learners talk about hobbies, sports, alphabet, and numbers with joy.',
    descriptionEs: 'Clase visual lúdica para que los niños hablen de pasatiempos, deportes, alfabeto y números jugando.',
    language: 'Spanish',
    level: 'A1',
    category: 'Kids Spanish',
    categoryEs: 'Español para Niños',
    duration: '40 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: './assets/images/lolo_encourage.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Play Kids Arcade — Lolo Arcade',
    keyTakeaways: [
      'Expressing likes: me gusta / no me gusta.',
      'Action verbs for games, music & weekend fun.',
      'Spanish alphabet phonics & counting 1–100.'
    ],
    keyTakeawaysEs: [
      'Expresar gustos: me gusta / no me gusta.',
      'Verbos de acción para juegos, música y deporte.',
      'Sonidos del alfabeto y números del 1 al 100.'
    ]
  },
  {
    id: 'les-es-real-06',
    title: 'Complete Beginners Spanish Bootcamp (A1 Foundations)',
    titleEs: 'Bootcamp Inicial de Español A1: Primeras Conversaciones',
    description: 'Structured zero-to-speaking introduction covering greetings, pronunciation, numbers, gender, and core verbs.',
    descriptionEs: 'Introducción estructurada desde cero: saludos, pronunciación, números, género y verbos esenciales.',
    language: 'Spanish',
    level: 'A1',
    category: 'Beginners A1',
    categoryEs: 'Principiantes A1',
    duration: '90 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: './assets/images/lolo_welcome.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Start A1 Game — Lolo Arcade',
    keyTakeaways: [
      'Confident Spanish self-introductions from Day 1.',
      'Silent H, Ñ, RR and natural stress rules.',
      'High-frequency verbs: ser, estar, tener, ir.'
    ],
    keyTakeawaysEs: [
      'Presentarte en español desde la primera sesión.',
      'H muda, Ñ, RR y acentuación natural.',
      'Verbos esenciales: ser, estar, tener e ir.'
    ]
  },
  {
    id: 'les-es-real-07',
    title: 'Heritage Speakers Workshop: Reading & Verb Accuracy',
    titleEs: 'Taller para Hablantes de Herencia: Lectura y Verbos',
    description: 'Targeted workshop refining reading comprehension, accent marks, and formal verb accuracy for bilingual learners.',
    descriptionEs: 'Taller especializado para perfeccionar comprensión lectora, tildes y precisión verbal en alumnos bilingües.',
    language: 'Spanish',
    level: 'B2',
    category: 'DELE & Fluency',
    categoryEs: 'DELE y Fluidez',
    duration: '60 min',
    videoUrl: 'https://www.youtube.com/embed/d23nE7w27V4',
    thumbnail: './assets/images/lolo_thinking.jpg',
    downloadableResourceUrl: 'https://cubaloop.github.io/lolo-espanol-arcade/',
    resourceName: 'Practice DELE B2 — Lolo Arcade',
    keyTakeaways: [
      'Spotting register shifts (casual vs. formal).',
      'Mastering tricky verb agreements in real texts.',
      'Exam-ready summarizing strategies.'
    ],
    keyTakeawaysEs: [
      'Diferenciar registro coloquial frente a formal.',
      'Precisión verbal en textos de lectura comprensiva.',
      'Estrategias efectivas de resumen para exámenes.'
    ]
  }
];

export const englishDiagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: 1,
    language: 'English',
    level: 'A1',
    question: 'Choose the correct sentence to introduce yourself in a meeting:',
    options: [
      'I am having 30 years old and work in Dubai.',
      'I have 30 years and I am teacher.',
      'I am 30 years old and I work as an engineer in Dubai.',
      'I am engineer since 30 years in Dubai.'
    ],
    correctAnswer: 2,
    explanation: 'In English, we use "I am [age] years old" and "I work as an [profession]".',
    explanationEs: 'En inglés se dice "I am [edad] years old" y "work as an [profesión]".'
  },
  {
    id: 2,
    language: 'English',
    level: 'A2',
    question: 'Select the correct option: "While we ______ the presentation, the client called us."',
    options: [
      'were preparing',
      'prepared',
      'have prepared',
      'was prepare'
    ],
    correctAnswer: 0,
    explanation: 'We use past continuous ("were preparing") for an ongoing background action interrupted by another event.',
    explanationEs: 'Usamos el pasado continuo ("were preparing") para una acción en progreso interrumpida en el pasado.'
  },
  {
    id: 3,
    language: 'English',
    level: 'B1',
    question: 'If you want to be polite in a business email, which phrase is best to request information?',
    options: [
      'Send me the document right now.',
      'I was wondering if you could kindly share the updated quarterly report.',
      'You must give me the document tomorrow.',
      'I want you give report to me.'
    ],
    correctAnswer: 1,
    explanation: '"I was wondering if you could kindly..." is the standard polite executive structure.',
    explanationEs: '"I was wondering if you could kindly..." es la estructura educada corporativa por excelencia.'
  },
  {
    id: 4,
    language: 'English',
    level: 'B2',
    question: 'Choose the sentence with correct conditional structure:',
    options: [
      'If we would have more budget, we will launch the campaign.',
      'If we had more budget, we would launch the marketing campaign.',
      'If we had had more budget, we launch the campaign.',
      'If we will have budget, we launched the campaign.'
    ],
    correctAnswer: 1,
    explanation: 'Second conditional uses "If + Past Simple, would + base verb" for hypothetical situations.',
    explanationEs: 'El segundo condicional usa "If + Past Simple, would + verbo base" para situaciones hipotéticas presentes.'
  },
  {
    id: 5,
    language: 'English',
    level: 'C1',
    question: 'Choose the most sophisticated sentence:',
    options: [
      'Scarcely had the merger been announced when market shares skyrocketed.',
      'Scarcely the merger was announced when market shares skyrocketed.',
      'Scarcely did the merger announce that market shares skyrocketed.',
      'Scarcely had announced the merger while shares skyrocketed.'
    ],
    correctAnswer: 0,
    explanation: 'Inversion with "Scarcely had [Subject] [Past Participle] when..." conveys advanced fluency.',
    explanationEs: 'La inversión formal "Scarcely had... when..." demuestra un dominio C1 avanzado.'
  }
];

export const spanishDiagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: 1,
    language: 'Spanish',
    level: 'A1',
    question: 'Selecciona la frase correcta para ordenar un café en un restaurante:',
    options: [
      'Por favor, ¿me pones un café con leche?',
      'Yo querer un café leche por favor.',
      'Poner yo café con leche.',
      'Yo tomo teniendo café leche.'
    ],
    correctAnswer: 0,
    explanation: '"¿Me pones un café...?" o "¿Me das un café...?" es la forma natural y educada en español.',
    explanationEs: '"¿Me pones un café...?" es la forma común y natural en el mundo hispanohablante.'
  },
  {
    id: 2,
    language: 'Spanish',
    level: 'A2',
    question: 'Elige la opción correcta: "Ayer no ______ salir porque ______ lloviendo mucho."',
    options: [
      'pude / estaba',
      'podía / estuvo',
      'he podido / era',
      'pudiera / estaba'
    ],
    correctAnswer: 0,
    explanation: '"Pude" (hecho puntual) y "estaba lloviendo" (descripción del contexto en pasado).',
    explanationEs: '"Pude" expresa un hecho puntual concluido y "estaba" la circunstancia ambiental.'
  },
  {
    id: 3,
    language: 'Spanish',
    level: 'B1',
    question: 'Completa: "Espero que tú ______ un excelente viaje de negocios."',
    options: [
      'tengas',
      'tienes',
      'tuviste',
      'tendrás'
    ],
    correctAnswer: 0,
    explanation: 'El verbo "esperar que" expresa deseo y requiere subjuntivo presente ("tengas").',
    explanationEs: 'Los verbos de deseo rigen subjuntivo: "Espero que tengas".'
  },
  {
    id: 4,
    language: 'Spanish',
    level: 'B2',
    question: 'Selecciona la opción correcta: "No creo que el equipo ______ terminado el informe aún."',
    options: [
      'haya',
      'ha',
      'hubiera',
      'habría'
    ],
    correctAnswer: 0,
    explanation: '"No creer que" introduce duda y requiere pretérito perfecto de subjuntivo ("haya terminado").',
    explanationEs: '"No creo que" rige subjuntivo: "haya terminado".'
  },
  {
    id: 5,
    language: 'Spanish',
    level: 'C1',
    question: '¿Cuál opción refleja un uso matizado y avanzado del lenguaje?',
    options: [
      'A pesar de que las circunstancias eran adversas, lograron sacar adelante el proyecto.',
      'Aunque que fue malo, ellos hicieron el proyecto bien.',
      'Siendo que estaba difícil, sacaron el proyecto afuera.',
      'Por más que la situación fue mala, ellos terminaban el proyecto.'
    ],
    correctAnswer: 0,
    explanation: '"A pesar de que + indicativo/subjuntivo" y "sacar adelante" es un conector y colocación avanzada.',
    explanationEs: '"A pesar de que..." con la locución verbal "sacar adelante" demuestra fluidez C1.'
  }
];

export const initialPlatformStats: PlatformStats = {
  totalRevenue: 0,
  activeStudents: 0,
  totalBookings: 0,
  totalHoursTaught: 0,
  averageRating: 0,
  completedTrials: 0
};

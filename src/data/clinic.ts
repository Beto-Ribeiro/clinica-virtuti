export type SpecialtyCategory = "all" | "medicina" | "infancia" | "mente-reabilitacao";

export interface SpecialtyItem {
  id: string;
  name: string;
  category: Exclude<SpecialtyCategory, "all">;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  audience: string;
  highlights: string[];
  confirmedDoctors: string[];
  image: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export interface SpecialistMember {
  id: string;
  name: string;
  role: string;
  registration: string;
  shortBio: string;
  attendanceMode: string;
  photo: string;
  photoAlt: string;
  whatsappSubject: string;
}

export interface ExperienceStep {
  number: string;
  title: string;
  description: string;
}

export interface MarqueePhotoItem {
  id: string;
  image: string;
  alt: string;
  tag: string;
  aspect: "wide" | "tall";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandName: "Clínica Virtuti",
  legalName: "Virtuti LTDA",
  cnpj: "22.741.743/0001-55",
  foundedYear: "2015",
  addressStreet: "Rua Venezuela, 21",
  addressNeighborhood: "Jardim das Nações",
  addressCity: "Taubaté",
  addressState: "SP",
  addressZip: "12030-310",
  fullAddress: "Rua Venezuela, 21, Jardim das Nações, Taubaté - SP, CEP 12030-310",
  coordinates: {
    lat: -23.0315583,
    lng: -45.5727388,
  },
  phoneDisplay: "(12) 3413-1345",
  phoneHref: "tel:+551234131345",
  whatsappDisplay: "(12) 98852-5775",
  whatsappRaw: "5512988525775",
  hoursDisplay: "Segunda a sexta, das 8h às 20h",
  hoursShort: "Seg a sex, 8h às 20h",
  weekendStatus: "Fechada sábados e domingos",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Venezuela+21+Jardim+das+Nacoes+Taubate+SP+12030-310",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=-23.0315583,-45.5727388&z=16&output=embed",
} as const;

export const NAV_LINKS = [
  { id: "especialidades", label: "Especialidades" },
  { id: "sobre", label: "A clínica" },
  { id: "equipe", label: "Equipe" },
  { id: "indicacoes", label: "Indicações" },
  { id: "contato", label: "Contato" },
] as const;

export const SPECIALTY_CATEGORIES: { id: SpecialtyCategory; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "medicina", label: "Medicina" },
  { id: "infancia", label: "Infância" },
  { id: "mente-reabilitacao", label: "Mente e corpo" },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "neurologia",
    name: "Neurologia",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription: "Enxaqueca, sono, TEA, TDAH e neurologia.",
    fullDescription:
      "Consultas para adultos e crianças com foco em cefaleias, transtornos do sono, TEA, TDAH e acompanhamento neurológico geral.",
    audience: "Crianças, adolescentes e adultos.",
    highlights: [
      "Tratamento de enxaqueca e dores de cabeça",
      "Avaliação de TEA, TDAH e sono",
      "Atendimento presencial ou teleconsulta",
    ],
    confirmedDoctors: ["Dra. Thaiza Agostini Lima (RQE 86607)"],
    image: "/images/spec-neurologia.webp",
    imageAlt: "Médica neurologista explicando exame de ressonância cerebral em tela digital",
    whatsappPrompt: "Neurologia",
  },
  {
    id: "endocrinologia",
    name: "Endocrinologia",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription: "Metabolismo, diabetes e clínica médica.",
    fullDescription:
      "Acompanhamento de alterações hormonais, diabetes e saúde metabólica com revisão clara de exames.",
    audience: "Jovens e adultos.",
    highlights: [
      "Controle de diabetes e metabolismo",
      "Clínica médica e check-up",
      "Orientação prática para o dia a dia",
    ],
    confirmedDoctors: ["Dr. Edson Tanaka (CRM-SP 139279)"],
    image: "/images/spec-endocrinologia.webp",
    imageAlt: "Médica analisando resultados clínicos em tablet junto a paciente sorrindo",
    whatsappPrompt: "Endocrinologia e Clínica Médica",
  },
  {
    id: "pediatria-saude-mental",
    name: "Pediatria",
    category: "infancia",
    categoryLabel: "Infância",
    shortDescription: "Saúde infantil, TDAH e orientação aos pais.",
    fullDescription:
      "Cuidado pediátrico e saúde mental infantojuvenil com escuta dedicada a crianças, adolescentes e famílias.",
    audience: "Crianças, adolescentes e pais.",
    highlights: [
      "Saúde emocional infantojuvenil",
      "Acompanhamento de TEA e TDAH",
      "Orientação parental acolhedora",
    ],
    confirmedDoctors: ["Dra. Jaqueline Macklouf (CRM-SP 110571)"],
    image: "/images/spec-pediatria.webp",
    imageAlt: "Pediatra sorrindo enquanto brinca com criança acompanhada da mãe",
    whatsappPrompt: "Pediatria e Saúde Mental Infantojuvenil",
  },
  {
    id: "nefrologia-pediatrica",
    name: "Nefrologia infantil",
    category: "infancia",
    categoryLabel: "Infância",
    shortDescription: "Rins, infecção urinária e desfralde.",
    fullDescription:
      "Prevenção e cuidado dos rins e do trato urinário da infância até a adolescência.",
    audience: "Bebês, crianças e adolescentes.",
    highlights: [
      "Infecções urinárias de repetição",
      "Apoio no desfralde e enurese",
      "Prevenção renal desde cedo",
    ],
    confirmedDoctors: ["Dra. Thaís Pinelli (RQE 116825)"],
    image: "/images/spec-nefrologia.webp",
    imageAlt: "Especialista pediátrica examinando criança feliz com estetoscópio",
    whatsappPrompt: "Nefrologia Pediátrica",
  },
  {
    id: "psicologia",
    name: "Psicologia",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e corpo",
    shortDescription: "Psicanálise presencial e on-line (12+).",
    fullDescription:
      "Escuta psicanalítica para ansiedade, esgotamento e momentos de mudança, presencial em Taubaté ou por vídeo.",
    audience: "Adolescentes a partir de 12 anos e adultos.",
    highlights: [
      "Sessões individuais de 50 a 60 minutos",
      "Atendimento presencial ou on-line",
      "Recibo disponível para reembolso",
    ],
    confirmedDoctors: ["Thiago Machado Rodrigues (CRP/SP 184436)"],
    image: "/images/spec-psicologia.webp",
    imageAlt: "Sessão de psicoterapia calma em consultório iluminado com poltronas confortáveis",
    whatsappPrompt: "Psicologia Clínica",
  },
  {
    id: "fisioterapia",
    name: "Fisioterapia",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e corpo",
    shortDescription: "Reabilitação física e postura desde 2015.",
    fullDescription:
      "Atividade-base da Virtuti voltada à recuperação de movimentos, postura e condicionamento.",
    audience: "Adultos e idosos em reabilitação ou prevenção.",
    highlights: [
      "Fisioterapia motora e postural",
      "Acesso térreo adaptado para cadeirantes",
      "Horários confirmados na recepção",
    ],
    confirmedDoctors: ["Consultar equipe na recepção"],
    image: "/images/spec-fisioterapia.webp",
    imageAlt: "Fisioterapeuta orientando paciente sorrindo durante exercício de mobilidade",
    whatsappPrompt: "Fisioterapia",
  },
  {
    id: "dermatologia",
    name: "Dermatologia",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription: "Cuidado clínico com pele, cabelos e unhas.",
    fullDescription:
      "Avaliação dermatológica clínica e orientações de cuidado contínuo para a pele.",
    audience: "Consultar agenda e faixa etária na recepção.",
    highlights: [
      "Consultas dermatológicas clínicas",
      "Acompanhamento de pele e cabelos",
      "Agendamento direto pelo WhatsApp",
    ],
    confirmedDoctors: ["Agenda sob consulta na recepção"],
    image: "/images/spec-dermatologia.webp",
    imageAlt: "Consultório clínico moderno equipado com tecnologia de diagnóstico",
    whatsappPrompt: "Dermatologia",
  },
  {
    id: "odontologia-estetica",
    name: "Odontologia estética",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e corpo",
    shortDescription: "Estética dental e harmonização facial.",
    fullDescription:
      "Odontologia estética e procedimentos faciais com foco em equilíbrio e naturalidade.",
    audience: "Pacientes adultos sob avaliação.",
    highlights: [
      "Odontologia estética personalizada",
      "Harmonização facial conservadora",
      "Avaliação prévia no consultório",
    ],
    confirmedDoctors: ["Dra. Thaís Machado (CRO-SP 113192)"],
    image: "/images/spec-odontologia.webp",
    imageAlt: "Paciente com sorriso saudável e natural em ambiente de clínica moderna",
    whatsappPrompt: "Odontologia Estética",
  },
];

export const GALLERY_MARQUEE_ITEMS: MarqueePhotoItem[] = [
  {
    id: "m1",
    image: "/images/hero-clinic-hd.webp",
    alt: "Médico conversando com paciente em consulta acolhedora",
    tag: "Consultas sem pressa",
    aspect: "wide",
  },
  {
    id: "m2",
    image: "/images/clinic-reception-happy.webp",
    alt: "Recepção moderna recebendo paciente com sorriso",
    tag: "Recepção acolhedora",
    aspect: "tall",
  },
  {
    id: "m3",
    image: "/images/clinic-equipment-tech.webp",
    alt: "Sala equipada com tecnologia médica de diagnóstico",
    tag: "Estrutura moderna",
    aspect: "wide",
  },
  {
    id: "m4",
    image: "/images/spec-pediatria.webp",
    alt: "Atendimento pediátrico leve para crianças e famílias",
    tag: "Cuidado infantil",
    aspect: "tall",
  },
  {
    id: "m5",
    image: "/images/spec-neurologia.webp",
    alt: "Neurologia com apoio de imagem digital",
    tag: "Neurologia",
    aspect: "wide",
  },
  {
    id: "m6",
    image: "/images/spec-fisioterapia.webp",
    alt: "Sessão acompanhada de fisioterapia e movimento",
    tag: "Reabilitação física",
    aspect: "tall",
  },
  {
    id: "m7",
    image: "/images/spec-endocrinologia.webp",
    alt: "Avaliação metabólica com revisão de exames em tablet",
    tag: "Acompanhamento claro",
    aspect: "wide",
  },
  {
    id: "m8",
    image: "/images/spec-psicologia.webp",
    alt: "Consultório de psicologia silencioso e iluminado",
    tag: "Saúde mental",
    aspect: "tall",
  },
];

export const SPECIALISTS: SpecialistMember[] = [
  {
    id: "edson-tanaka",
    name: "Dr. Edson Tanaka",
    role: "Endocrinologia e Clínica Médica",
    registration: "CRM-SP 139279",
    shortBio: "Medicina UNITAU, MBA FGV. Sócio da clínica. Foco em diabetes e metabolismo.",
    attendanceMode: "Presencial",
    photo: "/images/doctor-edson.webp",
    photoAlt: "Retrato ilustrativo do Dr. Edson Tanaka em consultório",
    whatsappSubject: "consulta com o Dr. Edson Tanaka",
  },
  {
    id: "thaiza-agostini",
    name: "Dra. Thaiza Agostini Lima",
    role: "Neurologia Adulto e Infantil",
    registration: "RQE 86607",
    shortBio: "Residência no Albert Einstein e professora na UNITAU. Cefaleia, TEA e TDAH.",
    attendanceMode: "Presencial e on-line",
    photo: "/images/doctor-thaiza.webp",
    photoAlt: "Retrato ilustrativo da Dra. Thaiza Agostini Lima",
    whatsappSubject: "consulta com a Dra. Thaiza Agostini Lima",
  },
  {
    id: "jaqueline-macklouf",
    name: "Dra. Jaqueline Macklouf",
    role: "Pediatria e Saúde Mental",
    registration: "CRM-SP 110571",
    shortBio: "Pediatria UNITAU e Psiquiatria Infantil ISMD. Infância, adolescência e pais.",
    attendanceMode: "Presencial e on-line",
    photo: "/images/doctor-jaqueline.webp",
    photoAlt: "Retrato ilustrativo da Dra. Jaqueline Macklouf",
    whatsappSubject: "consulta com a Dra. Jaqueline Macklouf",
  },
  {
    id: "thais-pinelli",
    name: "Dra. Thaís Pinelli",
    role: "Nefrologia Pediátrica",
    registration: "CRM-SP 192.447 · RQE 116825",
    shortBio: "Nefrologia Pediátrica pela Santa Casa de SP. Cuidado renal infantil.",
    attendanceMode: "Presencial",
    photo: "/images/doctor-thais-pinelli.webp",
    photoAlt: "Retrato ilustrativo da Dra. Thaís Pinelli",
    whatsappSubject: "consulta com a Dra. Thaís Pinelli",
  },
  {
    id: "thiago-machado",
    name: "Thiago Machado Rodrigues",
    role: "Psicologia (Psicanálise)",
    registration: "CRP/SP 184436",
    shortBio: "Doutor em Psicologia Social pela USP. Sessões para jovens (12+) e adultos.",
    attendanceMode: "Presencial e on-line",
    photo: "/images/doctor-thiago.webp",
    photoAlt: "Retrato ilustrativo do psicólogo Thiago Machado Rodrigues",
    whatsappSubject: "atendimento com o psicólogo Thiago Machado",
  },
  {
    id: "thais-machado",
    name: "Dra. Thaís Machado",
    role: "Odontologia Estética",
    registration: "CRO-SP 113192",
    shortBio: "Odontologia estética e harmonização facial com foco em resultados naturais.",
    attendanceMode: "Presencial",
    photo: "/images/doctor-thais-machado.webp",
    photoAlt: "Retrato ilustrativo da Dra. Thaís Machado",
    whatsappSubject: "avaliação com a Dra. Thaís Machado",
  },
];

export const EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    number: "01",
    title: "Contato direto",
    description: "Fale no WhatsApp ou telefone sem robôs longos.",
  },
  {
    number: "02",
    title: "Horário e valores",
    description: "Confirmamos vaga e modalidade antes de você sair de casa.",
  },
  {
    number: "03",
    title: "Chegada tranquila",
    description: "Estacionamento amplo em frente e acesso adaptado.",
  },
  {
    number: "04",
    title: "Cuidado contínuo",
    description: "Especialidades integradas no mesmo endereço quando preciso.",
  },
];

export const VERIFIED_DIFFERENTIALS = [
  {
    id: "horarios",
    eyebrow: "Horário estendido",
    title: "Aberta até as 20h, de segunda a sexta",
    description: "Mais folga para agendar consultas depois do trabalho ou da escola.",
    metric: "8h – 20h",
    metricCaption: "Dias úteis",
    image: "/images/clinic-reception-happy.webp",
    imageAlt: "Recepção iluminada atendendo paciente com tranquilidade",
  },
  {
    id: "estrutura",
    eyebrow: "Estrutura e acesso",
    title: "Estacionamento em frente e acesso adaptado",
    description: "Chegue direto na Rua Venezuela, 21, com estrutura preparada para cadeirantes.",
    metric: "11+ anos",
    metricCaption: "No Jardim das Nações",
    image: "/images/clinic-equipment-tech.webp",
    imageAlt: "Consultório equipado com tecnologia diagnóstica moderna",
  },
  {
    id: "formacao",
    eyebrow: "Corpo clínico",
    title: "Formação em grandes centros do país",
    description: "Profissionais com passagem por Einstein, USP, Santa Casa, FGV e UNITAU.",
    metric: "8 áreas",
    metricCaption: "No mesmo endereço",
    image: "/images/hero-clinic-hd.webp",
    imageAlt: "Médico em conversa atenciosa com paciente em consultório moderno",
  },
  {
    id: "familia",
    eyebrow: "Para todas as idades",
    title: "Do cuidado infantil ao acompanhamento adulto",
    description: "Pediatria, nefrologia infantil, neurologia, psicologia e reabilitação.",
    metric: "Presencial + On-line",
    metricCaption: "Conforme especialidade",
    image: "/images/spec-pediatria.webp",
    imageAlt: "Atendimento pediátrico acolhedor para crianças e pais",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "agendamento",
    question: "Como agendo uma consulta?",
    answer:
      "Pelo WhatsApp (12) 98852-5775 ou telefone (12) 3413-1345, de segunda a sexta, das 8h às 20h.",
  },
  {
    id: "convenios",
    question: "Atendem convênio ou particular?",
    answer:
      "Os atendimentos divulgados na clínica são particulares. Vários especialistas emitem recibo para pedido de reembolso ao seu plano.",
  },
  {
    id: "teleconsulta",
    question: "Há opção de teleconsulta?",
    answer:
      "Sim, em especialidades como Neurologia, Pediatria/Saúde Mental e Psicologia, conforme cada caso.",
  },
  {
    id: "estacionamento",
    question: "Tem estacionamento e acessibilidade?",
    answer:
      "Sim. Há estacionamento amplo em frente à clínica, na Rua Venezuela, 21, além de acesso para cadeirantes.",
  },
  {
    id: "horarios",
    question: "Qual é o horário de funcionamento?",
    answer: "De segunda a sexta, das 8h às 20h. Sábados e domingos não abrimos.",
  },
];

export const CLINIC_RATING = {
  googleScore: "4,6",
  googleReviewsCount: 284,
  neurologyScore: "5,0",
  neurologyReviewsCount: 27,
  sourceLabel: "Google Maps",
} as const;

export interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "consultas",
    label: "Consultas",
    caption: "Oito especialidades no mesmo espaço, com tempo para ouvir você.",
    image: "/images/hero-clinic-hd.webp",
    alt: "Consulta médica acolhedora em consultório moderno e iluminado",
  },
  {
    id: "neurologia",
    label: "Neurologia",
    caption: "Cefaleia, sono, TEA e TDAH para adultos e crianças.",
    image: "/images/spec-neurologia.webp",
    alt: "Especialista apresentando exame neurológico em tela digital",
  },
  {
    id: "pediatria",
    label: "Pediatria",
    caption: "Saúde infantil e saúde mental infantojuvenil com acolhimento.",
    image: "/images/spec-pediatria.webp",
    alt: "Atendimento pediátrico acolhedor com criança e responsável",
  },
  {
    id: "psicologia",
    label: "Psicologia",
    caption: "Psicanálise presencial e on-line a partir dos 12 anos.",
    image: "/images/spec-psicologia.webp",
    alt: "Sessão de psicologia em sala reservada e acolhedora",
  },
  {
    id: "fisioterapia",
    label: "Fisioterapia",
    caption: "Reabilitação física, dor crônica e postura desde 2015.",
    image: "/images/spec-fisioterapia.webp",
    alt: "Sessão de fisioterapia e reabilitação física assistida",
  },
] as const;

export interface PatientIndication {
  id: string;
  area: string;
  year: string;
  highlightPrefix: string;
  quoteHighlight: string;
  quoteSuffix: string;
  author: string;
  source: string;
  specialistNote: string;
  image: string;
  imageAlt: string;
}

export const PATIENT_INDICATIONS: readonly PatientIndication[] = [
  {
    id: "indicacao-natalia",
    area: "Pediatria e Saúde Mental",
    year: "Out/2026",
    highlightPrefix: "Médica muito atenciosa, empática, ",
    quoteHighlight: "olha o paciente como um todo",
    quoteSuffix:
      " e não apenas o problema específico da queixa. Muito cuidadosa com a medicação.",
    author: "Natália",
    source: "Avaliação verificada · Doctoralia",
    specialistNote: "Dra. Jaqueline Macklouf · CRM-SP 110571",
    image: "/images/spec-pediatria.webp",
    imageAlt: "Consultório acolhedor de pediatria e saúde mental infantil",
  },
  {
    id: "indicacao-thamiris",
    area: "Pediatria e Saúde Mental",
    year: "Out/2026",
    highlightPrefix: "Atenciosa com a criança. Explicação perfeita. ",
    quoteHighlight: "Atendimento humanizado, acolhimento e afeto",
    quoteSuffix: " no atendimento. Segurança e confiança.",
    author: "Thamiris Campos",
    source: "Avaliação verificada · Doctoralia",
    specialistNote: "Dra. Jaqueline Macklouf · CRM-SP 110571",
    image: "/images/clinic-reception-happy.webp",
    imageAlt: "Recepção tranquila e iluminada da Clínica Virtuti",
  },
  {
    id: "indicacao-rssa",
    area: "Pediatria · Acompanhamento",
    year: "Ago/2026",
    highlightPrefix: "Atenciosa, com uma sabedoria na escuta e ",
    quoteHighlight: "clareza nas explicações. Indicaria com certeza.",
    quoteSuffix: " Estou confiante nesse acompanhamento.",
    author: "RSSA",
    source: "Avaliação verificada · Doctoralia",
    specialistNote: "Dra. Jaqueline Macklouf · CRM-SP 110571",
    image: "/images/hero-clinic-hd.webp",
    imageAlt: "Atendimento médico próximo e sem pressa",
  },
  {
    id: "indicacao-google-geral",
    area: "Clínica Virtuti · Unidade",
    year: "2026",
    highlightPrefix: "Clínica Virtuti reúne ",
    quoteHighlight: "nota 4,6 de 5 em 284 avaliações públicas",
    quoteSuffix:
      " no Google em Taubaté, com destaque 5,0/5 para Neurologia na mesma unidade.",
    author: "Google Maps · Taubaté",
    source: "Registro público verificável",
    specialistNote: "Rua Venezuela, 21 · Jardim das Nações",
    image: "/images/spec-neurologia.webp",
    imageAlt: "Atendimento de neurologia na Clínica Virtuti",
  },
] as const;

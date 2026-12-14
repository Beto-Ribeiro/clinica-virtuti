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
  education: string[];
  focusAreas: string;
  attendanceMode: string;
  whatsappSubject: string;
}

export interface ExperienceStep {
  number: string;
  title: string;
  description: string;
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
  foundedDate: "29 de junho de 2015",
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
  weekendStatus: "Fechada aos sábados e domingos",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Venezuela+21+Jardim+das+Nacoes+Taubate+SP+12030-310",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=-23.0315583,-45.5727388&z=16&output=embed",
  instagramPlaceholder: "Perfil oficial a confirmar na publicação",
  emailPlaceholder: "E-mail institucional a confirmar na publicação",
} as const;

export const NAV_LINKS = [
  { id: "sobre", label: "A clínica" },
  { id: "especialidades", label: "Especialidades" },
  { id: "experiencia", label: "Atendimento" },
  { id: "equipe", label: "Equipe" },
  { id: "contato", label: "Contato" },
] as const;

export const SPECIALTY_CATEGORIES: { id: SpecialtyCategory; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "medicina", label: "Medicina" },
  { id: "infancia", label: "Infância e família" },
  { id: "mente-reabilitacao", label: "Mente e reabilitação" },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "neurologia",
    name: "Neurologia adulto e infantil",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription:
      "Acompanhamento de enxaquecas, distúrbios do sono, neurodesenvolvimento (TEA e TDAH) e neurologia clínica.",
    fullDescription:
      "Consultas presenciais para adultos e crianças com foco em cefaleias, transtornos do espectro autista, TDAH, alterações do sono e doenças neurológicas em geral.",
    audience: "Crianças, adolescentes e adultos.",
    highlights: [
      "Investigação e tratamento de enxaqueca e dores de cabeça",
      "Acompanhamento em neurodesenvolvimento (TEA e TDAH)",
      "Opção de teleconsulta conforme indicação clínica",
    ],
    confirmedDoctors: ["Dra. Thaiza Agostini Lima (RQE 86607)"],
    image: "/images/specialty-mind.webp",
    imageAlt: "Composição conceitual minimalista com pedras de rio sobre travertino e luz natural",
    whatsappPrompt: "Neurologia (adulto ou infantil)",
  },
  {
    id: "endocrinologia",
    name: "Endocrinologia e clínica médica",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription:
      "Avaliação metabólica, acompanhamento do diabetes e olhar clínico integrado ao histórico do paciente.",
    fullDescription:
      "Atendimento médico voltado à saúde metabólica, alterações hormonais, diabetes mellitus e acompanhamento clínico contínuo.",
    audience: "Jovens e adultos.",
    highlights: [
      "Acompanhamento de diabetes e saúde metabólica",
      "Avaliação clínica preventiva e de rotina",
      "Integração com outras áreas da clínica quando necessário",
    ],
    confirmedDoctors: ["Dr. Edson Tanaka (CRM-SP 139279)"],
    image: "/images/about-sanctuary.webp",
    imageAlt: "Composição conceitual de sala de estar calma com luz filtrada por linho e madeira natural",
    whatsappPrompt: "Endocrinologia ou Clínica Médica",
  },
  {
    id: "pediatria-saude-mental",
    name: "Pediatria e saúde mental infantojuvenil",
    category: "infancia",
    categoryLabel: "Infância e família",
    shortDescription:
      "Cuidado pediátrico e psiquiatria da infância e adolescência, com escuta próxima para crianças, jovens e pais.",
    fullDescription:
      "Acompanhamento dedicado à saúde emocional e ao desenvolvimento infantojuvenil, incluindo TEA, TDAH, ansiedade e orientação parental.",
    audience: "Crianças, adolescentes e suas famílias.",
    highlights: [
      "Saúde mental e comportamento na infância e adolescência",
      "Acompanhamento de TDAH, autismo e transtornos de humor",
      "Orientação parental em conjunto com a família",
    ],
    confirmedDoctors: ["Dra. Jaqueline Bernardes Macklouf (CRM-SP 110571)"],
    image: "/images/specialty-family.webp",
    imageAlt: "Ambiente arquitetônico iluminado com arco suave e banco em madeira natural",
    whatsappPrompt: "Pediatria e Saúde Mental Infantojuvenil",
  },
  {
    id: "nefrologia-pediatrica",
    name: "Nefrologia pediátrica",
    category: "infancia",
    categoryLabel: "Infância e família",
    shortDescription:
      "Prevenção, diagnóstico e cuidado dos rins e do sistema urinário desde o período gestacional até a adolescência.",
    fullDescription:
      "Acompanhamento especializado em infecções urinárias de repetição, hidronefrose, enurese, cálculo renal, desfralde e saúde renal na infância.",
    audience: "Bebês, crianças e adolescentes.",
    highlights: [
      "Investigação de infecções urinárias e alterações renais",
      "Suporte clínico para desfralde, enurese e pressão arterial infantil",
      "Atendimento particular com escuta dedicada aos pais",
    ],
    confirmedDoctors: ["Dra. Thaís Pinelli (CRM-SP 192.447 · RQE 116825)"],
    image: "/images/specialty-family.webp",
    imageAlt: "Nicho arquitetônico acolhedor com luz natural da manhã",
    whatsappPrompt: "Nefrologia Pediátrica",
  },
  {
    id: "psicologia",
    name: "Psicologia clínica e psicanálise",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e reabilitação",
    shortDescription:
      "Escuta psicanalítica para adolescentes e adultos diante de ansiedade, esgotamento e momentos de transição.",
    fullDescription:
      "Sessões individuais com abordagem psicanalítica, presenciais na clínica ou on-line, voltadas a acolher conflitos emocionais e questões existenciais.",
    audience: "Adolescentes a partir de 12 anos, adultos e idosos.",
    highlights: [
      "Sessões individuais com média de 50 a 60 minutos",
      "Atendimento presencial em Taubaté e modalidade on-line",
      "Emissão de recibo ou nota fiscal para solicitação de reembolso",
    ],
    confirmedDoctors: ["Thiago Machado Rodrigues (CRP/SP 184436)"],
    image: "/images/specialty-mind.webp",
    imageAlt: "Composição minimalista evocando calma e clareza mental",
    whatsappPrompt: "Psicologia Clínica",
  },
  {
    id: "fisioterapia",
    name: "Fisioterapia e reabilitação",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e reabilitação",
    shortDescription:
      "Reabilitação física, postura e condicionamento funcional. Atividade-base da Clínica Virtuti desde 2015.",
    fullDescription:
      "Base histórica registrada no CNPJ da clínica, voltada à recuperação funcional, cuidado postural e condicionamento físico acompanhado.",
    audience: "Pacientes em reabilitação motora, postural ou prevenção física.",
    highlights: [
      "Atividade principal registrada da Virtuti LTDA desde 2015",
      "Atendimento em estrutura acessível com estacionamento frontal",
      "Confirmação de agenda e modalidades diretamente na recepção",
    ],
    confirmedDoctors: ["Equipe de fisioterapia (confirmar profissionais na recepção)"],
    image: "/images/specialty-body.webp",
    imageAlt: "Espaço iluminado em madeira clara e pedra travertino evocando movimento e equilíbrio",
    whatsappPrompt: "Fisioterapia e Reabilitação",
  },
  {
    id: "dermatologia",
    name: "Dermatologia",
    category: "medicina",
    categoryLabel: "Medicina",
    shortDescription:
      "Cuidado clínico com pele, cabelos e unhas em consultas voltadas ao diagnóstico e acompanhamento contínuo.",
    fullDescription:
      "Especialidade listada nos registros públicos da Clínica Virtuti, voltada à saúde dermatológica clínica e preventiva.",
    audience: "Consulte faixa etária e disponibilidade de agenda pela recepção.",
    highlights: [
      "Avaliação dermatológica clínica e prevenção",
      "Orientações personalizadas conforme o quadro de cada paciente",
      "Disponibilidade de horários confirmada pelo WhatsApp da clínica",
    ],
    confirmedDoctors: ["Agenda sob consulta com a recepção"],
    image: "/images/hero-architecture.webp",
    imageAlt: "Corredor arquitetônico sereno com pedra natural e reboco claro",
    whatsappPrompt: "Dermatologia",
  },
  {
    id: "odontologia-estetica",
    name: "Odontologia estética e harmonização",
    category: "mente-reabilitacao",
    categoryLabel: "Mente e reabilitação",
    shortDescription:
      "Odontologia estética e procedimentos de harmonização facial com foco em naturalidade e equilíbrio.",
    fullDescription:
      "Consultório dedicado à odontologia estética e tratamentos faciais realizados no endereço da Clínica Virtuti.",
    audience: "Pacientes adultos sob avaliação prévia.",
    highlights: [
      "Avaliação individualizada antes de qualquer indicação",
      "Odontologia estética e harmonização facial",
      "Agendamento direto pelos canais da clínica",
    ],
    confirmedDoctors: ["Dra. Thaís Machado (CRO-SP 113192)"],
    image: "/images/about-sanctuary.webp",
    imageAlt: "Ambiente acolhedor com texturas naturais e luz suave",
    whatsappPrompt: "Odontologia Estética e Harmonização Facial",
  },
];

export const SPECIALISTS: SpecialistMember[] = [
  {
    id: "edson-tanaka",
    name: "Dr. Edson Tanaka",
    role: "Endocrinologia e Clínica Médica",
    registration: "CRM-SP 139279",
    education: [
      "Graduação em Medicina pela Universidade de Taubaté (UNITAU)",
      "MBA em Gestão em Saúde pela FGV",
      "Sócio da Clínica Virtuti",
    ],
    focusAreas: "Acompanhamento metabólico, diabetes e clínica médica.",
    attendanceMode: "Presencial em Taubaté",
    whatsappSubject: "consulta com o Dr. Edson Tanaka",
  },
  {
    id: "thaiza-agostini",
    name: "Dra. Thaiza Agostini Lima",
    role: "Neurologia Adulto e Infantil",
    registration: "RQE 86607",
    education: [
      "Residência em Neurologia pelo Hospital Israelita Albert Einstein",
      "Fellowship em Cefaleia e pós-graduação em Neurodesenvolvimento",
      "Professora na Faculdade de Medicina da UNITAU",
    ],
    focusAreas: "Cefaleias, enxaqueca, TEA, TDAH, sono e neurologia geral.",
    attendanceMode: "Presencial e telemedicina",
    whatsappSubject: "consulta com a Dra. Thaiza Agostini Lima",
  },
  {
    id: "jaqueline-macklouf",
    name: "Dra. Jaqueline Bernardes Macklouf",
    role: "Pediatria e Saúde Mental Infantojuvenil",
    registration: "CRM-SP 110571",
    education: [
      "Medicina e Residência em Pediatria pela UNITAU",
      "Pós-graduação em Psiquiatria da Infância e Adolescência (ISMD)",
    ],
    focusAreas: "Saúde mental infantil e adolescente, TDAH, TEA e orientação parental.",
    attendanceMode: "Presencial e teleconsulta",
    whatsappSubject: "consulta com a Dra. Jaqueline Macklouf",
  },
  {
    id: "thais-pinelli",
    name: "Dra. Thaís Pinelli",
    role: "Nefrologia Pediátrica",
    registration: "CRM-SP 192.447 · RQE 116825",
    education: [
      "Residência em Pediatria pela Secretaria Municipal de Saúde de São Paulo",
      "Residência em Nefrologia Pediátrica pela Santa Casa de Misericórdia de SP",
    ],
    focusAreas: "Saúde renal infantil, infecções urinárias, enurese e desfralde.",
    attendanceMode: "Presencial (atendimento particular)",
    whatsappSubject: "consulta com a Dra. Thaís Pinelli",
  },
  {
    id: "thiago-machado",
    name: "Thiago Machado Rodrigues",
    role: "Psicologia Clínica (Psicanálise)",
    registration: "CRP/SP 184436",
    education: [
      "Psicólogo e doutor em Psicologia Social pela Universidade de São Paulo (USP)",
    ],
    focusAreas: "Psicanálise clínica para pacientes a partir de 12 anos e adultos.",
    attendanceMode: "Presencial e on-line",
    whatsappSubject: "atendimento com o psicólogo Thiago Machado",
  },
  {
    id: "thais-machado",
    name: "Dra. Thaís Machado",
    role: "Odontologia Estética e Harmonização Facial",
    registration: "CRO-SP 113192",
    education: ["Cirurgiã-dentista registrada no Conselho Regional de Odontologia de SP"],
    focusAreas: "Odontologia estética e procedimentos de harmonização facial.",
    attendanceMode: "Presencial (atendimento particular)",
    whatsappSubject: "avaliação com a Dra. Thaís Machado",
  },
];

export const EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    number: "01",
    title: "Primeiro contato sem ruído",
    description:
      "Você fala diretamente com a equipe pelo WhatsApp ou telefone, sem passar por robôs longos nem formulários burocráticos.",
  },
  {
    number: "02",
    title: "Orientação clara antes da consulta",
    description:
      "Confirmamos o especialista indicado, a modalidade disponível (presencial ou teleconsulta) e os valores de forma direta.",
  },
  {
    number: "03",
    title: "Chegada tranquila no Jardim das Nações",
    description:
      "Estacionamento amplo em frente à clínica, acesso adaptado para cadeirantes e horários até as 20h em dias úteis.",
  },
  {
    number: "04",
    title: "Continuidade integrada",
    description:
      "Quando necessário, o cuidado pode conversar com outras áreas presentes no mesmo endereço, respeitando o seu ritmo.",
  },
];

export const VERIFIED_DIFFERENTIALS = [
  {
    eyebrow: "Conveniência real",
    title: "Atendimento até as 20h, no Jardim das Nações.",
    description:
      "De segunda a sexta, a clínica funciona das 8h às 20h. Isso facilita encaixar consultas médicas ou terapias depois do expediente e da rotina escolar.",
    metric: "8h às 20h",
    metricCaption: "Segunda a sexta-feira",
    image: "/images/specialty-body.webp",
    imageAlt: "Espaço iluminado com degrau em travertino e piso de carvalho claro",
  },
  {
    eyebrow: "Acesso sem atrito",
    title: "Estacionamento amplo em frente e acesso adaptado.",
    description:
      "Na Rua Venezuela, 21, o paciente encontra estacionamento amplo logo na frente da clínica e estrutura preparada para cadeirantes, carrinhos de bebê e pessoas com mobilidade reduzida.",
    metric: "Desde 2015",
    metricCaption: "Atuação contínua em Taubaté",
    image: "/images/specialty-family.webp",
    imageAlt: "Nicho arquitetônico claro e acolhedor com luz natural da manhã",
  },
  {
    eyebrow: "Formação sólida",
    title: "Especialistas com formação nos principais centros do país.",
    description:
      "O corpo clínico reúne profissionais ligados a instituições como Hospital Israelita Albert Einstein, USP, Santa Casa de São Paulo, FGV e Universidade de Taubaté (UNITAU).",
    metric: "8 áreas",
    metricCaption: "Cuidado médico, infantil e terapêutico",
    image: "/images/specialty-mind.webp",
    imageAlt: "Composição minimalista com pedras naturais e ramo de eucalipto sob luz suave",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "agendamento",
    question: "Como faço para agendar uma consulta na Clínica Virtuti?",
    answer:
      "Os agendamentos são feitos diretamente pelo WhatsApp (12) 98852-5775 ou pelo telefone (12) 3413-1345, de segunda a sexta, das 8h às 20h. A recepção informa horários disponíveis e orienta sobre o especialista mais adequado.",
  },
  {
    id: "convenios",
    question: "A clínica atende planos de saúde ou apenas particular?",
    answer:
      "Nos registros públicos das plataformas de saúde, o atendimento listado para os especialistas da clínica é particular. Alguns profissionais emitem recibo ou nota fiscal para solicitação de reembolso junto ao convênio. Vale confirmar as condições do seu atendimento diretamente no contato.",
  },
  {
    id: "teleconsulta",
    question: "Existe opção de atendimento on-line (teleconsulta)?",
    answer:
      "Sim, conforme a especialidade e a indicação de cada caso. Neurologia, Pediatria/Saúde Mental Infantojuvenil e Psicologia contam com modalidade on-line divulgada pelos respectivos profissionais.",
  },
  {
    id: "estacionamento",
    question: "Há estacionamento e acessibilidade no local?",
    answer:
      "Sim. A clínica fica na Rua Venezuela, 21, no Jardim das Nações, com estacionamento amplo em frente ao imóvel e acesso adaptado para cadeirantes.",
  },
  {
    id: "horarios",
    question: "Qual é o horário de funcionamento?",
    answer:
      "A Clínica Virtuti funciona de segunda a sexta-feira, das 8h às 20h, fechando aos sábados e domingos. Cada especialista possui dias e janelas próprias dentro desse período.",
  },
];

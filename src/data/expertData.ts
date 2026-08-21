import { ExpertProfile, GalleryItem, QuizQuestion } from '../types';

export const EXPERT_INFO: ExpertProfile = {
  name: "Quezia Machado",
  title: "Esteticista & Cosmetóloga",
  location: "📍 Campo Grande – RJ",
  whatsappUrl: "https://api.whatsapp.com/message/LV7YIZHCROQIK1?autoload=1&app_absent=0&utm_source=ig",
  instagramUrl: "https://www.instagram.com/queziamachadoestetica/reels/",
  videoUrl: "https://imgur.com/QuTtC41",
  photos: {
    hero: "https://i.imgur.com/dThok7C.png",
    about1: "https://i.imgur.com/R9lnvO3.png",
    about2: "https://i.imgur.com/otJU6TP.png",
  },
};

// Helper function to build custom WhatsApp messages
export const getWhatsAppUrlWithMessage = (message: string): string => {
  const base = "https://api.whatsapp.com/message/LV7YIZHCROQIK1";
  const params = new URLSearchParams({
    autoload: "1",
    app_absent: "0",
    utm_source: "landing_page",
    text: message,
  });
  return `${base}?${params.toString()}`;
};

// Default direct WhatsApp link
export const DEFAULT_WHATSAPP_LINK = getWhatsAppUrlWithMessage(
  "Olá, Quezia! Estive no seu site e gostaria de agendar uma consulta de avaliação personalizada com você."
);

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é a sua principal prioridade facial hoje?",
    subtitle: "Selecione o objetivo que mais te incomoda ou você deseja realçar",
    options: [
      { label: "Rejuvenescimento & Firmeza da Pele", description: "Tratar linhas finas, perda de tônus e viço natural", icon: "✨" },
      { label: "Harmonização Natural & Contorno", description: "Definição sutil de contorno e proporções equilibradas", icon: "💎" },
      { label: "Volume & Hidratação Labial Sutil", description: "Lábios hidratados, desenhados e com acabamento elegante", icon: "💋" },
      { label: "Uniformização de Tom & Textura", description: "Manchas, melasma, poros dilatados e renovação celular", icon: "🌿" },
    ],
  },
  {
    id: 2,
    question: "O que você mais valoriza em um procedimento estético?",
    subtitle: "Para entender a sua relação com tratamentos de beleza",
    options: [
      { label: "Total naturalidade (sem parecer artificial)", description: "Quero que notem que estou linda, não o procedimento", icon: "🤍" },
      { label: "Segurança máxima e produtos certificados", description: "Exijo produtos de padrão ouro e técnica impecável", icon: "🛡️" },
      { label: "Atendimento exclusivo direto com a especialista", description: "Faço questão de ser ouvida e cuidada pela expert", icon: "⭐" },
      { label: "Procedimento sem dor e recuperação rápida", description: "Conforto absoluto e retorno rápido à minha rotina", icon: "🕊️" },
    ],
  },
  {
    id: 3,
    question: "Você já realizou procedimentos estéticos antes?",
    subtitle: "Isso ajuda a calibrar a intensidade e o plano ideal",
    options: [
      { label: "Nunca realizei — será minha primeira vez", description: "Busco orientação paciente e acolhimento total", icon: "🌱" },
      { label: "Já realizei e quero manter/aprimorar", description: "Gosto de me cuidar e valorizo resultados de excelência", icon: "💎" },
      { label: "Já tive uma experiência que não me agradou", description: "Busco uma profissional séria para corrigir ou transformar", icon: "🔄" },
    ],
  },
  {
    id: 4,
    question: "Qual é a sua ocupação ou estilo de rotina?",
    subtitle: "Adaptamos o cronograma e cuidados ao seu dia a dia",
    options: [
      { label: "Executiva / Empresária / Profissional Liberal", description: "Preciso de praticidade, discrição e presença marcante", icon: "💼" },
      { label: "Área da Saúde / Educação / Atendimento", description: "Contato direto com pessoas e rotina dinâmica", icon: "🩺" },
      { label: "Cuidado com Família / Rotina Multifacetada", description: "Momento dedicado exclusivamente ao meu autocuidado", icon: "🏡" },
      { label: "Estudante / Criativa / Outra Rotina Ativa", description: "Foco em prevenção precoce e glow duradouro", icon: "🎨" },
    ],
  },
  {
    id: 5,
    question: "Qual é a sua maior expectativa com o Método Quezia Machado?",
    subtitle: "Último passo para traçarmos seu perfil exclusivo",
    options: [
      { label: "Recuperar minha autoestima ao me olhar no espelho", description: "Sentir orgulho da minha imagem todos os dias", icon: "👑" },
      { label: "Rosto descansado e sofisticado sem exageros", description: "Aparência revigorada, jovem e luminosa", icon: "🌸" },
      { label: "Um plano de tratamento único desenhado para mim", description: "Sem fórmulas prontas, focado na minha anatomia real", icon: "📐" },
    ],
  },
];

// Gallery of Before/After & Real Results (Expandable to 36+)
export const PROVAS_SOCIAIS_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Harmonia & Rejuvenescimento Facial",
    category: "Antes e Depois",
    imageUrl: "https://i.imgur.com/ljxMlN5.png",
    description: "Realce elegante respeitando a anatomia natural e devolvendo jovialidade ao olhar.",
  },
  {
    id: 2,
    title: "Definição & Estruturação Sutil",
    category: "Antes e Depois",
    imageUrl: "https://i.imgur.com/bP6hLFo.png",
    description: "Equilíbrio milimétrico de traços para um perfil mais marcante e natural.",
  },
  {
    id: 3,
    title: "Restauração de Volume e Suavidade",
    category: "Antes e Depois",
    imageUrl: "https://i.imgur.com/2LrR9Vq.png",
    description: "Suavização de linhas e recuperação do viço facial sem alterar a identidade da paciente.",
  },
  {
    id: 4,
    title: "Transformação com Delicadeza",
    category: "Antes e Depois",
    imageUrl: "https://i.imgur.com/rPmEnhf.png",
    description: "Proporções perfeitas com acabamento refinado e discreto.",
  },
  // Future slots ready to receive links:
  // { id: 5, title: "Resultado Exclusivo 5", imageUrl: "", category: "Antes e Depois" },
  // ...
];

// Special category: Harmonização de 💚 (Expandable to 14+)
export const HARMONIZACAO_HEART_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Harmonização de 💚 — Caso 01",
    category: "Harmonização",
    imageUrl: "https://i.imgur.com/RSeyglN.png",
    description: "Técnica apurada de harmonização facial com naturalidade máxima.",
  },
  {
    id: 2,
    title: "Harmonização de 💚 — Caso 02",
    category: "Harmonização",
    imageUrl: "https://i.imgur.com/pFeI2Z8.png",
    description: "Contorno e proporções sofisticadas sem exageros.",
  },
  {
    id: 3,
    title: "Harmonização de 💚 — Caso 03",
    category: "Harmonização",
    imageUrl: "https://i.imgur.com/d59bSqu.png",
    description: "Resultado de alta precisão desenhado exclusivamente para a paciente.",
  },
  {
    id: 4,
    title: "Harmonização de 💚 — Caso 04",
    category: "Harmonização",
    imageUrl: "https://i.imgur.com/LalVg3j.png",
    description: "Devolvendo proporções joviais e harmônicas com sutileza.",
  },
  // Future slots ready:
  // { id: 5, title: "Harmonização 5", imageUrl: "", category: "Harmonização" },
];

export const TRUST_DIFFERENTIALS = [
  {
    icon: "ShieldCheck",
    title: "Avaliação Honesta & Sem Exageros",
    description: "Eu nunca indico procedimentos desnecessários. Analiso sua estrutura anatômica e sugiro apenas o que vai realçar sua beleza com verdade.",
  },
  {
    icon: "Sparkles",
    title: "Atendimento Exclusivo Comigo",
    description: "Você não será atendida por auxiliares ou repassada a terceiros. Todo o seu planejamento e procedimento é feito 100% por mim, Quezia Machado.",
  },
  {
    icon: "Crown",
    title: "Produtos de Padrão Ouro Mundial",
    description: "Utilizo rigorosamente as marcas e bioestimuladores mais conceituados e seguros do mercado internacional, todos com certificação Anvisa.",
  },
  {
    icon: "Smile",
    title: "Foco Absoluto em Naturalidade",
    description: "O maior elogio que você vai receber é 'como você está radiante e descansada', e nunca 'o que você colocou no rosto?'.",
  },
  {
    icon: "HeartHandshake",
    title: "Acompanhamento & Pós Humanizado",
    description: "Minha relação com você não termina no procedimento. Você terá canal direto comigo para dúvidas, suporte e acompanhamento da evolução.",
  },
  {
    icon: "MapPin",
    title: "Ambiente Reservado em Campo Grande",
    description: "Espaço acolhedor, privativo e pensado para o seu máximo conforto, com todo o sigilo e carinho que você merece.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Contato Direto no WhatsApp",
    description: "Clique no botão e envie uma mensagem. Vamos conversar sobre o que você deseja melhorar e encontrar o melhor horário para você.",
    highlight: "Sem burocracia ou intermediários",
  },
  {
    step: "02",
    title: "Avaliação Presencial Exclusiva",
    description: "Em nosso encontro em Campo Grande - RJ, faço uma análise facial profunda, escuto sua história e apresento o plano ideal para seus objetivos.",
    highlight: "100% individualizada para sua anatomia",
  },
  {
    step: "03",
    title: "Transformação com Segurança & Suporte",
    description: "Realizamos os procedimentos com técnica apurada, mínimo desconforto e acompanhamento pós-atendimento contínuo.",
    highlight: "Naturalidade e autoestima renovada",
  },
];

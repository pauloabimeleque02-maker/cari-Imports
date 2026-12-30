/**
 * src/config.js
 * Central de configurações da Assistência Técnica Cari Imports.
 */

const IMG_BASE = "./public/assets/img";

export const SITE_CONFIG = {
  companyName: "Cari Imports",
  shortName: "Cari",
  tagline: "Especialistas em Manutenção Eletrônica",
  description:
    "Assistência técnica especializada em manutenção de celulares, iPhones, headsets, fones sem fio e acessórios com diagnóstico preciso e transparência em cada orçamento.",

  whatsappNumber: "5585999999999",
  whatsappDisplay: "(85) 99999-9999",
  defaultWhatsappMessage:
    "Olá! Vim pelo site da Cari Imports e gostaria de solicitar um orçamento.",
  email: "contato@cariimports.com.br",
  instagramHandle: "@cari_imports",
  instagramUrl: "https://www.instagram.com/cari_imports",

  address: "Rua Exemplo, 123 — Centro, Fortaleza - CE",
  businessHours: [
    "Segunda a Sexta: 08:30 às 18:00",
    "Sábado: 08:30 às 13:00",
    "Domingo: Fechado"
  ],
  googleMapsEmbedUrl: "",

  images: {
    logo: `${IMG_BASE}/logocariimports.jpg`,
    headset: `${IMG_BASE}/produtoheadset.png`,
    iphone: `${IMG_BASE}/produtoiphone.png`,
    phoneSemFio: `${IMG_BASE}/produtophonesemfio.png`
  },

  theme: {
    bgPrimary: "#000000",
    bgSecondary: "#070708",
    bgCard: "#0d0d10",
    accentBlue: "#ea580c",
    accentCyan: "#f59e0b",
    accentGold: "#facc15",
    accentMetal: "#9ca3af",
    textPrimary: "#ffffff",
    textSecondary: "#a1a1aa"
  },

  services: [
    {
      id: "manutencao-celulares",
      title: "Manutenção de celulares",
      description:
        "Reparos avançados em placa, conectores de carga, alto-falantes, câmeras e componentes internos.",
      icon: "smartphone"
    },
    {
      id: "troca-telas",
      title: "Troca de telas",
      description:
        "Substituição de displays quebrados ou sem toque com peças de alta fidelidade e acabamento preciso.",
      icon: "screen"
    },
    {
      id: "troca-baterias",
      title: "Troca de baterias",
      description:
        "Restaure a autonomia do seu aparelho com baterias seguras, testadas e dentro das especificações.",
      icon: "battery"
    },
    {
      id: "manutencao-computadores",
      title: "Manutenção de computadores",
      description:
        "Limpeza interna, troca de pasta térmica, upgrades de memória RAM, SSD e reparo de hardware.",
      icon: "cpu"
    },
    {
      id: "formatacao-sistemas",
      title: "Formatação e instalação de sistemas",
      description:
        "Instalação limpa de sistemas operacionais, drivers atualizados, otimização e backup de dados.",
      icon: "settings"
    },
    {
      id: "manutencao-notebooks",
      title: "Manutenção de notebooks",
      description:
        "Reparo de carcaça, dobradiças, teclados, telas, conectores de energia e aquecimento excessivo.",
      icon: "laptop"
    },
    {
      id: "diagnostico-defeitos",
      title: "Diagnóstico de defeitos",
      description:
        "Análise técnica detalhada com equipamentos de medição para identificar a causa exata do problema.",
      icon: "search"
    },
    {
      id: "recuperacao-equipamentos",
      title: "Recuperação de equipamentos",
      description:
        "Tratamento para aparelhos que sofreram contato com líquidos, quedas severas ou curto-circuito.",
      icon: "shield"
    }
  ],

  devices: [
    {
      name: "iPhones e Smartphones",
      description: "Troca de tela, bateria, conector de carga e diagnóstico de placa.",
      imageKey: "iphone",
      alt: "iPhone e smartphones atendidos pela Cari Imports"
    },
    {
      name: "Headsets",
      description: "Áudio, microfone, hastes e manutenção de headsets.",
      imageKey: "headset",
      alt: "Headset disponível na Cari Imports"
    },
    {
      name: "Fones sem fio",
      description: "Estojo de carga, bateria, pareamento e limpeza técnica.",
      imageKey: "phoneSemFio",
      alt: "Fone de ouvido sem fio da Cari Imports"
    },
    {
      name: "Acessórios e Áudio",
      description: "Cabos, carregadores e soluções de áudio para o dia a dia.",
      imageKey: "headset",
      alt: "Acessórios e headsets da Cari Imports"
    }
  ],

  about: {
    title: "Compromisso técnico e atendimento transparente",
    paragraphs: [
      "[INSERIR HISTÓRIA]: A Cari Imports atua com foco em soluções confiáveis para smartphones, fones, headsets e acessórios, unindo bancada técnica e respeito ao cliente.",
      "[INSERIR COMPROMISSO]: Priorizamos o diagnóstico honesto antes de qualquer intervenção. Você recebe explicações claras sobre o defeito, prazo estimado e valor antes de aprovar.",
      "[INSERIR EQUIPE]: Profissionais especializados para cuidar do seu dispositivo com organização, segurança e atendimento personalizado."
    ],
    highlights: [
      "Atendimento personalizado do início ao fim",
      "Diagnóstico técnico preciso e documentado",
      "Peças selecionadas e testes rigorosos pós-reparo",
      "Transparência total em prazos e orçamentos"
    ]
  },

  differentials: [
    {
      title: "Atendimento personalizado",
      description: "Comunicação direta e acompanhamento claro sobre cada etapa do seu equipamento.",
      icon: "users"
    },
    {
      title: "Diagnóstico técnico",
      description: "Identificação precisa da falha com testes em bancada antes de iniciar o serviço.",
      icon: "search"
    },
    {
      title: "Transparência nos orçamentos",
      description: "Valores e prazos informados de forma objetiva, sem custos surpresa.",
      icon: "check"
    },
    {
      title: "Qualidade nos serviços",
      description: "Boas práticas de manutenção, ferramentas adequadas e revisão completa na entrega.",
      icon: "shield"
    },
    {
      title: "Compromisso com os clientes",
      description: "Foco em soluções duradouras, cuidado com os seus dados e suporte pós-atendimento.",
      icon: "award"
    }
  ],

  steps: [
    {
      number: "01",
      title: "Entre em contato",
      description: "Chame no WhatsApp ou preencha o formulário informando o modelo e o defeito do aparelho."
    },
    {
      number: "02",
      title: "Receba o diagnóstico e orçamento",
      description: "Avaliamos tecnicamente o equipamento e enviamos o orçamento detalhado para sua aprovação."
    },
    {
      number: "03",
      title: "Acompanhe o reparo do equipamento",
      description: "Após aprovação, realizamos o serviço com testes finais e avisamos assim que estiver pronto."
    }
  ],

  reviews: []
};
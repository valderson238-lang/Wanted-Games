export type ProductCategory =
  | 'Todos'
  | 'Consoles'
  | 'Jogos'
  | 'Controles'
  | 'Edições Especiais';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'Todos'>;
  condition: string;
  shortSpecs: string;
  description: string;
  highlights: string[];
  price: number;
  image: string;
  gallery: string[];
  variants?: ProductVariant[];
  availability: string;
}

export const STORE_INFO = {
  name: 'Wanted Games',
  tagline: 'Consoles Novos e Seminovos · Santa Ifigênia',
  address: 'Viaduto Santa Ifigênia, Nº 287 - Loja 03',
  city: 'Centro, São Paulo - SP',
  hoursWeek: 'Seg. à Sex.: 8h30 às 18h',
  hoursSat: 'Sábado: 8h às 16h',
  phoneDisplay: '(11) 92152-8001',
  whatsappNumber: '5511921528001',
  instagramUrl: 'https://www.instagram.com/wantedgames.sp?bqrl=MXVvbzMzbWdqNTVqYw==',
  instagramHandle: '@wantedgames.sp',
  mapsUrl: 'https://share.google/ELjQ1WY1QFipGaipN',
  logoImage: '/assets/aistudio/539502050_18524454133001330_8984148012050596412_n_44a49fa9.jpg',
  storefrontImage: '/assets/aistudio/unnamed__7__db2192fd.webp',
  shelvesImage:
    '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__1_1bc2d7b2.jpg',
};

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Consoles',
  'Jogos',
  'Controles',
  'Edições Especiais',
];

export const PRODUCTS: Product[] = [
  {
    id: 'ps5-slim-digital-astro-gt7',
    name: 'PS5 Slim Edição Digital 825GB — Bundle Astro Bot & GT7',
    brand: 'Sony PlayStation',
    category: 'Consoles',
    condition: 'Novo Lacrado',
    shortSpecs: '825 GB · 4K 120Hz HDR · Sem Leitor de Disco',
    description:
      'Console PlayStation 5 Slim Edição Digital novo e lacrado na caixa, acompanhando códigos oficiais de Astro Bot e Gran Turismo 7 além do controle sem fio DualSense.',
    highlights: [
      'Produto novo e lacrado de fábrica (CFI-2114)',
      'Acompanha Astro Bot e Gran Turismo 7',
      'Aceitamos seu console usado como parte do pagamento',
      'Parcelamento em até 12x no cartão',
    ],
    price: 3699,
    image:
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__2_de9e3c77.jpg',
    gallery: [
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__2_de9e3c77.jpg',
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__2_60115ecc.jpg',
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para_el_JPG__c47224a1.jpg',
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'combo-ps5-slim-gta-vi',
    name: 'Combo PS5 Slim Digital + Grand Theft Auto VI',
    brand: 'Sony PlayStation',
    category: 'Consoles',
    condition: 'Combo Lacrado',
    shortSpecs: 'Console PS5 Slim Digital · GTA VI Original Lacrado',
    description:
      'O combo mais pedido da Wanted Games: console PlayStation 5 Slim Edição Digital novo e lacrado acompanhado de Grand Theft Auto VI original lacrado.',
    highlights: [
      'Console PS5 Slim Digital com DualSense branco',
      'Grand Theft Auto VI original lacrado incluso',
      'Retirada imediata na Santa Ifigênia ou envio',
      'Parcelamento facilitado em até 12x',
    ],
    price: 4099,
    image:
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5_Sl_JPG__80d156fc.jpg',
    gallery: [
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5_Sl_JPG__80d156fc.jpg',
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__1_fdc57ed5.jpg',
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'switch-oled-desbloqueado',
    name: 'Nintendo Switch OLED Desbloqueado',
    brand: 'Nintendo',
    category: 'Consoles',
    condition: 'Desbloqueado · Pronto pra Jogar',
    shortSpecs: 'Tela OLED 7" · Vários Jogos na Memória · 3 Modos',
    description:
      'Nintendo Switch modelo OLED com tela vibrante de 7 polegadas, já desbloqueado e configurado com diversos jogos na memória. Jogue na TV, no modo portátil ou no modo mesa.',
    highlights: [
      'Opções de armazenamento: 128GB, 256GB ou 512GB',
      'Diversos títulos já instalados na memória',
      'Dock para TV, par de Joy-Con Neon e acessórios',
      'Parcelamento em até 12x no cartão',
    ],
    price: 2599,
    image:
      '/assets/aistudio/Chegou_a_hora_de_elevar_seu_n_vel_de_divers_o______Na_Wanted_Games_voc__encontra_o_Nintendo_Switch_OLED_desbloqueado__com_diversos_jogos_na_mem_JPG__a2d10b53.jpg',
    gallery: [
      '/assets/aistudio/Chegou_a_hora_de_elevar_seu_n_vel_de_divers_o______Na_Wanted_Games_voc__encontra_o_Nintendo_Switch_OLED_desbloqueado__com_diversos_jogos_na_mem_JPG__a2d10b53.jpg',
      '/assets/aistudio/unnamed__7__db2192fd.webp',
    ],
    variants: [
      {id: '128gb', label: '128 GB + Jogos', price: 2599},
      {id: '256gb', label: '256 GB + Jogos', price: 2799},
      {id: '512gb', label: '512 GB + Jogos', price: 2999},
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'ps5-edicao-wolverine',
    name: "PS5 Edição Limitada Marvel's Wolverine",
    brand: 'Sony PlayStation',
    category: 'Edições Especiais',
    condition: 'Edição Limitada',
    shortSpecs: 'Console Customizado · DualSense Temático · Colecionador',
    description:
      "Edição limitada oficial Marvel's Wolverine para PlayStation 5, com tampas e controle DualSense amarelos estilizados com arte exclusiva. Disponível na loja física.",
    highlights: [
      'Edição especial de colecionador em estoque limitado',
      'Inclui tampas temáticas e DualSense Wolverine',
      'Consulte opção de pacote completo com jogos',
      'Aceitamos consoles usados na troca',
    ],
    price: 4899,
    image:
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__1_1bc2d7b2.jpg',
    gallery: [
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__1_1bc2d7b2.jpg',
      '/assets/aistudio/PS5_Edi__o_Digital_Wolverine______Um_pacote_completo_para_quem_quer_elevar_a_experi_ncia_gamer__Garanta_seu_PS5_Edi__o_Digital_com_jogos_incr_JPG__64b6a587.jpg',
    ],
    variants: [
      {id: 'console-wolverine', label: 'Console Edição Limitada', price: 4899},
      {id: 'tampas-wolverine', label: 'Console Covers Wolverine', price: 649},
    ],
    availability: 'Estoque Limitado',
  },
  {
    id: 'gta-vi-ps5',
    name: 'Grand Theft Auto VI — PlayStation 5',
    brand: 'Rockstar Games',
    category: 'Jogos',
    condition: 'Original Lacrado',
    shortSpecs: 'PS5 · Novo Lacrado · Pronta Entrega na Loja',
    description:
      'Garanta sua cópia original e lacrada de Grand Theft Auto VI para PlayStation 5 na Wanted Games. Retirada imediata no balcão do Viaduto Santa Ifigênia.',
    highlights: [
      'Edição oficial PlayStation 5 lacrada',
      'Pronta entrega em São Paulo - SP',
      'Combine no combo com PS5 Slim Digital',
      'Parcelamento em até 12x ou desconto no Pix',
    ],
    price: 399,
    image:
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__1_fdc57ed5.jpg',
    gallery: [
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__1_fdc57ed5.jpg',
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5_Sl_JPG__80d156fc.jpg',
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'xbox-series-e-seminovos',
    name: 'Xbox Series X / Series S & Seminovos Revisados',
    brand: 'Microsoft & Sony',
    category: 'Consoles',
    condition: 'Novos e Seminovos',
    shortSpecs: 'Testados na Loja · Garantia · Aceitamos Troca',
    description:
      'Linha completa de consoles novos e seminovos revisados com garantia da loja: Xbox Series X 1TB, Xbox Series S, PS4 Slim e PS Vita. Todos testados na sua frente.',
    highlights: [
      'Testados e higienizados na loja física',
      'Garantia direta da Wanted Games',
      'Aceitamos seu game antigo na troca',
      'Consulte disponibilidade do dia pelo WhatsApp',
    ],
    price: 1899,
    image:
      '/assets/aistudio/___POT_NCIA__DESEMPENHO_E_DIVERS_O_EM_UM_S__LUGAR___Na_Wanted_Games_voc__encontra_os_consoles_que_levam_sua_experi_ncia_gamer_para_outro_n_v_JPG__dd4015cb.jpg',
    gallery: [
      '/assets/aistudio/___POT_NCIA__DESEMPENHO_E_DIVERS_O_EM_UM_S__LUGAR___Na_Wanted_Games_voc__encontra_os_consoles_que_levam_sua_experi_ncia_gamer_para_outro_n_v_JPG__dd4015cb.jpg',
      '/assets/aistudio/Comece_a_semana_no_melhor_estilo_gamer______A_Wanted_Games_est__pronta_para_receber_voc__com_consoles_novos_e_seminovos__condi__es_especiais_e_JPG__3ad08280.jpg',
      '/assets/aistudio/unnamed__7__db2192fd.webp',
    ],
    variants: [
      {id: 'ps4-slim-seminovo', label: 'PS4 Slim (Seminovo)', price: 1599},
      {id: 'series-s-seminovo', label: 'Xbox Series S (Seminovo)', price: 1899},
      {id: 'series-x-1tb', label: 'Xbox Series X 1TB', price: 3899},
    ],
    availability: 'Consultar Estoque',
  },
  {
    id: 'controles-dualsense-xbox',
    name: 'Controles DualSense & Xbox Wireless Originais',
    brand: 'Sony & Microsoft',
    category: 'Controles',
    condition: 'Novos na Caixa',
    shortSpecs: 'Edições Limitadas · Cores Especiais · Originais',
    description:
      'Grande variedade de controles originais na vitrine: DualSense Midnight Black, Cobalt Blue, Edição Limitada Marathon e controles Xbox Series nas cores Pulse Red, Electric Volt e Vapor.',
    highlights: [
      'Controles 100% originais e testados',
      'Edições limitadas e cores exclusivas na vitrine',
      'Compatíveis com console e PC',
      'Parcelamento em até 12x',
    ],
    price: 429,
    image:
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__1_1bc2d7b2.jpg',
    gallery: [
      '/assets/aistudio/__NOVAS_UNIDADES_CHEGARAM_NA_WANTED_GAMES_____O_PS5_Slim_M_dia_Digital_est__de_volta_____Garanta_o_seu_console_novo__lacrado_e_pronto_para__JPG__1_1bc2d7b2.jpg',
      '/assets/aistudio/unnamed__7__db2192fd.webp',
    ],
    variants: [
      {id: 'dualsense-padrao', label: 'DualSense Preto / Azul', price: 429},
      {id: 'xbox-pulse-vapor', label: 'Xbox Pulse Red / Vapor', price: 449},
      {id: 'dualsense-marathon', label: 'DualSense Marathon Limited', price: 549},
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'pacote-completo-ps5-3-jogos',
    name: 'PS5 Edição Digital — Pacote Completo 3 Jogos',
    brand: 'Sony PlayStation',
    category: 'Edições Especiais',
    condition: 'Pacote Exclusivo',
    shortSpecs: 'PS5 Digital + Astro Bot + Gran Turismo 7 + GTA VI',
    description:
      'Pacote completo montado pela Wanted Games para quem quer sair jogando no máximo nível: console PS5 Edição Digital novo e lacrado com Astro Bot, Gran Turismo 7 e Grand Theft Auto VI.',
    highlights: [
      'Console PS5 Edição Digital 825GB lacrado',
      'Inclui Astro Bot, Gran Turismo 7 e GTA VI',
      'Garantia e suporte direto na loja física',
      'Parcelamos em até 12x no cartão',
    ],
    price: 4399,
    image:
      '/assets/aistudio/PS5_Edi__o_Digital_Wolverine______Um_pacote_completo_para_quem_quer_elevar_a_experi_ncia_gamer__Garanta_seu_PS5_Edi__o_Digital_com_jogos_incr_JPG__64b6a587.jpg',
    gallery: [
      '/assets/aistudio/PS5_Edi__o_Digital_Wolverine______Um_pacote_completo_para_quem_quer_elevar_a_experi_ncia_gamer__Garanta_seu_PS5_Edi__o_Digital_com_jogos_incr_JPG__64b6a587.jpg',
      '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5__JPG__2_de9e3c77.jpg',
    ],
    availability: 'Pronta Entrega',
  },
  {
    id: 'nintendo-switch-lite',
    name: 'Nintendo Switch Lite — Cores Variadas',
    brand: 'Nintendo',
    category: 'Consoles',
    condition: 'Novo e Seminovo',
    shortSpecs: 'Portátil Dedicado · Turquesa / Amarelo / Coral',
    description:
      'Portátil compacto da Nintendo disponível em diversas cores na nossa vitrine da Santa Ifigênia. Ideal para levar seus jogos favoritos para qualquer lugar.',
    highlights: [
      'Cores disponíveis: Turquesa, Amarelo e Coral',
      'Leve, ergonômico e pronto para jogar',
      'Consulte opções com jogos na loja',
      'Aceitamos seu usado como parte do pagamento',
    ],
    price: 1399,
    image: '/assets/aistudio/unnamed__7__db2192fd.webp',
    gallery: [
      '/assets/aistudio/unnamed__7__db2192fd.webp',
      '/assets/aistudio/Comece_a_semana_no_melhor_estilo_gamer______A_Wanted_Games_est__pronta_para_receber_voc__com_consoles_novos_e_seminovos__condi__es_especiais_e_JPG__3ad08280.jpg',
    ],
    variants: [
      {id: 'turquesa', label: 'Turquesa', price: 1399},
      {id: 'amarelo', label: 'Amarelo', price: 1399},
      {id: 'coral', label: 'Coral', price: 1399},
    ],
    availability: 'Pronta Entrega',
  },
];

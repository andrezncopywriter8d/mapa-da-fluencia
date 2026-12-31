/**
 * ============================================================================
 * CONFIGURAÇÃO PERSONALIZÁVEL DO CHECKOUT — MAPA DA FLUÊNCIA (MERCADO PAGO BRICKS)
 * ============================================================================
 * Edite qualquer texto, cor, bloco, ordem de seções ou Order Bump abaixo.
 * Não é preciso mexer na lógica de pagamento em checkout.js.
 */
window.CHECKOUT_CONFIG = {
  // 1. ESTRUTURA (ligue/desligue blocos ou mude o layout)
  estrutura: {
    mostrarBarraTopo: true,
    mostrarTimer: true,
    minutosTimer: 15,
    mostrarResumoProduto: true,
    mostrarEntregaveis: true,
    mostrarOrderBumps: true,
    mostrarGarantia: true,
    mostrarSelosSeguranca: true,
    posicaoResumo: 'direita', // 'direita' | 'esquerda'
    pedirWhatsapp: true,
  },

  // 2. APARÊNCIA E CORES (altere livremente)
  tema: {
    corFundo: '#f5f5f7',
    corCard: '#ffffff',
    corBorda: '#e4e4e7',
    corTexto: '#111827',
    corTextoSecundario: '#52525b',
    corDestaque: '#e50914',     // Vermelho Mapa da Fluência
    corBotao: '#16a34a',        // Verde alta conversão (Pix / Ação)
    corBarraTopo: '#111111',
    corTextoBarraTopo: '#ffffff',
    brickTheme: 'default',      // 'default' | 'dark' | 'flat' | 'bootstrap'
  },

  // 3. TEXTOS DO TOPO
  barraTopo: {
    texto: 'Oferta especial de lançamento • Acesso vitalício liberado imediatamente após a aprovação',
  },
  cabecalho: {
    marca: 'MAPA DA FLUÊNCIA',
    seloSeguro: 'Ambiente 100% seguro • Mercado Pago',
  },

  // 4. PRODUTO PRINCIPAL
  // Obs.: o preço oficial cobrado no servidor (R$ 37,90) fica protegido em mp-create-payment.
  produto: {
    id: 'mapa_da_fluencia',
    nome: 'Mapa da Fluência — Acesso Vitalício',
    subtitulo: 'Sistema de Ancoragem Visual • 310 Mapas Mentais (A1 ao C2)',
    imagem: 'assets/mapa_1.jpg?v=5',
    preco: 37.90,
    precoDe: 97.00,
    badge: '61% OFF',
    entregaveis: [
      '310 mapas mentais visuais (A1 ao C2) em aulas guiadas',
      '310 áudios neurais de pronúncia nos exemplos',
      'Pack Livro pronto para imprimir e encadernar',
      'Biblioteca com 82 livros digitais + 82 audiobooks MP3',
      '500 frases com pronúncia + 100 phrasal verbs + 150 expressões',
      'Rota da Fluência (plano diário de 310 dias)',
    ],
  },

  // 5. ORDER BUMPS (mude "ativo: true" quando quiser oferecer adicionais no checkout)
  orderBumps: [
    {
      id: 'bump_pack_deluxe',
      ativo: false,
      badge: 'OFERTA ÚNICA',
      titulo: 'Guia de Revisão Acelerada 30 Dias (Checklist Imprimível)',
      descricao: 'Cronograma impresso passo a passo para revisar os principais tópicos em 3 minutos por dia.',
      preco: 14.90,
    },
    {
      id: 'bump_ingles_viagem',
      ativo: false,
      badge: 'MAIS VENDIDO',
      titulo: 'Pack Express Inglês para Viagens e Entrevistas',
      descricao: 'Roteiros prontos de aeroporto, hotel, restaurante e perguntas reais de entrevistas.',
      preco: 19.90,
    },
  ],

  // 6. BLOCO DE GARANTIA
  garantia: {
    titulo: 'Garantia Incondicional de 7 Dias',
    texto: 'Acesse a plataforma, teste os mapas, PDFs e áudios. Se não gostar por qualquer motivo, devolvemos 100% do seu valor sem burocracia.',
  },

  // 7. INTEGRAÇÃO MERCADO PAGO BRICKS + SUPABASE (não precisa alterar)
  pagamento: {
    publicKey: 'APP_USR-e77e13c9-a0d3-4a59-8c84-60715b47a7a6',
    apiBase: 'https://athcbmpgridcnpseqeia.supabase.co/functions/v1',
    pix: true,
    cartaoCredito: true,
    maxParcelas: 6,
    urlObrigado: '/obrigado.html',
  },

  // 8. TRACKING
  tracking: {
    metaPixelId: '1181139254665216',
  },
};

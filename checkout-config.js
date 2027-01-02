/**
 * ============================================================================
 * CHECKOUT PERSONALIZÁVEL — MAPA DA FLUÊNCIA (MODELADO NO ESTILO GREENN + MP BRICKS)
 * ============================================================================
 * Você pode alterar cores, fontes, textos, dados do produtor, CNPJ,
 * parcelas (12x) e Order Bumps diretamente aqui, sem mexer em checkout.js.
 */
window.CHECKOUT_CONFIG = {
  // 1. ESTRUTURA (ligue/desligue qualquer seção)
  estrutura: {
    mostrarBarraTopo: true,
    mostrarOrderBumps: true,
    mostrarGarantia: true,
    mostrarRodapeSeguranca: true,
    pedirTelefone: true,
    pedirCpf: true,
  },

  // 2. CORES E ESTILO (idênticos ao modelo de referência da Greenn)
  tema: {
    corFundo: '#fafafb',          // Fundo claro clean
    corCard: '#ffffff',           // Cards brancos
    corBorda: '#e4e4e7',          // Borda sutil
    corTexto: '#18181b',          // Texto principal escuro
    corTextoSecundario: '#71717a',// Texto auxiliar
    corPrincipal: '#3886f9',      // Azul principal (passos 01/02, barra COMPRA 100% SEGURA, botão)
    corBarraTopo: '#ff0c37',      // Faixa vermelha de urgência no topo
    corBumpOuro: '#e6af0c',       // Dourado dos cards de Order Bump (header + borda tracejada 3px)
    corLinkLegal: '#16a34a',      // Verde dos links Termos de Uso / Políticas
    brickTheme: 'default',        // 'default' | 'dark' | 'flat' | 'bootstrap'
  },

  // 3. FAIXA DE INFORMAÇÕES NO TOPO
  barraTopo: {
    titulo: 'Mapa da Fluência',
    subtitulo: 'Pagamento único · Acesso vitalício · Garantia de 7 dias',
  },

  // 4. PRODUTO PRINCIPAL + EXIBIÇÃO 12X
  produto: {
    id: 'mapa_da_fluencia',
    nome: 'Mapa da Fluência — 310 Mapas Mentais de Inglês',
    imagem: 'assets/mapa_1.jpg?v=5',
    preco: 37.90,
    garantia: '7 dias de garantia',
    autor: 'Mapa da Fluência',
    emailSuporte: 'contatomapadafluenciabr@gmail.com',
    entrega: 'Acesso imediato por e-mail',
  },

  // 5. ORDER BUMPS ("Aproveite e Compre Junto:") — 100% sincronizados com o Mercado Pago
  // Mude "ativo: false" em qualquer item que queira ocultar.
  orderBumps: [
    {
      id: 'bump_exercicios_a1_a2',
      ativo: true,
      titulo: '100 Exercícios de Inglês A1–A2',
      descricao:
        'Pratique tudo o que aprendeu nos mapas mentais com exercícios de gramática, vocabulário, leitura e formação de frases. Fixe o conteúdo com atividades organizadas por nível e avance no inglês com muito mais segurança.',
      imagem: 'assets/mapa_2.jpg?v=5',
      preco: 14.90,
      ctaHeader: 'Sim, desejo adicionar!',
    },
    {
      id: 'bump_exercicios_b1_b2',
      ativo: true,
      titulo: '100 Exercícios de Inglês B1–B2',
      descricao:
        'Treine estruturas intermediárias, conversação do dia a dia e interpretação de textos com 100 atividades práticas com gabarito comentado para consolidar sua autonomia no idioma.',
      imagem: 'assets/mapa_3.jpg?v=5',
      preco: 14.90,
      ctaHeader: 'Sim, desejo adicionar!',
    },
    {
      id: 'bump_exercicios_c1_c2',
      ativo: true,
      titulo: '100 Exercícios de Inglês C1–C2',
      descricao:
        'Domine nuances avançadas, expressões idiomáticas e vocabulário profissional com 100 exercícios de fixação de nível avançado prontos para revisão rápida.',
      imagem: 'assets/mapa_4.jpg?v=5',
      preco: 14.90,
      ctaHeader: 'Sim, desejo adicionar!',
    },
    {
      id: 'bump_pronuncia_guiada',
      ativo: true,
      titulo: 'Guia Prático de Pronúncia & Shadowing (PDF)',
      descricao:
        'Guia em PDF com 60 frases para praticar. Use os áudios que já fazem parte do curso.',
      imagem: 'assets/mapa_did.jpg?v=5',
      preco: 17.90,
      ctaHeader: 'Sim, desejo adicionar!',
    },
  ],

  // 6. RODAPÉ VERIFICADO, TERMOS, POLÍTICAS E CNPJ (edite seu CNPJ se desejar)
  rodape: {
    processadoraNome: 'Mercado Pago Instituição de Pagamento Ltda.',
    processadoraCnpj: '10.573.521/0001-91',
    produtorNome: 'Mapa da Fluência',
    produtorCnpj: '', // Opcional: preencha com seu CNPJ caso queira exibir também o CNPJ do produtor
    notaParcelamento: '*Parcelamento no cartão em até 12x com tarifa da operadora',
    copyright: 'Mapa da Fluência © 2026 - Todos os direitos reservados',
  },

  // 7. MERCADO PAGO BRICKS + SUPABASE (não precisa alterar)
  pagamento: {
    publicKey: 'APP_USR-e77e13c9-a0d3-4a59-8c84-60715b47a7a6',
    apiBase: 'https://athcbmpgridcnpseqeia.supabase.co/functions/v1',
    pix: true,
    cartaoCredito: true,
    maxParcelas: 12,
    urlObrigado: '/obrigado',
  },

  // 8. TRACKING
  tracking: {
    metaPixelId: '1181139254665216',
  },
};

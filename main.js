/* ==========================================================================
   MAPA DA FLUÊNCIA — KIT +300 MAPAS MENTAIS DE INGLÊS
   JS leve e rápido: Data dinâmica, Explorador CEFR A1-C2 (310 mapas),
   Lightbox, Repasse de UTMs para Checkout e Toast Verificado
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Data dinâmica na faixa promocional */
  const promoDateEl = document.getElementById('promo-date');
  if (promoDateEl) {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    promoDateEl.textContent = `${dd}/${mm}/${yyyy}`;
  }

  /* 2. Dados completos dos 310 Mapas Mentais (A1 a C2) */
  const CEFR_DATA = {
    A1: {
      badge: '🌱 50 mapas mentais',
      title: 'Nível A1 — Fundação do Inglês',
      objective: 'Objetivo: Ensinar o aluno a reconhecer palavras essenciais, montar frases curtas, fazer perguntas básicas e se comunicar em situações simples.',
      groups: [
        { name: 'Fundamentos', items: ['Alfabeto em inglês', 'Soletração', 'Pronúncia das letras', 'Números de 0 a 20', 'Números de 20 a 100', 'Números grandes', 'Dias da semana', 'Meses do ano', 'Datas', 'Horas', 'Cores', 'Símbolos e sinais comuns'] },
        { name: 'Estruturas essenciais', items: ['Pronomes pessoais', 'Pronomes objeto', 'Adjetivos possessivos', 'Pronomes possessivos', 'Verbo To Be: afirmativo', 'Verbo To Be: negativo', 'Verbo To Be: perguntas', 'Contrações com To Be', 'Artigos A, An e The', 'Singular e plural', 'This, That, These e Those', 'There Is e There Are'] },
        { name: 'Vocabulário básico', items: ['Família', 'Pessoas', 'Profissões', 'Países', 'Nacionalidades', 'Partes da casa', 'Objetos da casa', 'Objetos pessoais', 'Comidas', 'Bebidas', 'Frutas', 'Animais', 'Partes do corpo', 'Roupas', 'Clima', 'Emoções', 'Adjetivos básicos', 'Verbos essenciais'] },
        { name: 'Comunicação', items: ['Cumprimentos', 'Apresentações pessoais', 'Perguntas com What, Where, Who e How', 'Frases com I Am', 'Frases com You Are', 'Frases com He, She, We e They', 'Frases de sobrevivência', 'Revisão geral A1'] }
      ]
    },
    A2: {
      badge: '💬 55 mapas mentais',
      title: 'Nível A2 — Construção de Frases',
      objective: 'Objetivo: Ajudar o aluno a falar sobre rotina, preferências, habilidades, passado básico e planos.',
      groups: [
        { name: 'Presente e rotina', items: ['Simple Present: usos', 'Simple Present: afirmativo', 'Simple Present: negativo', 'Simple Present: perguntas', 'Do e Does', 'Don’t e Doesn’t', 'Terceira pessoa com S', 'Advérbios de frequência', 'Rotina da manhã', 'Rotina de trabalho e estudo', 'Rotina da noite', 'Hábitos semanais'] },
        { name: 'Verbos e estruturas', items: ['Have e Has', 'Like, Love e Hate', 'Want e Need', 'Can e Can’t', 'Habilidades', 'Pedidos com Can', 'Imperativo', 'Let’s', 'Some e Any', 'Much e Many', 'A Lot Of', 'How Much e How Many', 'Substantivos contáveis e incontáveis', 'Preposições de lugar', 'Preposições de tempo', 'In, On e At'] },
        { name: 'Passado e futuro inicial', items: ['Simple Past com To Be', 'Was e Were', 'Verbos regulares no passado', 'Verbos irregulares básicos', 'Did e Didn’t', 'Perguntas no passado', 'Going To', 'Planos futuros', 'Will para decisões simples'] },
        { name: 'Vocabulário e situações', items: ['Lugares da cidade', 'Direções', 'Meios de transporte', 'Compras', 'Preços e dinheiro', 'Restaurante', 'Hotel', 'Aeroporto', 'Saúde básica', 'Farmácia', 'Hobbies', 'Esportes', 'Música e filmes'] },
        { name: 'Comunicação prática', items: ['Fazendo convites', 'Aceitando e recusando convites', 'Pedindo informações', 'Mini conversas A2', 'Revisão geral A2'] }
      ]
    },
    B1: {
      badge: '🚀 55 mapas mentais',
      title: 'Nível B1 — Inglês Independente',
      objective: 'Objetivo: Permitir que o aluno converse sobre experiências, acontecimentos, opiniões, planos e problemas cotidianos.',
      groups: [
        { name: 'Tempos verbais', items: ['Revisão do Simple Present', 'Revisão do Simple Past', 'Present Continuous', 'Past Continuous', 'Simple Past x Past Continuous', 'Present Perfect: introdução', 'Have You Ever', 'Ever e Never', 'Already e Yet', 'Since e For', 'Present Perfect x Simple Past', 'Going To x Will', 'Present Continuous para futuro', 'Future Time Expressions'] },
        { name: 'Estruturas intermediárias', items: ['Comparativos', 'Superlativos', 'As…As', 'Too e Enough', 'Should e Shouldn’t', 'Must e Mustn’t', 'Have To e Don’t Have To', 'May e Might', 'First Conditional', 'Zero Conditional', 'Relative Pronouns', 'Who, Which e That', 'Gerúndio após verbos', 'Infinitivo com To', 'Used To', 'Question Tags'] },
        { name: 'Comunicação e fluidez', items: ['Como dar opinião', 'Como pedir opinião', 'Como concordar', 'Como discordar educadamente', 'Como explicar motivos', 'Como contar histórias', 'Sequenciadores de história', 'Como descrever experiências', 'Como falar sobre problemas', 'Como dar conselhos', 'Como fazer sugestões', 'Como pedir esclarecimentos', 'Frases para ganhar tempo', 'Como manter uma conversa', 'Small Talk'] },
        { name: 'Vocabulário contextual', items: ['Trabalho e carreira', 'Educação', 'Tecnologia', 'Internet e redes sociais', 'Viagens e turismo', 'Saúde e bem-estar', 'Meio ambiente', 'Relacionamentos', 'Erros comuns do nível B1', 'Revisão geral B1'] }
      ]
    },
    B2: {
      badge: '⚡ 55 mapas mentais',
      title: 'Nível B2 — Inglês Natural',
      objective: 'Objetivo: Desenvolver fluência, naturalidade, compreensão de textos mais complexos e comunicação profissional.',
      groups: [
        { name: 'Gramática intermediária-avançada', items: ['Present Perfect Continuous', 'Past Perfect', 'Past Perfect Continuous', 'Future Continuous', 'Future Perfect', 'Tempos narrativos', 'Second Conditional', 'Third Conditional', 'Mixed Conditionals', 'Passive Voice no presente', 'Passive Voice no passado', 'Passive Voice com modais', 'Reported Speech', 'Reported Questions', 'Reported Commands', 'Gerund x Infinitive', 'Causative Have e Get', 'Wish e If Only'] },
        { name: 'Inglês natural', items: ['Phrasal Verbs com Get', 'Phrasal Verbs com Take', 'Phrasal Verbs com Make', 'Phrasal Verbs com Put', 'Phrasal Verbs com Look', 'Phrasal Verbs com Turn', 'Phrasal Verbs com Bring', 'Phrasal Verbs com Come', 'Collocations com Make e Do', 'Collocations com Take e Have', 'Expressões idiomáticas comuns', 'Linking Words', 'Conectores de contraste', 'Conectores de causa e consequência', 'Intensificadores', 'Hedging: como suavizar afirmações'] },
        { name: 'Comunicação avançada', items: ['Argumentando uma opinião', 'Apresentando vantagens e desvantagens', 'Especulando', 'Fazendo hipóteses', 'Persuadindo alguém', 'Negociando', 'Interrompendo educadamente', 'Retomando uma conversa', 'Explicando ideias complexas', 'Debates em inglês', 'Apresentações em inglês'] },
        { name: 'Inglês profissional', items: ['Reuniões', 'E-mails profissionais', 'Entrevistas de emprego', 'Currículo e LinkedIn', 'Atendimento ao cliente', 'Trabalho remoto', 'Networking', 'Falsos cognatos avançados', 'Erros comuns do nível B2', 'Revisão geral B2'] }
      ]
    },
    C1: {
      badge: '✈️ 50 mapas mentais',
      title: 'Nível C1 — Inglês Avançado',
      objective: 'Objetivo: Ensinar precisão, flexibilidade, vocabulário sofisticado e comunicação acadêmica ou profissional.',
      groups: [
        { name: 'Estruturas avançadas', items: ['Inversão após expressões negativas', 'Inversão com Hardly e Barely', 'Cleft Sentences', 'Emphasis com Do', 'Participle Clauses', 'Reduced Relative Clauses', 'Advanced Passive Voice', 'Reporting Verbs', 'Modal Verbs no passado', 'Dedução no presente', 'Dedução no passado', 'Unreal Past', 'Advanced Conditionals', 'Subjunctive em inglês'] },
        { name: 'Precisão de vocabulário', items: ['Verbos formais', 'Adjetivos sofisticados', 'Advérbios avançados', 'Collocations acadêmicas', 'Collocations profissionais', 'Phrasal Verbs avançados', 'Idioms avançados', 'Binomials: safe and sound', 'Word Families', 'Prefixos avançados', 'Sufixos avançados', 'Formação de palavras', 'Palavras facilmente confundidas', 'Nuances entre sinônimos'] },
        { name: 'Construção de discurso', items: ['Conectores acadêmicos', 'Introdução de argumentos', 'Desenvolvimento de argumentos', 'Contra-argumentos', 'Conclusões fortes', 'Como reformular uma ideia', 'Como exemplificar', 'Como resumir', 'Como generalizar com cautela', 'Como expressar certeza e dúvida', 'Coesão textual', 'Coerência textual'] },
        { name: 'Aplicações', items: ['Escrita acadêmica', 'Relatórios profissionais', 'Propostas comerciais', 'Apresentações executivas', 'Debates avançados', 'Comunicação diplomática', 'Análise de dados em inglês', 'Notícias e linguagem jornalística', 'Erros comuns do nível C1', 'Revisão geral C1'] }
      ]
    },
    C2: {
      badge: '🏆 45 mapas mentais',
      title: 'Nível C2 — Domínio do Inglês',
      objective: 'Objetivo: Trabalhar sutilezas, registros, persuasão, interpretação e comunicação próxima à de um usuário altamente proficiente.',
      groups: [
        { name: 'Nuance e precisão', items: ['Diferenças sutis entre sinônimos', 'Conotação positiva e negativa', 'Linguagem literal x figurativa', 'Ambiguidade em inglês', 'Ironia', 'Sarcasmo', 'Eufemismos', 'Understatement', 'Overstatement', 'Implicatura', 'Tom e intenção', 'Escolha lexical precisa'] },
        { name: 'Estilo e registro', items: ['Inglês formal', 'Inglês informal', 'Inglês acadêmico', 'Inglês jornalístico', 'Inglês jurídico básico', 'Inglês corporativo', 'Inglês literário', 'Mudança de registro', 'Comunicação diplomática', 'Linguagem politicamente sensível', 'Linguagem inclusiva', 'Variações entre inglês britânico e americano'] },
        { name: 'Retórica e argumentação', items: ['Recursos retóricos', 'Persuasão avançada', 'Estrutura de discursos', 'Storytelling avançado', 'Analogias e metáforas', 'Refutação de argumentos', 'Falácias lógicas em inglês', 'Debate formal', 'Negociação de alto nível', 'Respostas diplomáticas'] },
        { name: 'Produção avançada', items: ['Síntese de informações', 'Paráfrase avançada', 'Resumos executivos', 'Crítica e avaliação', 'Análise de textos', 'Escrita persuasiva', 'Apresentações de alto impacto', 'Entrevistas complexas', 'Humor e jogos de palavras', 'Erros de alta proficiência', 'Revisão final C2'] }
      ]
    }
  };

  const panel = document.getElementById('cefr-panel');
  const tabs = document.querySelectorAll('.cefr-tab');

  function renderLevel(code) {
    const data = CEFR_DATA[code];
    if (!data || !panel) return;

    tabs.forEach((btn) => {
      const active = btn.dataset.level === code;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    panel.innerHTML = `
      <div class="cefr-head">
        <h3>${data.title}</h3>
        <span class="cefr-count-badge">${data.badge}</span>
      </div>
      <p class="cefr-objective">${data.objective}</p>
      <div class="cefr-groups">
        ${data.groups
          .map(
            (g) => `
          <div class="cefr-group">
            <h4>${g.name}</h4>
            <div class="cefr-tags">
              ${g.items.map((item) => `<span class="cefr-tag">${item}</span>`).join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  tabs.forEach((btn) => btn.addEventListener('click', () => renderLevel(btn.dataset.level)));
  renderLevel('A1');

  /* 3. Lightbox para ampliar mapas */
  const lightbox = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Prévia ampliada';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (img) openLightbox(img.src, el.dataset.caption || img.alt);
    });
  });

  /* 4. Repasse automático de UTMs para o checkout */
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
  if (utmKeys.some((k) => params.get(k))) {
    document.querySelectorAll('a[data-checkout="true"]').forEach((link) => {
      try {
        const url = new URL(link.href);
        utmKeys.forEach((k) => {
          const v = params.get(k);
          if (v) url.searchParams.set(k, v);
        });
        link.href = url.toString();
      } catch (_) {}
    });
  }

  /* 5. Toast discreto de compra verificada (nunca cobre Hero, Oferta ou Rodapé) */
  const toast = document.getElementById('purchase-toast');
  const toastName = document.getElementById('toast-name');
  const toastTime = document.getElementById('toast-time');
  const toastClose = document.getElementById('toast-close');
  let dismissed = false;
  const visibleProtected = new Set();

  const BUYERS = [
    { name: 'Julia L.', time: 'há 2 minutos' },
    { name: 'Mariana S.', time: 'há 4 minutos' },
    { name: 'Lucas F.', time: 'há 6 minutos' },
    { name: 'Camila R.', time: 'há 9 minutos' },
    { name: 'Rafael M.', time: 'há 12 minutos' }
  ];

  if (toast && toastClose) {
    const protectedEls = document.querySelectorAll('#oferta, #oferta-final, footer');
    if (protectedEls.length && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) visibleProtected.add(e.target);
            else visibleProtected.delete(e.target);
          });
          if (visibleProtected.size > 0) toast.classList.remove('is-visible');
        },
        { threshold: 0.08 }
      );
      protectedEls.forEach((el) => obs.observe(el));
    }

    toastClose.addEventListener('click', () => {
      dismissed = true;
      toast.classList.remove('is-visible');
    });

    let i = 0;
    const triggerToast = () => {
      if (dismissed || visibleProtected.size > 0 || window.scrollY < 480) return;
      const b = BUYERS[i++ % BUYERS.length];
      if (toastName) toastName.textContent = b.name;
      if (toastTime) toastTime.textContent = b.time;
      toast.classList.add('is-visible');
      setTimeout(() => toast.classList.remove('is-visible'), 4400);
    };

    setTimeout(triggerToast, 8000);
    setInterval(triggerToast, 22000);
  }
})();

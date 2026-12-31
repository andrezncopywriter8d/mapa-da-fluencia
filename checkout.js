(() => {
  const cfg = window.CHECKOUT_CONFIG;
  if (!cfg) return;

  // 1. Aplica variáveis de tema configuráveis
  const root = document.documentElement.style;
  const t = cfg.tema || {};
  if (t.corFundo) root.setProperty('--ck-bg', t.corFundo);
  if (t.corCard) root.setProperty('--ck-card', t.corCard);
  if (t.corBorda) root.setProperty('--ck-border', t.corBorda);
  if (t.corTexto) root.setProperty('--ck-text', t.corTexto);
  if (t.corTextoSecundario) root.setProperty('--ck-muted', t.corTextoSecundario);
  if (t.corDestaque) root.setProperty('--ck-accent', t.corDestaque);
  if (t.corBotao) root.setProperty('--ck-btn', t.corBotao);
  if (t.corBarraTopo) root.setProperty('--ck-top-bg', t.corBarraTopo);
  if (t.corTextoBarraTopo) root.setProperty('--ck-top-text', t.corTextoBarraTopo);

  const fmtBrl = (v) =>
    Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // 2. Meta Pixel (PageView + InitiateCheckout)
  const pixelId = cfg.tracking?.metaPixelId;
  if (pixelId && !window.fbq) {
    const pixel = function (...args) {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    };
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = '2.0';
    window.fbq = window._fbq = pixel;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(s);
    window.fbq('set', 'autoConfig', false, pixelId);
    window.fbq('init', pixelId);
    window.fbq('trackSingle', pixelId, 'PageView');
    window.fbq('trackSingle', pixelId, 'InitiateCheckout', {
      content_ids: [cfg.produto.id],
      content_type: 'product',
      content_name: cfg.produto.nome,
      currency: 'BRL',
      value: cfg.produto.preco,
      num_items: 1,
    });
  }

  // 3. Captura UTMs / fbclid / gclid
  const urlParams = new URLSearchParams(location.search);
  const utms = {};
  for (const k of ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'utm_id', 'fbclid', 'gclid']) {
    if (urlParams.get(k)) utms[k] = urlParams.get(k);
  }

  // 4. Monta estrutura configurável da página
  const est = cfg.estrutura || {};
  const topbarEl = document.getElementById('ck-topbar');
  if (est.mostrarBarraTopo && topbarEl) {
    topbarEl.innerHTML = `
      <span>${cfg.barraTopo?.texto || ''}</span>
      ${est.mostrarTimer ? `<span class="ck-timer-pill" id="ck-timer">${String(est.minutosTimer || 15).padStart(2, '0')}:00</span>` : ''}
    `;
    if (est.mostrarTimer) {
      let secs = (est.minutosTimer || 15) * 60;
      const timerEl = document.getElementById('ck-timer');
      setInterval(() => {
        if (secs > 0) secs -= 1;
        const m = String(Math.floor(secs / 60)).padStart(2, '0');
        const s = String(secs % 60).padStart(2, '0');
        if (timerEl) timerEl.textContent = `${m}:${s}`;
      }, 1000);
    }
  } else if (topbarEl) {
    topbarEl.remove();
  }

  document.getElementById('ck-brand-name').textContent = cfg.cabecalho?.marca || 'MAPA DA FLUÊNCIA';
  document.getElementById('ck-secure-text').textContent = cfg.cabecalho?.seloSeguro || 'Ambiente 100% seguro';

  const gridEl = document.getElementById('ck-grid');
  if (est.posicaoResumo === 'esquerda') gridEl.classList.add('summary-left');

  if (!est.pedirWhatsapp) {
    const phoneWrap = document.getElementById('ck-phone-wrap');
    if (phoneWrap) phoneWrap.remove();
  }

  // Resumo do produto
  const prod = cfg.produto;
  const summaryCard = document.getElementById('ck-summary-card');
  if (est.mostrarResumoProduto) {
    document.getElementById('ck-prod-img').src = prod.imagem;
    document.getElementById('ck-prod-img').alt = prod.nome;
    document.getElementById('ck-prod-badge').textContent = prod.badge || '';
    document.getElementById('ck-prod-name').textContent = prod.nome;
    document.getElementById('ck-prod-sub').textContent = prod.subtitulo;
    const listEl = document.getElementById('ck-deliverables');
    if (est.mostrarEntregaveis && Array.isArray(prod.entregaveis)) {
      listEl.innerHTML = prod.entregaveis.map((item) => `<li>${item}</li>`).join('');
    } else {
      listEl.remove();
    }
  } else {
    summaryCard.style.display = 'none';
  }

  // Garantia
  const guaranteeEl = document.getElementById('ck-guarantee');
  if (est.mostrarGarantia && cfg.garantia) {
    document.getElementById('ck-guarantee-title').textContent = cfg.garantia.titulo;
    document.getElementById('ck-guarantee-text').textContent = cfg.garantia.texto;
  } else if (guaranteeEl) {
    guaranteeEl.remove();
  }

  if (!est.mostrarSelosSeguranca) {
    const seals = document.getElementById('ck-seals');
    if (seals) seals.remove();
  }

  // Order Bumps ativos
  const activeBumps = (est.mostrarOrderBumps ? cfg.orderBumps || [] : []).filter((b) => b.ativo);
  const selectedBumpIds = new Set();
  const bumpsWrap = document.getElementById('ck-bumps');
  let brickController = null;

  function calcTotal() {
    let total = Number(prod.preco || 37.9);
    for (const b of activeBumps) {
      if (selectedBumpIds.has(b.id)) total += Number(b.preco || 0);
    }
    return Number(total.toFixed(2));
  }

  function renderPriceSummary() {
    const total = calcTotal();
    const lines = [
      `<div class="ck-price-line"><span>${prod.nome}</span><span>${fmtBrl(prod.preco)}</span></div>`,
    ];
    for (const b of activeBumps) {
      if (selectedBumpIds.has(b.id)) {
        lines.push(`<div class="ck-price-line"><span>+ ${b.titulo}</span><span>${fmtBrl(b.preco)}</span></div>`);
      }
    }
    document.getElementById('ck-price-lines').innerHTML = lines.join('');
    document.getElementById('ck-price-old').textContent = prod.precoDe ? fmtBrl(prod.precoDe) : '';
    document.getElementById('ck-price-total').textContent = fmtBrl(total);
  }

  if (activeBumps.length > 0 && bumpsWrap) {
    bumpsWrap.innerHTML = activeBumps
      .map(
        (b) => `
      <label class="ck-bump" data-bump-id="${b.id}">
        <input type="checkbox" value="${b.id}">
        <div>
          ${b.badge ? `<span class="ck-bump-badge">${b.badge}</span>` : ''}
          <p class="ck-bump-title">${b.titulo}</p>
          <p class="ck-bump-desc">${b.descricao}</p>
          <span class="ck-bump-price">+ ${fmtBrl(b.preco)}</span>
        </div>
      </label>`
      )
      .join('');

    bumpsWrap.addEventListener('change', (e) => {
      const cb = e.target.closest('input[type="checkbox"]');
      if (!cb) return;
      const card = cb.closest('.ck-bump');
      if (cb.checked) {
        selectedBumpIds.add(cb.value);
        card.classList.add('checked');
      } else {
        selectedBumpIds.delete(cb.value);
        card.classList.remove('checked');
      }
      renderPriceSummary();
      if (brickController?.update) {
        brickController.update({ amount: calcTotal() });
      }
    });
  } else if (bumpsWrap) {
    bumpsWrap.remove();
  }

  renderPriceSummary();

  // Helpers de alerta e validação
  const alertEl = document.getElementById('ck-alert');
  function showAlert(msg, type = 'error') {
    alertEl.textContent = msg;
    alertEl.className = `ck-alert show ${type}`;
    alertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function clearAlert() {
    alertEl.className = 'ck-alert';
    alertEl.textContent = '';
  }

  const nameInput = document.getElementById('ck-name');
  const emailInput = document.getElementById('ck-email');
  const phoneInput = document.getElementById('ck-phone');

  function validateCustomer() {
    const name = (nameInput.value || '').trim();
    const email = (emailInput.value || '').trim().toLowerCase();
    const phone = (phoneInput?.value || '').trim();
    nameInput.classList.remove('invalid');
    emailInput.classList.remove('invalid');

    if (name.length < 3) {
      nameInput.classList.add('invalid');
      nameInput.focus();
      showAlert('Digite seu nome completo para emitirmos seu acesso.');
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.classList.add('invalid');
      emailInput.focus();
      showAlert('Digite um e-mail válido — é nele que você vai receber seu login.');
      return null;
    }
    return { name, email, phone };
  }

  // Tela do Pix + polling automático
  let pollTimer = null;
  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function finishPurchase(paymentId, amount, eventId, email) {
    stopPolling();
    if (pixelId && window.fbq) {
      window.fbq(
        'trackSingle',
        pixelId,
        'Purchase',
        {
          content_ids: [prod.id],
          content_type: 'product',
          content_name: prod.nome,
          currency: 'BRL',
          value: amount,
          num_items: 1,
        },
        { eventID: eventId }
      );
    }
    try {
      sessionStorage.setItem(
        'mdf_last_order',
        JSON.stringify({ paymentId, amount, email, at: Date.now() })
      );
    } catch {}
    const next = new URL(cfg.pagamento.urlObrigado || '/obrigado.html', location.origin);
    next.searchParams.set('payment_id', String(paymentId));
    location.href = next.href;
  }

  function showPixScreen(data, email) {
    document.getElementById('ck-payment-card').style.display = 'none';
    const pixPanel = document.getElementById('ck-pix-panel');
    pixPanel.classList.add('active');
    document.getElementById('ck-pix-amount').textContent = fmtBrl(data.amount);
    const qrImg = document.getElementById('ck-pix-qr');
    if (data.qr_code_base64) {
      qrImg.src = `data:image/png;base64,${data.qr_code_base64}`;
      qrImg.style.display = 'block';
    } else {
      qrImg.style.display = 'none';
    }
    const codeBox = document.getElementById('ck-pix-code');
    codeBox.value = data.qr_code || '';

    const copyBtn = document.getElementById('ck-pix-copy');
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(data.qr_code || '');
      } catch {
        codeBox.select();
        document.execCommand('copy');
      }
      copyBtn.textContent = '✓ Código Pix copiado! Abra o app do seu banco';
      setTimeout(() => {
        copyBtn.textContent = 'Copiar código Pix';
      }, 3000);
    };

    document.getElementById('ck-pix-back').onclick = () => {
      stopPolling();
      pixPanel.classList.remove('active');
      document.getElementById('ck-payment-card').style.display = 'block';
    };

    pixPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Polling a cada 3s para detectar pagamento Pix automaticamente
    stopPolling();
    pollTimer = setInterval(async () => {
      try {
        const res = await fetch(
          `${cfg.pagamento.apiBase}/mp-payment-status?id=${encodeURIComponent(data.id)}`
        );
        if (!res.ok) return;
        const st = await res.json();
        if (st.status === 'approved') {
          finishPurchase(data.id, data.amount, data.event_id, email);
        }
      } catch {}
    }, 3000);
  }

  // 5. Inicializa Mercado Pago Payment Brick
  async function initMercadoPagoBrick() {
    if (typeof window.MercadoPago !== 'function') {
      showAlert('Não foi possível carregar o módulo de pagamento do Mercado Pago. Recarregue a página.');
      return;
    }
    const mp = new window.MercadoPago(cfg.pagamento.publicKey, { locale: 'pt-BR' });
    const bricksBuilder = mp.bricks();

    const customization = {
      visual: {
        style: {
          theme: t.brickTheme || 'default',
          customVariables: {
            formBackgroundColor: t.corCard || '#ffffff',
            baseColor: t.corBotao || '#16a34a',
          },
        },
        texts: {
          formTitle: 'Escolha como deseja pagar',
          formSubmit: 'Finalizar compra segura',
        },
      },
      paymentMethods: {
        ...(cfg.pagamento.pix ? { bankTransfer: 'all' } : {}),
        ...(cfg.pagamento.cartaoCredito ? { creditCard: 'all' } : {}),
        maxInstallments: cfg.pagamento.maxParcelas || 6,
      },
    };

    try {
      brickController = await bricksBuilder.create('payment', 'mp-payment-brick', {
        initialization: {
          amount: calcTotal(),
          payer: {
            email: (emailInput.value || '').trim() || undefined,
          },
        },
        customization,
        callbacks: {
          onReady: () => {
            const loader = document.getElementById('ck-brick-loading');
            if (loader) loader.remove();
          },
          onError: (err) => {
            console.error('MP Brick error:', err);
          },
          onSubmit: async ({ formData }) => {
            clearAlert();
            const customer = validateCustomer();
            if (!customer) {
              return Promise.reject(new Error('invalid_customer'));
            }

            const eventId = `purchase_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
            const idempotencyKey = (crypto.randomUUID && crypto.randomUUID()) || eventId;

            const res = await fetch(`${cfg.pagamento.apiBase}/mp-create-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                formData,
                customer,
                orderBumps: Array.from(selectedBumpIds),
                utms,
                eventId,
                idempotencyKey,
              }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.ok) {
              showAlert(data.message || 'Não foi possível processar o pagamento. Verifique os dados e tente novamente.');
              return Promise.reject(new Error(data.error || 'payment_failed'));
            }

            if (data.status === 'approved') {
              finishPurchase(data.id, data.amount, data.event_id, customer.email);
              return;
            }

            if (data.status === 'pending' && data.qr_code) {
              showPixScreen(data, customer.email);
              return;
            }

            if (data.status === 'in_process' || data.status === 'pending') {
              showAlert(
                data.message || 'Seu pagamento está em processamento. Assim que aprovar, enviaremos seu acesso por e-mail.',
                'info'
              );
              return;
            }

            showAlert(data.message || 'Pagamento não aprovado. Tente outro cartão ou pague via Pix.');
            return Promise.reject(new Error(data.status_detail || 'rejected'));
          },
        },
      });
    } catch (err) {
      console.error('Brick mount failed:', err);
      showAlert('Erro ao iniciar o checkout do Mercado Pago. Recarregue a página.');
    }
  }

  initMercadoPagoBrick();
})();

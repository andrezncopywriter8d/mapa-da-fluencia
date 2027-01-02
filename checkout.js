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
  if (t.corPrincipal) root.setProperty('--ck-main', t.corPrincipal);
  if (t.corBarraTopo) root.setProperty('--ck-top-bg', t.corBarraTopo);
  if (t.corBumpOuro) root.setProperty('--ck-bump', t.corBumpOuro);
  if (t.corLinkLegal) root.setProperty('--ck-legal', t.corLinkLegal);

  const fmtBrl = (v) =>
    Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const prod = cfg.produto;
  // 2. Meta Pixel (PageView + InitiateCheckout)
  const pixelId = window.mdfMeasure && cfg.tracking?.metaPixelId;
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
  }
  let initiated=false;
  function startCheckout() {
    if (initiated || !pixelId || !window.fbq) return;
    initiated=true;
    window.fbq('trackSingle', pixelId, 'InitiateCheckout', {
      content_ids: [prod.id],
      content_type: 'product',
      content_name: prod.nome,
      currency: 'BRL',
      value: calcTotal(),
      num_items: 1,
    });
  }

  // 3. Captura UTMs / fbclid / gclid
  const urlParams = new URLSearchParams(location.search);
  const utms = {};
  for (const k of ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'utm_id', 'fbclid', 'gclid']) {
    if (urlParams.get(k)) utms[k] = urlParams.get(k);
  }

  // 4. Condições do produto
  const est = cfg.estrutura || {};
  const topbarEl = document.getElementById('ck-topbar');
  if (est.mostrarBarraTopo && topbarEl) {
    topbarEl.innerHTML = `
      <div class="ck-topbar-inner">
        <div class="ck-topbar-left">
          <span class="ck-clock-badge" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </span>
          <div>
            <p class="ck-topbar-title">${cfg.barraTopo?.titulo || 'Aproveite a Oferta!'}</p>
            <p class="ck-topbar-sub">${cfg.barraTopo?.subtitulo || ''}</p>
          </div>
        </div>
      </div>
    `;
  } else if (topbarEl) {
    topbarEl.remove();
  }

  if (!est.pedirTelefone) document.getElementById('ck-phone-wrap')?.remove();
  if (!est.pedirCpf) document.getElementById('ck-cpf-wrap')?.remove();

  // 5. Card lateral direito (COMPRA 100% SEGURA)
  document.getElementById('ck-prod-img').src = prod.imagem;
  document.getElementById('ck-prod-img').alt = prod.nome;
  document.getElementById('ck-prod-name').textContent = prod.nome;
  document.getElementById('ck-val-garantia').textContent = prod.garantia || '7 dias de garantia';
  document.getElementById('ck-val-autor').textContent = prod.autor || 'Mapa da Fluência';
  document.getElementById('ck-val-email').textContent = prod.emailSuporte || '';
  document.getElementById('ck-val-entrega').textContent = prod.entrega || 'Acesso imediato por e-mail';
  if (!est.mostrarGarantia) document.getElementById('ck-meta-garantia')?.remove();

  // 6. Rodapé legal + modais de Termos de Uso e Política de Privacidade
  const rod = cfg.rodape || {};
  const footerEl = document.getElementById('ck-footer');
  if (est.mostrarRodapeSeguranca && footerEl) {
    document.getElementById('ck-legal-line-1').innerHTML =
      `Ao concluir a compra, você declara estar de acordo com os <a data-legal="termos">Termos de Uso</a> e <a data-legal="privacidade">Política de Privacidade</a>. Pagamento processado com segurança por <strong>${rod.processadoraNome || 'Mercado Pago Instituição de Pagamento Ltda.'}</strong>, inscrita no CNPJ <strong>${rod.processadoraCnpj || '10.573.521/0001-91'}</strong>.`;
    const cnpjProd = rod.produtorCnpj ? ` (CNPJ ${rod.produtorCnpj})` : '';
    document.getElementById('ck-legal-line-2').innerHTML =
      `A responsabilidade pela oferta, entrega e suporte do produto digital é de <strong>${rod.produtorNome || 'Mapa da Fluência'}</strong>${cnpjProd}. Garantia incondicional de 7 dias conforme o Código de Defesa do Consumidor.`;
    document.getElementById('ck-rate-note').textContent =
      rod.notaParcelamento || '*Parcelamento no cartão em até 12x com tarifa da operadora';
    document.getElementById('ck-copyright').textContent =
      rod.copyright || 'Mapa da Fluência © 2026 - Todos os direitos reservados';

    const modalBg = document.getElementById('ck-modal-bg');
    const modalTitle = document.getElementById('ck-modal-title');
    const modalBody = document.getElementById('ck-modal-body');
    const closeModal = () => modalBg.classList.remove('open');
    document.getElementById('ck-modal-close').onclick = closeModal;
    modalBg.onclick = (e) => { if (e.target === modalBg) closeModal(); };

    footerEl.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-legal]');
      if (!link) return;
      e.preventDefault();
      if (link.dataset.legal === 'termos') {
        modalTitle.textContent = 'Termos de Uso — Mapa da Fluência';
        modalBody.innerHTML = `
          <p>Ao adquirir o <strong>Mapa da Fluência</strong>, você recebe acesso pessoal, intransferível e vitalício à plataforma digital (mapas mentais, aulas guiadas, PDFs imprimíveis, audiobooks e bônus inclusos na oferta).</p>
          <p><strong>Entrega:</strong> o acesso é enviado automaticamente para o e-mail informado neste checkout logo após a confirmação do pagamento (Pix ou Cartão).</p>
          <p><strong>Garantia de 7 dias:</strong> você pode solicitar o reembolso integral em até 7 dias corridos após a compra enviando um e-mail para <strong>${prod.emailSuporte}</strong>.</p>
          <p><strong>Direitos autorais:</strong> é proibida a revenda ou redistribuição comercial dos materiais.</p>
        `;
      } else {
        modalTitle.textContent = 'Política de Privacidade (LGPD)';
        modalBody.innerHTML = `
          <p>Respeitamos sua privacidade conforme a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).</p>
          <p><strong>Dados coletados:</strong> nome, e-mail, telefone e CPF/CNPJ são utilizados para processar seu pagamento junto ao Mercado Pago, liberar sua conta individual na área de membros e prestar suporte. Também enviamos links e orientações de estudo pelo Resend. Um Pix pendente pode gerar um lembrete.</p><p>Para medir campanhas, compartilhamos com a Meta eventos, origem, cookies, navegador, valor e identificadores derivados do nome e e-mail. Ajuste a medição nas preferências no fim da página.</p>
          <p><strong>Segurança:</strong> os dados do seu cartão são criptografados diretamente pelo Mercado Pago (certificação PCI DSS) e nunca são armazenados em nossos servidores.</p>
          <p>Para dúvidas ou solicitação de exclusão de dados, escreva para <strong>${prod.emailSuporte}</strong>.</p>
        `;
      }
      modalBg.classList.add('open');
    });
  } else if (footerEl) {
    footerEl.remove();
  }

  // 7. Order Bumps (estilo Greenn: header dourado + borda tracejada 3px + preço 12x)
  const activeBumps = (est.mostrarOrderBumps ? cfg.orderBumps || [] : []).filter((b) => b.ativo);
  const selectedBumpIds = new Set();
  const bumpsSection = document.getElementById('ck-bumps-section');
  const bumpsWrap = document.getElementById('ck-bumps');
  let brickController = null;
  let inFlight = false;
  let retryOrder;

  function calcTotal() {
    let total = Number(prod.preco || 37.9);
    for (const b of activeBumps) {
      if (selectedBumpIds.has(b.id)) total += Number(b.preco || 0);
    }
    return Number(total.toFixed(2));
  }

  function renderPriceSummary() {
    const total = calcTotal();
    document.getElementById('ck-prod-price-12x').textContent = fmtBrl(total);
    document.getElementById('ck-prod-price-cash').textContent = `À vista · Parcelas no cartão`;

    const selWrap = document.getElementById('ck-selected-bumps');
    const rows = [];
    for (const b of activeBumps) {
      if (selectedBumpIds.has(b.id)) {
        rows.push(
          `<div class="ck-selected-bump-row"><span>+ ${b.titulo}</span><strong>${fmtBrl(b.preco)}</strong></div>`
        );
      }
    }
    selWrap.innerHTML = rows.join('');
  }

  if (activeBumps.length > 0 && bumpsWrap) {
    bumpsWrap.innerHTML = activeBumps
      .map(
        (b) => `
      <label class="ck-bump-card" data-bump-id="${b.id}">
        <div class="ck-bump-header">
          <span class="ck-bump-header-left">
            <input class="ck-bump-checkbox" type="checkbox" value="${b.id}" />
            <span>${b.ctaHeader || 'Sim, desejo adicionar!'}</span>
          </span>
          <span class="ck-bump-header-price">${fmtBrl(b.preco)}</span>
        </div>
        <div class="ck-bump-body">
          <img class="ck-bump-thumb" src="${b.imagem || prod.imagem}" alt="${b.titulo}" />
          <div>
            <p class="ck-bump-title">${b.titulo}</p>
            <div class="ck-bump-price-row">
              <span class="ck-bump-price-main">${fmtBrl(b.preco)}</span>
              <span class="ck-bump-price-cash">adicionais à vista</span>
            </div>
            <p class="ck-bump-desc">${b.descricao}</p>
          </div>
        </div>
      </label>`
      )
      .join('');

    bumpsWrap.addEventListener('change', (e) => {
      const cb = e.target.closest('input[type="checkbox"]');
      if (!cb) return;
      const card = cb.closest('.ck-bump-card');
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

  } else if (bumpsSection) {
    bumpsSection.remove();
  }

  renderPriceSummary();

  // 8. Validação de dados do comprador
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
  const cpfInput = document.getElementById('ck-cpf');

  function validateCustomer() {
    const name = (nameInput.value || '').trim();
    const email = (emailInput.value || '').trim().toLowerCase();
    const phone = (phoneInput?.value || '').trim();
    const cpf = (cpfInput?.value || '').replace(/\D/g, '');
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
    return { name, email, phone, cpf };
  }

  // 9. Tela do Pix + polling automático
  let pollTimer = null;
  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  let finished = false;
  function finishPurchase(paymentId, amount, eventId) {
    if (finished) return;
    finished = true;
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
        JSON.stringify({ paymentId, eventId, at: Date.now() })
      );
    } catch {}
    const next = new URL(cfg.pagamento.urlObrigado || '/obrigado.html', location.origin);
    next.hash = new URLSearchParams({id: paymentId, event: eventId}).toString();
    location.href = next.href;
  }

  function showPixScreen(data) {
    document.getElementById('ck-payment-card').style.display = 'none';
    if (bumpsSection) bumpsSection.style.display = 'none';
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
      if (bumpsSection) bumpsSection.style.display = 'block';
    };

    pixPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    monitor(data,true);
  }

  function monitor(data, pix) {
    stopPolling();
    const limit = pix ? Date.parse(data.expires_at) || Date.now()+1800000 : Date.now()+300000;
    let busy=false;
    const timer = pollTimer = setInterval(async () => {
      if (busy) return;
      busy=true;
      try {
        const r=await fetch(cfg.pagamento.apiBase+'/mp-payment-status?id='+encodeURIComponent(data.id),{
          headers:{'X-Order-Event':data.event_id},cache:'no-store',signal:AbortSignal.timeout(9000)
        });
        if (timer!==pollTimer) return;
        const st = r.ok ? await r.json() : {};
        if (timer!==pollTimer) return;
        if (st.status==='approved') return finishPurchase(data.id,Number(st.amount),st.event_id);
        if (['cancelled','canceled','expired','refunded','charged_back','rejected'].includes(st.status)) {
          stopPolling();
          if (pix) document.getElementById('ck-pix-back').click();
          else document.getElementById('ck-payment-card').style.display='block';
          showAlert('Pagamento cancelado, vencido ou recusado. Confira o aplicativo do banco antes de tentar novamente.');
          return;
        }
      } catch {} finally { busy=false; }
      if (timer===pollTimer && Date.now()>=limit) {
        stopPolling();
        if (pix) document.getElementById('ck-pix-panel').classList.remove('active');
        showAlert((pix?'O prazo do Pix acabou. ':'Pagamento em análise. ')+'Se houve débito, aguarde o e-mail de acesso e não pague novamente. Em caso de dúvida, fale com o suporte.','info');
        if (pix) {
          const back=document.createElement('button');
          back.className='ck-btn-secondary';
          back.textContent='Não paguei, quero tentar de novo';
          back.onclick=()=>{clearAlert();document.getElementById('ck-pix-back').click();};
          alertEl.append(back);
        }
      }
    },3000);
  }

  // 10. Inicializa Mercado Pago Payment Brick (até 12x + Pix + visual azul Greenn)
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
            baseColor: t.corPrincipal || '#3886f9',
            borderRadiusMedium: '10px',
            borderRadiusLarge: '12px',
          },
        },
        texts: {
          formTitle: 'Forma de pagamento',
          formSubmit: 'Comprar agora',
        },
      },
      paymentMethods: {
        ...(cfg.pagamento.cartaoCredito ? { creditCard: 'all' } : {}),
        ...(cfg.pagamento.pix ? { bankTransfer: 'all' } : {}),
        maxInstallments: cfg.pagamento.maxParcelas || 12,
      },
    };

    try {
      brickController = await bricksBuilder.create('payment', 'mp-payment-brick', {
        initialization: {
          amount: calcTotal(),
        },
        customization,
        callbacks: {
          onReady: () => {
            startCheckout();
            document.getElementById('ck-brick-loading')?.remove();
          },
          onError: (err) => {
            console.error('MP Brick error:', err);
          },
          onSubmit: async ({ formData }) => {
            clearAlert();
            const customer = validateCustomer();
            if (!customer) return Promise.reject(new Error('invalid_customer'));

            // Se usuário digitou CPF/CNPJ no campo 01 e o Brick não enviou, injeta para o Mercado Pago
            const enrichedFormData = { ...formData };
            if (customer.cpf && (!enrichedFormData.payer || !enrichedFormData.payer.identification)) {
              enrichedFormData.payer = {
                ...(enrichedFormData.payer || {}),
                identification: {
                  type: customer.cpf.length > 11 ? 'CNPJ' : 'CPF',
                  number: customer.cpf,
                },
              };
            }

            if (inFlight) return;
            inFlight = true;
            try {
            const signature = JSON.stringify([customer.email,Array.from(selectedBumpIds).sort(),formData.payment_method_id,formData.installments]);
            if (retryOrder?.signature !== signature) retryOrder={signature,eventId:'purchase_'+crypto.randomUUID(),idempotencyKey:crypto.randomUUID()};
            const {eventId,idempotencyKey}=retryOrder;
            const getCookie = (n) => {
              const m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)'));
              return m ? decodeURIComponent(m[1]) : '';
            };
            const metaBrowser = {
              fbp: getCookie('_fbp'),
              fbc: getCookie('_fbc') || (utms.fbclid ? `fb.1.${Date.now()}.${utms.fbclid}` : ''),
              user_agent: navigator.userAgent || '',
            };

            const res = await fetch(`${cfg.pagamento.apiBase}/mp-create-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                formData: enrichedFormData,
                customer,
                orderBumps: Array.from(selectedBumpIds),
                utms:window.mdfMeasure ? utms : {},
                metaOptOut:!window.mdfMeasure,
                metaBrowser:window.mdfMeasure ? metaBrowser : {},
                eventId,
                idempotencyKey,
              }),
            });

            const data = await res.json().catch(() => ({}));
            if (res.ok && data.ok || res.status===400 && ![408,409,429].includes(data.mp_status) && !(data.mp_status>=500)) retryOrder=null;
            if (!res.ok || !data.ok) {
              showAlert(data.message || 'Não foi possível processar o pagamento. Verifique os dados e tente novamente.');
              return Promise.reject(new Error(data.error || 'payment_failed'));
            }

            if (data.status === 'approved' && !data.delivery_pending) {
              finishPurchase(data.id, data.amount, data.event_id, customer.email);
              return;
            }

            if (data.status === 'pending' && data.qr_code) {
              showPixScreen(data, customer.email);
              return;
            }

            if (data.status === 'in_process' || data.status === 'pending' || data.delivery_pending) {
              document.getElementById('ck-payment-card').style.display='none';
              if (bumpsSection) bumpsSection.style.display='none';
              monitor(data,false);
              showAlert(
                'Seu pagamento está em processamento. Assim que aprovar, enviaremos seu acesso por e-mail.',
                'info'
              );
              return;
            }

            showAlert(data.message || 'Pagamento não aprovado. Tente outro cartão ou pague via Pix.');
            return Promise.reject(new Error(data.status_detail || 'rejected'));
            } catch (e) {
              showAlert('Não foi possível consultar o pagamento. Confira o banco e seu e-mail antes de tentar novamente.');
              throw e;
            } finally {inFlight=false;}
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

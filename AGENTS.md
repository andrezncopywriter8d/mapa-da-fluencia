# AGENTS.md — Mapa da Fluência (Landing Page, Checkout Bricks & Tráfego Meta Ads)

> **Última atualização:** 31/12/2026  
> **Objetivo deste arquivo:** Contexto completo e pronto para uso no **Claude**, **ChatGPT**, **Codex** ou **Antigravity** para subir tráfego, criar criativos/anúncios no Meta Ads, otimizar conversão e ajustar o checkout.

---

## 1. Arquitetura em Produção (100% no ar)

- **Página de Vendas:** `https://mapadafluencia.site` (Worker Cloudflare `mapa-da-fluencia` ← GitHub `andrezncopywriter8d/mapa-da-fluencia`)
- **Checkout Bricks (Mercado Pago, modelado no padrão Greenn):** `https://mapadafluencia.site/checkout`
- **Página de Obrigado:** `https://mapadafluencia.site/obrigado`
- **Área de Membros (App estilo Netflix):** `https://app.mapadafluencia.site` (Cloudflare Pages `mapa-da-fluencia-app` ← GitHub privado `andrezncopywriter8d/mapa-da-fluencia-app`)
- **Backend / Entrega Automática / Storage Privado:** Supabase `athcbmpgridcnpseqeia` (808 arquivos privados no bucket `mapa-fluencia-media`, Edge Functions Mercado Pago + `media-proxy` por produto + Resend `acesso@mapadafluencia.site`).

---

## 2. Oferta, Mecanismo Único & Order Bumps (Briefing para Copy & Criativos)

- **Nome do Produto:** Mapa da Fluência — Acesso Vitalício
- **Público-alvo:** Brasileiros que querem aprender ou destravar o inglês, esquecem o que estudam, têm dificuldade com gramática e pouco tempo livre.
- **Mecanismo Único:** **Sistema de Ancoragem Visual** (mapas mentais estilo Studygram/caderno visual organizados do A1 ao C2).
- **Promessa permitida:** Revisões práticas de **aproximadamente 3 minutos por dia** (evitar prometer "fluência garantida em 3 minutos" para não violar políticas da Meta).
- **Preço:** **R$ 37,90** pagamento único (**exibido no checkout como `12x de R$ 3,90`** / à vista R$ 37,90), acesso vitalício, garantia incondicional de **7 dias**.
- **Entregáveis inclusos no produto principal:**
  - 310 mapas mentais visuais em PDF (A1 ao C2) + 310 aulas guiadas + 310 áudios neurais nos exemplos
  - Pack Livro pronto para imprimir e encadernar (321 páginas A1–C2 + volumes por nível)
  - Biblioteca com 82 livros digitais + 82 audiobooks MP3
  - 500 frases com pronúncia aproximada + flashcards
  - 100 phrasal verbs + 150 expressões e gírias
  - Rota da Fluência (plano diário de 310 dias com revisão espaçada +1/+7/+30 dias)
- **4 Order Bumps ativos no checkout (entregáveis reais em PDF, liberados/bloqueados automaticamente por conta):**
  1. `bump_exercicios_a1_a2` — **100 Exercícios de Inglês A1–A2** (`R$ 14,90` | `12x de R$ 1,53`)
  2. `bump_exercicios_b1_b2` — **100 Exercícios de Inglês B1–B2** (`R$ 14,90` | `12x de R$ 1,53`)
  3. `bump_exercicios_c1_c2` — **100 Exercícios de Inglês C1–C2** (`R$ 14,90` | `12x de R$ 1,53`)
  4. `bump_pronuncia_guiada` — **Guia Prático de Pronúncia & Shadowing (Áudio + PDF)** (`R$ 17,90` | `12x de R$ 1,84`)

---

## 3. Tracking Meta Ads (Pixel + API de Conversões CAPI)

- **Meta Pixel ID:** `1181139254665216`
- **API de Conversões (CAPI):** ativa server-side no Supabase Vault (`META_CAPI_TOKEN`, validado na Graph API `v21.0` com `events_received: 1`).
- **Eventos disparados automaticamente (sem popup bloqueador de cookies):**
  - `PageView` e `ViewContent` em `https://mapadafluencia.site`
  - `InitiateCheckout` no clique do CTA e ao abrir `https://mapadafluencia.site/checkout`
  - `Purchase` no **navegador + servidor (CAPI)** com `event_id` idêntico (desduplicação automática), hash SHA-256 (`em`, `fn`, `country`), `_fbp`, `_fbc`, `client_user_agent` e valor real (principal + Order Bumps).
- **Parâmetro de URL recomendado para os anúncios no Meta Ads:**
  ```
  https://mapadafluencia.site/?utm_source=fb&utm_medium=cpc&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}
  ```
  Todas as UTMs e `fbclid` são repassadas automaticamente da LP para `/checkout` e gravadas nos metadados da venda no Mercado Pago e no Supabase.

---

## 4. Automações Pós-Compra & Recuperação

- **Aprovação Pix ou Cartão:** libera conta + produto principal + apenas os Order Bumps pagos → envia e-mail automático de boas-vindas (`acesso@mapadafluencia.site`) com link de 1 clique para criar senha → agenda sequência D+1, D+3, D+7 e D+14.
- **Recuperação de Pix Pendente (12 min):** se o visitante gerar o Pix e não pagar, recebe automaticamente um e-mail com o **código Pix Copia e Cola** após 12 minutos (o sistema re-consulta o Mercado Pago antes de enviar para cancelar caso já tenha pago).
- **Reembolso / Chargeback:** revoga automaticamente o produto principal e os Order Bumps daquele pedido.

---

## 5. Arquivos Editáveis Rápidos nesta Pasta

- `checkout-config.js` — **painel de controle do checkout** (cores, textos, barra vermelha de urgência, timer, CNPJ do produtor, ordem e ativação dos 4 Order Bumps).
- `oferta.js` — ativa/desativa a oferta e define a URL do checkout (`/checkout.html`).
- `index.html` / `main.js` — página de vendas com as 6 prévias novas em estilo Studygram (`assets/mapa_1.jpg` a `mapa_dias.jpg`, `?v=5`).
- `checkout.html` / `checkout.css` / `checkout.js` — Checkout Bricks Mercado Pago (12x + Pix + polling 3s).
- `obrigado.html` — página de confirmação pós-compra.

> **Publicação:** qualquer edição nesta pasta vai ao ar automaticamente em `https://mapadafluencia.site` após `git commit` e `git push origin main`.

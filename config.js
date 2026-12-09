/* ============ CONFIGURAÇÃO (edite aqui; vale para a landing e para a página /obrigado) ============ */
const CHECKOUT_URL = 'https://pay.kiwify.com.br/bx0dITV'; // checkout da Kiwify (R$ 29,90, Pix ou cartão em até 3x). Se voltar a '#preco', os botões abrem o aviso "Em breve".
const PROMO_END_DATE = '';            // ex.: '2026-12-31T23:59:59-03:00'. Vazio = sem contagem regressiva (não inventar urgência).
const SHOW_TESTIMONIALS = false;      // só ligar com depoimentos reais
const TESTIMONIALS = [];              // [{texto:'', nome:''}] reais
const SUPPORT_EMAIL = 'campotaticoapp@gmail.com'; // e-mail de suporte exibido no FAQ, no contato e na página de obrigado
const PRICE_NOW = 'R$ 29,90';
const PRICE_OLD = 'R$ 59,90';
const VISITAS_URL = 'https://campo-tatico-licencas.campo-tatico-licencas.workers.dev/v'; // contador de visitas (sem cookies; vazio = desligado)
// Conta a visita sem cookie e sem guardar IP. Respeita "não rastrear" do navegador. e: home | checkout | obrigado
function medir(e) {
  try {
    if (!VISITAS_URL || navigator.doNotTrack === '1') return;
    const q = new URLSearchParams(location.search); let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (_) {}
    if (ref.endsWith('campotaticoapp.com.br')) ref = '';
    fetch(VISITAS_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'content-type': 'text/plain' },
      body: JSON.stringify({ e, o: q.get('utm_source') || q.get('src') || ref, c: q.get('utm_campaign') || '' }) }).catch(() => {});
  } catch (_) {}
}
const WINDOWS_TESTED = true;          // instalador .exe aprovado em PC real em 25/11 (o instalador refeito com o visual novo ainda não foi testado)

(() => {
  const button = document.getElementById('mdf-privacy');
  const signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  window.mdfMeasure = false;
  try { window.mdfMeasure = !signal && localStorage.getItem('mdf_no_ads') !== '1'; } catch {}
  button.disabled = signal;
  button.textContent = signal ? 'Medição desativada pelo navegador' :
    window.mdfMeasure ? 'Desativar medição de anúncios' : 'Ativar medição de anúncios';
  button.onclick = () => {
    try {
      localStorage.setItem('mdf_no_ads',window.mdfMeasure ? '1' : '0');
      location.reload();
    } catch { button.textContent = 'Verifique o armazenamento do navegador.'; }
  };
})();

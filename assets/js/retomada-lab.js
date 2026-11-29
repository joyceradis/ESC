/* Guarda apenas o destino de navegação, sem valores de controles ou dados clínicos. */
(() => {
  'use strict';
  const key = 'esc-ultima-bancada-v1';
  const sections = {
    'lab-bnp': 'Liberação de BNP e hemodinâmica',
    'lab-estudos': 'Estudos do glicocálix',
    'lab-fisica': 'Fluxo e gravidade',
    'lab-eyring': 'Cinética de Eyring',
    'lab-quimica': 'Osmose e difusão',
    'lab-notas': 'Notas do laboratório',
    'lab-cadeia': 'Mapa da hipótese',
    'lab-bancada': 'Depleção do glicocálix',
    'lab-tensao': 'PKG em biópsias',
    'lab-questoes': 'Perguntas de pesquisa'
  };
  const destinations = new Map(Object.entries(sections).map(([id, name]) => ['laboratorio.html#' + id, name]));
  const simulator = 'simuladores/egcx-icfep.html';
  destinations.set(simulator, 'Simulador de estiramento, BNP e titina');
  const resumeLink = document.getElementById('ultima-bancada-link');
  function restore() {
    let target;
    try { target = localStorage.getItem(key); } catch { return; }
    document.getElementById('ultima-bancada').hidden = !destinations.has(target);
    if (!destinations.has(target)) return;
    resumeLink.href = target;
    resumeLink.textContent = destinations.get(target);
  }
  if (resumeLink) {
    restore();
    window.addEventListener('pageshow', restore);
    window.addEventListener('storage', restore);
    return;
  }

  function record(target) {
    if (!destinations.has(target)) return;
    try { localStorage.setItem(key, target); } catch { /* Navegação sem persistência. */ }
  }
  function recordInteraction(event) {
    if (!event.isTrusted || event.target.closest('#esc-access-gate')) return;
    if (location.pathname.endsWith('/' + simulator)) { record(simulator); return; }
    const href = event.target.closest('a')?.getAttribute('href');
    if (href) {
      if (href === simulator) record(simulator);
      else if (href.startsWith('#')) record('laboratorio.html' + href);
      return;
    }
    const section = event.target.closest('section[id]');
    if (section) record('laboratorio.html#' + section.id);
  }
  document.addEventListener('click', recordInteraction);
  document.addEventListener('input', recordInteraction);
})();

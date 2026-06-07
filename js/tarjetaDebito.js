function toggleDots(e) {
    e.stopPropagation();
    document.getElementById('dots-dropdown').classList.toggle('open');
  }

  document.addEventListener('click', () => {
    document.getElementById('dots-dropdown').classList.remove('open');
  });

  // ── Retenidos toggle ──
  function toggleRetenidos() {
    const detail  = document.getElementById('retenidos-detail');
    const chevron = document.getElementById('ret-chevron');
    detail.classList.toggle('open');
    chevron.classList.toggle('open');
  }

  // ── More button ──
  function toggleMore() {
    toast('Cargando más opciones...');
  }

  // ── Toast ──
  function toast(msg = 'Acción completada') {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
function toggleDots(e) {
    e.stopPropagation();
    document.getElementById('dots-dropdown').classList.toggle('open');
  }
  document.addEventListener('click', () => {
    document.getElementById('dots-dropdown').classList.remove('open');
  });

  function toggleRetenidos() {
    document.getElementById('retenidos-detail').classList.toggle('open');
    document.getElementById('ret-chevron').classList.toggle('open');
  }

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
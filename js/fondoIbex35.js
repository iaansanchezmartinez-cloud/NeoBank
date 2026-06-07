const data = [50, 58, 44, 66, 60, 74, 80, 90];
  const c = document.getElementById('bars-fondo');
  data.forEach((h, i) => {
    const d = document.createElement('div');
    d.className = 'mini-bar' + (i === 7 ? ' highlight' : '');
    d.style.height = h + '%';
    c.appendChild(d);
  });

  function openModal()  { document.getElementById('modal').classList.add('open'); }
  function closeModal() { document.getElementById('modal').classList.remove('open'); }
  document.getElementById('modal').addEventListener('click', e => { if (e.target === document.getElementById('modal')) closeModal(); });

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
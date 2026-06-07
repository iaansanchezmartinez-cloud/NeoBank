const data = [58, 65, 52, 75, 70, 82, 88, 95];
  const c = document.getElementById('bars-sp');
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
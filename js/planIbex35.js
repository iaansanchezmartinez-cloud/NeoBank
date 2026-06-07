const data = [45, 52, 40, 60, 55, 68, 75, 85];
  const c = document.getElementById('bars-plan');
  data.forEach((h, i) => {
    const d = document.createElement('div');
    d.className = 'mini-bar' + (i === 7 ? ' highlight' : '');
    d.style.height = h + '%';
    c.appendChild(d);
  });

  function simular() {
    const aport = parseFloat(document.getElementById('sim-aport').value) || 0;
    const años  = parseFloat(document.getElementById('sim-años').value)  || 0;
    const rent  = parseFloat(document.getElementById('sim-rent').value)  || 0;
    const meses = años * 12;
    const r = rent / 100 / 12;
    const total = r > 0
      ? aport * ((Math.pow(1 + r, meses) - 1) / r)
      : aport * meses;
    document.getElementById('sim-resultado').textContent =
      Math.round(total).toLocaleString('es-ES') + ' €';
  }

  function openModal()  { document.getElementById('modal').classList.add('open'); }
  function closeModal() { document.getElementById('modal').classList.remove('open'); }
  document.getElementById('modal').addEventListener('click', e => { if (e.target === document.getElementById('modal')) closeModal(); });

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
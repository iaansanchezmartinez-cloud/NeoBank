const barsData = [55, 62, 48, 70, 65, 78, 82, 90];
const container = document.getElementById('bars-broker');
barsData.forEach((h, i) => {
    const d = document.createElement('div');
    d.className = 'mini-bar' + (i === 7 ? ' highlight' : '');
    d.style.height = h + '%';
    container.appendChild(d);
});

function openModal(id) {
    document.getElementById('modal-' + id).classList.add('open');
}

function closeModal(id) {
    document.getElementById('modal-' + id).classList.remove('open');
}

document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}
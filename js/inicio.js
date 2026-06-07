// ── TABS DE GRÁFICA ──
document.querySelectorAll('.chart-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── CERRAR SESIÓN ──
function logout() {
  if (confirm('¿Seguro que quieres cerrar sesión?')) {
    sessionStorage.removeItem('nbo_logged_in');
    window.location.href = 'login.html';
  }
}

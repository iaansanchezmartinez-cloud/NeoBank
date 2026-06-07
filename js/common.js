// ════════════════════════════════════════════
//  common.js — NeoBankOnline
//  Incluir en el <head> de TODAS las páginas
// ════════════════════════════════════════════

// ── PROTECCIÓN DE SESIÓN ──
// Si el usuario no ha iniciado sesión, lo manda al login
if (!sessionStorage.getItem('nbo_logged_in')) {
  window.location.replace('login.html');
}

// ── CERRAR SESIÓN ──
// Llamar con onclick="logout()" en el botón ↪
function logout() {
  if (confirm('¿Seguro que quieres cerrar sesión?')) {
    sessionStorage.removeItem('nbo_logged_in');
    window.location.href = 'login.html';
  }
}

// Nombre de la app en estas páginas. Es el único sitio que hay que cambiar.
window.NOMBRE_APP = 'Finora';
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-nombre]').forEach(function (el) { el.textContent = window.NOMBRE_APP; });
  document.title = document.title.replace('Finanzas', window.NOMBRE_APP);
});

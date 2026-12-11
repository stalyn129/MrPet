/* Derma Pet — JS vanilla, sin dependencias ni backend */
const WA = '593963047424'; // WhatsApp de Derma Pet (cambiar aquí si hace falta)
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

// 1. Enlaces de WhatsApp con mensaje predefinido (data-wa)
document.querySelectorAll('a[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

// 2. Menú móvil
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

// 3. Comparador antes/después
document.querySelectorAll('.ba input').forEach(r => r.addEventListener('input', () => r.parentElement.style.setProperty('--pos', r.value + '%')));

// 4. Año del pie de página
document.getElementById('yr').textContent = new Date().getFullYear();

// 6. Fecha mínima en el buscador rápido
const qd = document.querySelector('.quick input[type=date]');
if (qd) { const n = new Date(); qd.min = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; }

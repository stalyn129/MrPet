/* Derma Pet — página de reserva. Arma el mensaje y abre WhatsApp. No guarda datos. */
// WA y waLink vienen de script.js (debe cargarse antes que este archivo)
const form = document.getElementById('form'), err = document.getElementById('err');
const f = n => form.elements[n], val = n => f(n).value.trim();
const pad = n => String(n).padStart(2, '0');
const toISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDate = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const fmt = v => parseDate(v).toLocaleDateString('es-EC', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

// Tipo de servicio → grupo (decide qué campos se muestran)
const GROUP = { 'Peluquería canina': 'pelu', 'Peluquería felina': 'pelu', 'Hospedaje': 'hosp', 'Guardería': 'guard',
  'Atención veterinaria': 'vet', 'Vacunación': 'vet', 'Desparasitación': 'vet', 'Esterilización': 'vet', 'Solo consultar productos': 'prod' };
const group = () => GROUP[f('service').value] || '';

function refresh() {
  const g = group();
  document.querySelectorAll('[data-show]').forEach(el => el.hidden = !el.dataset.show.split(' ').includes(g));
  document.getElementById('addr').hidden = !f('dom').checked || g === '' || g === 'prod';
  document.getElementById('dLbl').textContent = g === 'hosp' ? 'Fecha de entrada *' : 'Fecha preferida *';
  document.getElementById('tLbl').textContent = g === 'hosp' ? 'Hora aproximada de ingreso *' : 'Hora preferida *';
  document.getElementById('hint').hidden = g !== '';
}
f('service').addEventListener('change', refresh);
f('dom').addEventListener('change', refresh);

// Fechas y horas (lunes a sábado, 09:00–13:00 y 14:00–18:00)
f('date').min = f('end').min = toISO(new Date());
const slots = () => { const o = []; for (const [a, b] of [[9, 13], [14, 18]]) for (let h = a; h < b; h++) o.push(`${pad(h)}:00`, `${pad(h)}:30`); return o; };
const timeEl = f('time');
f('date').addEventListener('change', () => {
  err.textContent = ''; const v = f('date').value; if (!v) return;
  f('end').min = v;
  if (f('end').value && f('end').value < v) f('end').value = '';
  const reset = m => { err.textContent = m; timeEl.innerHTML = '<option value="">Elige otra fecha</option>'; timeEl.disabled = true; f('date').value = ''; };
  if (parseDate(v).getDay() === 0) return reset('No atendemos los domingos. Elige de lunes a sábado.');
  let list = slots();
  if (v === toISO(new Date())) { const n = new Date(), cur = n.getHours() * 60 + n.getMinutes(); list = list.filter(s => { const [h, m] = s.split(':').map(Number); return h * 60 + m > cur; }); }
  if (!list.length) return reset('Ya no hay horarios hoy. Elige otra fecha.');
  timeEl.innerHTML = '<option value="">Elige una hora</option>' + list.map(s => `<option>${s}</option>`).join('');
  timeEl.disabled = false;
});

// Datos que llegan desde la página principal (?servicio=...&producto=...)
const q = new URLSearchParams(location.search);
if (GROUP[q.get('servicio')]) f('service').value = q.get('servicio');
form.querySelectorAll('input[name=prod]').forEach(c => { if (c.value === q.get('producto')) c.checked = true; });
if (['Perro', 'Gato'].includes(q.get('especie'))) f('species').value = q.get('especie');
if (q.get('fecha')) { f('date').value = q.get('fecha'); f('date').dispatchEvent(new Event('change')); }
refresh();

const fail = (m, el) => { err.textContent = m; el.focus(); };
const labelOf = el => el.closest('label').querySelector('span').textContent.replace('*', '').trim();

form.addEventListener('submit', e => {
  e.preventDefault(); err.textContent = '';
  for (const el of form.querySelectorAll('[data-req]')) {
    if (el.closest('[hidden]')) continue;
    if (!el.value.trim()) return fail(`Completa este campo: ${labelOf(el)}.`, el);
  }
  const g = group(), prods = [...form.querySelectorAll('input[name=prod]:checked')].map(c => c.value);
  if (g === 'prod' && !prods.length && !val('pdetail')) return fail('Marca al menos un producto o descríbelo.', f('pdetail'));
  if (g !== 'prod') {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const d = parseDate(f('date').value);
    if (d < today) return fail('La fecha no puede estar en el pasado.', f('date'));
    if (d.getDay() === 0) return fail('No atendemos los domingos.', f('date'));
    if (g === 'hosp') { const s = parseDate(f('end').value); if (s < d) return fail('La salida no puede ser antes de la entrada.', f('end')); }
  }

  const L = ['Hola Derma Pet 🐾, quiero hacer una reserva:', '', `*Servicio:* ${f('service').value}`];
  if (g !== 'prod') {
    L.push(`*${g === 'hosp' ? 'Entrada' : 'Fecha'}:* ${fmt(f('date').value)}`, `*Hora${g === 'hosp' ? ' de ingreso' : ''}:* ${val('time')}`);
    if (g === 'hosp') L.push(`*Salida:* ${fmt(f('end').value)}`);
    if (g === 'guard') L.push(`*Duración:* ${val('dur')}`);
    L.push(`*Domicilio:* ${f('dom').checked ? 'Sí — ' + val('addr') : 'No'}`);
    L.push('', '*Mascota*', `• Nombre: ${val('pet')}`, `• Especie: ${val('species')}`, `• Edad: ${val('age')}`);
    if (val('breed')) L.push(`• Raza: ${val('breed')}`);
    if (!f('size').closest('[hidden]')) L.push(`• Tamaño: ${val('size')}`);
    L.push(`• Esterilizado/a: ${val('neut')}`);
    if (!f('vax').closest('[hidden]')) L.push(`• Vacunas y desparasitación al día: ${val('vax')}`);
    if (val('health')) L.push(`• Salud/comportamiento: ${val('health')}`);
  }
  if (prods.length || val('pdetail')) {
    L.push('', '*Productos de interés*');
    if (prods.length) L.push(`• ${prods.join(', ')}`);
    if (val('pdetail')) L.push(`• Detalle: ${val('pdetail')}`);
  }
  L.push('', '*Propietario*', `• Nombre: ${val('owner')}`);
  if (val('phone')) L.push(`• Teléfono: ${val('phone')}`);
  if (val('notes')) L.push(`• Notas: ${val('notes')}`);
  L.push('', 'Quedo atento/a a su confirmación. ¡Gracias!');

  const url = waLink(L.join('\n'));
  const w = window.open(url, '_blank');
  if (w) w.opener = null; else location.href = url; // si el navegador bloquea la ventana, abre en esta pestaña
});
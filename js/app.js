/* Espiral Café: tienda, personalizador, blog y pedido por WhatsApp */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = '') => {
    const n = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'on') for (const ev in attrs.on) n.addEventListener(ev, attrs.on[ev]);
      else n.setAttribute(k, attrs[k]);
    }
    if (html) n.innerHTML = html;
    return n;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pesos = n => '$' + Math.round(n).toLocaleString('es-CO').replace(/,/g, '.');
  const textoPrecio = p => (p == null ? 'Pregunta el precio' : pesos(p));
  const preguntarPrecio = nombre => el('a', { class: 'pregunta-precio', target: '_blank', rel: 'noopener', href: 'https://wa.me/' + TIENDA.whatsapp + '?text=' + encodeURIComponent('Hola Espiral Café, ¿cuál es el precio de: ' + nombre + '?') }, 'Pregunta el precio');
  const clasePrecio = p => (p == null ? 'precio pendiente' : 'precio');

  /* ---------- Dibujos ---------- */
  const DIBUJOS = {
    bolsa: (n = 1) => {
      const una = (x, s) => `<g transform="translate(${x} 0) scale(${s})">
        <path d="M14 30h72l-6 96H20z" fill="#C9A47C"/><rect x="10" y="12" width="80" height="22" rx="3" fill="#B48D63"/>
        <path d="M18 16v14M30 16v14M42 16v14M54 16v14M66 16v14M78 16v14" stroke="#9E7A53" stroke-width="2"/>
        <rect x="26" y="48" width="48" height="58" rx="7" fill="#FCF5EE"/>
        <image href="img/logo/espiral-cafe.png" x="34" y="54" width="32" height="32"/>
        <rect x="32" y="92" width="36" height="7" rx="3" fill="#3B261C"/></g>`;
      if (n === 1) return `<svg viewBox="0 0 100 130">${una(0, 1)}</svg>`;
      if (n === 2) return `<svg viewBox="0 0 170 130">${una(0, 1)}${una(70, 1)}</svg>`;
      return `<svg viewBox="0 0 200 130">${una(0, .8)}${una(55, .8)}${una(110, .8)}</svg>`;
    },
    prensa: () => `<svg viewBox="0 0 100 130"><rect x="47" y="6" width="6" height="18" fill="#8F8A86"/><circle cx="50" cy="8" r="7" fill="#3B261C"/>
      <rect x="22" y="22" width="56" height="10" rx="3" fill="#A9A39E"/><rect x="24" y="32" width="52" height="86" rx="6" fill="#5A3A2A"/>
      <rect x="29" y="40" width="42" height="72" rx="4" fill="#7A4E36"/><path d="M76 46c16 0 16 50 0 50" fill="none" stroke="#3B261C" stroke-width="6"/>
      <rect x="20" y="116" width="60" height="6" rx="3" fill="#A9A39E"/></svg>`,
    vaso: () => `<svg viewBox="0 0 100 130"><rect x="18" y="12" width="64" height="14" rx="5" fill="#3B261C"/>
      <path d="M22 26h56l-7 92H29z" fill="#FCF5EE" stroke="#E2CDBB"/><path d="M24 52h52l-3 34H27z" fill="#A8826F"/>
      <image href="img/logo/espiral-crema.png" x="40" y="56" width="20" height="20"/></svg>`,
    gorra: () => `<svg viewBox="0 0 120 100"><path d="M18 66c0-30 18-48 42-48s42 18 42 48z" fill="#3B261C"/>
      <path d="M8 66h108c0 8-14 12-54 12S8 74 8 66z" fill="#2A1C15"/><circle cx="60" cy="18" r="4" fill="#2A1C15"/>
      <image href="img/logo/espiral-crema.png" x="46" y="34" width="28" height="28"/></svg>`
  };

  const PRENDA_SVG = {
    camiseta: { d: 'M70 18 C84 34 116 34 130 18 L172 36 L196 86 L164 100 L156 84 L156 196 L44 196 L44 84 L36 100 L4 86 L28 36 Z', estampa: { top: '25%', w: '30%', h: '42%' } },
    buso: { d: 'M66 22 C70 6 130 6 134 22 L176 40 L198 150 L176 156 L160 92 L160 196 L40 196 L40 92 L24 156 L2 150 L24 40 Z M74 26 C84 50 116 50 126 26', estampa: { top: '36%', w: '27%', h: '36%' } }
  };

  /* ---------- Pedido (se guarda en el teléfono) ---------- */
  const CLAVE = 'espiral-pedido-v1';
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { pedido = []; }
  pedido = pedido.filter(p => (p.tipo !== 'accesorio' || ACCESORIOS.some(a => a.id === p.id)) && (p.tipo !== 'prenda' || (p.vista && p.vista.estampa)));
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch (e) {} };

  function agregar(item) {
    const igual = pedido.find(p => p.clave === item.clave);
    if (igual) igual.cant += item.cant; else pedido.push(item);
    guardar(); pintarContador(); aviso('Agregado a tu pedido');
  }
  function pintarContador() {
    const n = pedido.reduce((s, p) => s + p.cant, 0);
    const c = $('#contador'); const antes = +c.textContent; c.textContent = n; c.hidden = n === 0; if (n > antes) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  }
  let temporizador;
  function aviso(t) {
    const a = $('#aviso'); a.textContent = t; a.hidden = false;
    clearTimeout(temporizador); temporizador = setTimeout(() => (a.hidden = true), 1800);
  }

  function contadorCant(valor, cambio) {
    const box = el('div', { class: 'contador-cant' });
    const span = el('span', {}, String(valor));
    box.append(
      el('button', { type: 'button', 'aria-label': 'Quitar uno', on: { click: () => cambio(-1, span) } }, '−'),
      span,
      el('button', { type: 'button', 'aria-label': 'Agregar uno', on: { click: () => cambio(1, span) } }, '+')
    );
    return box;
  }

  /* ---------- Café ---------- */
  function tarjetaCafe(c) {
    const t = el('div', { class: 'tarjeta' });
    t.innerHTML = `<div class="foto">${c.foto ? `<img src="${esc(c.foto)}" alt="">` : DIBUJOS.bolsa(c.bolsas)}${c.etiqueta ? `<span class="chip">${esc(c.etiqueta)}</span>` : ''}</div>
      <div class="cuerpo"><h3>${esc(c.nombre)}</h3><p>${esc(c.detalle)}</p></div>`;
    const cuerpo = $('.cuerpo', t);
    const sel = el('select', { class: 'selector', 'aria-label': 'Molienda' });
    MOLIENDAS.forEach(m => sel.append(el('option', {}, esc(m))));
    let cant = 1;
    const fila = el('div', { class: 'fila' });
    fila.append(
      c.precio == null ? preguntarPrecio(c.nombre) : el('span', { class: clasePrecio(c.precio) }, textoPrecio(c.precio)),
      contadorCant(1, (d, s) => { cant = Math.max(1, cant + d); s.textContent = cant; })
    );
    const btn = el('button', { class: 'boton principal', type: 'button', style: 'width:100%;margin-top:12px', on: {
      click: () => agregar({ clave: c.id + '|' + sel.value, tipo: 'cafe', id: c.id, nombre: c.nombre, detalle: sel.value, precio: c.precio, cant, dibujo: 'bolsa', bolsas: c.bolsas })
    } }, 'Agregar al pedido');
    cuerpo.append(sel, fila, btn);
    return t;
  }

  function tarjetaAccesorio(a) {
    const t = el('div', { class: 'tarjeta' });
    t.innerHTML = `<div class="foto">${a.foto ? `<img src="${esc(a.foto)}" alt="">` : DIBUJOS[a.dibujo]()}</div>
      <div class="cuerpo"><h3>${esc(a.nombre)}</h3><p>${esc(a.detalle)}</p>
      <div class="fila"></div></div>`;
    $('.fila', t).append(a.precio == null ? preguntarPrecio(a.nombre) : el('span', { class: 'precio' }, textoPrecio(a.precio)));
    $('.fila', t).append(el('button', { class: 'boton peque', type: 'button', on: {
      click: () => agregar({ clave: a.id, tipo: 'accesorio', id: a.id, nombre: a.nombre, detalle: '', precio: a.precio, cant: 1, dibujo: a.dibujo, foto: a.foto })
    } }, 'Agregar'));
    return t;
  }

  /* ---------- Personalizador (solo camisetas) ---------- */
  const elegido = { corte: 'hombre', color: 'negro', animal: 'buho', talla: 'M' };
  const imgAnimal = id => { const a = ESPIRANIMALES.find(x => x.id === id); return a ? a.estampa : `img/espiranimales/${id}.webp`; };
  const oscuro = hex => { const n = parseInt(hex.slice(1), 16); const r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 < 140; };
  const nombreDe = (lista, val, k = 'hex') => (lista.find(x => x[k] === val) || {}).nombre || '';
  const colorDe = (corte, id) => (COLORES_CAMISETA[corte] || []).find(c => c.id === id) || COLORES_CAMISETA[corte][0];
  const estampaDe = (corte, color, animal) => `img/camisetas/${colorDe(corte, color).esquema}/${animal}.webp`;
  const fotoDe = (corte, color, animal) => `img/camisetas-foto/${corte}-${colorDe(corte, color).id}/${animal}.webp`;
  const vistaDe = v => ({ color: colorDe(v.corte, v.color).hex, estampa: estampaDe(v.corte, v.color, v.animal), foto: fotoDe(v.corte, v.color, v.animal) });

  function mascara(n, src) { n.style.webkitMaskImage = n.style.maskImage = `url("${src}")`; return n; }

  function vistaPrenda(cont, ops) {
    if (ops.foto) { cont.innerHTML = ''; cont.classList.add('con-foto'); cont.append(el('img', { class: 'foto-camiseta', src: ops.foto, alt: 'Camiseta Espiranimal, vista de espalda', loading: 'lazy' })); return; }
    const p = PRENDA_SVG.camiseta;
    const sombra = oscuro(ops.color) ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)';
    cont.innerHTML = `<svg class="prenda" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="luz${ops.id||''}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".10"/><stop offset=".35" stop-color="#fff" stop-opacity=".06"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
      <path d="${p.d}" fill="${ops.color}" stroke="${sombra}" stroke-width="1.5" fill-rule="evenodd"/><path d="${p.d}" fill="url(#luz${ops.id||''})" fill-rule="evenodd"/></svg>`;
    if (ops.estampa) { const e = el('img', { class: 'estampa-color', src: ops.estampa, alt: '', loading: 'lazy' }); cont.append(e); }
  }

  function pintarColores() {
    const caja = $('#sel-color'); caja.innerHTML = '';
    COLORES_CAMISETA[elegido.corte].forEach(c => caja.append(el('button', { type: 'button', 'data-grupo': 'color', 'data-valor': c.id, 'aria-label': c.nombre, 'aria-pressed': 'false', style: `background:${c.hex}`, on: { click: () => { elegido.color = c.id; pintarPersonalizador(); } } })));
  }

  function pintarPersonalizador() {
    if (!COLORES_CAMISETA[elegido.corte].some(c => c.id === elegido.color)) elegido.color = COLORES_CAMISETA[elegido.corte][0].id;
    vistaPrenda($('#vista-prenda'), vistaDe(elegido));
    document.querySelectorAll('#sel-animal .animal-color').forEach(i => { i.src = estampaDe(elegido.corte, elegido.color, i.dataset.animal); i.parentNode.style.background = colorDe(elegido.corte, elegido.color).hex; });
    $('#nombre-animal').textContent = nombreDe(ESPIRANIMALES, elegido.animal, 'id'); const cien = ESPIRANIMALES.find(x => x.id === elegido.animal); $('#cientifico').textContent = cien ? cien.cientifico : '';
    $('#nombre-color').textContent = colorDe(elegido.corte, elegido.color).nombre;
    $('#detalle-corte').textContent = (CORTES.find(c => c.id === elegido.corte) || {}).detalle || '';
    document.querySelectorAll('#personaliza [data-grupo]').forEach(b => b.setAttribute('aria-pressed', String(elegido[b.dataset.grupo] === b.dataset.valor)));
    const pr = PRENDAS[0];
    const pp = $('#precio-prenda'); pp.innerHTML = ''; pp.className = ''; if (pr.precio == null) pp.append(preguntarPrecio(`Camiseta Espiranimal ${nombreDe(ESPIRANIMALES, elegido.animal, 'id')}`)); else { pp.className = 'precio-camiseta'; pp.innerHTML = `<span class="precio">${pesos(pr.precio)}</span><small class="chip-promo">${esc(PROMO_CAMISETAS.texto)}</small>`; }
  }

  function pintarColeccion(cont, irAPersonalizar) {
    if (!cont) return;
    COLECCION.forEach((c, i) => {
      const a = ESPIRANIMALES.find(x => x.id === c.animal); if (!a) return;
      const col = colorDe(c.corte, c.color);
      const lam = el(irAPersonalizar ? 'a' : 'button', Object.assign({ class: 'pieza-coleccion' + (oscuro(col.hex) ? ' oscura' : ''), style: `--tela:${col.hex}` }, irAPersonalizar ? { href: '#personaliza' } : { type: 'button' }));
      lam.innerHTML = `<div class="pc-cabeza"><span>${String(i + 1).padStart(2, '0')} / ${String(COLECCION.length).padStart(2, '0')}</span><span>Espiranimales</span></div>
        <img class="pc-arte" src="${esc(estampaDe(c.corte, c.color, c.animal))}" alt="${esc(a.nombre)}" loading="lazy">
        <div class="pc-pie"><b>${esc(a.nombre)}</b><i>${esc(a.cientifico)}</i><p>${esc(c.historia)}</p><span class="pc-precio">${pesos(PRENDAS[0].precio)} <small>· ${esc(PROMO_CAMISETAS.texto)}</small></span><span class="pc-elegir">Tela fría premium <em>Elegir →</em></span></div>`;
      lam.addEventListener('click', () => {
        Object.assign(elegido, { corte: c.corte, color: c.color, animal: c.animal });
        pintarColores(); pintarPersonalizador();
        if (!irAPersonalizar) $('#vista-prenda').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      cont.append(lam);
    });
  }

  function armarPersonalizador() {
    const boton = (grupo, valor, contenido, etiqueta, extra = {}) => el('button', Object.assign({ type: 'button', 'data-grupo': grupo, 'data-valor': valor, 'aria-label': etiqueta, 'aria-pressed': 'false', on: { click: () => { elegido[grupo] = valor; if (grupo === 'corte') pintarColores(); pintarPersonalizador(); } } }, extra), contenido);
    CORTES.forEach(c => $('#sel-corte').append(boton('corte', c.id, esc(c.nombre), c.nombre)));
    ESPIRANIMALES.forEach(a => {
      const b = boton('animal', a.id, '', a.nombre);
      b.append(el('img', { class: 'animal-color', alt: '', 'data-animal': a.id }));
      $('#sel-animal').append(b);
    });
    pintarColores();
    TALLAS.forEach(t => $('#sel-talla').append(boton('talla', t, t, 'Talla ' + t)));
    pintarColeccion($('#coleccion'), false);
    pintarColeccion($('#coleccion-inicio'), true);
    MODELOS.forEach(m => $('#modelos').append(el('figure', {}, `<img src="${esc(m.foto)}" alt="${esc(m.texto)}" loading="lazy"><figcaption>${esc(m.texto)}</figcaption>`)));
    MOLIENDAS.forEach(m => $('#combo-molienda').append(el('option', {}, esc(m))));
    $('#agregar-combo').addEventListener('click', () => {
      const an = nombreDe(ESPIRANIMALES, elegido.animal, 'id');
      const corte = (CORTES.find(c => c.id === elegido.corte) || {}).nombre || '';
      const mol = $('#combo-molienda').value;
      const detalle = `${COMBO.bolsas} bolsas de 250 g · ${mol} · camiseta ${an} · ${corte.toLowerCase()} · ${colorDe(elegido.corte, elegido.color).nombre.toLowerCase()} · talla ${elegido.talla}`;
      agregar({ clave: ['combo', elegido.corte, elegido.color, elegido.animal, elegido.talla, mol].join('|'), tipo: 'combo', id: 'combo',
        nombre: COMBO.nombre, detalle, precio: COMBO.precio, cant: 1, vista: vistaDe(elegido) });
    });
    $('#agregar-prenda').addEventListener('click', () => {
      const an = nombreDe(ESPIRANIMALES, elegido.animal, 'id');
      const corte = (CORTES.find(c => c.id === elegido.corte) || {}).nombre || '';
      const detalle = `${an} · ${corte.toLowerCase()} · ${colorDe(elegido.corte, elegido.color).nombre.toLowerCase()} · talla ${elegido.talla}`;
      agregar({ clave: ['camiseta', elegido.corte, elegido.color, elegido.animal, elegido.talla].join('|'), tipo: 'prenda', id: 'camiseta',
        nombre: 'Camiseta Espiranimal', detalle, precio: PRENDAS[0].precio, cant: 1, vista: vistaDe(elegido) });
    });
    pintarPersonalizador();
  }

  /* ---------- Blog ---------- */
  const fechaBonita = f => new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  const minutos = b => Math.max(1, Math.round(b.texto.join(' ').split(/\s+/).length / 200));
  const entradaDestacada = b => el('a', { class: 'entrada-destacada', href: b.href || '#blog/' + b.id },
    `<div class="portada-nota">${b.foto ? `<img src="${esc(b.foto)}" alt="">` : '<img src="img/logo/espiral-cafe.png" alt="" class="nota-espiral">'}<span class="chip">Lo más reciente</span></div><div class="cuerpo"><small>${esc(b.tema)} · ${minutos(b)} min de lectura</small><b>${esc(b.titulo)}</b><span>${esc(b.resumen)}</span></div>`);
  const entradaMini = b => el('a', { class: 'entrada-mini', href: b.href || '#blog/' + b.id },
    `<div class="icono"><img src="img/logo/espiral-cafe.png" alt=""></div><div><small>${esc(b.tema)} · ${minutos(b)} min</small><b>${esc(b.titulo)}</b><span>${esc(b.resumen)}</span></div>`);

  function mostrarEntrada(id, base) {
    const v = $('#volver');
    if (base === 'sorbos') { v.href = '#sorbos'; v.textContent = '‹ Sorbos'; if (/^semana-\d+$/.test(id)) return mostrarEdicion(+id.split('-')[1]); return mostrarArticulo(id); }
    v.href = '#blog'; v.textContent = '‹ Recetas';
    const b = BLOG.find(x => x.id === id);
    if (!b) { location.hash = '#blog'; return; }
    const cafe = CAFES[0];
    const compartir = 'https://wa.me/?text=' + encodeURIComponent(b.titulo + ' · Espiral Café ' + location.href.split('#')[0] + '#blog/' + b.id);
    $('#articulo').innerHTML = `<p class="sobre">${esc(b.tema)}</p><h1>${esc(b.titulo)}</h1><p class="meta">${b.autor ? 'Por ' + esc(b.autor) + ' · ' : ''}${fechaBonita(b.fecha)} · ${minutos(b)} min de lectura</p>
      ${b.foto ? `<img src="${esc(b.foto)}" alt="" class="nota-foto">` : ''}
      <p class="entradilla">${esc(b.resumen)}</p>
      ${b.texto.map(p => `<p>${esc(p)}</p>`).join('')}
      ${b.metodo ? `<a class="boton claro abrir-calc" href="#recetas" data-metodo="${esc(b.metodo)}">Abrir esta receta en la calculadora</a>` : ''}
      <a class="compartir" href="${compartir}" target="_blank" rel="noopener">Compartir por WhatsApp</a>
      <div class="cafe-historia"><img src="${esc(cafe.foto)}" alt=""><div><small>El café de esta historia</small><b>${esc(cafe.nombre)}</b><span>${esc(PERFIL.notas.join(' · '))}</span><a href="#cafe" class="boton principal peque">Pedirlo</a></div></div>`;
    document.title = b.titulo + ' · Espiral Café';
  }


  /* ---------- Sorbos: revista cafetera semanal ---------- */
  const EDS = (typeof EDICIONES !== 'undefined' ? EDICIONES : []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
  const fechaCorta = f => new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).replace('.', '');
  const faltan = f => Math.max(0, Math.ceil((new Date(f + 'T00:00:00') - new Date()) / 864e5));
  const categoria = b => b.edicion ? 'Noticias' : ({ 'Receta': 'Recetas', 'Preparación': 'Recetas', 'Consejos': 'Consejos', 'Cultura del café': 'Cultura' }[b.tema] || 'Cultura');
  const comoEntrada = e => ({ id: 'semana-' + e.numero, href: '#sorbos/semana-' + e.numero, edicion: e, titulo: e.titulo, fecha: e.fecha, tema: 'Sorbos · Nº ' + e.numero, resumen: e.resumen, texto: e.secciones.flatMap(x => x.texto) });
  const suscribirUrl = () => 'https://wa.me/' + TIENDA.whatsapp + '?text=' + encodeURIComponent('Hola, quiero recibir Sorbos, la revista cafetera de Espiral Café, cada semana por WhatsApp.');
  const dos = n => String(n).padStart(2, '0');
  // Logo de Sorbos: letras con dos espirales en las O
  const logoSorbos = (cls = '', tono = 'claro') => (typeof SORBOS_LOGO !== 'undefined' && SORBOS_LOGO[tono])
    ? `<img class="logo-sorbos-img ${cls}" src="${esc(SORBOS_LOGO[tono])}" alt="Sorbos">`
    : `<span class="logo-sorbos ${cls} ${tono}" role="img" aria-label="Sorbos">S<i></i>RB<i></i>S</span>`;

  function cajaPrecio(e, grande) {
    const pr = e.precio; if (!pr) return '';
    const ant = EDS[EDS.indexOf(e) + 1];
    let cambio = '';
    if (ant && ant.precio) { const d = pr.carga - ant.precio.carga; cambio = `<em class="${d >= 0 ? 'sube' : 'baja'}">${d >= 0 ? '▲' : '▼'} ${pesos(Math.abs(d))} vs. la semana pasada</em>`; }
    const serie = EDS.slice(0, 12).filter(x => x.precio).reverse().map(x => x.precio.carga);
    let linea = '';
    if (grande && serie.length > 1) {
      const mn = Math.min(...serie), mx = Math.max(...serie), w = 300, h = 60;
      const pts = serie.map((v, i) => `${(i / (serie.length - 1) * w).toFixed(1)},${(h - (mx === mn ? h / 2 : (v - mn) / (mx - mn) * h)).toFixed(1)}`).join(' ');
      linea = `<svg class="serie" viewBox="-4 -4 308 68" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`;
    } else if (grande) linea = '<p class="serie-nota">Esta gráfica crece con cada edición: así verás cómo se mueve el precio semana a semana.</p>';
    return `<div class="precio-semana${grande ? ' grande' : ''}">
      <div><small>Carga en Colombia</small><b>${pesos(pr.carga)}</b><span>125 kg de pergamino seco</span>${cambio}</div>
      <div><small>Bolsa de Nueva York</small><b>${pr.ny.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</b><span>centavos de dólar por libra</span></div>
      ${linea}
      <p class="precio-fuente">Precio de referencia de la Federación, ${fechaCorta(pr.fecha)}.</p></div>`;
  }

  // Portada de la revista (Inicio y Blog)
  function portadaSorbos(e, conAcciones) {
    const titulares = e.secciones.filter(x => x.fuentes && x.fuentes.length).slice(1, 4);
    return `<div class="portada-sorbos">
      <div class="ps-top"><span>Revista cafetera</span><span>Nº ${e.numero} · ${fechaCorta(e.fecha)} ${e.fecha.slice(0, 4)}</span></div>
      ${logoSorbos()}
      <p class="ps-bajada">La semana del café, contada en sorbos</p>
      <div class="ps-cuerpo">
        <ul class="ps-lineas">${titulares.map((x, i) => `<li><small>${esc(x.tema)}</small><b>${esc(x.titulo)}</b></li>`).join('')}</ul>
        ${e.portada ? `<img class="ps-ilus" src="${esc(e.portada)}" alt="">` : ''}
      </div>
      ${e.precio ? `<div class="ps-precio"><span>Carga hoy</span><b>${pesos(e.precio.carga)}</b><span>Nueva York ${e.precio.ny.toLocaleString('es-CO', { minimumFractionDigits: 2 })} ¢/lb</span></div>` : ''}
      ${conAcciones ? `<div class="acciones"><a class="boton crema" href="#sorbos/semana-${e.numero}">Leer la revista</a><button type="button" class="boton contorno escuchar" data-ed="${e.numero}">▶ Escuchar</button></div>` : ''}
    </div>`;
  }

  function sorbosInicio() {
    const caja = $('#semana-inicio'); const e = EDS[0]; if (!caja || !e) return;
    const cuenta = typeof CUENTA_REGRESIVA !== 'undefined' && faltan(CUENTA_REGRESIVA.fecha) > 0
      ? `<div class="cuenta"><b>${faltan(CUENTA_REGRESIVA.fecha)}</b><span>días para el ${esc(CUENTA_REGRESIVA.nombre)}</span></div>` : '';
    caja.innerHTML = `<p class="sobre ps-sobre">Nueva cada semana</p>${portadaSorbos(e, true)}${cuenta}`;
  }

  /* Leer en voz alta con la voz del celular (gratis, sin internet) */
  let hablando = null;
  const textoEscuchar = () => document.querySelectorAll('.escuchar').forEach(b => b.textContent = '▶ Escuchar');
  function escuchar(num) {
    const s = window.speechSynthesis; if (!s) { aviso('Tu celular no puede leer en voz alta'); return; }
    if (hablando === num) { s.cancel(); hablando = null; textoEscuchar(); return; }
    const e = EDS.find(x => x.numero === num); if (!e) return;
    s.cancel();
    const partes = ['Sorbos, revista cafetera, número ' + e.numero + '.', e.titulo + '.', ...e.secciones.flatMap(x => [x.titulo + '.', ...x.texto])];
    const voces = s.getVoices(); const voz = voces.find(v => /es-CO/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang));
    partes.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = 'es-CO'; if (voz) u.voice = voz; if (i === partes.length - 1) u.onend = () => { hablando = null; textoEscuchar(); }; s.speak(u); });
    hablando = num; document.querySelectorAll('.escuchar').forEach(b => b.textContent = '❚❚ Pausar');
  }

  function mostrarEdicion(num) {
    const e = EDS.find(x => x.numero === num);
    if (!e) { location.hash = '#blog'; return; }
    const url = location.href.split('#')[0] + '#sorbos/semana-' + e.numero;
    const compartir = 'https://wa.me/?text=' + encodeURIComponent('Sorbos Nº ' + e.numero + ': ' + e.titulo + ' ' + url);
    const otras = EDS.filter(x => x !== e).slice(0, 4);
    const pagina = i => dos(i + 3);
    $('#articulo').innerHTML = `<div class="revista">
      ${portadaSorbos(e, false)}
      <div class="rv-editorial">
        <p class="rv-kicker">Editorial · Nº ${e.numero}</p>
        <h1>${esc(e.titulo)}</h1>
        <p class="meta">${fechaBonita(e.fecha)} · ${minutos({ texto: e.secciones.flatMap(x => x.texto) })} min · <button type="button" class="enlace escuchar" data-ed="${e.numero}">▶ Escuchar</button></p>
        <div class="en-breve"><small>En 30 segundos</small><ul>${e.enBreve.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
      </div>
      <div class="rv-indice"><div class="rv-indice-titulo">ÍN<br>DI<br>CE</div><ol>${e.secciones.map((x, i) => `<li><a href="#" data-ir="sec-${i}"><span><b>${esc(x.titulo)}</b><i>${esc(x.tema)}</i></span><em>${pagina(i)}</em></a></li>`).join('')}</ol></div>
      <div class="rv-cifras"><p class="rv-kicker">Las cifras de la semana</p>${cajaPrecio(e, true)}</div>
      ${e.secciones.map((x, i) => `<section class="rv-pagina${i % 3 === 1 ? ' oscura' : ''}" id="sec-${i}">
        <div class="rv-cabeza"><span>${esc(x.tema)}</span><span>${pagina(i)}</span></div>
        <h2>${esc(x.titulo)}</h2>
        ${x.texto.map((p, j) => `<p${j === 0 ? ' class="capitular"' : ''}>${esc(p)}</p>`).join('')}
        ${x.destacado ? `<blockquote>${esc(x.destacado)}</blockquote>` : ''}
        ${x.fuentes && x.fuentes.length ? `<p class="fuentes">Fuente: ${x.fuentes.map(f => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nombre)} ↗</a>`).join(' · ')}</p>` : ''}
        <div class="rv-pie">${logoSorbos('mini', i % 3 === 1 ? 'claro' : 'oscuro')}<span>${pagina(i)}</span></div>
      </section>`).join('')}
      ${e.preguntas && e.preguntas.length ? `<div class="quiz" id="quiz"><p class="sobre">Pasatiempo</p><h2>¿Cuánto te quedó?</h2>${e.preguntas.map((q, i) => `<div class="pregunta" data-i="${i}"><b>${i + 1}. ${esc(q.p)}</b><div class="resp">${q.opciones.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="dato" hidden></p></div>`).join('')}<p class="puntaje" id="puntaje" hidden></p></div>` : ''}
      <a class="suscribir" href="${suscribirUrl()}" target="_blank" rel="noopener"><b>Recibe Sorbos cada semana</b><span>Te lo mandamos por WhatsApp</span></a>
      <a class="compartir" href="${compartir}" target="_blank" rel="noopener">Compartir por WhatsApp</a>
      ${otras.length ? `<h2 class="titulo-seccion">Ediciones anteriores</h2><div class="lista">${otras.map(x => entradaMini(comoEntrada(x)).outerHTML).join('')}</div>` : ''}
      <div class="cafe-historia"><img src="${esc(CAFES[0].foto)}" alt=""><div><small>Para leer con un café</small><b>${esc(CAFES[0].nombre)}</b><span>${esc(PERFIL.notas.join(' · '))}</span><a href="#cafe" class="boton principal peque">Pedirlo</a></div></div>
    </div>`;
    document.title = 'Sorbos Nº ' + e.numero + ' · Espiral Café';
    $('#articulo').querySelectorAll('[data-ir]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById(a.dataset.ir).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    let buenas = 0, respondidas = 0;
    $('#articulo').querySelectorAll('.pregunta').forEach(div => {
      const q = e.preguntas[+div.dataset.i];
      div.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        if (div.classList.contains('lista-r')) return;
        div.classList.add('lista-r'); respondidas++;
        const j = +b.dataset.j; if (j === q.bien) buenas++;
        div.querySelectorAll('button').forEach(x => { if (+x.dataset.j === q.bien) x.classList.add('bien'); else if (x === b) x.classList.add('mal'); });
        const d = div.querySelector('.dato'); d.textContent = (j === q.bien ? '¡Bien! ' : 'Casi. ') + q.dato; d.hidden = false;
        if (respondidas === e.preguntas.length) { const p = $('#puntaje'); p.textContent = buenas === respondidas ? `${buenas} de ${respondidas}. Te ganaste un café ☕` : `${buenas} de ${respondidas}. La próxima semana hay revancha.`; p.hidden = false; }
      }));
    });
  }

  const NUMS = typeof REVISTA_NUMEROS !== 'undefined' ? REVISTA_NUMEROS : [];
  const buscarArticulo = id => { for (const n of NUMS) { const a = n.articulos.find(x => x.id === id); if (a) return [n, a]; } return []; };
  const minutosArt = a => Math.max(1, Math.round(a.bloques.map(b => b.p || (b.verso || []).join(' ') || '').join(' ').split(/\s+/).length / 200));

  function armarSorbos() {
    $('#sorbos-logo').innerHTML = logoSorbos('grande', 'oscuro');
    const e = EDS[0];
    if (e) $('#sorbos-semana').innerHTML = portadaSorbos(e, true);
    const ant = EDS.slice(1);
    if (ant.length) { $('#sorbos-anteriores').innerHTML = '<h2 class="titulo-seccion">Semanas anteriores</h2>'; const l = el('div', { class: 'lista' }); ant.forEach(x => l.append(entradaMini(comoEntrada(x)))); $('#sorbos-anteriores').append(l); }
    NUMS.forEach(n => {
      const bloque = el('div', { class: 'rv-numero' }, `<div class="rv-numero-cabeza"><div><p class="sobre">La revista</p><h2>Número ${esc(n.numero)}</h2><p>${esc(n.bajada)}</p></div>${n.portada ? `<img src="${esc(n.portada)}" alt="">` : ''}</div>`);
      const ind = el('div', { class: 'rv-indice rv-indice-numero' }, `<div class="rv-indice-titulo">ÍN<br>DI<br>CE</div>`);
      const ol = el('ol');
      n.articulos.forEach(a => ol.append(el('li', {}, `<a href="#sorbos/${esc(a.id)}"><span><b>${esc(a.titulo)}</b><i>${esc(a.seccion)}${a.autor ? ' · ' + esc(a.autor) : ''}</i></span><em>${dos(a.pagina)}</em></a>`)));
      ind.append(ol); bloque.append(ind);
      $('#sorbos-revista').append(bloque);
    });
    $('#suscribir-sorbos').href = suscribirUrl();
  }

  function mostrarArticulo(id) {
    const [n, a] = buscarArticulo(id);
    if (!a) { location.hash = '#sorbos'; return; }
    const i = n.articulos.indexOf(a), sig = n.articulos[i + 1], antA = n.articulos[i - 1];
    const url = location.href.split('#')[0] + '#sorbos/' + a.id;
    const compartir = 'https://wa.me/?text=' + encodeURIComponent(a.titulo + ' · Sorbos ' + url);
    let primero = true;
    const cuerpo = a.bloques.map(b => {
      if (b.p) { const c = primero ? ' class="capitular"' : ''; primero = false; return `<p${c}>${esc(b.p)}</p>`; }
      if (b.h) return `<h3>${esc(b.h)}</h3>`;
      if (b.cita) return `<blockquote>${esc(b.cita)}${b.autor ? `<cite>${esc(b.autor)}</cite>` : ''}</blockquote>`;
      if (b.verso) return `<div class="verso">${b.verso.map(l => l ? `<span>${esc(l)}</span>` : '<br>').join('')}</div>`;
      if (b.cifras) return `<div class="rv-en-cifras"><p class="rv-kicker">En cifras</p>${b.cifras.map(([x, t]) => `<div><b>${esc(x)}</b><span>${esc(t)}</span></div>`).join('')}</div>`;
      if (b.receta) return `<a class="boton claro abrir-calc" href="#recetas" data-metodo="${esc(b.receta)}">Abrir esta receta en la calculadora</a>`;
      return '';
    }).join('');
    $('#articulo').innerHTML = `<div class="revista">
      <section class="rv-pagina rv-articulo${a.bloques.some(b => b.verso) ? ' poema' : ''}">
        <div class="rv-cabeza"><span>${esc(a.seccion)}</span><span>Sorbos Nº ${esc(n.numero)} · pág. ${dos(a.pagina)}</span></div>
        <h1>${esc(a.titulo)}</h1>
        ${a.bajada ? `<p class="rv-bajada">${esc(a.bajada)}</p>` : ''}
        <p class="meta">${a.autor ? 'Por ' + esc(a.autor) + ' · ' : ''}${minutosArt(a)} min de lectura</p>
        ${cuerpo}
        ${a.fuentes ? `<p class="fuentes">${esc(a.fuentes)}</p>` : ''}
        <div class="rv-pie">${logoSorbos('mini', 'oscuro')}<span>${dos(a.pagina)}</span></div>
      </section>
      <div class="rv-pasar">${antA ? `<a href="#sorbos/${esc(antA.id)}"><small>‹ Anterior</small><b>${esc(antA.titulo)}</b></a>` : '<span></span>'}${sig ? `<a href="#sorbos/${esc(sig.id)}" class="sig"><small>Siguiente ›</small><b>${esc(sig.titulo)}</b></a>` : ''}</div>
      <a class="compartir" href="${compartir}" target="_blank" rel="noopener">Compartir por WhatsApp</a>
      <a class="suscribir" href="${suscribirUrl()}" target="_blank" rel="noopener"><b>Recibe Sorbos cada semana</b><span>Te lo mandamos por WhatsApp</span></a>
    </div>`;
    document.title = a.titulo + ' · Sorbos';
  }

  function armarBlog() {
    const todas = BLOG.slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
    const lista = $('#lista-blog'); lista.innerHTML = '';
    const cats = ['Todo', 'Recetas', 'Consejos', 'Cultura'];
    let filtro = 'Todo';
    const pintar = () => {
      lista.innerHTML = '';
      const vis = todas.filter(b => filtro === 'Todo' || categoria(b) === filtro);
      vis.forEach((b, i) => lista.append(i === 0 ? entradaDestacada(b) : entradaMini(b)));
      if (!vis.length) lista.innerHTML = '<p class="vacio">Pronto habrá notas aquí.</p>';
      $('#filtros-blog').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === filtro));
    };
    cats.forEach(c => { const b = el('button', { type: 'button', 'data-c': c }, c); b.addEventListener('click', () => { filtro = c; pintar(); }); $('#filtros-blog').append(b); });
    const e = EDS[0];
    if (e) $('#semana-blog').innerHTML = `<a class="banner-receta banner-sorbos" href="#sorbos"><div class="banner-receta-icono">${e.portada ? `<img src="${esc(e.portada)}" alt="">` : ''}</div><div><b>Lee Sorbos de esta semana</b><span>${esc(e.titulo)}</span></div><i aria-hidden="true">›</i></a>`;
    pintar();
    armarSorbos();
    BLOG.slice().sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 2).forEach((b, i) => $('#inicio-blog').append(i === 0 ? entradaDestacada(b) : entradaMini(b)));
    sorbosInicio();
    document.addEventListener('click', ev => {
      const b = ev.target.closest('.escuchar'); if (b) { ev.preventDefault(); escuchar(+b.dataset.ed); }
      const c = ev.target.closest('.abrir-calc'); if (c) { elegirMetodo(c.dataset.metodo); }
    });
    window.addEventListener('scroll', () => { const v = $('#entrada'); if (!v || v.hidden) return; const t = document.documentElement; const p = t.scrollTop / Math.max(1, t.scrollHeight - t.clientHeight); $('#progreso i').style.width = (p * 100).toFixed(1) + '%'; }, { passive: true });
  }

  /* ---------- Hoja del pedido ---------- */
  function miniatura(p) {
    const m = el('div', { class: 'miniatura' });
    if ((p.tipo === 'prenda' || p.tipo === 'combo') && p.vista) { m.style.background = '#F1EAE2'; m.style.position = 'relative'; const v = el('div', { style: 'position:absolute;inset:0' }); m.append(v); vistaPrenda(v, Object.assign({ id: Math.random().toString(36).slice(2) }, p.vista)); }
    else if (p.tipo === 'cafe' && (CAFES.find(c => c.id === p.id) || {}).foto) m.innerHTML = `<img src="${esc(CAFES.find(c => c.id === p.id).foto)}" alt="">`;
    else if (p.foto) m.innerHTML = `<img src="${esc(p.foto)}" alt="">`;
    else if (p.dibujo && !DIBUJOS[p.dibujo]) m.innerHTML = '';
    else m.innerHTML = p.dibujo === 'bolsa' ? DIBUJOS.bolsa(p.bolsas === 2 ? 2 : 1) : DIBUJOS[p.dibujo]();
    return m;
  }

  function descuentoPromo() {
    const n = pedido.filter(p => p.tipo === 'prenda' && p.precio != null).reduce((s, p) => s + p.cant, 0);
    const pares = Math.floor(n / PROMO_CAMISETAS.cantidad);
    return pares * (PRENDAS[0].precio * PROMO_CAMISETAS.cantidad - PROMO_CAMISETAS.precio);
  }

  function pintarPedido() {
    const items = $('#items'); items.innerHTML = '';
    const vacio = pedido.length === 0;
    $('#pedido-vacio').hidden = !vacio; $('#formulario').hidden = vacio;
    pedido.forEach((p, i) => {
      const fila = el('div', { class: 'item' });
      fila.append(miniatura(p));
      const info = el('div', { class: 'info' }, `<b>${esc(p.nombre)}</b>${p.detalle ? `<small>${esc(p.detalle)}</small>` : ''}`);
      const f = el('div', { class: 'fila' });
      f.append(el('span', { class: clasePrecio(p.precio) }, p.precio == null ? 'Por confirmar' : pesos(p.precio * p.cant)),
        contadorCant(p.cant, d => { p.cant += d; if (p.cant < 1) pedido.splice(i, 1); guardar(); pintarContador(); pintarPedido(); }));
      info.append(f); fila.append(info); items.append(fila);
    });
    const dcto = descuentoPromo();
    if (dcto > 0) items.append(el('div', { class: 'item item-promo' }, `<div class="info"><b>Promo ${esc(PROMO_CAMISETAS.texto)}</b><div class="fila"><span class="precio">−${pesos(dcto)}</span></div></div>`));
    const conPrecio = pedido.filter(p => p.precio != null).reduce((s, p) => s + p.precio * p.cant, 0) - dcto;
    const pendientes = pedido.some(p => p.precio == null);
    $('#total').textContent = pendientes ? (conPrecio ? pesos(conPrecio) + ' + por confirmar' : 'Por confirmar') : pesos(conPrecio);
  }

  function abrirHoja() { pintarPedido(); $('#velo').hidden = false; $('#hoja').hidden = false; document.body.style.overflow = 'hidden'; }
  function cerrarHoja() { $('#velo').hidden = true; $('#hoja').hidden = true; document.body.style.overflow = ''; }

  /* Datos del cliente: se recuerdan en el mismo teléfono para la próxima compra */
  const CLAVE_DATOS = 'espiral-datos-v1';
  function llenarFormulario() {
    TIENDA.ciudades.forEach(c => $('#ciudad').append(el('option', {}, esc(c))));
    TIENDA.pagos.forEach(c => $('#pago').append(el('option', {}, esc(c))));
    $('#nota-envio').textContent = TIENDA.notaEnvio;
    try { const d = JSON.parse(localStorage.getItem(CLAVE_DATOS)) || {}; for (const k in d) { const c = $('#formulario').elements[k]; if (c) c.value = d[k]; } } catch (e) {}
  }

  function mensajePedido(d) {
    const lineas = ['Hola Espiral Café, quiero hacer este pedido:', ''];
    pedido.forEach(p => {
      lineas.push(`• ${p.cant} × ${p.nombre}${p.detalle ? ' — ' + p.detalle : ''}${p.precio != null ? ' = ' + pesos(p.precio * p.cant) : ' = precio por confirmar'}`);
    });
    const dcto = descuentoPromo(); if (dcto > 0) lineas.push(`• Promo camisetas ${PROMO_CAMISETAS.texto} = −${pesos(dcto)}`);
    lineas.push('', 'Total de productos: ' + $('#total').textContent, '(El domicilio se confirma por aquí)', '',
      '*Datos de envío*', 'Nombre: ' + d.nombre, 'WhatsApp: ' + d.telefono, 'Ciudad: ' + d.ciudad, 'Barrio: ' + d.barrio, 'Dirección: ' + d.direccion);
    if (d.indicaciones) lineas.push('Indicaciones: ' + d.indicaciones);
    lineas.push('Forma de pago: ' + d.pago);
    return lineas.join('\n');
  }

  function enviar(ev) {
    ev.preventDefault();
    const f = ev.target; const d = {}; let faltan = [];
    ['nombre', 'telefono', 'ciudad', 'barrio', 'direccion', 'indicaciones', 'pago'].forEach(k => { d[k] = (f.elements[k].value || '').trim(); });
    ['nombre', 'telefono', 'barrio', 'direccion'].forEach(k => { const vacio = !d[k]; f.elements[k].classList.toggle('mal', vacio); if (vacio) faltan.push(f.elements[k].closest('label').firstChild.textContent.trim()); });
    const soloNumeros = d.telefono.replace(/\D/g, '');
    if (d.telefono && soloNumeros.length < 10) { f.elements.telefono.classList.add('mal'); faltan.push('un WhatsApp de 10 números'); }
    const err = $('#error');
    if (faltan.length) { err.textContent = 'Falta: ' + faltan.join(', ') + '.'; err.hidden = false; return; }
    err.hidden = true;
    try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(d)); } catch (e) {}
    const url = 'https://wa.me/' + TIENDA.whatsapp + '?text=' + encodeURIComponent(mensajePedido(d));
    window.location.href = url;
  }

  /* ---------- Navegación por pestañas ---------- */
  function ir() {
    const h = (location.hash || '#inicio').slice(1);
    const [vista, sub] = h.split('/');
    let destino = 'inicio', tab = 'inicio', base = '';
    if (vista === 'blog' || vista === 'recetas') { tab = 'recetas'; if (sub && vista === 'blog') { destino = 'entrada'; base = 'blog'; } else destino = 'recetas'; }
    else if (vista === 'sorbos') { tab = 'sorbos'; if (sub) { destino = 'entrada'; base = 'sorbos'; } else destino = 'sorbos'; }
    else if (vista === 'cafe' || vista === 'personaliza' || vista === 'tienda') { destino = 'tienda'; tab = 'tienda'; }
    else if (document.getElementById(vista) && document.getElementById(vista).classList.contains('vista')) { destino = vista; tab = vista; }
    if (destino === 'recetas') {
      const parte = vista === 'blog' ? 'leer' : 'calc';
      $('#parte-leer').hidden = parte !== 'leer'; $('#parte-calc').hidden = parte !== 'calc';
      document.querySelectorAll('#recetas .partes a').forEach(a => a.setAttribute('aria-selected', a.dataset.parte === parte));
    }
    if (destino === 'tienda') document.querySelectorAll('.partes-tienda a').forEach(a => a.setAttribute('aria-selected', a.dataset.parte === (vista === 'personaliza' ? 'personaliza' : 'cafe')));
    if (destino !== 'entrada' && window.speechSynthesis && hablando) { speechSynthesis.cancel(); hablando = null; textoEscuchar(); }
    document.querySelectorAll('.vista').forEach(v => (v.hidden = !(v.id === destino || (destino === 'tienda' && (v.id === 'cafe' || v.id === 'personaliza')))));
    document.querySelectorAll('.pestanas [data-tab]').forEach(a => { a.classList.toggle('activa', a.dataset.tab === tab); if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (destino === 'entrada') mostrarEntrada(sub, base); else document.title = 'Espiral Café';
    cerrarHoja();
    window.scrollTo(0, 0);
    requestAnimationFrame(() => { if (vista === 'personaliza') { const t = $('.titulo-tienda'); if (t) window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 70); } else window.scrollTo(0, 0); });
    revelar();
  }


  /* ---------- Espirales dibujadas ---------- */
  function espiral(r, vueltas, pasos = 600) {
    let d = '';
    for (let i = 0; i <= pasos; i++) {
      const t = i / pasos * vueltas * Math.PI * 2, rr = r * i / pasos;
      d += (i ? 'L' : 'M') + (rr * Math.cos(t)).toFixed(1) + ' ' + (rr * Math.sin(t)).toFixed(1);
    }
    return d;
  }
  function pintarEspirales() {
    const t = $('#trazo-espiral');
    if (t) { t.setAttribute('d', espiral(118, 7)); try { t.style.setProperty('--largo', Math.ceil(t.getTotalLength())); } catch (e) {} }
    document.querySelectorAll('.mini-espiral').forEach(p => p.setAttribute('d', espiral(80, 3.2, 200)));
  }

  /* ---------- Aparecer al hacer scroll ---------- */
  let observador = null;
  function revelar() {
    const nodos = document.querySelectorAll('.revela:not(.visible)');
    if (!('IntersectionObserver' in window)) { nodos.forEach(n => n.classList.add('visible')); return; }
    if (!observador) observador = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    nodos.forEach(n => observador.observe(n));
  }

  /* ---------- Banner que pasa de lado ---------- */
  function armarBanners() {
    const pista = $('#banners-pista'), puntos = $('#banners-puntos');
    BANNERS.forEach((b, i) => {
      const a = el('a', { class: 'lamina lamina-' + b.estilo, href: b.enlace, 'aria-label': `${i + 1} de ${BANNERS.length}: ${b.sobre} ${b.titulo}` });
      let titulo = esc(b.titulo);
      if (b.notas) titulo = b.titulo.split(' · ').map((n, k) => `<span class="nota-${k}">${esc(n)}</span>`).join('');
      if (b.fondo) a.style.setProperty("--fondo", `url("${new URL(b.fondo, location.href).href}")`);
      a.innerHTML = `<div class="lamina-texto"><p class="cursiva">${esc(b.sobre)}</p><h2 class="anton">${titulo}</h2>${b.texto ? `<p class="lamina-sub">${esc(b.texto)}</p>` : ''}${b.precio ? `<span class="lamina-precio">${esc(b.precio)}</span>` : ''}</div>
        <div class="lamina-arte">${b.foto ? `<img src="${esc(b.foto)}" alt="">` : ''}${b.espiral ? '<img src="img/logo/espiral-crema.png" alt="" class="lamina-espiral">' : ''}</div>`;
      if (b.animal) $('.lamina-arte', a).append(mascara(el('div', { class: 'lamina-animal' }), imgAnimal(b.animal)));
      if (b.prenda) { const arte = $('.lamina-arte', a); arte.classList.add('con-prenda'); vistaPrenda(arte, Object.assign({ id: 'ban' + i }, b.prenda)); }
      pista.append(a);
      puntos.append(el('button', { type: 'button', role: 'tab', 'aria-label': 'Ir a la lámina ' + (i + 1), on: { click: () => ir(i, true) } }, '<i></i>'));
    });
    const laminas = [...pista.children]; let actual = 0, temporizador = null;
    const marcar = i => { actual = i; laminas.forEach((l, k) => l.classList.toggle('activa', k === i)); [...puntos.children].forEach((p, k) => { p.setAttribute('aria-selected', String(k === i)); p.classList.remove('corre'); if (k === i) { void p.offsetWidth; p.classList.add('corre'); } }); };
    let moviendo = 0;
    const ir = (i, manual) => { moviendo = Date.now(); pista.scrollLeft = i * pista.clientWidth; marcar(i); if (manual) reiniciar(); };
    const reiniciar = () => { clearInterval(temporizador); temporizador = setInterval(() => { if (!document.hidden && !$('#inicio').hidden) ir((actual + 1) % laminas.length); }, 5000); };
    let espera; pista.addEventListener('scroll', () => { clearTimeout(espera); espera = setTimeout(() => { if (Date.now() - moviendo < 900) return; const i = Math.round(pista.scrollLeft / pista.clientWidth); if (i !== actual && laminas[i]) { marcar(i); reiniciar(); } }, 120); }, { passive: true });
    pista.addEventListener('touchstart', () => clearInterval(temporizador), { passive: true });
    pista.addEventListener('touchend', reiniciar, { passive: true });
    marcar(0);
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) reiniciar();
  }


  /* Dibujos de la barra (línea fina, colores Japandi) */
  const L = 'fill="none" stroke="#3B261C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const DIBUJOS_BARRA = {
    molino: `<svg viewBox="0 0 100 120"><path d="M50 8v14M50 14h26" ${L}/><circle cx="78" cy="14" r="5" fill="#70311B"/><path d="M34 26h32l-4 10H38z" fill="#C39F7B" stroke="#3B261C" stroke-width="3" stroke-linejoin="round"/><rect x="30" y="36" width="40" height="66" rx="6" fill="#4A2915" stroke="#3B261C" stroke-width="3"/><path d="M36 50h28M36 62h28M36 74h28M36 86h28" stroke="#80644F" stroke-width="2"/><rect x="26" y="102" width="48" height="8" rx="3" fill="#3B261C"/></svg>`,
    tetera: `<svg viewBox="0 0 120 120"><path d="M30 46h46v48a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10z" fill="#F0E7DE" stroke="#3B261C" stroke-width="3"/><path d="M30 60C16 56 10 38 6 24" ${L}/><path d="M76 54c14 0 14 34 0 34" ${L}/><path d="M38 46c0-10 30-10 30 0" fill="#C39F7B" stroke="#3B261C" stroke-width="3"/><circle cx="53" cy="34" r="4" fill="#3B261C"/><rect x="26" y="104" width="54" height="6" rx="3" fill="#4C4026"/></svg>`,
    bascula: `<svg viewBox="0 0 120 120"><rect x="14" y="62" width="92" height="30" rx="8" fill="#221D1A"/><rect x="22" y="56" width="76" height="10" rx="4" fill="#80644F"/><rect x="40" y="70" width="40" height="14" rx="3" fill="#0F0D0C"/><text x="60" y="81" text-anchor="middle" font-family="monospace" font-size="11" fill="#F9DCC4">33.0 g</text><path d="M44 56c0-18 32-18 32 0" fill="#F0E7DE" stroke="#3B261C" stroke-width="3"/></svg>`,
    v60: `<svg viewBox="0 0 120 120"><path d="M24 26h72L68 70H52z" fill="#F0E7DE" stroke="#3B261C" stroke-width="3" stroke-linejoin="round"/><path d="M40 34l14 22M60 32v26M80 34L66 56" stroke="#C39F7B" stroke-width="2"/><rect x="44" y="70" width="32" height="6" rx="2" fill="#3B261C"/><path d="M36 76h48v28a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="#DCC3A5" fill-opacity=".5" stroke="#3B261C" stroke-width="3"/><path d="M38 96h44" stroke="#4A2915" stroke-width="10" stroke-opacity=".6"/></svg>`,
    prensa: `<svg viewBox="0 0 100 120"><rect x="47" y="4" width="6" height="18" fill="#80644F"/><circle cx="50" cy="6" r="6" fill="#3B261C"/><rect x="22" y="20" width="56" height="9" rx="3" fill="#80644F"/><rect x="24" y="29" width="52" height="80" rx="6" fill="#F0E7DE" stroke="#3B261C" stroke-width="3"/><rect x="29" y="56" width="42" height="48" rx="3" fill="#4A2915"/><path d="M76 42c16 0 16 50 0 50" fill="none" stroke="#3B261C" stroke-width="6"/><rect x="20" y="108" width="60" height="6" rx="3" fill="#80644F"/></svg>`,
    greca: `<svg viewBox="0 0 100 120"><path d="M30 56h40l6 50H24z" fill="#80644F" stroke="#3B261C" stroke-width="3" stroke-linejoin="round"/><path d="M34 56l-4-8h40l-4 8" fill="#C39F7B" stroke="#3B261C" stroke-width="3" stroke-linejoin="round"/><path d="M32 48l6-30h24l6 30z" fill="#80644F" stroke="#3B261C" stroke-width="3" stroke-linejoin="round"/><path d="M62 24c12 0 16 10 14 22" ${L}/><path d="M32 22l-10-4" ${L}/><circle cx="50" cy="14" r="5" fill="#221D1A"/></svg>`
  };

  /* ---------- La barra de café ---------- */
  function armarCreditos() {
    const c = $('#creditos-fotos'); if (c) c.textContent = 'Fotos: ' + CREDITOS_FOTOS.join(' · ') + '. Métodos vía Wikimedia Commons.';
  }
  function armarBarra() {
    const caja = $('#barra-objetos'), info = $('#barra-info');
    BARRA.forEach((o, i) => {
      const b = el('button', { type: 'button', class: 'herramienta', 'aria-label': o.nombre, 'aria-pressed': 'false', style: `--i:${i}` }, `<img src="${esc(o.foto)}" alt="" loading="lazy">`);
      b.addEventListener('click', () => {
        caja.querySelectorAll('.herramienta').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        info.innerHTML = `<b>${esc(o.nombre)}</b><p>${esc(o.texto)}</p>${o.metodo ? `<a href="#recetas" class="boton peque" data-metodo="${esc(o.metodo)}">Ver la receta</a>` : ''}`;
        info.classList.remove('entra'); void info.offsetWidth; info.classList.add('entra');
        const enlace = $('a[data-metodo]', info);
        if (enlace) enlace.addEventListener('click', () => elegirMetodo(enlace.dataset.metodo));
      });
      caja.append(b);
    });
  }

  /* ---------- Profundidad de los estantes ---------- */
  function profundidad() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const capas = document.querySelectorAll('[data-profundidad]');
    let pendiente = false;
    const mover = () => {
      pendiente = false; const h = window.innerHeight;
      capas.forEach(c => { const r = c.getBoundingClientRect(); if (r.bottom < -100 || r.top > h + 100) return; const centro = (r.top + r.height / 2 - h / 2) / h; c.style.transform = `translateY(${(centro * -parseFloat(c.dataset.profundidad)).toFixed(1)}px)`; });
    };
    window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mover); } }, { passive: true });
    mover();
  }

  /* ---------- Perfil del café ---------- */
  function armarPerfil() {
    const colores = ['#D9772B', '#8A5A44', '#E0A42E'];
    PERFIL.notas.forEach((n, i) => $('#notas').append(el('span', { style: `color:${colores[i % 3]};transition-delay:${i * .18}s` }, esc(n))));
    $('#p-altura').textContent = PERFIL.altura; $('#p-proceso').textContent = PERFIL.proceso; $('#p-tueste').textContent = PERFIL.tueste;
  }

  /* ---------- Galería de estantes ---------- */
  function objeto(href, pieza, etiqueta, alClic) {
    const a = el('a', { class: 'objeto', href });
    const p = el('div', { class: 'pieza' }); if (typeof pieza === 'string') p.innerHTML = pieza; else { p.classList.add('prenda-mini'); pieza(p); }
    a.append(p);
    if (etiqueta) a.append(el('span', { class: 'etiqueta-colgada' }, esc(etiqueta)));
    if (alClic) a.addEventListener('click', alClic);
    return a;
  }
  function armarGaleria() {
    CAFES.forEach(c => $('#estante-cafe').append(objeto('#cafe', c.foto ? `<img src="${esc(c.foto)}" alt="${esc(c.nombre)}" loading="lazy">` : DIBUJOS.bolsa(c.bolsas), c.corto)));
    METODOS.filter(m => ['goteo', 'prensa', 'v60', 'greca', 'chemex'].includes(m.id)).forEach(m => $('#estante-objetos').append(objeto('#recetas', `<span class="foto-objeto ilus"><img src="${esc(m.ilus)}" alt="${esc(m.nombre)}" loading="lazy"></span>`, m.corto, () => elegirMetodo(m.id))));
    VITRINA.forEach((v, k) => $('#estante-ropa').append(objeto('#personaliza', p => vistaPrenda(p, Object.assign({ id: 'vit' + k }, vistaDe(v))),
      nombreDe(ESPIRANIMALES, v.animal, 'id').split(' ')[0], () => { Object.assign(elegido, { corte: v.corte, color: v.color, animal: v.animal }); pintarColores(); pintarPersonalizador(); })));
  }

  function lleno(r) { const p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--lleno', p + '%'); }
  /* ---------- Calculadora de recetas ---------- */
  const CLAVE_MODO = 'espiral-modo-calc';
  const coma = n => String(n).replace('.', ',');
  const medio = n => { const r = Math.round(n * 2) / 2; if (r <= 0) return '½'; const e = Math.floor(r); return (e ? e : '') + (r % 1 ? '½' : ''); };
  const redondo = (n, d = 1) => { const f = 10 ** d; return Math.round(n * f) / f; };
  const AGUA_PRO = { goteo: 750, prensa: 500, v60: 300, chemex: 500, greca: 280, aeropress: 220, frio: 600, espresso: 36 };
  let modoGuardado = 'casa'; try { modoGuardado = localStorage.getItem(CLAVE_MODO) || 'casa'; } catch (e) {}
  const calc = { modo: modoGuardado === 'pro' ? 'pro' : 'casa', metodo: 'goteo', tazas: 2, tamano: 'taza', greca: 3, shot: 'doble', intensidad: 'normal', medida: 'grande', pAgua: 750, pRatio: 16.5 };
  const metodoActual = () => METODOS.find(x => x.id === calc.metodo);

  function elegirMetodo(id) {
    const m = METODOS.find(x => x.id === id); if (!m) return;
    calc.metodo = m.id; calc.pRatio = m.ratio; calc.pAgua = AGUA_PRO[m.id] || 300;
    if (m.taza !== 'jarra' && calc.tamano === 'jarra') calc.tamano = 'taza';
    const img = $('#calc-ilus');
    if (img.getAttribute('src') !== m.ilus) { img.classList.remove('entra'); void img.offsetWidth; img.src = m.ilus; img.classList.add('entra'); }
    pintarCalculadora();
    const chip = document.querySelector(`#metodos [data-id="${m.id}"]`), tira = $('#metodos');
    if (chip && tira) tira.scrollTo({ left: chip.offsetLeft - (tira.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' });
  }

  function botonesOpcion(caja, lista, actual, alElegir) {
    caja.innerHTML = '';
    lista.forEach(o => caja.append(el('button', { type: 'button', 'data-v': o.v, 'aria-pressed': String(o.v === actual), on: { click: () => alElegir(o.v) } }, o.html)));
  }

  function recetaCasa(m) {
    const ajuste = { suave: m.id === 'frio' ? 1 : 1.5, normal: 0, fuerte: m.id === 'frio' ? -1 : -1.5 }[calc.intensidad];
    let ratio = m.ratio + ajuste, agua, nota = '', aguaTxt, aguaU = 'de agua';
    if (m.taza === 'greca') { const g = GRECAS.find(x => x.tazas === calc.greca) || GRECAS[1]; agua = g.agua; ratio = m.ratio; nota = 'En greca manda el filtro: llénalo hasta el borde, sin apretar. La medida es para que sepas cuánto café comprar y moler.'; }
    else if (m.taza === 'espresso') { const doble = calc.shot === 'doble'; const dosis = doble ? 18 : 9; agua = dosis * 2; ratio = 2; aguaU = 'de espresso en la taza'; nota = 'El espresso se mide pesando la taza. Si no sale rico, usa el calibrador de abajo.'; }
    else {
      const t = calc.tamano === 'jarra' ? { ml: ML_TAZA_JARRA } : (TAZAS.find(x => x.id === calc.tamano) || TAZAS[1]);
      agua = calc.tazas * t.ml;
      if (m.id === 'frio') { nota = `Rinde ${calc.tazas} ${calc.tazas === 1 ? 'vaso' : 'vasos'} cuando lo rebajas mitad y mitad con agua o leche.`; agua = agua / 2; }
      if (m.taza === 'jarra') nota = `Llena el tanque hasta la rayita ${medio(agua / ML_TAZA_JARRA)} de la jarra. Ojo: cada rayita es de unos ${ML_TAZA_JARRA} ml, no una taza grande.`;
    }
    agua = Math.round(agua);
    const cafe = Math.round(agua / ratio);
    aguaTxt = agua + (m.taza === 'espresso' ? ' g' : ' ml');
    return { cafe, agua, aguaTxt, aguaU, ratio, nota };
  }

  function pintarCasa(m) {
    const r = recetaCasa(m);
    const salta = (n, v) => { if (n.textContent !== v) { n.textContent = v; n.classList.remove('cambio'); void n.offsetWidth; n.classList.add('cambio'); } };
    const grandes = r.cafe / CUCHARA.grande, chicas = r.cafe / CUCHARA.pequena;
    const plural = (n, a, b) => (Math.round(n * 2) / 2 <= 1 ? a : b);
    if (calc.medida === 'gramos') {
      salta($('#r-cafe'), r.cafe + ' g'); $('#r-cafe-u').textContent = 'de café';
      $('#r-cucharadas').textContent = `≈ ${medio(grandes)} ${plural(grandes, 'cucharada grande', 'cucharadas grandes')} o ${medio(chicas)} ${plural(chicas, 'cucharadita', 'cucharaditas')}`;
    } else {
      const n = calc.medida === 'grande' ? grandes : chicas;
      salta($('#r-cafe'), medio(n));
      $('#r-cafe-u').textContent = (calc.medida === 'grande' ? plural(n, 'cucharada grande', 'cucharadas grandes') : plural(n, 'cucharadita', 'cucharaditas')) + ' colmadas';
      $('#r-cucharadas').textContent = `= ${r.cafe} g de café`;
    }
    salta($('#r-agua'), r.aguaTxt); $('#r-agua-u').textContent = r.aguaU; $('#r-temp').textContent = m.casa.temp;
    $('#r-nota').textContent = r.nota + (calc.medida !== 'gramos' ? ` Una cucharada grande colmada pesa unos ${CUCHARA.grande} g y una cucharadita colmada unos ${CUCHARA.pequena} g.` : '');
    $('#r-nota').hidden = !$('#r-nota').textContent.trim();
    const pasos = $('#r-pasos'); pasos.innerHTML = '';
    pasos.append(el('li', { class: 'dato' }, `Molienda <b>${esc(m.casa.molienda)}</b> · Tiempo <b>${esc(m.casa.tiempo)}</b>`));
    m.casa.pasos.forEach(t => pasos.append(el('li', {}, esc(t))));
    // controles según el método
    const filaT = $('#tazas').parentElement;
    const especial = m.taza === 'greca' || m.taza === 'espresso';
    $('#tazas').hidden = especial; $('label[for="tazas"]').hidden = false;
    if (m.taza === 'greca') {
      $('label[for="tazas"]').innerHTML = '¿De qué tamaño es tu greca?';
      botonesOpcion($('#tamanos'), GRECAS.map(g => ({ v: g.tazas, html: `${g.tazas} ${g.tazas === 1 ? 'taza' : 'tazas'}` })), calc.greca, v => { calc.greca = +v; pintarCalculadora(); });
    } else if (m.taza === 'espresso') {
      $('label[for="tazas"]').innerHTML = '¿Sencillo o doble?';
      botonesOpcion($('#tamanos'), [{ v: 'sencillo', html: 'Sencillo' }, { v: 'doble', html: 'Doble' }], calc.shot, v => { calc.shot = v; pintarCalculadora(); });
    } else {
      const lista = (m.taza === 'jarra' ? [{ id: 'jarra', nombre: 'Rayitas de la jarra', ml: ML_TAZA_JARRA }] : []).concat(TAZAS);
      const t = lista.find(x => x.id === calc.tamano) || lista[0];
      const palabra = m.id === 'frio' ? (calc.tazas === 1 ? 'vaso' : 'vasos') : t.id === 'jarra' ? (calc.tazas === 1 ? 'rayita' : 'rayitas') : (calc.tazas === 1 ? t.nombre.toLowerCase() : t.nombre.toLowerCase().replace('mug grande', 'mugs grandes').replace(/^(pocillo|taza)$/, '$1s'));
      $('label[for="tazas"]').innerHTML = `¿Cuántas? <span>${calc.tazas} ${esc(palabra)} de ${t.ml} ml</span>`;
      botonesOpcion($('#tamanos'), lista.map(x => ({ v: x.id, html: `${esc(x.nombre)} <small>${x.ml} ml</small>` })), t.id, v => { calc.tamano = v; pintarCalculadora(); });
    }
    filaT.hidden = false;
    $('#fila-intensidad').hidden = especial;
    lleno($('#tazas'));
  }

  function pintarPro(m) {
    const esp = m.id === 'espresso';
    const dosis = redondo(calc.pAgua / calc.pRatio, 1);
    const enfocado = document.activeElement;
    if (enfocado !== $('#p-agua')) $('#p-agua').value = redondo(calc.pAgua, 1);
    if (enfocado !== $('#p-ratio')) $('#p-ratio').value = redondo(calc.pRatio, 2);
    if (enfocado !== $('#p-dosis')) $('#p-dosis').value = dosis;
    $('#p-agua').closest('label').firstElementChild.textContent = esp ? 'Salida en taza' : 'Agua total';
    const rr = $('#p-ratio-r'); rr.min = esp ? 1 : 6; rr.max = esp ? 3.5 : 18; rr.step = esp ? .05 : .1; rr.value = calc.pRatio; lleno(rr);
    $('#r-cafe').textContent = coma(dosis) + ' g'; $('#r-cafe-u').textContent = 'de café (dosis)';
    $('#r-cucharadas').textContent = `≈ ${medio(dosis / CUCHARA.grande)} cdas. grandes`;
    $('#r-agua').textContent = coma(redondo(calc.pAgua, 1)) + ' g'; $('#r-agua-u').textContent = esp ? 'en la taza' : 'de agua';
    $('#r-temp').textContent = m.pro.temp;
    const enTaza = esp ? null : m.id === 'frio' ? Math.round(calc.pAgua - dosis * 2) : Math.round(calc.pAgua - dosis * (m.id === 'prensa' || m.id === 'aeropress' ? 1.6 : 2));
    const filas = [['Molienda', m.pro.micras], ['Tiempo', m.pro.tiempo], ['Ratio', '1:' + coma(redondo(calc.pRatio, 2))]];
    if (enTaza != null) filas.push([m.id === 'frio' ? 'Concentrado' : 'En la taza', `≈ ${enTaza} g`]);
    if (m.id === 'frio') filas.push(['Para servir', `≈ ${enTaza * 2} g rebajado 1:1`]);
    if (esp) filas.push(['Flujo ideal', `${coma(redondo(calc.pAgua / 30, 1))} a ${coma(redondo(calc.pAgua / 25, 1))} g/s`]);
    $('#r-ficha').innerHTML = filas.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('');
    $('#r-ficha').hidden = false;
    const v = $('#r-vertidos');
    if (m.pro.vertidos) {
      const plan = m.pro.vertidos === 'v60'
        ? [['0:00', Math.round(dosis * 2.5 / 5) * 5, 'Pre-infusión: moja todo y remueve'], ['0:45', Math.round(calc.pAgua * .6), 'Vierte en espiral, del centro hacia afuera'], ['1:15', Math.round(calc.pAgua), 'Vierte suave por el centro'], ['2:45–3:15', null, 'Termina de bajar']]
        : [['0:00', Math.round(dosis * 3 / 5) * 5, 'Pre-infusión 45 s'], ['0:45', Math.round(calc.pAgua * .5), 'Primer vertido'], ['1:30', Math.round(calc.pAgua * .75), 'Segundo vertido'], ['2:15', Math.round(calc.pAgua), 'Último vertido'], ['3:45–4:30', null, 'Termina de bajar']];
      v.innerHTML = '<p class="etiqueta">Plan de vertidos</p>' + plan.map(([t, g, d]) => `<div><time>${t}</time><b>${g == null ? '' : 'hasta ' + g + ' g'}</b><span>${esc(d)}</span></div>`).join('');
      v.hidden = false;
    } else { v.hidden = true; v.innerHTML = ''; }
    $('#r-nota').hidden = true;
    const pasos = $('#r-pasos'); pasos.innerHTML = '';
    m.pro.notas.forEach(t => pasos.append(el('li', {}, esc(t))));
  }

  function pintarCalculadora() {
    const m = metodoActual(), pro = calc.modo === 'pro';
    document.querySelectorAll('.solo-casa').forEach(n => { n.hidden = pro; });
    document.querySelectorAll('.solo-pro').forEach(n => { n.hidden = !pro; });
    document.querySelectorAll('.modo button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modo === calc.modo)));
    $('#calc-nombre').textContent = m.nombre; $('#calc-frase').textContent = m.frase;
    $('#calc-ilus').alt = m.nombre;
    if (pro) pintarPro(m); else pintarCasa(m);
    ['#intensidad', '#medida'].forEach(s => document.querySelectorAll(s + ' button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === (s === '#intensidad' ? calc.intensidad : calc.medida)))));
    $('#r-calibrar').hidden = m.id !== 'espresso';
    document.querySelectorAll('#metodos button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === calc.metodo)));
  }

  function armarCalculadora() {
    METODOS.forEach(m => $('#metodos').append(el('button', { type: 'button', 'data-id': m.id, on: { click: () => elegirMetodo(m.id) } }, `<img src="${esc(m.ilus)}" alt="" loading="lazy"><span>${esc(m.corto)}</span>`)));
    document.querySelectorAll('.modo button').forEach(b => b.addEventListener('click', () => { calc.modo = b.dataset.modo; try { localStorage.setItem(CLAVE_MODO, calc.modo); } catch (e) {} pintarCalculadora(); pintarCalibrador(); }));
    $('#tazas').addEventListener('input', e => { calc.tazas = +e.target.value; pintarCalculadora(); });
    document.querySelectorAll('#intensidad button').forEach(b => b.addEventListener('click', () => { calc.intensidad = b.dataset.v; pintarCalculadora(); }));
    document.querySelectorAll('#medida button').forEach(b => b.addEventListener('click', () => { calc.medida = b.dataset.v; pintarCalculadora(); }));
    const num = s => { const v = parseFloat(String($(s).value).replace(',', '.')); return isFinite(v) && v > 0 ? v : null; };
    $('#p-agua').addEventListener('input', () => { const v = num('#p-agua'); if (v) { calc.pAgua = v; pintarCalculadora(); } });
    $('#p-ratio').addEventListener('input', () => { const v = num('#p-ratio'); if (v) { calc.pRatio = v; pintarCalculadora(); } });
    $('#p-dosis').addEventListener('input', () => { const v = num('#p-dosis'); if (v) { calc.pAgua = v * calc.pRatio; pintarCalculadora(); } });
    $('#p-ratio-r').addEventListener('input', e => { calc.pRatio = +e.target.value; pintarCalculadora(); });
    $('#r-comprar').addEventListener('click', () => { location.hash = '#cafe'; });
    $('#r-calibrar').addEventListener('click', e => { e.preventDefault(); $('#calibrador').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    elegirMetodo('goteo');
    armarCalibrador();
  }

  /* ---------- App instalable (PWA) ---------- */
  const CLAVE_INSTALAR = 'espiral-instalar-cerrado';
  let avisoInstalar = null;
  const enApp = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function cerradoHace() { try { const t = +localStorage.getItem(CLAVE_INSTALAR); return t ? (Date.now() - t) / 864e5 : Infinity; } catch (e) { return Infinity; } }
  function pintarInstalar() {
    const ocultar = enApp() || cerradoHace() < 14;
    document.querySelectorAll('.lugar-instalar').forEach(l => {
      if (ocultar) { l.innerHTML = ''; return; }
      if (!l.firstElementChild) {
        l.append($('#plantilla-instalar').content.cloneNode(true));
        const caja = l.firstElementChild, ayuda = $('.instalar-ayuda', caja);
        $('.instalar-btn', caja).addEventListener('click', async () => {
          if (avisoInstalar) {
            avisoInstalar.prompt();
            try { const r = await avisoInstalar.userChoice; if (r && r.outcome === 'accepted') { avisoInstalar = null; pintarInstalar(); } } catch (e) {}
            return;
          }
          ayuda.textContent = esIOS
            ? 'En Safari, toca el botón Compartir (el cuadrito con la flecha hacia arriba) y luego "Agregar a inicio".'
            : 'Abre el menú del navegador (los tres puntos) y toca "Instalar app" o "Agregar a la pantalla principal". En el computador, busca el ícono de instalar en la barra de la dirección.';
          ayuda.hidden = !ayuda.hidden;
        });
        $('.instalar-cerrar', caja).addEventListener('click', () => { try { localStorage.setItem(CLAVE_INSTALAR, String(Date.now())); } catch (e) {} pintarInstalar(); });
      }
    });
  }
  function armarInstalar() {
    if (enApp()) document.body.classList.add('en-app');
    window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); avisoInstalar = e; pintarInstalar(); });
    window.addEventListener('appinstalled', () => { avisoInstalar = null; pintarInstalar(); });
    pintarInstalar();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
    // Acceso directo "Calibrar espresso"
    if (new URLSearchParams(location.search).get('ir') === 'calibrador') {
      elegirMetodo('espresso');
      setTimeout(() => { const c = $('#calibrador'); if (c) c.scrollIntoView({ block: 'start' }); }, 450);
    }
  }

  /* ---------- Calibrador de espresso ---------- */
  const cal = { sabor: 'nose' };
  function armarCalibrador() {
    document.querySelectorAll('#c-sabor button').forEach(b => b.addEventListener('click', () => { cal.sabor = b.dataset.v; pintarCalibrador(); }));
    ['#c-dosis', '#c-salida', '#c-tiempo', '#c-chorros'].forEach(s => $(s).addEventListener('input', pintarCalibrador));
    pintarCalibrador();
  }
  function medidor(titulo, valor, min, max, a, b, txt, extremos) {
    const pos = v => Math.max(0, Math.min(100, (v - min) / (max - min) * 100));
    return `<div class="medidor"><div class="m-cabeza"><span>${titulo}</span><b>${txt}</b></div>
      <div class="m-barra"><i style="left:${pos(a)}%;width:${pos(b) - pos(a)}%"></i><em style="left:${pos(valor)}%"></em></div>
      <div class="extremos"><span>${extremos[0]}</span><span>${extremos[1]}</span><span>${extremos[2]}</span></div></div>`;
  }
  function pintarCalibrador() {
    const pro = calc.modo === 'pro';
    const leer = s => { const v = parseFloat(String($(s).value).replace(',', '.')); return isFinite(v) && v > 0 ? v : null; };
    const d = leer('#c-dosis'), s = leer('#c-salida'), t = leer('#c-tiempo'), chorros = $('#c-chorros').checked;
    document.querySelectorAll('#c-sabor button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === cal.sabor)));
    const caja = $('#c-resultado');
    if (!d || !s || !t) { $('#c-medidores').innerHTML = ''; caja.innerHTML = '<p>Escribe los tres números para ver qué ajustar.</p>'; return; }
    const r = s / d, flujo = s / t;
    const T0 = 25, T1 = 32, R0 = 1.8, R1 = 2.5;
    $('#c-medidores').innerHTML =
      medidor('Tiempo', t, 10, 50, T0, T1, `${Math.round(t)} s`, ['Muy rápido', 'Ideal 25–32 s', 'Muy lento']) +
      medidor(pro ? 'Ratio' : 'Cuánto salió', r, 1, 3.5, R0, R1, pro ? `1:${coma(redondo(r, 2))} · ${coma(redondo(flujo, 1))} g/s` : `${coma(redondo(r, 1))} veces el café`, pro ? ['Ristretto', 'Normale 1:1,8–1:2,5', 'Lungo'] : ['Muy poquito', 'Bien', 'Demasiado']);
    const rapido = t < T0, lento = t > T1, corto = r < R0, largo = r > R1, ok = !rapido && !lento && !corto && !largo;
    let dir;
    if (cal.sabor === 'agrio') dir = -1; else if (cal.sabor === 'amargo') dir = 1; else if (cal.sabor === 'aguado') dir = 'aguado'; else if (cal.sabor === 'bien') dir = 0;
    else dir = rapido ? -1 : lento ? 1 : corto ? -1 : largo ? 1 : 0;
    const acc = []; let titulo, sub, nuevaD = d, nuevaS = s;
    const g = v => coma(redondo(v, 1)) + ' g';
    if (chorros) acc.push(['Primero arregla la pastilla', pro ? 'Hay canalización: distribuye (WDT), nivela y apisona recto. Revisa que la canasta esté seca y que la dosis llene bien la canasta.' : 'Rompe los grumos del café con un palillo, empareja y aprieta recto, con la misma fuerza. Seca bien el portafiltro antes de echar el café.']);
    if (dir === -1) {
      titulo = pro ? 'Subextraído' : 'Le falta: no sacó todo el sabor'; sub = pro ? 'Falta extracción: busca más contacto o más agua.' : 'El agua pasó muy rápido o salió muy poquito.';
      if (rapido) acc.push(['Muele más fino', pro ? `Cierra 1 o 2 pasos el molino. Objetivo: ${T0 + 2} a 30 s con la misma salida.` : 'Mueve el molino 1 o 2 puntos hacia lo fino. Así el agua pasa más despacio.']);
      else if (corto) { nuevaS = d * Math.max(R0, r + .3); acc.push(['Deja salir más café', pro ? `Alarga la salida a ${g(nuevaS)} (1:${coma(redondo(nuevaS / d, 1))}).` : `Para la máquina cuando en la taza haya ${g(nuevaS)}.`]); }
      else { nuevaS = Math.min(d * R1, s + 3); acc.push(['Muele un poco más fino', pro ? `O alarga a ${g(nuevaS)}. Cambia una sola cosa.` : 'Un punto más fino en el molino.']); }
      if (pro) acc.push(['Si sigue agrio', 'Sube la temperatura 1 a 2 °C o prueba un tueste más oscuro para espresso.']);
    } else if (dir === 1) {
      titulo = pro ? 'Sobreextraído' : 'Se pasó: sacó sabores feos'; sub = pro ? 'Sobra extracción: menos contacto o menos agua.' : 'El agua tardó mucho o salió demasiado.';
      if (lento) acc.push(['Muele más grueso', pro ? `Abre 1 o 2 pasos. Objetivo: 27 a ${T1 - 2} s.` : 'Mueve el molino 1 o 2 puntos hacia lo grueso. Así el agua pasa más rápido.']);
      else if (largo) { nuevaS = d * Math.min(R1, r - .3); acc.push(['Corta antes', pro ? `Para en ${g(nuevaS)} (1:${coma(redondo(nuevaS / d, 1))}).` : `Para la máquina cuando en la taza haya ${g(nuevaS)}.`]); }
      else { nuevaS = Math.max(d * R0, s - 3); acc.push(['Muele un poco más grueso', pro ? `O corta en ${g(nuevaS)}. Cambia una sola cosa.` : 'Un punto más grueso en el molino.']); }
      if (pro) acc.push(['Si sigue amargo', 'Baja la temperatura 1 a 2 °C y revisa que la máquina y la canasta estén limpias.']);
    } else if (dir === 'aguado') {
      titulo = pro ? 'Falta concentración' : 'Le falta cuerpo'; sub = pro ? 'Poca fuerza en taza: sube dosis o baja el ratio.' : 'Necesita más café o menos agua.';
      if (largo) { nuevaS = d * 2; acc.push(['Corta antes', `Para en ${g(nuevaS)}${pro ? ' (1:2)' : ''}.`]); }
      else { nuevaD = d + 1; nuevaS = nuevaD * r; acc.push(['Echa 1 g más de café', pro ? `Dosis ${g(nuevaD)} → ${g(nuevaS)}, mismo ratio. Revisa que quepa en la canasta.` : `Pon ${g(nuevaD)} en el portafiltro y saca ${g(nuevaS)}.`]); }
      if (rapido) acc.push(['Y muele más fino', 'Salió rápido: un punto más fino ayuda a darle cuerpo.']);
    } else {
      if (ok || cal.sabor === 'bien') { titulo = ok ? '¡Calibrado!' : 'Si te gusta, así queda'; sub = ok ? 'Tiempo y cantidad están en el rango.' : 'Los números están fuera del rango, pero manda tu gusto.'; }
      else { titulo = 'Pruébalo'; sub = 'Los números están cerca.'; }
      if (cal.sabor === 'nose') acc.push(['Ahora pruébalo', 'Si sabe agrio, muele más fino. Si sabe amargo, más grueso.']);
      acc.push(['Anota la receta', `${g(d)} → ${g(s)} en ${Math.round(t)} s. Úsala de punto de partida con este café.`]);
    }
    const siguiente = (dir === 0) ? '' : `<p class="siguiente"><span>Siguiente intento</span><b>${g(nuevaD)} → ${g(nuevaS)} en 27 a 30 s</b></p>`;
    caja.innerHTML = `<h3>${esc(titulo)}</h3><p class="sub">${esc(sub)}</p><ol>${acc.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>${siguiente}<p class="una-cosa">Cambia una sola cosa a la vez, haz otro espresso y vuelve a poner los datos.</p>`;
    document.querySelectorAll('.calibrador .solo-casa').forEach(n => { n.hidden = pro; });
    document.querySelectorAll('.calibrador .solo-pro').forEach(n => { n.hidden = !pro; });
  }

  /* ---------- Inicio ---------- */
  function armar() {
    CAFES.forEach(c => {
      $('#lista-cafes').append(tarjetaCafe(c));
    });
    ACCESORIOS.forEach(a => $('#lista-accesorios').append(tarjetaAccesorio(a)));
    armarBlog();
    const ban = $('#banner-animal'); ban.style.position = 'relative';
    vistaPrenda(ban, Object.assign({ id: 'banp' }, vistaDe({ corte: 'hombre', color: 'camel', animal: 'tigrillo' })));
    $('#pie-instagram').href = 'https://instagram.com/' + TIENDA.instagram;
    $('#pie-whatsapp').href = 'https://wa.me/' + TIENDA.whatsapp;

    armarPersonalizador();
    armarGaleria();
    armarBanners();
    armarBarra(); armarCreditos();
    profundidad();
    armarPerfil();
    armarCalculadora();
    pintarEspirales();
    llenarFormulario();
    pintarContador();
    $('#abrir-carrito').addEventListener('click', abrirHoja);
    $('#cerrar-hoja').addEventListener('click', cerrarHoja);
    $('#velo').addEventListener('click', cerrarHoja);
    $('#formulario').addEventListener('submit', enviar);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarHoja(); });
    window.addEventListener('hashchange', () => { if (document.startViewTransition && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) { try { const t = document.startViewTransition(ir); t.ready.catch(() => {}); t.finished.catch(() => {}); } catch (e) { ir(); } } else ir(); });
    ir();
    armarInstalar();
  }

  // Para pruebas automáticas
  window.__espiral = { mensajePedido, get pedido() { return pedido; } };
  armar();
})();

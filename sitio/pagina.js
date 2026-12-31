{
  const $ = id => document.getElementById(id);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const FUENTES = [['CRM','M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3-7 8-7s8 3 8 7'],['Tienda en línea','M2 3h3l3 12h10l3-9H6M9 20h.01M17 20h.01'],['ERP','M4 21V4h9v17M13 9h7v12M2 21h20M7 8h3M7 12h3M7 16h3M16 13h1M16 17h1'],['Call center','M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C11 21 3 13 3 5c0-1 1-2 2-2'],['Bases de datos','M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0'],['Excel','M5 2h9l5 5v15H5zM14 2v5h5M8 12h8M8 17h8M12 12v5'],['Formularios','M5 4h14v18H5zM9 2h6v4H9zM9 11h6M9 16h6'],['Mapas','M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4']];

  // Menús: se abren con un clic; en el celular, dentro del panel
  const abre = $('abre'), menu = $('menu'), grupos = [...menu.querySelectorAll('.grupo > button')];
  const grupo = b => grupos.forEach(o => o.setAttribute('aria-expanded', o === b && o.getAttribute('aria-expanded') !== 'true'));
  const ver = si => { menu.classList.toggle('ver', si); abre.setAttribute('aria-expanded', si); if (!si) grupo(null); };
  grupos.forEach(b => b.addEventListener('click', () => grupo(b)));
  abre.addEventListener('click', () => ver(abre.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) ver(false); });
  document.addEventListener('click', e => { if (!e.target.closest('#barra')) ver(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const o = grupos.find(b => b.getAttribute('aria-expanded') === 'true'); ver(false); if (o) (o.offsetParent ? o : abre).focus(); } });

  // Soluciones: [id, nombre, promesa, texto, puntos]
  const SOL = [
    ["conecta", "Conecta", "Toda tu empresa en un solo lugar.", "Tu CRM, tu ERP, tu tienda, tus bases de datos, tus formularios y los Excel de siempre llegan cada día a tu propia cuenta de Snowflake.", ["Una fuente nueva se suma con tres fichas cortas", "Tu gente sigue trabajando igual", "Todas las áreas leen la misma cifra"]],
    ["control", "Control", "El error se queda en la puerta.", "Cada archivo se revisa antes de entrar. Si algo viene mal, el sistema lo detiene y te dice qué línea corregir.", ["Con tus reglas: importes, fechas y duplicados", "La corrige quien conoce los datos", "Una página te dice si hoy puedes usar tus cifras"]],
    ["grupo", "Grupo", "Cada país a su manera. Una cifra para todo el grupo.", "Describimos tu negocio una vez y llevamos esa descripción a cada sucursal, empresa o país. La diseñamos con tu equipo, y el siguiente se suma con sus propias fichas.", ["Venta, margen e inventario significan lo mismo en todas partes", "Cada quien ve lo suyo y la dirección ve el conjunto", "Preparada para abrir, comprar y crecer"]],
    ["migra", "Migra", "Tu historia viene contigo.", "Pasamos tu base de datos a Snowflake con sus tablas, sus años de historia y sus cálculos, mientras tu sistema de hoy sigue encendido.", ["Desde SQL Server, PostgreSQL, MySQL y otras", "Los totales se comparan hasta que coinciden", "El cambio ocurre el día que tú lo apruebas"]],
    ["evidencia", "Evidencia", "La respuesta para el auditor ya está escrita.", "Qué entró, qué se detuvo, qué cambió, cuándo y quién dijo que sí. Queda registrado mientras tu equipo trabaja.", ["Cada cambio lleva autor y aprobación", "Cada informe muestra de qué tablas sale", "Los datos de una persona se borran con una orden"]],
    ["agentes", "Agentes", "Inteligencia artificial que espera tu sí.", "El Reparador propone cómo corregir una carga. El Analista te cuenta qué cambió. El Guardián de costos encuentra gasto que no aporta.", ["Una persona aprueba cada propuesta", "Tú eliges el modelo y el tope de gasto", "Son planes extra: sumas los que quieras, cada uno con su costo"]]
  ];
  const fila = (a, b, c) => `<li><span>${a}</span><b>${b}</b>${c ? `<i>${c}</i>` : ''}</li>`;
  const MUESTRA = {
    conecta: `<div class="fichas"><p><small>Ficha 1</small><b>Origen</b><span>tienda_en_linea</span></p><p><small>Ficha 2</small><b>Tabla</b><span>pedidos</span></p><p><small>Ficha 3</small><b>Reglas</b><span>importe mayor que 0</span></p></div><p class="dice">La fuente nueva carga cada día junto a las demás.</p>`,
    control: `<div class="lienzo" id="prueba"><canvas id="flujo" role="img" aria-label="Datos de ocho fuentes que pasan por un control y llegan a la cuenta de Snowflake y a los informes"></canvas><p class="estado" id="estado" role="status">Todo en orden: los datos pasan el control y llegan a tus informes.</p><button class="boton" id="malo" type="button">Enviar un dato malo</button></div>`,
    grupo: `<ul class="tabla">${fila('Honduras', '512.300')}${fila('Guatemala', '431.180')}${fila('El Salvador', '293.000')}</ul><p class="suma"><span>Todo el grupo</span><b>1.236.480</b></p>`,
    migra: `<ul class="tabla tres-c"><li class="cab"><span>Tabla</span><b>Hoy</b><b>Snowflake</b></li><li><span>Clientes</span><b>18.204</b><b>18.204</b></li><li><span>Pedidos</span><b>402.917</b><b>402.917</b></li><li><span>Facturas</span><b>397.550</b><b>397.550</b></li></ul><p class="dice">Los totales coinciden. El cambio espera tu aprobación.</p>`,
    evidencia: `<ol class="hitos"><li><b>06:02</b><span>Entró ventas.xlsx completo</span></li><li class="mal"><b>06:04</b><span>Se detuvo pedidos.csv: importe negativo en la línea 6</span></li><li><b>07:15</b><span>Bodega corrigió la línea 6</span></li><li><b>07:18</b><span>Contabilidad aprobó la carga</span></li></ol>`,
    agentes: `<div class="agente" id="agente"><p class="globo">Encontré un importe negativo en la línea 6 de pedidos.csv. Propongo cambiar −249,98 por 249,98.<small>El Reparador</small></p><div class="acciones"><button class="boton" type="button">Aprobar</button><button class="boton linea" type="button">Rechazar</button></div><p class="dice" role="status">Nada cambia hasta que respondas.</p></div>`
  };
  $('pestanas').innerHTML = SOL.map(([id, n, p]) => `<button type="button" role="tab" id="t-${id}" aria-controls="${id}"><b>${n}</b><span>${p}</span></button>`).join('');
  $('paneles').innerHTML = SOL.map(([id, n, p, t, l]) => `<article id="${id}" role="tabpanel" aria-labelledby="t-${id}" tabindex="0"><div class="dicho"><h3>Certera ${n}</h3><p>${t}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul><a class="ir" href="#contacto" data-prod="${n}">Preguntar por ${n}</a></div><div class="muestra">${MUESTRA[id]}</div></article>`).join('');
  const tabs = [...$('pestanas').children];
  const capa = i => tabs.forEach((o, k) => { o.setAttribute('aria-selected', k === i); o.tabIndex = k === i ? 0 : -1; $(SOL[k][0]).hidden = k !== i; });
  const alFrente = i => { const o = tabs[i], c = $('pestanas'); c.scrollTo({ left: o.offsetLeft - 20, behavior: quieto ? 'auto' : 'smooth' }); };
  tabs.forEach((o, i) => o.addEventListener('click', () => { capa(i); alFrente(i); }));
  $('pestanas').addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (tabs.indexOf(document.activeElement) + d + tabs.length) % tabs.length; capa(i); alFrente(i); tabs[i].focus({ preventScroll: true }); });
  const inicial = Math.max(0, SOL.findIndex(s => '#' + s[0] === location.hash));
  capa(inicial);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'), i = a ? SOL.findIndex(s => '#' + s[0] === a.getAttribute('href')) : -1; if (i < 0) return; e.preventDefault(); capa(i); alFrente(i); history.replaceState(null, '', '#' + SOL[i][0]); document.querySelector('.capas').scrollIntoView(); tabs[i].focus({ preventScroll: true }); });
  { const a = $('agente'), r = a.querySelector('[role=status]'); a.querySelectorAll('button').forEach((o, i) => o.addEventListener('click', () => { r.textContent = i ? 'Rechazado. El archivo sigue detenido y nadie tocó tus datos.' : 'Aprobado. La línea 6 entró una sola vez y quedó registrado quién dijo que sí.'; })); }

  // Productos: [forma, nombre, pregunta, texto, puntos]
  const PRO = [
    ["insignia", "Negocio", "¿Cuánto gané ayer?", "Vendes y facturas. A las 7:00 tu celular te dice cuánto vendiste, cuánto te quedó y qué hacer hoy. Para tiendas, pulperías, talleres y comedores.", ["Caja, inventario y facturas en un solo lugar, con Odoo", "Te dice qué comprar, a quién cobrar y qué factura revisar", "Tu empleado ve qué comprar. Tus ganancias, solo tú"]],
    ["ancho", "Pregunta", "¿Cómo vamos hoy?", "Escribes por WhatsApp, en español o en inglés, y recibes la cifra con su fuente. Si el dato no alcanza para responder, te lo dice.", []],
    ["alto", "Cobros", "¿Por qué no nos han pagado?", "Cada factura atrasada tiene un motivo. Certera lo encuentra al cruzar tus facturas, tus entregas y tu banco, prepara la solución, se la pasa a quien la resuelve y comprueba que el dinero llegó.", []],
    ["alto", "Obra", "¿Cuánto nos va a costar de verdad?", "Cualquier IA puede leer una licitación. Certera la compara con las obras que tú ya terminaste: qué costó más de lo previsto, con quién ganas y quién te cumple. Cada obra que cierras mejora la siguiente oferta.", []],
    ["ancho", "Clientes", "¿Qué cliente está por irse?", "Casi nunca avisan: piden menos, dejan un producto, tardan más en volver. Certera compara cada compra con la costumbre de ese cliente y te dice a quién llamar hoy y por qué. Con las ventas que ya tienes registradas.", []],
    ["ancho", "Voz", "¿Por qué llaman tus clientes?", "Escucha todas las conversaciones de tu call center y te muestra lo que se repite, lo que molesta y la venta que se escapó. Siempre con los avisos y permisos que pide la ley.", []]
  ];
  const ISO = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M85.32 26.18A42.6 42.6 0 1 0 85.32 73.82L71.06 64.2A25.4 25.4 0 1 1 71.06 35.8Z"/><circle class="punto" cx="84" cy="50" r="11.2"/></svg>';
  $('estante').innerHTML = PRO.map(([, n, q, t, l]) => `<article class="pro" id="p-${n.toLowerCase()}"><div class="texto"><p class="marca">${ISO}Certera ${n}</p><h3>${q}</h3><p>${t}</p>${l.length ? `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<a class="ir" href="#contacto" data-prod="${n}" aria-label="Quiero verlo: Certera ${n}">Quiero verlo</a></div><div class="app" data-app="${n}"><div class="vista" aria-live="polite"></div><div class="botones" role="group" aria-label="Ejemplos de Certera ${n}"></div></div></article>`).join('');

  // Menús y pie: salen de las mismas listas
  const LISTAS = { pro: PRO.map(p => ['p-' + p[1].toLowerCase(), p[1], p[2]]), sol: SOL.map(s => [s[0], s[1], s[2]]) };
  document.querySelectorAll('[data-lista]').forEach(u => { u.innerHTML = LISTAS[u.dataset.lista].map(([id, n, d]) => `<li><a href="#${id}"><b>${n}</b><span>${d}</span></a></li>`).join(''); });
  document.querySelectorAll('[data-pie]').forEach(u => { u.innerHTML = LISTAS[u.dataset.pie].map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join(''); });

  // Demostraciones: cada botón muestra un ejemplo distinto
  const linea = (g, s, d) => `<p class="g">${g}</p><p>${s}</p>${d ? `<small>${d}</small>` : ''}`;
  const tramos = (v, i) => `<div class="tramos" aria-hidden="true">${v.map((x, k) => `<i class="${k === i ? 'on' : ''}" style="flex:${x}"></i>`).join('')}</div>`;
  const par = (a, b, sube) => `<div class="par"><small>Previsto: ${a} mil USD</small><div style="width:${a / 1.6}%"></div><small>Costo real: ${b} mil USD</small><div class="${sube ? 'r' : 'a'}" style="width:${b / 1.6}%"></div></div>`;
  const ritmo = (v, n) => `<div class="ritmo" aria-hidden="true">${v.map((x, k) => `<i class="${k >= v.length - n ? 'b' : ''}" style="height:${x}%"></i>`).join('')}</div>`;
  const onda = (de, a) => `<div class="onda" aria-hidden="true">${Array.from({ length: 44 }, (_, k) => `<i class="${k >= de && k < a ? 'on' : ''}" style="height:${18 + 76 * Math.abs(Math.sin(k * 1.7) * Math.cos(k * .43))}%"></i>`).join('')}</div>`;
  const chat = (p, r, f) => `<p class="globo yo">${p}</p><p class="globo">${r}<small>${f}</small></p>`;
  const DEMO = {
    Negocio: [['Ayer', linea('L&nbsp;8.450', 'Vendiste ayer. Te quedaron <b>L&nbsp;2.130</b> de ganancia.', 'Resumen de las 7:00')], ['Qué comprar', linea('Café molido', 'Quedan 12 bolsas. A este ritmo se acaban el jueves.', 'Pide 40 hoy')], ['A quién cobrar', linea('L&nbsp;1.200', 'Te debe La Esquina desde hace 18 días.', 'Es la cuenta más atrasada')]],
    Pregunta: [['¿Cuánto vendimos?', chat('¿Cuánto vendimos ayer?', 'Ayer vendiste 33.354 USD.', 'Fuente: pedidos, carga completa')], ['¿Qué tienda va mejor?', chat('¿Qué tienda va mejor este mes?', 'La tienda Norte, con 88.200 USD.', 'Fuente: ventas por tienda, hasta ayer')], ['¿Y las devoluciones?', chat('¿Cuántas devoluciones hubo hoy?', 'Todavía no puedo responder: el archivo de hoy no ha llegado.', 'Último dato: ayer')]],
    Cobros: [['Falta la entrega', '<p class="g">18.400 USD</p>' + tramos([18.4, 11.2, 7.6], 0) + '<p>El cliente no paga porque falta la firma de entrega. Se la pedimos a bodega.</p>'], ['Error en la factura', '<p class="g">11.200 USD</p>' + tramos([18.4, 11.2, 7.6], 1) + '<p>El número de orden no coincide. La corrección está lista para que la apruebes.</p>'], ['Ya pagó', '<p class="g">7.600 USD</p>' + tramos([18.4, 11.2, 7.6], 2) + '<p>El pago está en el banco, sin factura asignada. Lo unimos y se cierra el caso.</p>']],
    Obra: [['Concreto', par('120', '148', true) + '<p>En tus tres últimas obras costó más de lo previsto.</p>'], ['Acero', par('90', '92', true) + '<p>Casi siempre aciertas. Puedes mantener el cálculo.</p>'], ['Mano de obra', par('75', '68', false) + '<p>Costó menos con la misma cuadrilla.</p>']],
    Clientes: [['Café del Valle', ritmo([82, 78, 85, 80, 60, 38, 20], 3) + '<p>Compraba cada semana y lleva tres pedidos cada vez más pequeños. Llámale hoy.</p>'], ['Tienda Sol', ritmo([50, 54, 49, 56, 60, 66, 72], 0) + '<p>Va en aumento. No necesita una llamada.</p>'], ['Súper del Lago', ritmo([70, 72, 68, 71, 69, 73, 34], 1) + '<p>Dejó de pedir un producto. Vale la pena preguntarle por qué.</p>']],
    Voz: [['Lo que se repite', onda(4, 14) + '<p>«Quiero saber dónde está mi pedido».</p><small>El motivo más frecuente de la semana</small>'], ['Lo que molesta', onda(17, 27) + '<p>«Es la tercera vez que llamo por lo mismo».</p><small>El cliente tuvo que repetir su caso</small>'], ['La venta perdida', onda(31, 41) + '<p>«¿Y no lo tienen en otra talla?»</p><small>Nadie le ofreció una alternativa</small>']]
  };
  document.querySelectorAll('[data-app]').forEach(a => {
    const d = DEMO[a.dataset.app], vista = a.querySelector('.vista'), bs = a.querySelector('.botones');
    bs.innerHTML = d.map(([n]) => `<button type="button">${n}</button>`).join('');
    const poner = i => { vista.innerHTML = d[i][1]; [...bs.children].forEach((o, k) => o.setAttribute('aria-pressed', k === i)); };
    [...bs.children].forEach((o, i) => o.addEventListener('click', () => poner(i)));
    poner(0);
  });

  // Industrias
  const RUBROS = [['Comercio', '¿Qué producto se va a acabar esta semana?'], ['Distribución', '¿Qué cliente está pidiendo menos que antes?'], ['Restaurantes', '¿Qué plato vende mucho y deja poco?'], ['Construcción', '¿Qué obra está costando más de lo previsto?'], ['Salud', '¿Cuánto espera un paciente para su cita?'], ['Finanzas', '¿Coincide el cierre con lo que dice el banco?'], ['Call center', '¿Por qué llaman dos veces por lo mismo?']];
  $('casos').innerHTML = RUBROS.map(([n, q], i) => `<li><button type="button" data-caso="${i}"><small>${n}</small><b>${q}</b><span>Usar esta pregunta</span></button></li>`).join('') + '<li class="otro"><button type="button" data-caso="-1"><small>Otra industria</small><b>¿Tu pregunta es otra? Cuéntanosla</b><span>Escribir la mía</span></button></li>';

  // Contacto: el mensaje se escribe con lo que el visitante elige
  const elegido = { f1: new Set(), f2: new Set() };
  const OPC = { f1: [...SOL.map(s => s[1]), ...PRO.map(p => p[1])], f2: ['Excel', 'CRM', 'ERP', 'Tienda en línea', 'Base de datos', 'Formularios', 'No lo sé todavía'] };
  const y = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l.at(-1);
  const correo = () => { $('correo').href = 'mailto:joaquin.statmolina@gmail.com?subject=' + encodeURIComponent('Quiero conocer Certera') + '&body=' + encodeURIComponent($('txt').value); };
  let caso = '', plan = '';
  const escribir = () => {
    const a = [...elegido.f1], b = [...elegido.f2], duda = b.includes('No lo sé todavía'), sitios = b.filter(z => z !== 'No lo sé todavía');
    $('txt').value = 'Hola, Joaquín. Vi el sitio de Certera' + (a.length ? ' y me interesa ' + y(a.map(z => 'Certera ' + z)) : plan ? '' : ' y quiero saber por dónde empezar') + '.' + (sitios.length ? ' Hoy la información está en ' + y(sitios) + '.' : duda ? ' Todavía no sé bien dónde está toda la información.' : '') + (plan ? ' ' + plan : '') + (caso ? ' Mi pregunta es: ' + caso : '') + ' ¿Tienes media hora esta semana?';
    correo();
  };
  const marcar = (g, n, si) => { si ? elegido[g].add(n) : elegido[g].delete(n); [...$(g).children].find(o => o.textContent === n).setAttribute('aria-pressed', si); };
  for (const g of ['f1', 'f2']) {
    $(g).innerHTML = OPC[g].map(n => `<button type="button" aria-pressed="false">${n}</button>`).join('');
    $(g).addEventListener('click', e => { const o = e.target.closest('button'); if (o) { marcar(g, o.textContent, !elegido[g].has(o.textContent)); escribir(); } });
  }
  document.querySelectorAll('[data-prod]').forEach(o => o.addEventListener('click', () => { marcar('f1', o.dataset.prod, true); escribir(); }));
  $('casos').addEventListener('click', e => { const o = e.target.closest('button'); if (!o) return; const r = RUBROS[o.dataset.caso]; caso = r ? r[1] : ''; escribir(); $('contacto').scrollIntoView(); $('txt').focus({ preventScroll: true }); });
  $('txt').addEventListener('input', correo);
  $('copiar').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('txt').value); $('copiado').textContent = 'Mensaje copiado.'; }
    catch { $('txt').select(); $('copiado').textContent = 'Selecciona el texto y cópialo con Ctrl + C.'; }
  });
  escribir();

  // Precios: [nombre, para quién, pago único, soporte al mes, hitos, cuota, puntos, botón]
  const PLANES = [
    ['Piloto', 'Quieres comprobarlo con una fuente', 2400, 0, [['Al empezar', 1200], ['Cuando compruebas que funciona', 1200]], 0, ['1 fuente completa', '1 informe con sus tablas vigiladas', 'Control de tu fuente', 'Seguridad de base'], 'Empezar con una fuente'],
    ['Esencial', 'Quieres informes confiables cada día', 9600, 450, [['Al empezar', 3840], ['Cuando funciona en pruebas', 2880], ['Cuando el informe coincide con el origen', 2880]], 800, ['Hasta 5 fuentes completas', '20 tablas vigiladas', '3 tablas para informes', 'Control, panel y avisos', 'Seguridad de base', 'Formación de tu equipo'], 'Elegir Esencial'],
    ['Protegido', 'Manejas datos personales o te auditan', 12900, 650, [['Al empezar', 5160], ['Cuando funciona en pruebas', 3870], ['Cuando el informe coincide con el origen', 3870]], 1075, ['Hasta 5 fuentes completas', '20 tablas vigiladas', '3 tablas para informes', 'Control, panel y avisos', 'Seguridad reforzada: datos personales ocultos según el puesto, red restringida y entrada con la cuenta de tu empresa', 'Expediente para tu auditor', 'Formación de tu equipo'], 'Elegir Protegido']
  ];
  const usd = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' USD';
  let cuotas = false, conSoporte = false, base = 1;
  $('planes').innerHTML = PLANES.map(([n, q, , , , , l, b], i) => `<article class="plan"${i ? '' : ' id="piloto"'}><h3>${n}</h3><p class="quien">${q}</p><div class="costo"></div><a class="boton${i ? '' : ' borde'}" href="#contacto" data-plan="${i}">${b}</a><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('');
  const precio = i => {
    const [, , una, mes, hitos, cuota] = PLANES[i], enCuotas = cuotas && cuota;
    const grande = enCuotas ? usd(cuota + (conSoporte ? mes : 0)) : usd(una), bajo = enCuotas ? 'al mes, durante doce meses' : 'una sola vez';
    const sop = !mes ? 'Se descuenta completo de tu plan' : conSoporte ? (enCuotas ? 'Soporte incluido' : `Más ${usd(mes)} al mes de soporte`) : 'Sin soporte mensual';
    const pasos = enCuotas ? '' : `<dl>${hitos.map(([a, b]) => `<div><dt>${a}</dt><dd>${usd(b)}</dd></div>`).join('')}</dl>`;
    return `<p class="monto"><b>${grande}</b><span>${bajo}</span></p><p class="sop">${sop}</p>${pasos}`;
  };

  // Extras: [nombre, para qué, pago único, al mes, paso; sin paso es sí o no]
  const EXTRAS = [
    ['Fuentes adicionales', 'Conectar otro sistema con todas las tablas que elijas', 480, 0, 1],
    ['Tablas vigiladas adicionales', 'Llevar más datos a tus informes. A partir de 100, precio por volumen', 75, 0, 1],
    ['Agente Reparador', 'Tu equipo recibe el arreglo probado, no una alarma', 5800, 180],
    ['Agente Analista', 'Llegas a la reunión sabiendo qué preguntar', 4600, 180],
    ['Agente Guardián de costos', 'Encuentra gasto de Snowflake que no aporta', 3600, 180],
    ['Diagnóstico para traer tu base de datos', 'Ves el precio cerrado antes de decidir, y se descuenta de la migración', 1500, 0]
  ], cant = EXTRAS.map(() => 0);
  $('extras').innerHTML = EXTRAS.map(([n, d, u, m, p], i) => `<li><div><b>${n}</b><span>${d}</span><small>${usd(u)}${p ? ' cada una' : ''}${m ? ` y ${usd(m)} al mes` : ''}</small></div>${p ? `<div class="pasos"><button type="button" data-x="${i}" data-d="-1" aria-label="Quitar: ${n}">−</button><output aria-label="${n}">0</output><button type="button" data-x="${i}" data-d="1" aria-label="Agregar: ${n}">+</button></div>` : `<label class="llave"><input type="checkbox" data-x="${i}" aria-label="${n}"><i aria-hidden="true"></i></label>`}</li>`).join('');
  const cobrar = () => {
    document.querySelectorAll('.costo').forEach((o, i) => { o.innerHTML = precio(i); });
    [...$('pago').children].forEach((o, i) => o.setAttribute('aria-pressed', !!i === cuotas));
    [...$('base').children].forEach((o, i) => o.setAttribute('aria-pressed', i + 1 === base));
    const [n, , una, mes] = PLANES[base], volumen = cant[1] >= 100;
    const cuota = PLANES[base][5], filas = [cuotas ? [`Plan ${n}, en doce cuotas`, `${usd(cuota)} al mes`] : [`Plan ${n}`, una]], sinPrecio = volumen;
    EXTRAS.forEach(([x, , u, , p], i) => { if (cant[i]) filas.push([p ? `${x}: ${cant[i]}` : x, i === 1 && volumen ? 'Por volumen' : u * cant[i]]); });
    const T = filas.reduce((a, f) => a + (+f[1] || 0), 0), M = (cuotas ? cuota : 0) + (conSoporte ? mes : 0) + EXTRAS.reduce((a, e, i) => a + e[3] * cant[i], 0);
    $('c-plan').textContent = 'Tu plan ' + n;
    $('c-lineas').innerHTML = filas.map(([a, b]) => `<li><span>${a}</span><b>${typeof b === 'number' ? usd(b) : b}</b></li>`).join('') + (conSoporte ? `<li><span>Soporte mensual</span><b>${usd(mes)} al mes</b></li>` : '');
    $('c-una').textContent = usd(T) + (sinPrecio ? ' + tablas' : ''); $('c-mes').textContent = usd(M);
    $('c-nota').textContent = cuotas ? 'El total al mes incluye la cuota del plan, que se paga durante doce meses.' : 'Si ya hiciste el piloto, se restan 2.400 USD.';
    document.querySelectorAll('#extras output').forEach((o, i) => { o.textContent = cant[i]; o.previousElementSibling.disabled = !cant[i]; });
    return [n, filas, T, M, sinPrecio];
  };
  $('pago').addEventListener('click', e => { const o = e.target.closest('button'); if (o) { cuotas = o === $('pago').children[1]; cobrar(); } });
  $('base').addEventListener('click', e => { const o = e.target.closest('button'); if (o) { base = [...$('base').children].indexOf(o) + 1; cobrar(); } });
  $('soporte').addEventListener('change', e => { conSoporte = e.target.checked; cobrar(); });
  $('extras').addEventListener('click', e => { const o = e.target.closest('button'); if (o) { const i = +o.dataset.x; cant[i] = Math.max(0, cant[i] + +o.dataset.d); cobrar(); } });
  $('extras').addEventListener('change', e => { if (e.target.dataset.x) { cant[+e.target.dataset.x] = e.target.checked ? 1 : 0; cobrar(); } });
  const forma = () => (cuotas ? 'en doce cuotas' : 'con pago por resultados') + (conSoporte ? ', con soporte mensual' : '');
  $('planes').addEventListener('click', e => { const o = e.target.closest('[data-plan]'); if (!o) return; const i = +o.dataset.plan; if (i) { base = i; cobrar(); } plan = i ? `Quiero el plan ${PLANES[i][0]}, ${forma()}.` : 'Quiero empezar con el piloto de una fuente.'; escribir(); });
  $('pedir').addEventListener('click', () => { const [n, f, T, M, v] = cobrar(), x = f.slice(1).map(a => a[0]); plan = `Quiero el plan ${n}, ${forma()}${x.length ? `. Extras: ${x.join('; ')}` : ''}. Total: ${[T ? usd(T) + ' una sola vez' : '', v ? 'las tablas por volumen' : '', M ? usd(M) + ' al mes' : ''].filter(Boolean).join(', más ')}.`; escribir(); });
  $('propuesta').addEventListener('click', () => { plan = 'Quiero una propuesta con precio para un producto.'; escribir(); });
  cobrar();

  // Pruébalo: el visitante rompe el archivo de hoy y el control decide
  {
    const FILAS = [['208-0114', '2026-12-08', 'Tienda 1', '6', '486.34'], ['208-0057', '2026-12-08', 'Tienda 11', '4', '195.42'], ['208-0132', '2026-12-08', 'Tienda 3', '7', '304.39'], ['209-0001', '2026-12-09', 'Tienda 8', '5', '258.09'], ['208-0031', '2026-12-08', 'Tienda 9', '1', '19.07'], ['208-0088', '2026-12-08', 'Tienda 2', '5', '335.72'], ['209-0002', '2026-12-09', 'Tienda 3', '6', '369.38']];
    // [botón, columna, valor, aviso, lo que cambia en el día 9 si nadie lo detiene]
    const FALLOS = [['Importe negativo', 4, '-258.09', 'importe: −258.09 es negativo', -516], ['Fecha imposible', 1, '2026-12-39', 'fecha: el 39 de diciembre no existe', -258], ['Letras por números', 4, '25B.09', 'importe: «25B.09» no es un número', -258], ['Pedido repetido', 0, '209-0001', 'pedido: 209-0001 ya está en la línea 5', 258]];
    const ANTES = [27317, 25236, 21550, 24999, 34197, 28481, 25355, 35601, 0], BIEN = [27317, 25236, 21550, 24999, 34197, 28481, 25355, 33354, 31211];
    let malo = -1, paso = 'espera', con = true;
    $('romper').innerHTML = FALLOS.map(([n]) => `<button type="button" aria-pressed="false">${n}</button>`).join('');
    $('barras').innerHTML = ANTES.map((_, i) => `<div><i></i><span>${i + 1}</span></div>`).join('');
    const pintarMando = () => {
      const f = FALLOS[malo], filas = FILAS.map(x => [...x]);
      if (f) { if (f[1]) filas[3][f[1]] = f[2]; else filas.push([...FILAS[3]]); }
      const donde = f ? (f[1] ? 3 : 7) : -1, fuera = paso === 'fuera', colado = paso === 'colado', dentro = paso === 'dentro';
      $('a-filas').innerHTML = filas.map((x, i) => `<tr class="${i === donde ? 'rota' : ''}"><th scope="row">${i === 7 ? 160 : i + 2}</th>${x.map((v, k) => `<td${i === donde && k === f[1] ? ' class="celda"' : ''}>${v}</td>`).join('')}</tr>${i === donde && fuera ? `<tr class="rota aviso"><th></th><td colspan="5">${f[3]}</td></tr>` : ''}`).join('');
      $('a-nom').textContent = `ventas_2026-12-09.csv · ${f && !f[1] ? 159 : 158} filas`;
      [...$('romper').children].forEach((o, i) => o.setAttribute('aria-pressed', i === malo));
      const dias = dentro || colado ? [...BIEN] : [...ANTES]; if (colado) dias[8] += f[4];
      const total = dias.reduce((a, b) => a + b, 0), max = 36500;
      $('i-total').textContent = usd(total);
      [...$('barras').children].forEach((o, i) => { o.className = i === 8 ? (dentro ? 'hoy' : colado ? 'mal' : 'falta') : ''; o.firstChild.style.height = (dias[i] || 29000) / max * 100 + '%'; });
      $('mando').dataset.paso = paso; $('mando').classList.toggle('apagado', !con);
      $('juicio').lastChild.textContent = dentro ? 'Sí. Todo está al día' : colado ? 'Parece normal, y está mal' : fuera ? 'Sí, hasta ayer. El archivo de hoy espera corrección' : 'Hasta ayer, sí. Falta el archivo de hoy';
      $('dicta').innerHTML = dentro ? '<b>Dentro, una sola vez.</b> 158 filas revisadas. Tu informe ya incluye el día de hoy.' : colado ? `<b>Entró, y nadie se enteró.</b> Tu informe tiene una diferencia de ${Math.abs(f[4])} USD. Enciende el control y prueba otra vez.` : fuera ? '<b>No entra.</b> Tu equipo ya tiene el aviso, con la línea exacta. El informe sigue bien.' : paso === 'pasa' ? 'Revisando cada línea…' : f ? 'Listo para cargar. ¿Pasará el control?' : 'Elige un error, o carga el archivo como está.';
      $('cargar').textContent = fuera ? 'Corregir y cargar' : dentro || colado ? 'Empezar de nuevo' : 'Cargar el archivo'; $('cargar').disabled = paso === 'pasa';
      $('g-txt').textContent = con ? 'Control encendido' : 'Control apagado';
    };
    const cargar = () => { paso = 'pasa'; pintarMando(); setTimeout(() => { paso = malo < 0 ? 'dentro' : con ? 'fuera' : 'colado'; pintarMando(); }, quieto ? 0 : 1100); };
    $('romper').addEventListener('click', e => { const o = e.target.closest('button'); if (!o || paso === 'pasa') return; const i = [...$('romper').children].indexOf(o); malo = malo === i && paso === 'espera' ? -1 : i; paso = 'espera'; pintarMando(); });
    $('cargar').addEventListener('click', () => { if (paso === 'dentro' || paso === 'colado') { malo = -1; paso = 'espera'; pintarMando(); } else { if (paso === 'fuera') malo = -1; cargar(); } });
    $('guardia').addEventListener('change', e => { con = e.target.checked; if (paso !== 'pasa' && paso !== 'dentro') paso = 'espera'; pintarMando(); });
    pintarMando();
  }

  // Portada: tres cifras distintas que terminan en una sola
  const datos = [...document.querySelectorAll('.dato:not(.total) b')], antesDe = datos.map(o => o.textContent), UNA = '1.236.480';
  const portada = si => { $('escena').classList.toggle('una', si); datos.forEach((o, i) => { o.textContent = si ? UNA : antesDe[i]; }); $('total').textContent = si ? UNA : '?'; $('veredicto').textContent = si ? 'Con Certera' : '¿Cuál es la correcta?'; };
  if (quieto) portada(true); else { let si = false; const paso = () => { portada(si); setTimeout(paso, si ? 5200 : 3000); si = !si; }; paso(); }

  // Cinta: se duplica para que el paso no tenga cortes
  if (!quieto) { const u = $('riel'), d = u.cloneNode(true); d.removeAttribute('id'); d.setAttribute('aria-hidden', 'true'); u.after(d); u.parentNode.classList.add('anda'); }

  // El robot saluda cuando termina de cargar la animación
  if (!quieto) addEventListener('load', () => { const i = new Image(); i.onload = () => { $('robot').src = i.src; }; i.src = 'robot.webp'; });

  // Video: Full HD en pantallas grandes; si falla, la versión ligera
  const v = $('v'), b = $('b'), m = $('m');
  const LIGERO = '../video-ligero-3-16-b.mp4?v=2', HD = '../video-3-16-b.mp4?v=2';
  let hd = innerWidth * Math.min(devicePixelRatio, 2) >= 1300;
  if (hd) v.src = HD;
  const decir = t => { m.textContent = t; m.hidden = !t; };
  const reproducir = () => { b.hidden = true; v.controls = true; decir('Cargando…'); v.play().catch(e => { if (e.name === 'NotAllowedError') { b.hidden = false; decir(''); } }); };
  v.addEventListener('error', () => {
    if (hd) { hd = false; v.src = LIGERO; if (b.hidden) reproducir(); }
    else { decir(''); m.innerHTML = 'No se pudo cargar el video. <a href="' + LIGERO + '">Ábrelo aquí</a>.'; m.hidden = false; }
  });
  v.addEventListener('waiting', () => decir('Cargando…'));
  v.addEventListener('playing', () => decir(''));
  v.addEventListener('play', () => { b.hidden = true; });
  b.addEventListener('click', reproducir);


  // Control: datos que pasan por el escudo
  const c = $('flujo'), x = c.getContext('2d'), estado = $('estado'), boton = $('malo');
  let W = 0, H = 0, visible = false, fase = 'bien', desde = 0, rojo = 0, reloj = 0, antes = 0, pedido = 0;
  const AZUL = '77,156,255', ROJO = '255,110,106';
  const medir = () => { const d = Math.min(devicePixelRatio, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); pintar(); };
  const P = () => { const ancho = W > 460; return { ancho, x0: ancho ? 142 : 22, gx: W * (ancho ? .54 : .44), sx: W * (ancho ? .8 : .73), ix: W - 18, r: ancho ? 46 : 34, cy: H / 2 }; };
  const y0 = i => H * (.1 + .8 * i / 7);
  const curva = (i, k, p) => { const u = 1 - k, a = p.x0, d = p.gx, m1 = a + (d - a) * .55, ye = p.cy + (i - 3.5) * H * .035; return [u*u*u*a + 3*u*u*k*m1 + 3*u*k*k*(m1) + k*k*k*d, u*u*u*y0(i) + 3*u*u*k*y0(i) + 3*u*k*k*ye + k*k*k*ye]; };
  const punto = (X, Y, r, col, a = 1) => { x.fillStyle = `rgba(${col},${.22 * a})`; x.beginPath(); x.arc(X, Y, r * 2.8, 0, 7); x.fill(); x.fillStyle = `rgba(${col},${a})`; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); };
  const texto = (t, X, Y, al, tam = 15, col = '#d5e1f8', peso = 500) => { x.font = `${peso} ${tam}px Inter, system-ui, sans-serif`; x.textAlign = al; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(t, X, Y); };
  const MALO = 5;
  function pintar() {
    if (!W) return;
    const p = P(), t = reloj; x.clearRect(0, 0, W, H);
    x.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      x.strokeStyle = `rgba(${AZUL},.38)`; x.beginPath();
      for (let k = 0; k <= 24; k++) { const [X, Y] = curva(i, k / 24, p); k ? x.lineTo(X, Y) : x.moveTo(X, Y); }
      x.lineTo(p.sx - p.r, p.cy + (i - 3.5) * H * .022); x.stroke();
      punto(p.x0, y0(i), 5, AZUL);
      if (p.ancho) texto(FUENTES[i][0], p.x0 - 18, y0(i), 'right');
      for (let n = 0; n < 5; n++) { const k = (t * .16 + n / 5 + i * .137) % 1; const [X, Y] = curva(i, k, p); punto(X, Y, 2.6, '150,200,255', Math.min(1, k * 8)); }
      for (let n = 0; n < 3; n++) { const k = (t * .3 + n / 3 + i * .09) % 1; punto(p.gx + (p.sx - p.r - p.gx) * k, p.cy + (i - 3.5) * H * (.035 - .013 * k), 2.6, '150,200,255'); }
    }
    for (let i = 0; i < 3; i++) {
      const Y = p.cy + (i - 1) * H * .26; x.strokeStyle = `rgba(${AZUL},.38)`; x.beginPath(); x.moveTo(p.sx + p.r, p.cy); x.bezierCurveTo((p.sx + p.ix) / 2, p.cy, (p.sx + p.ix) / 2, Y, p.ix, Y); x.stroke();
      const k = (t * .35 + i / 3) % 1, u = 1 - k, X1 = p.sx + p.r, mx = (p.sx + p.ix) / 2; punto(u*u*u*X1 + 3*u*k*mx + k*k*k*p.ix, (u*u*u + 3*u*u*k) * p.cy + (3*u*k*k + k*k*k) * Y, 2.6, '150,200,255');
      punto(p.ix, Y, 6, AZUL); 
    }
    // cuenta
    x.fillStyle = '#0f2c66'; x.strokeStyle = `rgb(${AZUL})`; x.lineWidth = 2; x.beginPath(); x.arc(p.sx, p.cy, p.r, 0, 7); x.fill(); x.stroke();
    if (p.ancho) { texto('Tu cuenta', p.sx, p.cy, 'center', 15, '#fff', 600); } else texto('Tu cuenta', p.sx, p.cy, 'center', 13, '#fff', 600);
    // escudo
    const mezcla = [0, 1, 2].map(i => Math.round(+AZUL.split(',')[i] * (1 - rojo) + +ROJO.split(',')[i] * rojo)).join(','), gh = H * .27;
    [[10, .25, 2], [0, 1, 4]].forEach(([e, a, l]) => { x.strokeStyle = `rgba(${mezcla},${a})`; x.lineWidth = l; x.beginPath(); x.ellipse(p.gx, p.cy, 18 + e, gh + e, 0, 0, 7); x.stroke(); });
    x.fillStyle = `rgba(${mezcla},${.12 + .16 * rojo})`; x.beginPath(); x.ellipse(p.gx, p.cy, 18, gh, 0, 0, 7); x.fill();
    texto('Control', p.gx, p.cy + gh + 28, 'center', 15);
    // dato malo
    const s = t - desde;
    if (fase === 'llega' || fase === 'fuera') {
      const [X, Y] = curva(MALO, Math.min(.86, s / 1.7 * .86), p); punto(X, Y, 8, ROJO);
      if (fase === 'fuera') { const k = quieto ? .5 : ((t - 0) * .9) % 1; x.strokeStyle = `rgba(${ROJO},${1 - k})`; x.lineWidth = 2; x.beginPath(); x.arc(X, Y, 10 + 34 * k, 0, 7); x.stroke(); }
    }
    if (fase === 'pasa') { const k = Math.min(1, s / 1.6); if (k < .3) { const [X, Y] = curva(MALO, .86 + .14 * k / .3, p); punto(X, Y, 8, '190,225,255'); } else { const q = (k - .3) / .7; punto(p.gx + (p.sx - p.gx) * q, p.cy + 1.5 * H * .035 * (1 - q), 8, '190,225,255'); } }
  }
  const cambiar = (f, txt, mal, btn) => { fase = f; desde = reloj; estado.textContent = txt; estado.classList.toggle('mal', mal); boton.disabled = !btn; if (btn) boton.textContent = btn; };
  const avanzar = dt => {
    reloj += dt; const s = reloj - desde;
    rojo += ((fase === 'fuera' ? 1 : 0) - rojo) * Math.min(1, dt * 9);
    if (fase === 'llega' && s > 1.7) { cambiar('fuera', 'Este viene mal y se queda fuera. En la línea 6, el importe dice −249,98.', true, 'Corregir el dato'); desde = reloj - 1.7; }
    if (fase === 'pasa' && s > 1.6) cambiar('bien', 'Corregido: 249,98. Entró una sola vez y tu informe queda completo.', false, 'Enviar otro dato malo');
  };
  const tick = t => { pedido = 0; const dt = Math.min(.05, (t - antes) / 1000); antes = t; avanzar(dt); pintar(); if (visible) pedir(); };
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(tick); };
  boton.addEventListener('click', () => {
    if (fase === 'fuera') cambiar('pasa', 'Lo corrige quien conoce los datos…', false, '');
    else cambiar('llega', 'Un dato con error se acerca al control…', false, '');
    if (quieto) { avanzar(2); rojo = fase === 'fuera' ? 1 : 0; pintar(); }
  });
  const ro = new ResizeObserver(medir); ro.observe(c);
  if (!quieto) { const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) { antes = performance.now(); pedir(); } }); io.observe(c); }
  document.fonts.ready.then(pintar);
}

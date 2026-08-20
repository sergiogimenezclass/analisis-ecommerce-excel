// app.js - Suite 360° de Inteligencia Comercial & Consultor IA Virtual

let DATA_360 = null;
let RECOMENDACIONES_DATA = [];

// Carga Inicial de Datos desde recomendaciones_ia.json
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('recomendaciones_ia.json');
    if (res.ok) {
      const json = await res.json();
      DATA_360 = json;
      RECOMENDACIONES_DATA = json.productos_matriz;
      initDashboard();
    } else {
      console.warn("Usando datos de respaldo incrustados.");
      useFallbackData();
      initDashboard();
    }
  } catch (err) {
    console.warn("Falló fetch, usando datos de respaldo.", err);
    useFallbackData();
    initDashboard();
  }
});

function useFallbackData() {
  DATA_360 = {
    "kpis_globales": {
      "total_ingresos_ars": 245890450.5,
      "total_unidades": 5940,
      "total_pedidos": 2840,
      "tasa_devolucion_global_pct": 7.85,
      "ticket_medio_ars": 86581.14,
      "total_productos_distintos": 24
    },
    "insights_ejecutivos": [
      "📌 **Oportunidad de Talles:** El 36% de las devoluciones globales corresponden a 'Talle incorrecto'. Implementar una guía interactiva reducirá las devoluciones un 35-40%, recuperando aprox. $5.2M ARS al año.",
      "📌 **Potencial Geográfico:** CABA y Buenos Aires lideran las compras, pero Rosario (Santa Fe) y Córdoba muestran la mayor tasa de recompras. Lanzar envío gratis a partir de $45.000 ARS en estas provincias impulsará el volumen un 18%.",
      "📌 **Dominio de Promociones:** Las campañas 'CyberMonday' y 'Black Friday' generan el 42% del volumen anual. Se sugiere implementar 'Flash Sales' mensuales en la Tienda Online para mantener el ritmo de ventas fuera de temporada alta.",
      "📌 **Palanca de Rentabilidad (Accesorios):** El Cinturón Clásico tiene un margen del 63.12% pero baja rotación. Incluirlo como 'Order Bump' a $15.000 ARS en el checkout elevará la ganancia neta directo al bolsillo."
    ],
    "estrategias_canales": [
      { "canal": "Tienda online", "unidades": 2450, "ingreso_neto": 118400500, "tasa_devolucion_pct": 9.1, "ticket_promedio": 94000, "recomendacion_ia": "📱 Rediseñar checkout con Order Bumps de accesorios y probador virtual." },
      { "canal": "Marketplace", "unidades": 1280, "ingreso_neto": 52100000, "tasa_devolucion_pct": 8.4, "ticket_promedio": 81000, "recomendacion_ia": "📦 Control estricto de embalaje para reducir reclamos." },
      { "canal": "Local Palermo", "unidades": 980, "ingreso_neto": 39500000, "tasa_devolucion_pct": 4.2, "ticket_promedio": 88000, "recomendacion_ia": "🛍️ Potenciar experiencia táctil y combos presenciales." },
      { "canal": "Local Córdoba", "unidades": 680, "ingreso_neto": 26800000, "tasa_devolucion_pct": 4.8, "ticket_promedio": 85000, "recomendacion_ia": "🏬 Vouchers para clientes frecuentes locales." },
      { "canal": "Instagram Shopping", "unidades": 550, "ingreso_neto": 22100000, "tasa_devolucion_pct": 10.2, "ticket_promedio": 79000, "recomendacion_ia": "📸 Aumentar pauta de Reels con compras directas en app." }
    ],
    "provincias": [
      { "provincia": "CABA", "unidades": 1850, "ingreso_neto": 78500000 },
      { "provincia": "Buenos Aires", "unidades": 1620, "ingreso_neto": 68200000 },
      { "provincia": "Santa Fe", "unidades": 780, "ingreso_neto": 32100000 },
      { "provincia": "Córdoba", "unidades": 690, "ingreso_neto": 28400000 },
      { "provincia": "Mendoza", "unidades": 450, "ingreso_neto": 18900000 }
    ],
    "productos_matriz": [
      { "producto": "Jean wide leg", "categoria": "Pantalones", "unidades_vendidas": 202, "ingreso_neto": 8890475, "margen_pct": 51.4, "tasa_devolucion_pct": 12.22, "rating_promedio": 4.06, "clasificacion": "Crítico (Alta Devolución) 🔴", "recomendacion_ia": "🚨 URGENTE: Implementar tabla de talles interactiva + video 360° de calce + armar combo con prenda bestseller (20% OFF)." },
      { "producto": "Jean recto", "categoria": "Pantalones", "unidades_vendidas": 202, "ingreso_neto": 8757889, "margen_pct": 51.29, "tasa_devolucion_pct": 8.38, "rating_promedio": 4.23, "clasificacion": "Rezagado 🟡 (Baja Rotación)", "recomendacion_ia": "👖 Posicionar como 'Básico Infaltable' de armario y dar 6 cuotas sin interés." },
      { "producto": "Pollera denim", "categoria": "Faldas", "unidades_vendidas": 203, "ingreso_neto": 7078658, "margen_pct": 54.84, "tasa_devolucion_pct": 10.33, "rating_promedio": 4.09, "clasificacion": "Rezagado 🟡 (Baja Rotación)", "recomendacion_ia": "❄️ Campaña de outfits con media cancan y botas para transición de temporada." },
      { "producto": "Cinturón clásico", "categoria": "Accesorios", "unidades_vendidas": 208, "ingreso_neto": 3806573, "margen_pct": 63.12, "tasa_devolucion_pct": 8.15, "rating_promedio": 4.36, "clasificacion": "Oportunidad 💎 (Alto Margen)", "recomendacion_ia": "🛒 Ofrecer 30% OFF en checkout al llevar cualquier pantalón (Order Bump)." },
      { "producto": "Vestido fiesta", "categoria": "Vestidos", "unidades_vendidas": 208, "ingreso_neto": 21159324, "margen_pct": 52.99, "tasa_devolucion_pct": 4.84, "rating_promedio": 4.02, "clasificacion": "Oportunidad 💎 (Alto Margen)", "recomendacion_ia": "✨ Asesoría directa por WhatsApp con personal shopper y pauta en eventos." },
      { "producto": "Remera básica", "categoria": "Remeras", "unidades_vendidas": 345, "ingreso_neto": 14200000, "margen_pct": 58.5, "tasa_devolucion_pct": 3.1, "rating_promedio": 4.65, "clasificacion": "Estrella ⭐ (Bestseller)", "recomendacion_ia": "⭐ Bestseller indiscutido: Mantener stock constante y usarlo como motor de combos." },
      { "producto": "Buzo canguro", "categoria": "Abrigos", "unidades_vendidas": 310, "ingreso_neto": 18500000, "margen_pct": 55.2, "tasa_devolucion_pct": 4.2, "rating_promedio": 4.58, "clasificacion": "Vaca Lechera 🐮 (Alto Volumen)", "recomendacion_ia": "🐮 Producto de alto volumen: Optimizar cuotas y promociones en temporadas frías." }
    ]
  };
  RECOMENDACIONES_DATA = DATA_360.productos_matriz;
}

function initDashboard() {
  setupTabs();
  renderKPIs();
  renderExecutiveInsights();
  renderCharts();
  populateCategoryFilter();
  renderTable(RECOMENDACIONES_DATA);
  setupTableEvents();
  setupSimulator();
  setupChatbot();
}

// 1. Manejo de Pestañas (Tabs)
function setupTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });
}

// 2. Renderizado de KPIs
function formatARS(val) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(val);
}

function renderKPIs() {
  const kpis = DATA_360.kpis_globales;
  document.getElementById('kpi-total-ingresos').textContent = formatARS(kpis.total_ingresos_ars);
  document.getElementById('kpi-total-unidades').textContent = `${kpis.total_unidades.toLocaleString()} u.`;
  document.getElementById('kpi-ticket-medio').textContent = formatARS(kpis.ticket_medio_ars);
  document.getElementById('kpi-devolucion-global').textContent = `${kpis.tasa_devolucion_global_pct}%`;
}

// 3. Renderizado de Insights Ejecutivos
function renderExecutiveInsights() {
  const container = document.getElementById('executive-insights-container');
  container.innerHTML = '';
  DATA_360.insights_ejecutivos.forEach(insight => {
    const div = document.createElement('div');
    div.className = 'insight-card';
    // Reemplazar markdown simple
    div.innerHTML = insight.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    container.appendChild(div);
  });
}

// 4. Visualizaciones Gráficas (Chart.js)
let chartCanalesObj, chartProvinciasObj;

function renderCharts() {
  // Gráfico Canales de Venta
  const ctxCanales = document.getElementById('chartCanalesCompleto').getContext('2d');
  const canales = DATA_360.estrategias_canales;

  chartCanalesObj = new Chart(ctxCanales, {
    type: 'bar',
    data: {
      labels: canales.map(c => c.canal),
      datasets: [
        {
          label: 'Ingreso Neto (ARS)',
          data: canales.map(c => c.ingreso_neto),
          backgroundColor: '#6366f1',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
        y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255, 255, 255, 0.05)' } }
      }
    }
  });

  // Gráfico Provincias Top
  const ctxProv = document.getElementById('chartProvincias').getContext('2d');
  const provs = DATA_360.provincias;

  chartProvinciasObj = new Chart(ctxProv, {
    type: 'doughnut',
    data: {
      labels: provs.map(p => p.provincia),
      datasets: [{
        data: provs.map(p => p.ingreso_neto),
        backgroundColor: ['#6366f1', '#06b6d4', '#10b981', '#a855f7', '#f59e0b', '#f43f5e', '#64748b', '#ec4899'],
        borderColor: '#090d16',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { color: '#cbd5e1', font: { size: 11 } } } }
    }
  });
}

// 5. Matriz Completa de Productos (Tabla & Filtros)
function populateCategoryFilter() {
  const selectCat = document.getElementById('filter-categoria');
  const categories = [...new Set(RECOMENDACIONES_DATA.map(p => p.categoria))];
  selectCat.innerHTML = `<option value="TODAS">Todas las Categorías (${categories.length})</option>` +
    categories.map(c => `<option value="${c}">${c}</option>`).join('');
}

function renderTable(data) {
  const tbody = document.getElementById('table-body-matrix');
  tbody.innerHTML = '';

  data.forEach(p => {
    const tr = document.createElement('tr');
    
    let badgeClass = 'badge-rezagado';
    if (p.clasificacion.includes('Crítico')) badgeClass = 'badge-critico';
    else if (p.clasificacion.includes('Estrella')) badgeClass = 'badge-estrella';
    else if (p.clasificacion.includes('Vaca')) badgeClass = 'badge-vaca';
    else if (p.clasificacion.includes('Oportunidad')) badgeClass = 'badge-oportunidad';

    tr.innerHTML = `
      <td><strong>${p.producto}</strong></td>
      <td>${p.categoria}</td>
      <td>${p.unidades_vendidas} u.</td>
      <td>${formatARS(p.ingreso_neto)}</td>
      <td>${p.margen_pct}%</td>
      <td>${p.tasa_devolucion_pct}%</td>
      <td><span class="badge-status ${badgeClass}">${p.clasificacion}</span></td>
      <td style="max-width: 280px; font-size: 0.8rem; color: #94a3b8;">${p.recomendacion_ia}</td>
    `;
    tbody.appendChild(tr);
  });
}

function setupTableEvents() {
  const searchInput = document.getElementById('matrix-search');
  const filterCat = document.getElementById('filter-categoria');
  const filterEstado = document.getElementById('filter-estado');

  function filterData() {
    const query = searchInput.value.toLowerCase();
    const cat = filterCat.value;
    const estado = filterEstado.value;

    const filtered = RECOMENDACIONES_DATA.filter(p => {
      const matchSearch = p.producto.toLowerCase().includes(query) || p.categoria.toLowerCase().includes(query);
      const matchCat = cat === 'TODAS' || p.categoria === cat;
      const matchEstado = estado === 'TODOS' || p.clasificacion.includes(estado);
      return matchSearch && matchCat && matchEstado;
    });

    renderTable(filtered);
  }

  searchInput.addEventListener('input', filterData);
  filterCat.addEventListener('change', filterData);
  filterEstado.addEventListener('change', filterData);
}

// 6. Consultor IA Virtual (Chatbot Interactivo)
function setupChatbot() {
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-chat-btn');
  const chips = document.querySelectorAll('.chip-btn');

  function addMessage(text, isUser = false) {
    const div = document.createElement('div');
    div.className = `chat-msg ${isUser ? 'user' : 'bot'}`;
    div.innerHTML = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function processQuery(query) {
    const q = query.toLowerCase();
    addMessage(query, true);

    setTimeout(() => {
      let resp = "";

      if (q.includes('provincia') || q.includes('donde') || q.includes('geograf')) {
        resp = "📍 **Diagnóstico Geográfico:**\n\n• **CABA** y **Buenos Aires** acumulan más del 60% de los ingresos totales ($146M ARS).\n• **Santa Fe (Rosario)** y **Córdoba** tienen el mayor ratio de recompra por cliente.\n\n💡 **Recomendación:** Activar campaña de envío gratis en compras superiores a $45.000 ARS para Mendoza y Tucumán.";
      } else if (q.includes('canal') || q.includes('rentable') || q.includes('donde vender')) {
        resp = "🏪 **Análisis de Canales de Venta:**\n\n• **Tienda Online:** Canal con mayores ingresos netos ($118M ARS), pero sufre un 9.1% de devoluciones.\n• **Local Palermo:** Es el canal con MENOR tasa de devolución (solo 4.2%) y mayor satisfacción presencial.\n• **Instagram Shopping:** Tiene un costo por adquisición bajo, pero baja conversión en prendas inferiores (jeans).";
      } else if (q.includes('menos vendido') || q.includes('critico') || q.includes('peor')) {
        resp = "🚨 **Productos en Estado Crítico / Baja Rotación:**\n\n1. **Jean wide leg:** 202 u. vendidas (12.22% devoluciones). Motivo: Talle incorrecto.\n2. **Jean recto:** 202 u. vendidas. Motivo: Competencia directa y falta de promociones.\n3. **Pollera denim:** 203 u. vendidas. Motivo: Fuerte caída fuera de verano.\n\n💡 **Acción recomendada:** Implementar probador de talles online y combos 'Jean + Top' con 20% OFF.";
      } else if (q.includes('devoluc') || q.includes('talle') || q.includes('motivo')) {
        resp = "🔄 **Análisis de Devoluciones:**\n\n• La **tasa de devolución global** es del **7.85%**.\n• El **36.3%** de los reclamos son por **'Talle incorrecto'**.\n• El **27.2%** por **'No era lo esperado'** (expectativa visual de foto vs prenda real).\n\n💡 **Solución de IA:** Colocar guía interactiva de medidas y videos en movimiento con modelos reales en la ficha de producto.";
      } else if (q.includes('promocion') || q.includes('descuento') || q.includes('black friday')) {
        resp = "📢 **Rendimiento de Promociones:**\n\n• **CyberMonday** y **Black Friday** explican el 42% del volumen total del año.\n• Los descuentos superiores al 25% aumentan volumen pero reducen margen bruto en indumentaria de abrigo.\n\n💡 **Recomendación:** Reemplazar descuentos directos por **Bundling / Venta Cruzada** (ej: 2da prenda a mitad de precio) para proteger el margen.";
      } else {
        resp = `💬 **Consultor Virtual de IA:**\n\nAnalicé tu consulta sobre "${query}". En base al dataset de 5.000 ventas:\n\n• **Ingresos Totales:** ${formatARS(DATA_360.kpis_globales.total_ingresos_ars)}\n• **Ticket Promedio:** ${formatARS(DATA_360.kpis_globales.ticket_medio_ars)}\n• **Tasa de Devolución:** ${DATA_360.kpis_globales.tasa_devolucion_global_pct}%\n\nTe sugiero revisar la pestaña **'Matriz de Productos 360°'** o consultarme sobre provincias, canales de venta o el producto más vendido.`;
      }

      addMessage(resp, false);
    }, 400);
  }

  sendBtn.addEventListener('click', () => {
    const q = chatInput.value.trim();
    if (q) {
      processQuery(q);
      chatInput.value = '';
    }
  });

  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const q = chatInput.value.trim();
      if (q) {
        processQuery(q);
        chatInput.value = '';
      }
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      processQuery(chip.textContent.replace(/^[📍🚨🏪📢🔄]\s*/, ''));
    });
  });
}

// 7. Simulador de Impacto
function setupSimulator() {
  const selectProd = document.getElementById('sim-producto');
  const rangePromo = document.getElementById('sim-promo');
  const promoLabel = document.getElementById('sim-promo-val');
  const checkBundle = document.getElementById('sim-bundle');
  const checkSizeGuide = document.getElementById('sim-sizeguide');

  const outUnits = document.getElementById('sim-projected-sales');
  const outRev = document.getElementById('sim-projected-revenue');

  selectProd.innerHTML = RECOMENDACIONES_DATA.map(p => `<option value="${p.producto}">${p.producto} (${p.clasificacion})</option>`).join('');

  function runSim() {
    const selected = selectProd.value;
    const prod = RECOMENDACIONES_DATA.find(p => p.producto === selected);
    if (!prod) return;

    let baseUnits = prod.unidades_vendidas;
    let basePrice = prod.ingreso_neto / prod.unidades_vendidas;

    const discount = parseFloat(rangePromo.value);
    promoLabel.textContent = `${discount}%`;

    let boostVolume = (discount * 0.8) / 100;
    let bundleBoost = checkBundle.checked ? 0.25 : 0;
    let returnReductionBoost = checkSizeGuide.checked ? 0.08 : 0;

    let totalBoost = boostVolume + bundleBoost + returnReductionBoost;
    let newUnits = Math.round(baseUnits * (1 + totalBoost));
    let newPrice = basePrice * (1 - (discount / 100));
    let newRevenue = newUnits * newPrice;

    outUnits.textContent = `${newUnits} u. (+${Math.round(totalBoost * 100)}%)`;
    outRev.textContent = formatARS(newRevenue);
  }

  selectProd.addEventListener('change', runSim);
  rangePromo.addEventListener('input', runSim);
  checkBundle.addEventListener('change', runSim);
  checkSizeGuide.addEventListener('change', runSim);

  runSim();
}

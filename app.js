// app.js - Lógica interactiva del Dashboard y Simulación

// Datos incrustados de diagnóstico (provenientes de Python EDA + IA Engine)
const DIAGNOSTICO_DATA = {
  "producto_critico": "Jean wide leg",
  "unidades_vendidas": 202,
  "ingreso_neto_ars": 8890475.17,
  "margen_bruto_ars": 4569386.23,
  "tasa_devolucion_pct": 12.22,
  "rating_promedio": 4.06,
  "ventas_por_canal": {
    "Tienda online": 109,
    "Marketplace": 33,
    "Local Palermo": 23,
    "Local Córdoba": 19,
    "Instagram Shopping": 18
  },
  "motivos_devolucion": {
    "Talle incorrecto": 8,
    "No era lo esperado": 6,
    "Cambio de opinión": 3,
    "Color diferente": 2,
    "Falla de producto": 2,
    "Entrega tardía": 1
  }
};

const RECOMENDACIONES_DATA = [
  {
    "producto": "Jean wide leg",
    "unidades_vendidas": 202,
    "ingreso_neto_ars": 8890475.17,
    "tasa_devolucion_pct": 12.22,
    "margen_pct": 51.4,
    "categoria": "Pantalones",
    "estado": "Crítico 🔴",
    "tipo_campana": "Campaña de Fiel Expectativa y Venta Cruzada",
    "combo_sugerido": "Jean wide leg + Top morley (20% OFF)",
    "acciones": [
      "📏 Ficha Interactivas de Talles: reducir 36% de devoluciones por talle.",
      "📸 Contenido Reels/TikTok con modelos reales mostrando calce real.",
      "🎁 Combo Trend: Jean Wide Leg + Top Morley con 20% OFF en la 2da prenda.",
      "🛍️ Perchero de prueba presencial en Palermo y Córdoba con voucher 15%."
    ]
  },
  {
    "producto": "Jean recto",
    "unidades_vendidas": 202,
    "ingreso_neto_ars": 8757889.72,
    "tasa_devolucion_pct": 8.38,
    "margen_pct": 51.29,
    "categoria": "Pantalones",
    "estado": "Alerta 🟡",
    "tipo_campana": "Promoción de Cuotas y Fondo de Armario",
    "combo_sugerido": "Jean recto + Camisa lino",
    "acciones": [
      "👖 Posicionar como 'Básico Infaltable' de armario.",
      "💳 Ofrecer 6 cuotas sin interés en canales digitales."
    ]
  },
  {
    "producto": "Pollera denim",
    "unidades_vendidas": 203,
    "ingreso_neto_ars": 7078658.14,
    "tasa_devolucion_pct": 10.33,
    "margen_pct": 54.84,
    "categoria": "Faldas",
    "estado": "Alerta 🟡",
    "tipo_campana": "Liquidación y Outfits de Transición",
    "combo_sugerido": "Pollera denim + Sweater tejido",
    "acciones": [
      "❄️ Campaña de outfits con media cancan y botas para otoño.",
      "🏷️ Descuento 25% OFF por fin de temporada."
    ]
  },
  {
    "producto": "Cinturón clásico",
    "unidades_vendidas": 208,
    "ingreso_neto_ars": 3806573.65,
    "tasa_devolucion_pct": 8.15,
    "margen_pct": 63.12,
    "categoria": "Accesorios",
    "estado": "Alerta 🟡",
    "tipo_campana": "Order Bump en Carrito (Cross-selling)",
    "combo_sugerido": "Pantalón sastrero + Cinturón clásico",
    "acciones": [
      "🛒 Ofrecer 30% OFF en el checkout al llevar cualquier pantalón.",
      "🎁 Regalo por compra superior a $60.000 ARS."
    ]
  },
  {
    "producto": "Vestido fiesta",
    "unidades_vendidas": 208,
    "ingreso_neto_ars": 21159324.74,
    "tasa_devolucion_pct": 4.84,
    "margen_pct": 52.99,
    "categoria": "Vestidos",
    "estado": "Normal 🟢",
    "tipo_campana": "Nicho Premium & Asesoría VIP",
    "combo_sugerido": "Vestido fiesta + Cartera tote",
    "acciones": [
      "✨ Asesoría directa por WhatsApp con personal shopper.",
      "📣 Meta Ads enfocado en público de bodas y graduaciones."
    ]
  }
];

// Inicialización de Gráficos y Eventos
document.addEventListener('DOMContentLoaded', () => {
  renderKPICards();
  renderCharts();
  renderProductsTable(RECOMENDACIONES_DATA);
  setupSimulator();
  setupSearchFilter();
});

function formatARS(val) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(val);
}

function renderKPICards() {
  document.getElementById('kpi-critico').textContent = DIAGNOSTICO_DATA.producto_critico;
  document.getElementById('kpi-unidades').textContent = `${DIAGNOSTICO_DATA.unidades_vendidas} u.`;
  document.getElementById('kpi-ingresos').textContent = formatARS(DIAGNOSTICO_DATA.ingreso_neto_ars);
  document.getElementById('kpi-devolucion').textContent = `${DIAGNOSTICO_DATA.tasa_devolucion_pct}%`;
}

let canalChart, devueltosChart;

function renderCharts() {
  // 1. Gráfico Canales de Venta del Producto Crítico
  const ctxCanal = document.getElementById('chartCanal').getContext('2d');
  const canalesLabels = Object.keys(DIAGNOSTICO_DATA.ventas_por_canal);
  const canalesValues = Object.values(DIAGNOSTICO_DATA.ventas_por_canal);

  canalChart = new Chart(ctxCanal, {
    type: 'bar',
    data: {
      labels: canalesLabels,
      datasets: [{
        label: 'Unidades Vendidas',
        data: canalesValues,
        backgroundColor: [
          '#6366f1',
          '#06b6d4',
          '#10b981',
          '#f59e0b',
          '#f43f5e'
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
        y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255, 255, 255, 0.05)' } }
      }
    }
  });

  // 2. Gráfico Motivos de Devolución
  const ctxDev = document.getElementById('chartDevueltos').getContext('2d');
  const devLabels = Object.keys(DIAGNOSTICO_DATA.motivos_devolucion);
  const devValues = Object.values(DIAGNOSTICO_DATA.motivos_devolucion);

  devueltosChart = new Chart(ctxDev, {
    type: 'doughnut',
    data: {
      labels: devLabels,
      datasets: [{
        data: devValues,
        backgroundColor: ['#f43f5e', '#f59e0b', '#8b5cf6', '#06b6d4', '#64748b', '#10b981'],
        borderWidth: 2,
        borderColor: '#090d16'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 } } }
      }
    }
  });
}

function renderProductsTable(data) {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';

  data.forEach(item => {
    const tr = document.createElement('tr');
    let badgeClass = 'status-normal';
    if (item.estado.includes('Crítico')) badgeClass = 'status-critical';
    else if (item.estado.includes('Alerta')) badgeClass = 'status-warning';

    tr.innerHTML = `
      <td><strong>${item.producto}</strong></td>
      <td>${item.categoria}</td>
      <td>${item.unidades_vendidas} u.</td>
      <td>${formatARS(item.ingreso_neto_ars)}</td>
      <td>${item.tasa_devolucion_pct}%</td>
      <td>${item.margen_pct}%</td>
      <td><span class="status-tag ${badgeClass}">${item.estado}</span></td>
      <td>
        <button class="btn-action" onclick="showProductDetails('${item.producto}')">Ver Estrategia IA</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupSearchFilter() {
  const searchInput = document.getElementById('table-search');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = RECOMENDACIONES_DATA.filter(p => 
      p.producto.toLowerCase().includes(query) || p.categoria.toLowerCase().includes(query)
    );
    renderProductsTable(filtered);
  });
}

function showProductDetails(prodName) {
  const prod = RECOMENDACIONES_DATA.find(p => p.producto === prodName);
  if (!prod) return;

  const listContainer = document.getElementById('ai-recommendation-list');
  listContainer.innerHTML = `
    <div style="margin-bottom: 0.8rem;">
      <h3 style="font-size: 1.1rem; color: #818cf8; margin-bottom: 0.2rem;">${prod.producto}</h3>
      <p style="font-size: 0.85rem; color: #94a3b8;">Estrategia: <strong>${prod.tipo_campana}</strong></p>
      <p style="font-size: 0.85rem; color: #10b981; margin-top: 0.2rem;">Combo Recomendado: ${prod.combo_sugerido}</p>
    </div>
  `;

  prod.acciones.forEach(acc => {
    const div = document.createElement('div');
    div.className = 'ai-item';
    div.innerHTML = `<div class="ai-item-desc">${acc}</div>`;
    listContainer.appendChild(div);
  });
}

function setupSimulator() {
  const selectProd = document.getElementById('sim-producto');
  const rangePromo = document.getElementById('sim-promo');
  const promoValueLabel = document.getElementById('sim-promo-val');
  const checkBundle = document.getElementById('sim-bundle');
  const checkSizeGuide = document.getElementById('sim-sizeguide');

  const projectedSalesEl = document.getElementById('sim-projected-sales');
  const projectedRevEl = document.getElementById('sim-projected-revenue');

  // Popular opciones del selector
  selectProd.innerHTML = RECOMENDACIONES_DATA.map(p => `<option value="${p.producto}">${p.producto}</option>`).join('');

  function calculateSimulation() {
    const selectedName = selectProd.value;
    const prod = RECOMENDACIONES_DATA.find(p => p.producto === selectedName);
    if (!prod) return;

    let baseUnits = prod.unidades_vendidas;
    let basePrice = prod.ingreso_neto_ars / prod.unidades_vendidas;

    const discountPct = parseFloat(rangePromo.value);
    promoValueLabel.textContent = `${discountPct}%`;

    // Factores de incremento estimado por estrategia impulsada por IA
    let elasticityBoost = (discountPct * 0.8) / 100; // Descuento aumenta volumen
    let bundleBoost = checkBundle.checked ? 0.25 : 0; // Combo suma 25% ventas
    let sizeGuideReturnReduction = checkSizeGuide.checked ? 0.40 : 0; // Guía reduce 40% devoluciones

    // Reducción de devoluciones recupera ventas netas
    let recoveredUnitsFromReturns = (prod.unidades_vendidas * (prod.tasa_devolucion_pct / 100)) * sizeGuideReturnReduction;
    
    let totalBoostPct = elasticityBoost + bundleBoost;
    let newUnits = Math.round(baseUnits * (1 + totalBoostPct) + recoveredUnitsFromReturns);
    let newPrice = basePrice * (1 - (discountPct / 100));
    let newRevenue = newUnits * newPrice;

    projectedSalesEl.textContent = `${newUnits} u. (+${Math.round(((newUnits - baseUnits) / baseUnits) * 100)}%)`;
    projectedRevEl.textContent = formatARS(newRevenue);
  }

  selectProd.addEventListener('change', calculateSimulation);
  rangePromo.addEventListener('input', calculateSimulation);
  checkBundle.addEventListener('change', calculateSimulation);
  checkSizeGuide.addEventListener('change', calculateSimulation);

  calculateSimulation();
}

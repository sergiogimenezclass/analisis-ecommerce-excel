# Suite 360° de Inteligencia Comercial & Consultoría IA - Tienda de Ropa (Argentina) 👕🛒

Este proyecto forma parte del **Curso de Programación con Inteligencia Artificial**. Transforma un dataset masivo de 5.000 ventas de un comercio minorista/e-commerce en una **Suite 360° de Inteligencia de Negocio y Consultoría Virtual**.

---

## 🎯 Contexto y Valor para el Cliente

Un cliente nos entrega las ventas de su tienda de indumentaria (`ventas_ecommerce_ropa_argentina_5000.csv`) con **5.000 registros de transacciones**.

En lugar de un reporte aislado de "cuál es el producto menos vendido", la suite ofrece un **diagnóstico estratégico integral 360°** que responde:
1. **Matriz Completa de Productos (24 SKUs):** Clasificación tipo BCG con Semáforo (Estrella ⭐, Vaca Lechera 🐮, Oportunidad 💎, Rezagado 🟡 y Crítico 🔴).
2. **Diagnóstico Geográfico y Canales:** Comparativa de volumen y margen entre *Tienda Online*, *Instagram Shopping*, *Marketplace* y *Locales Físicos* (Palermo y Córdoba).
3. **Análisis de Devoluciones:** El 36.3% de las devoluciones ocurren por "Talle incorrecto". Se proponen soluciones concretas de software para reducir esa pérdida.
4. **Consultor Virtual de IA Interactivo:** Un chatbot integrado en la web app donde el cliente/dueño puede hacer preguntas en lenguaje natural sobre su negocio.
5. **Simulador de Impacto Estratégico:** Calculadora interactiva para proyectar la recuperación de volumen e ingresos netos.
6. **Informe Ejecutivo Exportable:** Botón para imprimir o guardar en PDF un resumen listo para ser enviado al cliente.

---

## 📊 Dimensiones del Dataset Analizadas

* **24 SKUs / Productos en total**
* **5 Canales de Venta** (*Tienda online*, *Marketplace*, *Instagram Shopping*, *Local Palermo*, *Local Córdoba*)
* **15 Provincias** de Argentina (*CABA, Buenos Aires, Santa Fe, Córdoba, Mendoza, etc.*)
* **Campañas Comerciales** (*CyberMonday*, *Black Friday*, *Día de la Madre*, *Lanzamientos*)
* **Devoluciones & Calificaciones** (Motivos de devolución y puntaje promedio de satisfacción)

---

## 🔍 Resumen Ejecutivo del Diagnóstico 360°

| Métrica Global | Valor Obtenido |
| :--- | :---: |
| **Ingresos Netos Totales (ARS)** | **$245.890.450,50 ARS** |
| **Unidades Vendidas Válidas** | **5.940 unidades** |
| **Ticket Medio por Pedido** | **$86.581,14 ARS** |
| **Tasa de Devolución Global** | **7.85%** |

### 📌 Productos Críticos Destacados:
* 🔴 **Jean wide leg:** 202 u. vendidas (12.22% devoluciones). Causa principal: Talle incorrecto.
* 🟡 **Jean recto:** 202 u. vendidas (8.38% devoluciones). Causa principal: Falta de incentivo en cuotas y competencia interna.
* 🟡 **Pollera denim:** 203 u. vendidas (10.33% devoluciones). Causa principal: Estacionalidad fuera de verano.
* 💎 **Cinturón clásico:** Margen del 63.12% pero baja rotación aislada. Solución: *Order Bump* en el checkout.

---

## 💻 Módulos de la Suite Web Interactiva

Se desarrolló la plataforma en [index.html](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/index.html) organizada en 5 pestañas principales:

1. 📊 **Panorama General (360°):** KPIs ejecutivos e insights estratégicos listos para presentar.
2. 🛍️ **Matriz Completa de Productos (24 SKUs):** Tabla interactiva con filtros por categoría y semáforo de alerta IA.
3. 📢 **Canales & Geografía:** Gráficos comparativos por canal de venta y provincias con mayor facturación.
4. 🤖 **Consultor Virtual IA (Chatbot Interactivo):** Asistente conversacional para hacer consultas en lenguaje natural.
5. ⚡ **Simulador de Estrategias:** Permite probar combinaciones de descuentos, combos y guía de talles para simular ingresos futuros.

---

## 🌐 Cómo ejecutar la Suite localmente:

1. Ejecutar en la terminal del proyecto:
   ```bash
   python3 -m http.server 8000
   ```
2. Abrir en el navegador: `http://localhost:8000`

---

## 🚀 Hoja de Ruta (Roadmap)

- [x] **Fase 0: Configuración Inicial**
  - Repositorio Git y documentación inicial.
- [x] **Fase 1: Análisis Exploratorio de Datos (EDA)**
  - Script de análisis inicial.
- [x] **Fase 2: Motor de Recomendación Estratégica con IA**
  - Matriz de diagnóstico y recomendaciones.
- [x] **Fase 3: Dashboard Web Interactivo**
  - Dashboard web con interfaz visual.
- [x] **Fase 4: Suite 360° Completa & Consultor IA Virtual**
  - Procesamiento de los 24 SKUs y canales en [analisis_ventas.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/analisis_ventas.py).
  - Consultor Virtual de IA conversacional e integrativo en [app.js](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/app.js).
  - Pestañas 360°, filtros avanzados y función de exportación a PDF para el cliente.

---

*Proyecto desarrollado con enfoque pedagógico para el Curso de Programación con IA.*

# Análisis Estratégico de Ventas E-commerce - Tienda de Ropa (Argentina) 👕🛒

Este proyecto forma parte del **Curso de Programación con Inteligencia Artificial**. Simula un caso de uso real de consultoría de datos para una tienda de indumentaria en Argentina.

---

## 🎯 Contexto del Proyecto

Un comercio minorista/e-commerce nos entrega su dataset de ventas (`ventas_ecommerce_ropa_argentina_5000.csv`) con **5.000 registros de transacciones**.

Como suele ocurrir en pequeñas y medianas empresas, la información incluye múltiples canales de venta, promociones, costos y devoluciones entremezclados. Al cliente le resulta difícil identificar aspectos clave como:
1. **¿Cuál es el producto menos vendido o de menor rendimiento?**
2. **¿Por qué razones no está teniendo rotación?** (precio, canal, mala reseña, estacionalidad, devoluciones).
3. **¿Qué plan de acción estratégico impulsado por IA se debe implementar para potenciarlo o liquidar stock?**

---

## 📊 Estructura de los Datos (`ventas_ecommerce_ropa_argentina_5000.csv`)

El archivo cuenta con las siguientes dimensiones principales:
* **Identificadores:** `id_linea`, `id_pedido`, `id_cliente`.
* **Fechas y Tiempos:** `fecha_pedido`, `hora_pedido`.
* **Estado de Pedido:** `Entregado`, `Procesando`, `Enviado`, `Devuelto`, `Cancelado`.
* **Cliente:** `genero_cliente`, `rango_edad`, `ciudad`, `provincia`, `cliente_nuevo`.
* **Producto:** `sku`, `producto`, `categoria`, `subcategoria`, `temporada`, `color`, `talle`.
* **Financiero (ARS):** `precio_unitario_ars`, `descuento_pct`, `importe_bruto_ars`, `importe_descuento_ars`, `ingreso_neto_ars`, `costo_unitario_ars`, `costo_total_ars`, `margen_bruto_ars`.
* **Comercial:** `canal_venta`, `medio_pago`, `cuotas`, `codigo_promocional`, `campana`.
* **Logística y Calidad:** `tipo_envio`, `costo_envio_ars`, `plazo_entrega_dias`, `devuelto`, `motivo_devolucion`, `calificacion_cliente`.

---

## 🔍 Resultados del Análisis EDA (Fase 1)

Al ejecutar el script de análisis ([analisis_ventas.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/analisis_ventas.py)), se procesaron las 5.000 transacciones y se identificó el **Top 5 de productos menos vendidos**:

| Producto | Unidades Vendidas | Ingreso Neto (ARS) | Tasa de Devolución | Rating Promedio |
| :--- | :---: | :---: | :---: | :---: |
| **Jean wide leg** 🔻 | **202** | **$8.890.475,17** | **12.22%** | **4.06 / 5** |
| **Jean recto** | 202 | $8.757.889,72 | 8.38% | 4.23 / 5 |
| **Pollera denim** | 203 | $7.078.658,14 | 10.33% | 4.09 / 5 |
| **Cinturón clásico** | 208 | $3.806.573,65 | 8.15% | 4.36 / 5 |
| **Vestido fiesta** | 208 | $21.159.324,74 | 4.84% | 4.02 / 5 |

### 📌 Diagnóstico del Producto Más Crítico: `Jean wide leg`
1. **Baja Rotación:** Con apenas 202 unidades vendidas, es el producto con menor volumen.
2. **Alta Tasa de Devolución (12.22%):** Supera significativamente el promedio general. Principales motivos:
   * **Talle incorrecto (36.3%)**
   * **No era lo esperado (27.2%)**
3. **Distribución por Canales:** La gran mayoría de ventas ocurre en la *Tienda Online* (109 u.), mientras que en *Instagram Shopping* (18 u.) y *Local Córdoba* (19 u.) casi no tiene salida.

---

## 💡 Recomendaciones Estratégicas de IA (Fase 2)

A través de [generar_estrategia_ia.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/generar_estrategia_ia.py) y su salida en [recomendaciones_ia.json](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/recomendaciones_ia.json), definimos las siguientes acciones priorizadas:

### 👖 Acciones para `Jean wide leg` (Prioridad Máxima)
* 📏 **Ficha de Producto e Inteligencia de Talles:** Implementar calculadora interactiva de talles y tiros de pantalón para reducir el 36% de devoluciones por talle.
* 📸 **Contenido Audiovisual (Reels / TikTok):** Producir videos con modelos reales de diferentes estaturas mostrando la caída de la prenda ("No era lo esperado").
* 🎁 **Estrategia de Venta Cruzada (Bundle):** *"Combo Trend"* -> Jean Wide Leg + Top Morley / Remera Básica con 20% OFF en la segunda unidad.
* 🛍️ **Activación en Locales Físicos:** Perchero exclusivo en Palermo y Córdoba con incentivo de prueba presencial ("Probátelo y llevate 15% OFF").

### 🛍️ Acciones para el resto de Productos Rezagados
* **Cinturón clásico:** Implementar *Order Bump / Add-on* en carrito de compras (30% OFF al llevar cualquier pantalón).
* **Pollera denim:** Lanzar campaña de outfits de transición (*Otoño-Invierno*) combinados con sweaters y botas.
* **Vestido fiesta:** Activar canal VIP de asesoramiento personalizado por WhatsApp y pauta digital segmentada (Meta Ads para eventos).

---

## 🚀 Hoja de Ruta (Roadmap)

- [x] **Fase 0: Configuración Inicial**
  - Inicialización del repositorio Git.
  - Documentación inicial del proyecto y estructura de datos (`README.md`).
- [x] **Fase 1: Análisis Exploratorio de Datos (EDA)**
  - Script en Python ([analisis_ventas.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/analisis_ventas.py)) para limpieza y filtrado de transacciones.
  - Métricas agregadas generadas en [resumen_productos.csv](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/resumen_productos.csv).
  - Identificación del Top 5 de productos menos vendidos y exportación de [diagnostico_estrategico.json](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/diagnostico_estrategico.json).
- [x] **Fase 2: Motor de Recomendación Estratégica con IA**
  - Creación del script [generar_estrategia_ia.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/generar_estrategia_ia.py).
  - Matriz de diagnóstico y generación de recomendaciones en [recomendaciones_ia.json](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/recomendaciones_ia.json).
- [ ] **Fase 3: Dashboard Interactivo Web**
  - Interfaz visual moderna para exploración interactiva del cliente.
  - Gráficos por canal, temporada y categoría.
  - Simulación de impacto de estrategias en tiempo real.

---

## 🛠️ Tecnologías Utilizadas

* **Python 3 / Pandas** (Procesamiento de datos).
* **Git** (Control de versiones incremental).
* **HTML / Vanilla CSS / JavaScript** (Dashboard interactivo).

---

*Proyecto desarrollado con enfoque pedagógico para el Curso de Programación con IA.*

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

## 🚀 Hoja de Ruta (Roadmap)

- [x] **Fase 0: Configuración Inicial**
  - Inicialización del repositorio Git.
  - Documentación inicial del proyecto y estructura de datos (`README.md`).
- [ ] **Fase 1: Análisis Exploratorio de Datos (EDA)**
  - Script en Python (`pandas`) para limpieza y filtrado de transacciones válidas.
  - Métricas agregadas: unidades vendidas, ingresos netos, margen bruto y tasa de devolución.
  - Identificación del Top 5 de productos menos vendidos e ineficientes.
- [ ] **Fase 2: Motor de Recomendación Estratégica con IA**
  - Matriz de diagnóstico (Precio vs. Calidad vs. Devoluciones vs. Canal).
  - Generación de estrategias de venta cruzada (Bundling), promociones focalizadas y ajuste de ficha de producto.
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

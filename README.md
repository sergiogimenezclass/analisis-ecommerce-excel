# Suite 360° de Inteligencia Comercial & Consultoría IA - Tienda de Ropa (Argentina) 👕🛒

Este proyecto forma parte del **Curso de Programación con Inteligencia Artificial**. Evoluciona desde el análisis plano de un Excel/CSV tradicional hasta una **Arquitectura Relacional en Base de Datos SQL (SQLite)** y una **Suite Web 360° de Inteligencia de Negocio y Consultoría Virtual**.

---

## 🔀 Dualidad de Fuentes de Datos (Evolución V1 vs. V2)

Para mostrar el progreso pedagógico en el curso, el proyecto mantiene disponible la **dualidad de fuentes de datos** sin que una pise a la otra:

| Dimensión | 📄 Módulo V1: Excel / CSV | 🗄️ Módulo V2: Base de Datos SQL (SQLite) |
| :--- | :--- | :--- |
| **Fuente de Origen** | `ventas_ecommerce_ropa_argentina_5000.csv` | `ecommerce.db` (SQLite Relacional) |
| **Estructura** | Tabla plana de 5.000 filas y 39 columnas | **3 Tablas Normalizadas:** `clientes`, `productos` y `ventas` |
| **Procesamiento** | Pandas dataframe directo | Consultas SQL relacionales (`JOIN`, `GROUP BY`, `SUM`) |
| **Comando de Ejecución** | `python3 analisis_ventas.py --fuente excel` | `python3 analisis_ventas.py --fuente sql` |

---

## 🗄️ Estructura de la Base de Datos Relacional (`ecommerce.db`)

Los datos planos del Excel fueron normalizados y migrados mediante [crear_base_sql.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/crear_base_sql.py) en 3 tablas:

1. **`clientes`:** `id_cliente` (PK), `genero`, `rango_edad`, `ciudad`, `provincia`, `pais`, `cliente_nuevo`.
2. **`productos`:** `sku` (PK), `producto`, `categoria`, `subcategoria`, `temporada`, `color`, `talle`, `precio_unitario_ars`, `costo_unitario_ars`.
3. **`ventas`:** `id_linea` (PK), `id_pedido`, `fecha_pedido`, `estado_pedido`, `id_cliente` (FK), `sku` (FK), `cantidad`, `descuento_pct`, `ingreso_neto_ars`, `canal_venta`, `medio_pago`, `devuelto`, `motivo_devolucion`.

### 💡 Ejemplo de Consulta SQL Principal ([consultas_sql.sql](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/consultas_sql.sql)):
```sql
SELECT 
    p.producto,
    p.categoria,
    SUM(v.cantidad) AS unidades_vendidas,
    ROUND(SUM(v.ingreso_neto_ars), 2) AS ingreso_neto_total_ars,
    ROUND((COUNT(CASE WHEN v.devuelto = 'Sí' THEN 1 END) * 100.0 / COUNT(v.id_linea)), 2) AS tasa_devolucion_pct
FROM ventas v
JOIN productos p ON v.sku = p.sku
WHERE v.estado_pedido != 'Cancelado'
GROUP BY p.producto
ORDER BY unidades_vendidas ASC
LIMIT 5;
```

---

## 🎯 Contexto y Valor para el Cliente

Un cliente nos entrega las ventas de su tienda de indumentaria con **5.000 registros de transacciones**.

La suite ofrece un **diagnóstico estratégico integral 360°** que responde:
1. **Matriz Completa de Productos (24 SKUs):** Clasificación tipo BCG con Semáforo (Estrella ⭐, Vaca Lechera 🐮, Oportunidad 💎, Rezagado 🟡 y Crítico 🔴).
2. **Diagnóstico Geográfico y Canales:** Comparativa de volumen y margen entre *Tienda Online*, *Instagram Shopping*, *Marketplace* y *Locales Físicos* (Palermo y Córdoba).
3. **Análisis de Devoluciones:** El 36.3% de las devoluciones ocurren por "Talle incorrecto". Se proponen soluciones concretas de software para reducir esa pérdida.
4. **Consultor Virtual de IA Interactivo:** Chatbot donde el dueño puede hacer preguntas en lenguaje natural sobre su negocio o consultas SQL.
5. **Simulador de Impacto Estratégico:** Calculadora interactiva para proyectar volumen e ingresos netos futuros.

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

## 🚀 Guía Paso a Paso: ¿Cómo descargar y usar este proyecto?

### 🌟 Opción 1: Abrir el Dashboard Interactivo en 1 Clic (Sin Instalar Nada)
1. Descargá o cloná este repositorio en tu computadora.
2. Abrí la carpeta del proyecto.
3. Hacé **doble clic en el archivo [index.html](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/index.html)**.
4. ¡Listo! Se abrirá automáticamente en tu navegador (Chrome, Edge, Safari o Firefox).

---

### 🗄️ Opción 2: Probar los Motores en Python (Excel vs. SQL)
Si querés ver el código en Python y comparar cómo se consulta el Excel vs. la BD SQL:
1. Crear el entorno y activar dependencias:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install pandas
   ```
2. Migrar los datos y crear la BD SQLite:
   ```bash
   python3 crear_base_sql.py
   ```
3. Correr el análisis desde **Excel / CSV**:
   ```bash
   python3 analisis_ventas.py --fuente excel
   python3 generar_estrategia_ia.py
   ```
4. Correr el análisis desde **Base de Datos SQL**:
   ```bash
   python3 analisis_ventas.py --fuente sql
   python3 generar_estrategia_ia.py
   ```

---

## 🗺️ Hoja de Ruta del Proyecto (Roadmap)

- [x] **Fase 0: Configuración Inicial**
  - Repositorio Git y documentación pedagógica.
- [x] **Fase 1: Análisis Exploratorio de Datos (EDA)**
  - Script en Python para limpieza de 5.000 ventas en Excel.
- [x] **Fase 2: Motor de Recomendación Estratégica con IA**
  - Diagnóstico de causas y matriz estratégica.
- [x] **Fase 3: Dashboard Web Interactivo**
  - Desarrollo de interfaz moderna con Glassmorphism.
- [x] **Fase 4: Suite 360° Completa & Consultor IA Virtual**
  - Procesamiento de los 24 SKUs, canales, geografía y Chatbot de IA.
- [x] **Fase 5: Arquitectura Relacional SQL (Módulo Dual)**
  - Normalización a SQLite (`ecommerce.db`), consultas SQL relacionales (`consultas_sql.sql`) y motor dual (`--fuente sql`).

---

*Proyecto desarrollado con enfoque pedagógico para el Curso de Programación con IA.*

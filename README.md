# Suite 360° de Inteligencia Comercial & Consultoría IA - Tienda de Ropa (Argentina) 👕🛒

Este proyecto forma parte del **Curso de Programación con Inteligencia Artificial**. Transforma un dataset masivo de 5.000 ventas de un comercio minorista/e-commerce en una **Suite 360° de Inteligencia de Negocio y Consultoría Virtual**.

---

## 📁 Estructura del Proyecto (Limpia y Modular)

El proyecto cuenta con una arquitectura organizada por responsabilidades:

```text
analisis-ecommerce-excel/
├── data/                      # 📊 Todos los archivos de datos
│   ├── raw/                   # Dataset original (Excel / CSV)
│   │   └── ventas_ecommerce_ropa_argentina_5000.csv
│   ├── database/              # Base de datos relacional SQLite
│   │   └── ecommerce.db
│   └── processed/             # Reportes y salidas generadas por la IA
│       ├── diagnostico_completo.json
│       ├── recomendaciones_ia.json
│       └── resumen_productos.csv
│
├── sql/                       # 🗄️ Consultas y Scripts SQL
│   └── consultas_sql.sql      # Queries SQL documentadas para la clase
│
├── src/                       # 🐍 Código Fuente en Python (Procesamiento e IA)
│   ├── crear_base_sql.py      # Migración CSV -> SQLite
│   ├── analisis_ventas.py     # Motor Dual (Excel / SQL)
│   └── generar_estrategia_ia.py # Motor de Recomendación IA
│
├── web/                       # 💻 Frontend / Dashboard Web Interactivo
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── index.html                 # Acceso directo al Dashboard Web
├── .gitignore
└── README.md                  # 📖 Documentación principal del proyecto
```

---

## 🔀 Dualidad de Fuentes de Datos (Evolución V1 vs. V2)

| Dimensión | 📄 Módulo V1: Excel / CSV | 🗄️ Módulo V2: Base de Datos SQL (SQLite) |
| :--- | :--- | :--- |
| **Fuente de Origen** | `data/raw/ventas_ecommerce_ropa_argentina_5000.csv` | `data/database/ecommerce.db` |
| **Estructura** | Tabla plana de 5.000 filas | **3 Tablas Normalizadas:** `clientes`, `productos` y `ventas` |
| **Procesamiento** | Pandas dataframe directo | Consultas SQL relacionales (`JOIN`, `GROUP BY`, `SUM`) |
| **Comando de Ejecución** | `python3 src/analisis_ventas.py --fuente excel` | `python3 src/analisis_ventas.py --fuente sql` |

---

## 🗄️ Base de Datos Relacional (`data/database/ecommerce.db`)

Los datos planos del Excel fueron normalizados y migrados mediante [src/crear_base_sql.py](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/src/crear_base_sql.py) en 3 tablas:

1. **`clientes`:** `id_cliente` (PK), `genero`, `rango_edad`, `ciudad`, `provincia`, `pais`, `cliente_nuevo`.
2. **`productos`:** `sku` (PK), `producto`, `categoria`, `subcategoria`, `temporada`, `color`, `talle`, `precio_unitario_ars`, `costo_unitario_ars`.
3. **`ventas`:** `id_linea` (PK), `id_pedido`, `fecha_pedido`, `estado_pedido`, `id_cliente` (FK), `sku` (FK), `cantidad`, `descuento_pct`, `ingreso_neto_ars`, `canal_venta`, `medio_pago`, `devuelto`, `motivo_devolucion`.

### 💡 Ejemplo de Consulta SQL Principal ([sql/consultas_sql.sql](file:///home/sergio/Documents/src/programador%20con%20IA/analisis-ecommerce-excel/sql/consultas_sql.sql)):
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
4. ¡Listo! Se abrirá automáticamente en tu navegador.

---

### 🗄️ Opción 2: Probar los Motores en Python (`src/`)
1. Crear el entorno y activar dependencias:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install pandas
   ```
2. Migrar los datos y crear la BD SQLite:
   ```bash
   python3 src/crear_base_sql.py
   ```
3. Correr el análisis desde **Excel / CSV**:
   ```bash
   python3 src/analisis_ventas.py --fuente excel
   python3 src/generar_estrategia_ia.py
   ```
4. Correr el análisis desde **Base de Datos SQL**:
   ```bash
   python3 src/analisis_ventas.py --fuente sql
   python3 src/generar_estrategia_ia.py
   ```

---

*Proyecto desarrollado con enfoque pedagógico para el Curso de Programación con IA.*

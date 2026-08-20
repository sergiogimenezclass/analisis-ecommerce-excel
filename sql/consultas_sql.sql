-- =====================================================================
-- CONSULTAS SQL DE INTELIGENCIA DE NEGOCIO (E-COMMERCE INDUMENTARIA)
-- Diseñado para el Curso de Programación con Inteligencia Artificial
-- Base de Datos: ecommerce.db (SQLite / Relacional)
-- =====================================================================

-- ---------------------------------------------------------------------
-- QUERY 1: Ranking de Productos Menos Vendidos (Top 5 Críticos)
-- Realiza un JOIN entre 'ventas' y 'productos', filtra pedidos no cancelados,
-- agrupa por nombre de producto y calcula unidades, ingresos y % de devolución.
-- ---------------------------------------------------------------------
SELECT 
    p.producto,
    p.categoria,
    SUM(v.cantidad) AS unidades_vendidas,
    ROUND(SUM(v.ingreso_neto_ars), 2) AS ingreso_neto_total_ars,
    ROUND(SUM(v.margen_bruto_ars), 2) AS margen_bruto_total_ars,
    ROUND((COUNT(CASE WHEN v.devuelto = 'Sí' THEN 1 END) * 100.0 / COUNT(v.id_linea)), 2) AS tasa_devolucion_pct,
    ROUND(AVG(v.calificacion_cliente), 2) AS rating_promedio
FROM ventas v
JOIN productos p ON v.sku = p.sku
WHERE v.estado_pedido != 'Cancelado'
GROUP BY p.producto
ORDER BY unidades_vendidas ASC
LIMIT 5;

-- ---------------------------------------------------------------------
-- QUERY 2: Rentabilidad y Desempeño por Canal de Venta
-- ---------------------------------------------------------------------
SELECT 
    v.canal_venta,
    COUNT(DISTINCT v.id_pedido) AS total_pedidos,
    SUM(v.cantidad) AS unidades_vendidas,
    ROUND(SUM(v.ingreso_neto_ars), 2) AS ingreso_neto_total_ars,
    ROUND(AVG(v.ingreso_neto_ars), 2) AS ticket_promedio_ars,
    ROUND((COUNT(CASE WHEN v.devuelto = 'Sí' THEN 1 END) * 100.0 / COUNT(v.id_linea)), 2) AS tasa_devolucion_pct
FROM ventas v
WHERE v.estado_pedido != 'Cancelado'
GROUP BY v.canal_venta
ORDER BY ingreso_neto_total_ars DESC;

-- ---------------------------------------------------------------------
-- QUERY 3: Diagnóstico de Devoluciones del Producto Crítico ('Jean wide leg')
-- Muestra las causas por las cuales los clientes devuelven este pantalón.
-- ---------------------------------------------------------------------
SELECT 
    v.motivo_devolucion,
    COUNT(v.id_linea) AS cantidad_devoluciones,
    ROUND((COUNT(v.id_linea) * 100.0 / (SELECT COUNT(*) FROM ventas v2 JOIN productos p2 ON v2.sku = p2.sku WHERE p2.producto = 'Jean wide leg' AND v2.devuelto = 'Sí')), 2) AS porcentaje_del_total
FROM ventas v
JOIN productos p ON v.sku = p.sku
WHERE p.producto = 'Jean wide leg' AND v.devuelto = 'Sí'
GROUP BY v.motivo_devolucion
ORDER BY cantidad_devoluciones DESC;

-- ---------------------------------------------------------------------
-- QUERY 4: Comportamiento de Clientes por Provincia (JOIN con Tabla 'clientes')
-- ---------------------------------------------------------------------
SELECT 
    c.provincia,
    COUNT(DISTINCT c.id_cliente) AS cantidad_clientes,
    COUNT(DISTINCT v.id_pedido) AS total_pedidos,
    ROUND(SUM(v.ingreso_neto_ars), 2) AS facturacion_total_ars
FROM ventas v
JOIN clientes c ON v.id_cliente = c.id_cliente
WHERE v.estado_pedido != 'Cancelado'
GROUP BY c.provincia
ORDER BY facturacion_total_ars DESC;

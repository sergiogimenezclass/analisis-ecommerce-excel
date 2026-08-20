#!/usr/bin/env python3
"""
src/analisis_ventas.py (Motor Dual: Excel / CSV vs. SQL Relacional)
Soporta análisis desde el CSV tradicional o desde la Base de Datos SQLite (ecommerce.db).

Uso:
  python3 src/analisis_ventas.py --fuente excel
  python3 src/analisis_ventas.py --fuente sql
"""

import pandas as pd
import sqlite3
import json
import argparse
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, "data", "raw", "ventas_ecommerce_ropa_argentina_5000.csv")
DB_PATH = os.path.join(BASE_DIR, "data", "database", "ecommerce.db")
OUTPUT_COMPLETO_JSON = os.path.join(BASE_DIR, "data", "processed", "diagnostico_completo.json")
OUTPUT_SUMMARY_CSV = os.path.join(BASE_DIR, "data", "processed", "resumen_productos.csv")

def analizar_desde_excel():
    print("\n📄 Ejecutando Análisis de Datos desde FUENTE: EXCEL / CSV...")
    if not os.path.exists(CSV_PATH):
        raise FileNotFoundError(f"No se encontró {CSV_PATH}")

    df = pd.read_csv(CSV_PATH)
    df_validos = df[df['estado_pedido'] != 'Cancelado'].copy()

    prod_df = df_validos.groupby('producto').agg(
        categoria=('categoria', 'first'),
        subcategoria=('subcategoria', 'first'),
        unidades_vendidas=('cantidad', 'sum'),
        pedidos_totales=('id_pedido', 'nunique'),
        ingreso_bruto=('importe_bruto_ars', 'sum'),
        descuentos=('importe_descuento_ars', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum'),
        costo_total=('costo_total_ars', 'sum'),
        margen_bruto=('margen_bruto_ars', 'sum'),
        devoluciones=('devuelto', lambda s: (s == 'Sí').sum()),
        rating_promedio=('calificacion_cliente', 'mean')
    ).reset_index()

    prod_df['tasa_devolucion_pct'] = (prod_df['devoluciones'] / prod_df['pedidos_totales'] * 100).round(2)
    prod_df['margen_pct'] = (prod_df['margen_bruto'] / prod_df['ingreso_neto'].replace(0, 1) * 100).round(2)
    prod_df['rating_promedio'] = prod_df['rating_promedio'].round(2)

    return df_validos, prod_df, "Excel / CSV"

def analizar_desde_sql():
    print("\n🗄️ Ejecutando Análisis de Datos desde FUENTE: BASE DE DATOS SQL (SQLite)...")
    if not os.path.exists(DB_PATH):
        print("⚠️ No se encontró ecommerce.db. Generando base de datos...")
        sys.path.append(os.path.join(BASE_DIR, "src"))
        import crear_base_sql
        crear_base_sql.migrar_csv_a_sql()

    conn = sqlite3.connect(DB_PATH)
    
    query_productos = """
    SELECT 
        p.producto,
        p.categoria,
        p.subcategoria,
        SUM(v.cantidad) AS unidades_vendidas,
        COUNT(DISTINCT v.id_pedido) AS pedidos_totales,
        ROUND(SUM(v.importe_bruto_ars), 2) AS ingreso_bruto,
        ROUND(SUM(v.importe_descuento_ars), 2) AS descuentos,
        ROUND(SUM(v.ingreso_neto_ars), 2) AS ingreso_neto,
        ROUND(SUM(v.costo_total_ars), 2) AS costo_total,
        ROUND(SUM(v.margen_bruto_ars), 2) AS margen_bruto,
        COUNT(CASE WHEN v.devuelto = 'Sí' THEN 1 END) AS devoluciones,
        ROUND(AVG(v.calificacion_cliente), 2) AS rating_promedio
    FROM ventas v
    JOIN productos p ON v.sku = p.sku
    WHERE v.estado_pedido != 'Cancelado'
    GROUP BY p.producto;
    """
    
    prod_df = pd.read_sql_query(query_productos, conn)
    prod_df['tasa_devolucion_pct'] = (prod_df['devoluciones'] / prod_df['pedidos_totales'] * 100).round(2)
    prod_df['margen_pct'] = (prod_df['margen_bruto'] / prod_df['ingreso_neto'].replace(0, 1) * 100).round(2)

    df_validos = pd.read_sql_query("SELECT v.*, c.provincia FROM ventas v JOIN clientes c ON v.id_cliente = c.id_cliente WHERE v.estado_pedido != 'Cancelado';", conn)
    conn.close()

    return df_validos, prod_df, "Base de Datos SQL (SQLite)"

def clasificar_productos(prod_df):
    unidades_mediana = prod_df['unidades_vendidas'].median()
    margen_mediana = prod_df['margen_pct'].median()

    def clasificar(row):
        if row['tasa_devolucion_pct'] > 11.0:
            return "Crítico (Alta Devolución) 🔴"
        elif row['unidades_vendidas'] >= unidades_mediana and row['margen_pct'] >= margen_mediana:
            return "Estrella ⭐ (Bestseller)"
        elif row['unidades_vendidas'] >= unidades_mediana:
            return "Vaca Lechera 🐮 (Alto Volumen)"
        elif row['margen_pct'] >= margen_mediana:
            return "Oportunidad 💎 (Alto Margen)"
        else:
            return "Rezagado 🟡 (Baja Rotación)"

    prod_df['clasificacion'] = prod_df.apply(clasificar, axis=1)
    return prod_df.sort_values(by='unidades_vendidas', ascending=False)

def generar_reporte(fuente="excel"):
    os.makedirs(os.path.dirname(OUTPUT_COMPLETO_JSON), exist_ok=True)

    if fuente.lower() == "sql":
        df_validos, prod_df, fuente_nombre = analizar_desde_sql()
    else:
        df_validos, prod_df, fuente_nombre = analizar_desde_excel()

    prod_df_sorted = clasificar_productos(prod_df)
    prod_df_sorted.to_csv(OUTPUT_SUMMARY_CSV, index=False)

    canal_df = df_validos.groupby('canal_venta').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum'),
        devoluciones=('devuelto', lambda s: (s == 'Sí').sum()),
        pedidos=('id_pedido', 'nunique')
    ).reset_index()
    canal_df['tasa_devolucion_pct'] = (canal_df['devoluciones'] / canal_df['pedidos'] * 100).round(2)
    canal_df['ticket_promedio'] = (canal_df['ingreso_neto'] / canal_df['pedidos']).round(2)

    prov_df = df_validos.groupby('provincia').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum')
    ).reset_index().sort_values(by='ingreso_neto', ascending=False)

    diagnostico_completo = {
        "fuente_origen": fuente_nombre,
        "kpis_globales": {
            "total_ingresos_ars": float(df_validos['ingreso_neto_ars'].sum()),
            "total_unidades": int(df_validos['cantidad'].sum()),
            "total_pedidos": int(df_validos['id_pedido'].nunique()),
            "tasa_devolucion_global_pct": round(((df_validos['devuelto'] == 'Sí').sum() / df_validos['id_pedido'].nunique()) * 100, 2),
            "ticket_medio_ars": round(df_validos['ingreso_neto_ars'].sum() / df_validos['id_pedido'].nunique(), 2),
            "total_productos_distintos": len(prod_df)
        },
        "productos": prod_df_sorted.to_dict(orient='records'),
        "canales": canal_df.to_dict(orient='records'),
        "provincias": prov_df.to_dict(orient='records')
    }

    with open(OUTPUT_COMPLETO_JSON, 'w', encoding='utf-8') as f:
        json.dump(diagnostico_completo, f, ensure_ascii=False, indent=2)

    print(f"✅ Diagnóstico procesado usando [{fuente_nombre}] y guardado en '{OUTPUT_COMPLETO_JSON}'.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Análisis Dual de Ventas: Excel vs SQL")
    parser.add_argument("--fuente", choices=["excel", "sql"], default="excel", help="Fuente de datos origen: 'excel' o 'sql'")
    args = parser.parse_args()

    generar_reporte(args.fuente)

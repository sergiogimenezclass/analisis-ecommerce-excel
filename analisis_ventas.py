#!/usr/bin/env python3
"""
analisis_ventas.py
Script de análisis de datos para el e-commerce de indumentaria.
Identifica los productos menos vendidos, analiza los motivos y genera métricas clave.
"""

import pandas as pd
import json
import os

DATASET_PATH = "ventas_ecommerce_ropa_argentina_5000.csv"
OUTPUT_SUMMARY_CSV = "resumen_productos.csv"
OUTPUT_DIAGNOSTICO_JSON = "diagnostico_estrategico.json"

def cargar_datos(filepath):
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"No se encontró el archivo {filepath}")
    df = pd.read_csv(filepath)
    return df

def analizar_ventas(df):
    print("=" * 60)
    print(" 📊 ANÁLISIS ESTRATÉGICO DE VENTAS - TIENDA DE ROPA (ARGENTINA)")
    print("=" * 60)
    print(f"Total de registros cargados: {len(df):,}")

    # 1. Limpieza de datos y clasificación de estados
    # Pedidos válidos para ventas: Entregado, Enviado, Procesando (excluyendo Cancelados)
    df_validos = df[df['estado_pedido'] != 'Cancelado'].copy()
    
    # 2. Agrupación por producto
    resumen = df_validos.groupby('producto').agg(
        unidades_vendidas=('cantidad', 'sum'),
        transacciones=('id_linea', 'count'),
        ingreso_bruto_total=('importe_bruto_ars', 'sum'),
        descuento_total=('importe_descuento_ars', 'sum'),
        ingreso_neto_total=('ingreso_neto_ars', 'sum'),
        costo_total=('costo_total_ars', 'sum'),
        margen_bruto_total=('margen_bruto_ars', 'sum'),
        devoluciones=('devuelto', lambda s: (s == 'Sí').sum()),
        rating_promedio=('calificacion_cliente', 'mean')
    ).reset_index()

    # Calcular métricas derivadas
    resumen['tasa_devolucion_pct'] = (resumen['devoluciones'] / resumen['transacciones'] * 100).round(2)
    resumen['margen_pct'] = (resumen['margen_bruto_total'] / resumen['ingreso_neto_total'].replace(0, 1) * 100).round(2)
    resumen['precio_promedio_venta'] = (resumen['ingreso_bruto_total'] / resumen['unidades_vendidas'].replace(0, 1)).round(2)
    resumen['rating_promedio'] = resumen['rating_promedio'].round(2)

    # Ordenar por unidades vendidas de menor a mayor
    resumen_ordenado = resumen.sort_values(by='unidades_vendidas', ascending=True)

    # Guardar resumen en CSV
    resumen_ordenado.to_csv(OUTPUT_SUMMARY_CSV, index=False)
    print(f"\n✅ Resumen por producto guardado en '{OUTPUT_SUMMARY_CSV}'")

    # 3. Identificar Top 5 Menos Vendidos
    top_menos_vendidos = resumen_ordenado.head(5)

    print("\n🔻 TOP 5 PRODUCTOS MENOS VENDIDOS (por Unidades Vendidas):")
    print("-" * 75)
    for idx, row in top_menos_vendidos.iterrows():
        print(f"📦 Producto: {row['producto']}")
        print(f"   • Unidades Vendidas: {row['unidades_vendidas']} u.")
        print(f"   • Ingreso Neto Total: ${row['ingreso_neto_total']:,.2f} ARS")
        print(f"   • Margen Bruto Total: ${row['margen_bruto_total']:,.2f} ARS ({row['margen_pct']}%)")
        print(f"   • Tasa Devolución: {row['tasa_devolucion_pct']}% ({row['devoluciones']} devueltos)")
        print(f"   • Rating Promedio: {row['rating_promedio']} / 5.0")
        print("-" * 75)

    # 4. Diagnóstico detallado del Producto Más Crítico (#1 Menos Vendido)
    producto_critico_nombre = top_menos_vendidos.iloc[0]['producto']
    df_critico = df_validos[df_validos['producto'] == producto_critico_nombre]

    # Canales de venta del producto crítico
    canales = df_critico.groupby('canal_venta')['cantidad'].sum().to_dict()
    
    # Motivos de devolución
    motivos_dev = df_critico[df_critico['devuelto'] == 'Sí']['motivo_devolucion'].value_counts().to_dict()

    # Ventas por temporada
    temporadas = df_critico.groupby('temporada')['cantidad'].sum().to_dict()

    diagnostico = {
        "producto_critico": producto_critico_nombre,
        "unidades_vendidas": int(top_menos_vendidos.iloc[0]['unidades_vendidas']),
        "ingreso_neto_ars": float(top_menos_vendidos.iloc[0]['ingreso_neto_total']),
        "margen_bruto_ars": float(top_menos_vendidos.iloc[0]['margen_bruto_total']),
        "tasa_devolucion_pct": float(top_menos_vendidos.iloc[0]['tasa_devolucion_pct']),
        "rating_promedio": float(top_menos_vendidos.iloc[0]['rating_promedio']) if not pd.isna(top_menos_vendidos.iloc[0]['rating_promedio']) else 0.0,
        "ventas_por_canal": canales,
        "ventas_por_temporada": temporadas,
        "motivos_devolucion": motivos_dev,
        "ranking_menos_vendidos": top_menos_vendidos[['producto', 'unidades_vendidas', 'ingreso_neto_total', 'tasa_devolucion_pct']].to_dict(orient='records')
    }

    with open(OUTPUT_DIAGNOSTICO_JSON, 'w', encoding='utf-8') as f:
        json.dump(diagnostico, f, ensure_ascii=False, indent=2)

    print(f"\n🧠 Diagnóstico detallado guardado en '{OUTPUT_DIAGNOSTICO_JSON}'")
    return resumen_ordenado, diagnostico

if __name__ == "__main__":
    df = cargar_datos(DATASET_PATH)
    analizar_ventas(df)

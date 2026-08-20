#!/usr/bin/env python3
"""
analisis_ventas.py
Análisis 360° Exhaustivo del Dataset E-commerce (5,000 registros).
Genera métricas por Producto (24 SKUs), Canales, Geografía, Campañas, Medios de Pago y Devoluciones.
"""

import pandas as pd
import json
import os

DATASET_PATH = "ventas_ecommerce_ropa_argentina_5000.csv"
OUTPUT_SUMMARY_CSV = "resumen_productos.csv"
OUTPUT_COMPLETO_JSON = "diagnostico_completo.json"

def cargar_datos(filepath):
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"No se encontró el archivo {filepath}")
    return pd.read_csv(filepath)

def ejecutar_analisis_360():
    df = cargar_datos(DATASET_PATH)
    print("=" * 70)
    print(" 🚀 INICIANDO ANÁLISIS 360° EXHAUSTIVO DEL E-COMMERCE DE ROPA")
    print("=" * 70)

    # Filtrar transacciones no canceladas para métricas operativas
    df_validos = df[df['estado_pedido'] != 'Cancelado'].copy()
    
    # ---------------------------------------------------------
    # 1. ANÁLISIS DE PRODUCTOS (TODOS LOS 24 PRODUCTOS DEL EXCEL)
    # ---------------------------------------------------------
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
        rating_promedio=('calificacion_cliente', 'mean'),
        precio_unidad=('precio_unitario_ars', 'mean')
    ).reset_index()

    prod_df['tasa_devolucion_pct'] = (prod_df['devoluciones'] / prod_df['pedidos_totales'] * 100).round(2)
    prod_df['margen_pct'] = (prod_df['margen_bruto'] / prod_df['ingreso_neto'].replace(0, 1) * 100).round(2)
    prod_df['rating_promedio'] = prod_df['rating_promedio'].round(2)
    prod_df['precio_unidad'] = prod_df['precio_unidad'].round(2)

    # Clasificación Matriz BCG / Semáforo de Productos
    unidades_mediana = prod_df['unidades_vendidas'].median()
    margen_mediana = prod_df['margen_pct'].median()

    def clasificar_producto(row):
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

    prod_df['clasificacion'] = prod_df.apply(clasificar_producto, axis=1)
    prod_df_sorted = prod_df.sort_values(by='unidades_vendidas', ascending=False)
    prod_df_sorted.to_csv(OUTPUT_SUMMARY_CSV, index=False)

    # ---------------------------------------------------------
    # 2. ANÁLISIS DE CANALES DE VENTA
    # ---------------------------------------------------------
    canal_df = df_validos.groupby('canal_venta').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum'),
        margen_bruto=('margen_bruto_ars', 'sum'),
        devoluciones=('devuelto', lambda s: (s == 'Sí').sum()),
        pedidos=('id_pedido', 'nunique')
    ).reset_index()
    canal_df['tasa_devolucion_pct'] = (canal_df['devoluciones'] / canal_df['pedidos'] * 100).round(2)
    canal_df['ticket_promedio'] = (canal_df['ingreso_neto'] / canal_df['pedidos']).round(2)

    # ---------------------------------------------------------
    # 3. ANÁLISIS GEOGRÁFICO (PROVINCIAS Y CIUDADES)
    # ---------------------------------------------------------
    prov_df = df_validos.groupby('provincia').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum'),
        pedidos=('id_pedido', 'nunique')
    ).reset_index().sort_values(by='ingreso_neto', ascending=False)

    # ---------------------------------------------------------
    # 4. ANÁLISIS DE CAMPAÑAS Y PROMOCIONES
    # ---------------------------------------------------------
    df_validos['campana_fill'] = df_validos['campana'].fillna('Sin Campaña (Orgánico)')
    camp_df = df_validos.groupby('campana_fill').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum'),
        descuentos_totales=('importe_descuento_ars', 'sum'),
        pedidos=('id_pedido', 'nunique')
    ).reset_index().sort_values(by='ingreso_neto', ascending=False)

    # ---------------------------------------------------------
    # 5. ANÁLISIS DE MEDIOS DE PAGO Y CUOTAS
    # ---------------------------------------------------------
    pago_df = df_validos.groupby('medio_pago').agg(
        pedidos=('id_pedido', 'nunique'),
        ingreso_neto=('ingreso_neto_ars', 'sum')
    ).reset_index().sort_values(by='ingreso_neto', ascending=False)

    cuotas_df = df_validos.groupby('cuotas').agg(
        pedidos=('id_pedido', 'nunique'),
        ingreso_neto=('ingreso_neto_ars', 'sum')
    ).reset_index().sort_values(by='cuotas')

    # ---------------------------------------------------------
    # 6. ANÁLISIS DEMOGRÁFICO (RANGO DE EDAD Y GÉNERO)
    # ---------------------------------------------------------
    edad_df = df_validos.groupby('rango_edad').agg(
        unidades=('cantidad', 'sum'),
        ingreso_neto=('ingreso_neto_ars', 'sum')
    ).reset_index()

    # ---------------------------------------------------------
    # 7. MOTIVOS DE DEVOLUCIÓN GENERALES
    # ---------------------------------------------------------
    dev_motivos = df[df['devuelto'] == 'Sí']['motivo_devolucion'].value_counts().to_dict()

    # Totales Generales KPI
    total_ingresos = float(df_validos['ingreso_neto_ars'].sum())
    total_unidades = int(df_validos['cantidad'].sum())
    total_pedidos = int(df_validos['id_pedido'].nunique())
    total_devoluciones = int((df['devuelto'] == 'Sí').sum())
    tasa_dev_global = round((total_devoluciones / total_pedidos) * 100, 2)
    ticket_medio_global = round(total_ingresos / total_pedidos, 2)

    diagnostico_completo = {
        "kpis_globales": {
            "total_ingresos_ars": total_ingresos,
            "total_unidades": total_unidades,
            "total_pedidos": total_pedidos,
            "tasa_devolucion_global_pct": tasa_dev_global,
            "ticket_medio_ars": ticket_medio_global,
            "total_productos_distintos": len(prod_df)
        },
        "productos": prod_df_sorted.to_dict(orient='records'),
        "canales": canal_df.to_dict(orient='records'),
        "provincias": prov_df.to_dict(orient='records'),
        "campanas": camp_df.to_dict(orient='records'),
        "medios_pago": pago_df.to_dict(orient='records'),
        "cuotas": cuotas_df.to_dict(orient='records'),
        "demografia_edad": edad_df.to_dict(orient='records'),
        "motivos_devolucion_global": dev_motivos
    }

    with open(OUTPUT_COMPLETO_JSON, 'w', encoding='utf-8') as f:
        json.dump(diagnostico_completo, f, ensure_ascii=False, indent=2)

    print(f"✅ Diagnóstico 360° guardado exitosamente en '{OUTPUT_COMPLETO_JSON}'")
    print(f"📊 Se procesaron {len(prod_df)} productos distintos, {len(canal_df)} canales y {len(prov_df)} provincias.")
    return diagnostico_completo

if __name__ == "__main__":
    ejecutar_analisis_360()

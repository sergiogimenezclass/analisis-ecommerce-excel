#!/usr/bin/env python3
"""
src/crear_base_sql.py
Migra los datos planos de data/raw/ventas_ecommerce_ropa_argentina_5000.csv a una 
Base de Datos Relacional SQLite (data/database/ecommerce.db) normalizada en 3 tablas.
"""

import sqlite3
import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, "data", "raw", "ventas_ecommerce_ropa_argentina_5000.csv")
DB_PATH = os.path.join(BASE_DIR, "data", "database", "ecommerce.db")

def migrar_csv_a_sql():
    if not os.path.exists(CSV_PATH):
        raise FileNotFoundError(f"No se encontró el archivo {CSV_PATH}")

    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

    print("=" * 70)
    print(" 🗄️ CREANDO BASE DE DATOS SQL RELACIONAL (data/database/ecommerce.db)")
    print("=" * 70)

    df = pd.read_csv(CSV_PATH)
    print(f"📄 Dataset fuente cargado: {len(df):,} filas.")

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # 1. Tabla CLIENTES
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS clientes (
        id_cliente TEXT PRIMARY KEY,
        genero TEXT,
        rango_edad TEXT,
        ciudad TEXT,
        provincia TEXT,
        pais TEXT,
        cliente_nuevo TEXT
    );
    """)

    # 2. Tabla PRODUCTOS
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS productos (
        sku TEXT PRIMARY KEY,
        producto TEXT,
        categoria TEXT,
        subcategoria TEXT,
        temporada TEXT,
        color TEXT,
        talle TEXT,
        precio_unitario_ars REAL,
        costo_unitario_ars REAL
    );
    """)

    # 3. Tabla VENTAS
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS ventas (
        id_linea TEXT PRIMARY KEY,
        id_pedido TEXT,
        fecha_pedido TEXT,
        hora_pedido TEXT,
        estado_pedido TEXT,
        id_cliente TEXT,
        sku TEXT,
        cantidad INTEGER,
        descuento_pct REAL,
        importe_bruto_ars REAL,
        importe_descuento_ars REAL,
        ingreso_neto_ars REAL,
        costo_total_ars REAL,
        margen_bruto_ars REAL,
        canal_venta TEXT,
        medio_pago TEXT,
        cuotas INTEGER,
        codigo_promocional TEXT,
        campana TEXT,
        tipo_envio TEXT,
        costo_envio_ars REAL,
        plazo_entrega_dias REAL,
        devuelto TEXT,
        motivo_devolucion TEXT,
        calificacion_cliente REAL,
        FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
        FOREIGN KEY (sku) REFERENCES productos(sku)
    );
    """)

    # --- POBLAR TABLA CLIENTES ---
    df_clientes = df[['id_cliente', 'genero_cliente', 'rango_edad', 'ciudad', 'provincia', 'pais', 'cliente_nuevo']].drop_duplicates(subset=['id_cliente']).copy()
    df_clientes.columns = ['id_cliente', 'genero', 'rango_edad', 'ciudad', 'provincia', 'pais', 'cliente_nuevo']
    df_clientes.to_sql('clientes', conn, if_exists='replace', index=False)
    print(f"✅ Tabla 'clientes' poblada con {len(df_clientes):,} registros únicos.")

    # --- POBLAR TABLA PRODUCTOS ---
    df_prods = df[['sku', 'producto', 'categoria', 'subcategoria', 'temporada', 'color', 'talle', 'precio_unitario_ars', 'costo_unitario_ars']].drop_duplicates(subset=['sku']).copy()
    df_prods.to_sql('productos', conn, if_exists='replace', index=False)
    print(f"✅ Tabla 'productos' poblada con {len(df_prods):,} SKUs únicos.")

    # --- POBLAR TABLA VENTAS ---
    df_ventas = df[[
        'id_linea', 'id_pedido', 'fecha_pedido', 'hora_pedido', 'estado_pedido',
        'id_cliente', 'sku', 'cantidad', 'descuento_pct', 'importe_bruto_ars',
        'importe_descuento_ars', 'ingreso_neto_ars', 'costo_total_ars',
        'margen_bruto_ars', 'canal_venta', 'medio_pago', 'cuotas',
        'codigo_promocional', 'campana', 'tipo_envio', 'costo_envio_ars',
        'plazo_entrega_dias', 'devuelto', 'motivo_devolucion', 'calificacion_cliente'
    ]].copy()
    df_ventas.to_sql('ventas', conn, if_exists='replace', index=False)
    print(f"✅ Tabla 'ventas' poblada con {len(df_ventas):,} transacciones.")

    conn.commit()
    conn.close()

    print(f"🎉 Base de datos relacional creada con éxito en '{DB_PATH}'.")

if __name__ == "__main__":
    migrar_csv_a_sql()

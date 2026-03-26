import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query(
  "SELECT `category.code` as categoria, AVG(CAST(value AS DECIMAL(10,2))) as promedio FROM product_v6 GROUP BY `category.code`"
);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'error en tu base de datos' }, { status: 500 });
  }
}
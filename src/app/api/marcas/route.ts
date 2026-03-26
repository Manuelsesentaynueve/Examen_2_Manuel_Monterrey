import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query(
  "SELECT `brand.code` as marca, COUNT(*) as cantidad FROM product_v6 GROUP BY `brand.code`"
);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'error en tu base de datos' }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';
import { getComparison } from '@/lib/db';
import { COMPARISON_TABLE } from '@/lib/data';

export async function GET() {
  try {
    const rows = await getComparison(2023);
    if (rows.length > 0) {
      return NextResponse.json({ rows, source: 'supabase' });
    }
  } catch (_) {
    // fall through
  }

  return NextResponse.json({ rows: COMPARISON_TABLE, source: 'static' });
}

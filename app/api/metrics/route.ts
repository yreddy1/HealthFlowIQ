import { NextRequest, NextResponse } from 'next/server';
import { getMetricsByCategory, getAllMetrics } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');

  try {
    const data = category
      ? await getMetricsByCategory(category)
      : await getAllMetrics();
    const source = data.length > 0 ? 'supabase' : 'empty';
    return NextResponse.json({ metrics: data, source });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? 'Failed to fetch metrics', metrics: [] },
      { status: 500 },
    );
  }
}

import { NextResponse } from 'next/server';
import { getTrends } from '@/lib/db';
import { TREND_DATA } from '@/lib/data';

export async function GET() {
  try {
    const trends = await getTrends();
    if (trends.length > 0) {
      return NextResponse.json({ trends, source: 'supabase' });
    }
  } catch (_) {
    // fall through
  }

  return NextResponse.json({ trends: TREND_DATA, source: 'static' });
}

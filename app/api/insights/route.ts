import { NextResponse } from 'next/server';
import { getInsights } from '@/lib/db';
import { INSIGHTS } from '@/lib/data';

export async function GET() {
  try {
    const insights = await getInsights();
    if (insights.length > 0) {
      return NextResponse.json({ insights, source: 'supabase' });
    }
  } catch (_) {
    // fall through
  }

  return NextResponse.json({ insights: INSIGHTS, source: 'static' });
}

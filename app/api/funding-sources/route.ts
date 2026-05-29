import { NextRequest, NextResponse } from 'next/server';
import { getFundingProfile } from '@/lib/db';
import { RGV_HIE_FY2023, NATIONAL_AVERAGE_FY2023 } from '@/lib/data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const org  = (searchParams.get('org')  ?? 'rgv_hie') as 'rgv_hie' | 'national_avg';
  const year = parseInt(searchParams.get('year') ?? '2023', 10);

  try {
    const profile = await getFundingProfile(org, year);
    if (profile) {
      return NextResponse.json({ profile, source: 'supabase' });
    }
  } catch (_) {
    // fall through to static data
  }

  // Static fallback
  const fallback = org === 'rgv_hie' ? RGV_HIE_FY2023 : NATIONAL_AVERAGE_FY2023;
  return NextResponse.json({ profile: fallback, source: 'static' });
}

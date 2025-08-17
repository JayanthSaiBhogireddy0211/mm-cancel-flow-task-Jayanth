// app/api/cancel/finalize/route.ts
import { NextResponse } from 'next/server';
import { admin } from '../../_utils/supabaseAdmin';

export async function POST(req: Request) {
  const origin = req.headers.get('origin') ?? '';
  if (!origin.includes('localhost:3000')) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  // Optional: mark a timestamp if your table has it (commented to avoid schema mismatch)
  // const supabase = admin();
  // const userId = process.env.MOCK_USER_ID!;
  // await supabase.from('cancellations').update({ finalized_at: new Date().toISOString() }).eq('user_id', userId);

  return NextResponse.json({ ok: true });
}

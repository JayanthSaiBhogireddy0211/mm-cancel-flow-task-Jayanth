// app/api/cancel/downsell/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';
// import { admin } from '../../_utils/supabaseAdmin';
import { admin } from '../_utils/supabaseAdmin';


const Body = z.object({
  accepted: z.boolean(),
});

export async function POST(req: Request) {
  const origin = req.headers.get('origin') ?? '';
  if (!origin.includes('localhost:3000')) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const json = await req.json().catch(() => null);
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  const supabase = admin();
  const userId = process.env.MOCK_USER_ID!;

  const { error } = await supabase
    .from('cancellations')
    .update({ accepted_downsell: parsed.data.accepted })
    .eq('user_id', userId);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { stripTags } from '../../utils/sanitize';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID!;

export async function POST(req: Request) {
  const body = await req.json();
  let reason: string = String(body?.reason ?? '');
  reason = stripTags(reason);

  if (!reason) return NextResponse.json({ error: 'reason required' }, { status: 400 });

  const admin = createClient(url, service);

  const { error } = await admin
    .from('cancellations')
    .update({ reason })
    .eq('user_id', MOCK_USER_ID)
    .is('accepted_downsell', null);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

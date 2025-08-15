import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID!;

export async function POST(req: Request) {
  const { accepted } = await req.json();
  if (typeof accepted !== 'boolean') return NextResponse.json({ error: 'accepted required' }, { status: 400 });

  const admin = createClient(url, service);

  const { error } = await admin
    .from('cancellations')
    .update({ accepted_downsell: accepted })
    .eq('user_id', MOCK_USER_ID)
    .is('accepted_downsell', null);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

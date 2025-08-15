import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID!;

export async function POST() {
  const admin = createClient(url, service);

  // Mark subscription pending_cancellation
  const { error: subErr } = await admin
    .from('subscriptions')
    .update({ status: 'pending_cancellation' })
    .eq('user_id', MOCK_USER_ID);

  if (subErr) return NextResponse.json({ error: subErr.message }, { status: 500 });

  // created_at is defaulted by DB; you could verify row completeness here if you want.
  return NextResponse.json({ ok: true });
}

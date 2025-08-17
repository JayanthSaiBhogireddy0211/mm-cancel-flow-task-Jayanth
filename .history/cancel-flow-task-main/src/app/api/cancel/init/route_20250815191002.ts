//import { NextResponse } from 'next/server';
// import { createClient } from '@supabase/supabase-js';
// import { randomFillSync } from 'crypto';
import { NextResponse } from 'next/server';
import { admin } from '../../_utils/supabaseAdmin';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID!;

export async function POST() {
  const admin = createClient(url, service);

  // Look for an existing "draft" (no reason and no accepted_downsell yet)
  const { data: existing, error: selErr } = await admin
    .from('cancellations')
    .select('*')
    .eq('user_id', MOCK_USER_ID)
    .is('reason', null)
    .is('accepted_downsell', null)
    .limit(1)
    .maybeSingle();

  if (selErr) return NextResponse.json({ error: selErr.message }, { status: 500 });
  if (existing) return NextResponse.json({ draft: existing });

  // Secure deterministic 50/50
  const buf = new Uint32Array(1);
  randomFillSync(buf);
  const variant = buf[0] % 2 === 0 ? 'A' : 'B';

  const { data: inserted, error: insErr } = await admin
    .from('cancellations')
    .insert({ user_id: MOCK_USER_ID, downsell_variant: variant })
    .select('*')
    .single();

  if (insErr) return NextResponse.json({ error: insErr.message }, { status: 500 });

  return NextResponse.json({ draft: inserted });
}

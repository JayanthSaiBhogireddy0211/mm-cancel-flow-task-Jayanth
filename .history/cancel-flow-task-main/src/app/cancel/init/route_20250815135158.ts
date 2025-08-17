// app/api/cancel/init/route.ts
import { NextResponse } from 'next/server';
import { admin } from '../../_utils/supabaseAdmin';

export async function POST(req: Request) {
  // Simple CSRF / origin check (local dev)
  const origin = req.headers.get('origin') ?? '';
  if (!origin.includes('localhost:3000')) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const supabase = admin();
  const userId = process.env.MOCK_USER_ID!;
  if (!userId) return NextResponse.json({ error: 'Missing MOCK_USER_ID' }, { status: 500 });

  // Secure RNG for variant
  const rand = new Uint32Array(1);
  crypto.getRandomValues(rand);
  const variant: 'A' | 'B' = rand[0] % 2 === 0 ? 'A' : 'B';

  // 1) Mark subscription as pending_cancellation
  await supabase
    .from('subscriptions')
    .update({ pending_cancellation: true })
    .eq('user_id', userId);

  // 2) Insert/Upsert cancellation row with the variant
  // On conflict by user_id if your table has that constraint; if not, just insert.
  await supabase
    .from('cancellations')
    .upsert(
      { user_id: userId, downsell_variant: variant, created_at: new Date().toISOString() },
      { onConflict: 'user_id' } as any
    );

  return NextResponse.json({ variant });
}

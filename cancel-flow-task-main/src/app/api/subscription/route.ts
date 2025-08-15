import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const MOCK_USER_ID = process.env.NEXT_PUBLIC_MOCK_USER_ID!;

export async function GET() {
  const admin = createClient(url, service);
  const { data, error } = await admin
    .from('subscriptions')
    .select('monthly_price, status')
    .eq('user_id', MOCK_USER_ID)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ subscription: data });
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { admin } from '../../_utils/supabaseAdmin';

const Body = z.object({
  // coerce lets "true"/"false" strings pass too
  accepted: z.coerce.boolean(),
});

// Comma-separated list, e.g. "http://localhost:3000,https://your-preview.vercel.app"
const ALLOWED_ORIGINS =
  process.env.ALLOWED_ORIGINS?.split(',').map(s => s.trim()) ?? ['http://localhost:3000'];

function cors(req: NextRequest) {
  const origin = req.headers.get('origin') ?? '';
  const allowed = ALLOWED_ORIGINS.includes(origin);
  const headers = {
    'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    Vary: 'Origin',
  };
  return { allowed, headers };
}

export async function OPTIONS(req: NextRequest) {
  const { headers } = cors(req);
  return new NextResponse(null, { status: 204, headers });
}

export async function POST(req: NextRequest) {
  const { allowed, headers } = cors(req);
  if (!allowed) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403, headers });
  }

  const json = await req.json().catch(() => null);
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid body' }, { status: 400, headers });
  }

  const userId = process.env.MOCK_USER_ID;
  if (!userId) {
    return NextResponse.json({ error: 'missing MOCK_USER_ID' }, { status: 500, headers });
  }

  try {
    const supabase = admin();
    const { error } = await supabase
      .from('cancellations')
      .update({ accepted_downsell: parsed.data.accepted }) // column must exist
      .eq('user_id', userId);

    if (error) throw error;
    return NextResponse.json({ ok: true }, { status: 200, headers });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? 'unexpected_error' },
      { status: 500, headers }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { admin } from '@/lib/supabaseAdmin';

export const runtime = 'nodejs'; // ensure Node runtime for supabase-js
export const dynamic = 'force-dynamic';

const Body = z.object({
  accepted: z.coerce.boolean(), // accepts true/false or "true"/"false"
});

// e.g. ALLOWED_ORIGINS="http://localhost:3000,https://your-preview.vercel.app"
const ALLOWED =
  process.env.ALLOWED_ORIGINS?.split(',').map((s) => s.trim()) ?? ['http://localhost:3000'];

function corsHeaders(origin: string) {
  const allow = ALLOWED.includes(origin) ? origin : ALLOWED[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Vary': 'Origin',
  };
}

export async function OPTIONS(req: NextRequest) {
  const origin = req.headers.get('origin') ?? '';
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin') ?? '';
  const headers = corsHeaders(origin);

  try {
    // Parse and validate request body
    const body = await req.json();
    const validatedBody = Body.parse(body);

    // Add your business logic here
    // Example: Update database with accepted status
    // const result = await admin.from('some_table').update({ accepted: validatedBody.accepted });

    return NextResponse.json(
      { success: true, accepted: validatedBody.accepted },
      { status: 200, headers }
    );
  } catch (error) {
    console.error('API Error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request body', details: error.errors },
        { status: 400, headers }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers }
    );
  }
}
import { NextResponse } from 'next/server';
import {
  QA_COOKIE_NAME,
  createQaSessionToken,
  verifyQaPin,
} from '@/lib/qa/auth';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { pin?: string };
    const pin = String(body?.pin || '').trim();

    if (!verifyQaPin(pin)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid QA access PIN.' },
        {
          status: 401,
          headers: { 'X-Robots-Tag': 'noindex, nofollow, noarchive' },
        }
      );
    }

    const token = createQaSessionToken();
    const res = NextResponse.json(
      { ok: true },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
        },
      }
    );

    res.cookies.set({
      name: QA_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 12 * 60 * 60,
      path: '/',
    });

    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed request.' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    }
  );

  res.cookies.set({
    name: QA_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 0,
    path: '/',
  });

  return res;
}

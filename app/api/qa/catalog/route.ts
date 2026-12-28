import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isQaAuthenticated } from '@/lib/qa/auth';
import { buildQaCatalog } from '@/lib/qa/catalog';

export async function GET() {
  const cookieStore = await cookies();
  if (!isQaAuthenticated(cookieStore)) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      {
        status: 401,
        headers: {
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
        },
      }
    );
  }

  return NextResponse.json(
    { apps: buildQaCatalog() },
    {
      status: 200,
      headers: {
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    }
  );
}

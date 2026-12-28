import fs from 'fs';
import path from 'path';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isQaAuthenticated } from '@/lib/qa/auth';
import { getQaVaultRoot } from '@/lib/qa/catalog';

const MIME_BY_EXT: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.tsv': 'text/tab-separated-values; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.iif': 'text/plain; charset=utf-8',
};

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  const cookieStore = await cookies();
  if (!isQaAuthenticated(cookieStore)) {
    return new NextResponse('Unauthorized — Unlock QA Vault at /qa first.', {
      status: 401,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    });
  }

  const { slug } = await context.params;
  if (!Array.isArray(slug) || slug.length === 0) {
    return new NextResponse('Missing file path.', { status: 400 });
  }

  // Prevent path traversal
  if (slug.some((part) => !part || part === '.' || part === '..' || part.includes('\\'))) {
    return new NextResponse('Invalid path.', { status: 400 });
  }

  const vaultRoot = getQaVaultRoot();
  const targetPath = path.resolve(vaultRoot, ...slug);

  if (!targetPath.startsWith(vaultRoot + path.sep)) {
    return new NextResponse('Forbidden path.', { status: 403 });
  }

  if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
    return new NextResponse('QA file not found.', { status: 404 });
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_BY_EXT[ext] || 'application/octet-stream';
  const fileBuffer = fs.readFileSync(targetPath);
  const filename = path.basename(targetPath);

  const url = new URL(req.url);
  const forceDownload =
    url.searchParams.get('download') === '1' ||
    ext === '.zip' ||
    ext === '.xlsx' ||
    ext === '.iif';

  const headers: Record<string, string> = {
    'Content-Type': contentType,
    'Content-Length': String(fileBuffer.byteLength),
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  };

  if (forceDownload) {
    headers['Content-Disposition'] = `attachment; filename="${filename.replace(/"/g, '')}"`;
  } else {
    headers['Content-Disposition'] = `inline; filename="${filename.replace(/"/g, '')}"`;
  }

  return new NextResponse(fileBuffer, {
    status: 200,
    headers,
  });
}

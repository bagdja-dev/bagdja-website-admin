import { NextRequest, NextResponse } from 'next/server';

import { backendFetch } from '../../../lib/backend-api';

type RouteContext = { params: { path: string[] } };

/**
 * IP pengguna Studio dari reverse proxy di depan admin, diteruskan ke API sebagai `X-Bagdja-Client-Ip`.
 * Dipakai statistik website untuk menandai kunjungan dari "jaringan Anda saat ini" (HMAC, tidak disimpan).
 */
function clientIp(request: NextRequest): string | null {
  const candidate = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip')?.trim() || request.ip;
  return candidate && candidate.length <= 64 && /^[0-9a-fA-F:.[\]]+$/.test(candidate) ? candidate : null;
}

function buildPath(segments: string[], searchParams: URLSearchParams): string {
  const path = '/' + segments.join('/');
  const qs = searchParams.toString();
  return qs ? `${path}?${qs}` : path;
}

async function proxyRequest(request: NextRequest, context: RouteContext) {
  const path = buildPath(context.params.path, request.nextUrl.searchParams);
  const method = request.method;
  const idempotencyKey = request.headers.get('idempotency-key');

  const ip = clientIp(request);
  const headers: Record<string, string> = {};
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  if (ip) headers['X-Bagdja-Client-Ip'] = ip;
  const options: RequestInit = {
    method,
    headers: Object.keys(headers).length > 0 ? headers : undefined,
  };

  if (method !== 'GET' && method !== 'HEAD') {
    const body = await request.text();
    if (body) options.body = body;
  }

  const result = await backendFetch(path, options);

  if (result.status === 401) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  if (!result.data && result.status >= 400) {
    return NextResponse.json(
      { error: result.error ?? 'Request failed' },
      { status: result.status },
    );
  }

  if (result.status === 204) {
    return new NextResponse(null, { status: 204 });
  }

  return NextResponse.json(result.data, { status: result.status });
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const PUT = proxyRequest;
export const DELETE = proxyRequest;

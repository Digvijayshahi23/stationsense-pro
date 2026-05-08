import { NextResponse } from 'next/server';
import { getStationImages } from '@/lib/station-images';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || code;

  try {
    const imageResponse = await getStationImages(code, name);
    return NextResponse.json(imageResponse, {
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
      },
    });
  } catch (error) {
    console.error(`[API] Station images fetch error for ${code}:`, error);
    return NextResponse.json({ error: 'Failed to fetch station images' }, { status: 500 });
  }
}

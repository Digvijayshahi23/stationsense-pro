import { NextResponse } from 'next/server';
import { getStationImagesSet } from '@/lib/station-images';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || code;

  try {
    const imageSet = await getStationImagesSet(code, name);
    return NextResponse.json(imageSet);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch image set' }, { status: 500 });
  }
}

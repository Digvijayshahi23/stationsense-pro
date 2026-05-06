import { NextResponse } from 'next/server';
import { getStationImage } from '@/lib/station-images';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || code;

  try {
    const imageUrl = await getStationImage(name, code.toUpperCase());
    return NextResponse.json({ url: imageUrl });
  } catch (error) {
    return NextResponse.json({ url: null }, { status: 500 });
  }
}

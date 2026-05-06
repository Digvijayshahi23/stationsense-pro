import { NextResponse } from 'next/server';
import { searchEngine } from '@/lib/search-engine';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;

  const station = searchEngine.getStation(code);

  if (!station) {
    return NextResponse.json({ error: 'Station not found' }, { status: 404 });
  }

  return NextResponse.json(station);
}

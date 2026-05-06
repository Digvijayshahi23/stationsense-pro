import { NextResponse } from 'next/server';
import { RailwayAPI } from '@/lib/railway-api';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;

  try {
    const liveStatus = await RailwayAPI.getLiveStationStatus(code.toUpperCase());
    return NextResponse.json(liveStatus);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch live train status' }, { status: 500 });
  }
}

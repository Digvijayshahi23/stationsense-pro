import { NextResponse } from 'next/server';
import { RailwayAPI } from '@/lib/railway-api';

type Context = {
  params: Promise<{ code: string }>
}

export async function GET(request: Request, context: Context) {
  const { code } = await context.params;

  try {
    const comfortZones = await RailwayAPI.getComfortZones(code.toUpperCase());
    return NextResponse.json(comfortZones);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch comfort data' }, { status: 500 });
  }
}

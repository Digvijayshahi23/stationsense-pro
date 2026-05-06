import { NextResponse } from 'next/server';
import { RailwayAPI } from '@/lib/railway-api';

type Context = {
  params: Promise<{ pnr: string }>
}

export async function GET(request: Request, context: Context) {
  const { pnr } = await context.params;

  try {
    const pnrStatus = await RailwayAPI.getPNRStatus(pnr);
    return NextResponse.json(pnrStatus);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch PNR status' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { searchEngine } from '@/lib/search-engine';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');

  if (!q) {
    return NextResponse.json({ results: [] });
  }

  const results = searchEngine.search(q);
  return NextResponse.json({ results });
}

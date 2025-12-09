import { NextRequest, NextResponse } from 'next/server';
import { fetchFromSourceById } from '@/lib/fetchers/news-fetcher';

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }

  try {
    const result = await fetchFromSourceById(id);

    return NextResponse.json({
      success: true,
      source: result.source,
      fetched: result.fetched,
      inserted: result.inserted,
      errors: result.errors,
    });
  } catch (error) {
    console.error('Error refreshing source:', error);
    return NextResponse.json(
      { error: 'Failed to refresh source' },
      { status: 500 }
    );
  }
}

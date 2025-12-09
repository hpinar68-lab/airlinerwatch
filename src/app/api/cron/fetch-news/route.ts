import { NextRequest, NextResponse } from 'next/server';
import { fetchAllNews } from '@/lib/fetchers/news-fetcher';

export const dynamic = 'force-dynamic';
export const maxDuration = 300; // 5 minutes max for Vercel

export async function GET(request: NextRequest) {
  // Verify cron secret (for Vercel Cron)
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  // Allow requests from Vercel Cron or with valid secret
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    // Check if it's from Vercel Cron
    const isVercelCron = request.headers.get('x-vercel-cron') === '1';
    if (!isVercelCron) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  console.log('Starting news fetch cron job...');
  const startTime = Date.now();

  try {
    const { results, totalInserted, totalErrors } = await fetchAllNews();

    const duration = Date.now() - startTime;

    console.log(`Cron job completed in ${duration}ms`);
    console.log(`Total inserted: ${totalInserted}, Total errors: ${totalErrors}`);

    // Log any errors
    results
      .filter((r) => r.errors.length > 0)
      .forEach((r) => {
        console.error(`Errors for ${r.source}:`, r.errors);
      });

    return NextResponse.json({
      success: true,
      duration,
      totalInserted,
      totalErrors,
      results: results.map((r) => ({
        source: r.source,
        fetched: r.fetched,
        inserted: r.inserted,
        hasErrors: r.errors.length > 0,
      })),
    });
  } catch (error) {
    console.error('Cron job failed:', error);
    return NextResponse.json(
      {
        error: 'Cron job failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Also support POST for manual triggers
export async function POST(request: NextRequest) {
  return GET(request);
}

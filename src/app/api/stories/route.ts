import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { FEED_CONFIG } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '0');
  const limit = parseInt(searchParams.get('limit') || String(FEED_CONFIG.storiesPerPage));
  const all = searchParams.get('all') === 'true';

  const supabase = await createServerSupabaseClient();
  const offset = page * limit;

  try {
    // If requesting all stories (for admin)
    if (all) {
      const { data: stories, count } = await supabase
        .from('stories')
        .select(
          `
          id,
          title,
          url,
          description,
          published_at,
          is_lead,
          lead_order,
          is_hidden,
          sources!inner (
            name,
            slug,
            url
          )
        `,
          { count: 'exact' }
        )
        .eq('is_hidden', false)
        .order('published_at', { ascending: false })
        .range(offset, offset + limit - 1);

      const transformedStories = (stories || []).map((story: any) => ({
        id: story.id,
        title: story.title,
        url: story.url,
        description: story.description,
        published_at: story.published_at,
        is_lead: story.is_lead,
        lead_order: story.lead_order,
        source_name: story.sources.name,
        source_slug: story.sources.slug,
        source_url: story.sources.url,
      }));

      return NextResponse.json({
        stories: transformedStories,
        total: count || 0,
        hasMore: (count || 0) > offset + limit,
      });
    }

    // Regular feed - exclude lead stories
    const { data: stories } = await supabase
      .from('stories')
      .select(
        `
        id,
        title,
        url,
        description,
        published_at,
        is_lead,
        lead_order,
        sources!inner (
          name,
          slug,
          url
        )
      `
      )
      .eq('is_lead', false)
      .eq('is_hidden', false)
      .eq('is_duplicate', false)
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1);

    const transformedStories = (stories || []).map((story: any) => ({
      id: story.id,
      title: story.title,
      url: story.url,
      description: story.description,
      published_at: story.published_at,
      is_lead: story.is_lead,
      lead_order: story.lead_order,
      source_name: story.sources.name,
      source_slug: story.sources.slug,
      source_url: story.sources.url,
    }));

    return NextResponse.json({
      stories: transformedStories,
      hasMore: transformedStories.length >= limit,
    });
  } catch (error) {
    console.error('Error fetching stories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stories' },
      { status: 500 }
    );
  }
}

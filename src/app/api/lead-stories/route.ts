import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { FEED_CONFIG } from '@/lib/constants';

export async function GET() {
  const supabase = await createServerSupabaseClient();

  try {
    const { data: leadStories, error } = await supabase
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
      .eq('is_lead', true)
      .eq('is_hidden', false)
      .order('lead_order', { ascending: true })
      .limit(FEED_CONFIG.maxLeadStories);

    if (error) throw error;

    const transformed = (leadStories || []).map((story: any) => ({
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

    return NextResponse.json(transformed);
  } catch (error) {
    console.error('Error fetching lead stories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch lead stories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { story_id, lead_order } = body;

    if (!story_id || !lead_order) {
      return NextResponse.json(
        { error: 'story_id and lead_order are required' },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    // Set expiration time (24 hours from now)
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + FEED_CONFIG.leadExpirationHours);

    const { data, error } = await supabase
      .from('stories')
      .update({
        is_lead: true,
        lead_order,
        lead_set_at: new Date().toISOString(),
        lead_expires_at: expiresAt.toISOString(),
      })
      .eq('id', story_id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error setting lead story:', error);
    return NextResponse.json(
      { error: 'Failed to set lead story' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const storyId = searchParams.get('story_id');

    if (!storyId) {
      return NextResponse.json(
        { error: 'story_id is required' },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase
      .from('stories')
      .update({
        is_lead: false,
        lead_order: null,
        lead_set_at: null,
        lead_expires_at: null,
      })
      .eq('id', storyId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing lead story:', error);
    return NextResponse.json(
      { error: 'Failed to remove lead story' },
      { status: 500 }
    );
  }
}

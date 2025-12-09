import { Header } from '@/components/public/Header';
import { Footer } from '@/components/public/Footer';
import { LeadStories } from '@/components/public/LeadStories';
import { NewsFeed } from '@/components/public/NewsFeed';
import { FeedSkeleton } from '@/components/ui/Skeleton';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { FEED_CONFIG } from '@/lib/constants';
import type { FeedStory, LeadStory } from '@/types';

// Revalidate every 60 seconds
export const revalidate = 60;

async function getStories() {
  const supabase = await createServerSupabaseClient();

  // Get lead stories
  const { data: leadStories } = await supabase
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

  // Get chronological stories (excluding lead stories)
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
    .limit(FEED_CONFIG.storiesPerPage);

  // Transform data
  const transformStory = (story: any): FeedStory => ({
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
  });

  return {
    leadStories: (leadStories || []).map(transformStory) as LeadStory[],
    stories: (stories || []).map(transformStory),
    hasMore: (stories?.length || 0) >= FEED_CONFIG.storiesPerPage,
  };
}

export default async function HomePage() {
  const { leadStories, stories, hasMore } = await getStories();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-content mx-auto px-4 py-6 w-full">
        {/* Lead Stories */}
        <LeadStories stories={leadStories} />

        {/* Chronological Feed */}
        <NewsFeed initialStories={stories} hasMore={hasMore} />
      </main>

      <Footer />
    </div>
  );
}

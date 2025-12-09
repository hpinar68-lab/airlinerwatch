import { createAdminClient } from '@/lib/supabase/admin';
import { parseFeed, toStoryInputs } from './rss-parser';
import type { Source } from '@/types';

interface FetchResult {
  source: string;
  fetched: number;
  inserted: number;
  errors: string[];
}

/**
 * Fetch news from all active sources
 */
export async function fetchAllNews(): Promise<{
  results: FetchResult[];
  totalInserted: number;
  totalErrors: number;
}> {
  const supabase = createAdminClient();
  const results: FetchResult[] = [];
  let totalInserted = 0;
  let totalErrors = 0;

  // Get all active sources with RSS URLs
  const { data: sources, error: sourcesError } = await supabase
    .from('sources')
    .select('*')
    .eq('is_active', true)
    .not('rss_url', 'is', null);

  if (sourcesError || !sources) {
    console.error('Error fetching sources:', sourcesError);
    return { results, totalInserted, totalErrors: 1 };
  }

  console.log(`Fetching from ${sources.length} sources...`);

  // Process sources in parallel with concurrency limit
  const concurrency = 5;
  for (let i = 0; i < sources.length; i += concurrency) {
    const batch = sources.slice(i, i + concurrency);
    const batchResults = await Promise.all(
      batch.map((source) => fetchFromSource(supabase, source as Source))
    );

    for (const result of batchResults) {
      results.push(result);
      totalInserted += result.inserted;
      totalErrors += result.errors.length;
    }
  }

  return { results, totalInserted, totalErrors };
}

/**
 * Fetch news from a single source
 */
async function fetchFromSource(
  supabase: ReturnType<typeof createAdminClient>,
  source: Source
): Promise<FetchResult> {
  const result: FetchResult = {
    source: source.name,
    fetched: 0,
    inserted: 0,
    errors: [],
  };

  if (!source.rss_url) {
    result.errors.push('No RSS URL configured');
    return result;
  }

  try {
    // Parse the RSS feed
    const items = await parseFeed(source.rss_url);
    result.fetched = items.length;

    if (items.length === 0) {
      return result;
    }

    // Convert to story inputs
    const storyInputs = toStoryInputs(items, source.id);

    // Insert stories, ignoring duplicates
    const { data: inserted, error: insertError } = await supabase
      .from('stories')
      .upsert(storyInputs, {
        onConflict: 'url',
        ignoreDuplicates: true,
      })
      .select('id');

    if (insertError) {
      result.errors.push(insertError.message);
    } else {
      result.inserted = inserted?.length || 0;
    }

    // Update source last_fetched_at
    await supabase
      .from('sources')
      .update({ last_fetched_at: new Date().toISOString() })
      .eq('id', source.id);
  } catch (error) {
    result.errors.push(error instanceof Error ? error.message : 'Unknown error');
  }

  return result;
}

/**
 * Fetch news from a specific source by ID
 */
export async function fetchFromSourceById(sourceId: string): Promise<FetchResult> {
  const supabase = createAdminClient();

  const { data: source, error } = await supabase
    .from('sources')
    .select('*')
    .eq('id', sourceId)
    .single();

  if (error || !source) {
    return {
      source: 'Unknown',
      fetched: 0,
      inserted: 0,
      errors: ['Source not found'],
    };
  }

  return fetchFromSource(supabase, source as Source);
}

/**
 * Mark duplicate stories based on similar titles
 */
export async function markDuplicates(): Promise<number> {
  const supabase = createAdminClient();
  
  // This is a simplified duplicate detection
  // In production, you might want more sophisticated matching
  const { data, error } = await supabase.rpc('mark_duplicate_stories');
  
  if (error) {
    console.error('Error marking duplicates:', error);
    return 0;
  }
  
  return data || 0;
}

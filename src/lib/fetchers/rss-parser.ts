import Parser from 'rss-parser';
import type { CreateStoryInput } from '@/types';

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'AirlinerWatch/1.0 (+https://airlinerwatch.com)',
    Accept: 'application/rss+xml, application/xml, text/xml',
  },
  customFields: {
    item: [
      ['media:content', 'media'],
      ['media:thumbnail', 'thumbnail'],
      ['content:encoded', 'contentEncoded'],
      ['dc:creator', 'creator'],
    ],
  },
});

export interface RSSItem {
  title?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
  content?: string;
  contentSnippet?: string;
  contentEncoded?: string;
  creator?: string;
  author?: string;
  media?: { $?: { url?: string } };
  thumbnail?: { $?: { url?: string } };
  enclosure?: { url?: string };
}

export interface ParsedFeedItem {
  title: string;
  url: string;
  description: string | null;
  image_url: string | null;
  author: string | null;
  published_at: string;
}

/**
 * Parse an RSS feed and return normalized items
 */
export async function parseFeed(feedUrl: string): Promise<ParsedFeedItem[]> {
  try {
    const feed = await parser.parseURL(feedUrl);
    const items: ParsedFeedItem[] = [];

    for (const item of feed.items || []) {
      const parsed = parseItem(item as RSSItem);
      if (parsed) {
        items.push(parsed);
      }
    }

    return items;
  } catch (error) {
    console.error(`Error parsing feed ${feedUrl}:`, error);
    return [];
  }
}

/**
 * Parse a single RSS item into our format
 */
function parseItem(item: RSSItem): ParsedFeedItem | null {
  // Must have title and link
  if (!item.title || !item.link) {
    return null;
  }

  // Get the best available date
  const publishedAt = item.isoDate || item.pubDate;
  if (!publishedAt) {
    return null;
  }

  // Parse and validate date
  const date = new Date(publishedAt);
  if (isNaN(date.getTime())) {
    return null;
  }

  // Get description (prefer snippet over full content)
  const description = cleanDescription(
    item.contentSnippet || item.content || null
  );

  // Get image URL from various possible sources
  const imageUrl = extractImageUrl(item);

  // Get author
  const author = item.creator || item.author || null;

  return {
    title: cleanTitle(item.title),
    url: normalizeUrl(item.link),
    description,
    image_url: imageUrl,
    author,
    published_at: date.toISOString(),
  };
}

/**
 * Clean and truncate title
 */
function cleanTitle(title: string): string {
  return title
    .replace(/\s+/g, ' ')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, 500);
}

/**
 * Clean description and truncate
 */
function cleanDescription(description: string | null): string | null {
  if (!description) return null;

  // Remove HTML tags
  const cleaned = description
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

  // Truncate to reasonable length
  if (cleaned.length > 500) {
    return cleaned.slice(0, 497) + '...';
  }

  return cleaned || null;
}

/**
 * Extract image URL from various RSS formats
 */
function extractImageUrl(item: RSSItem): string | null {
  // Try media:content
  if (item.media?.$?.url) {
    return item.media.$.url;
  }

  // Try media:thumbnail
  if (item.thumbnail?.$?.url) {
    return item.thumbnail.$.url;
  }

  // Try enclosure
  if (item.enclosure?.url) {
    return item.enclosure.url;
  }

  // Try to extract from content
  if (item.contentEncoded || item.content) {
    const content = item.contentEncoded || item.content || '';
    const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (imgMatch?.[1]) {
      return imgMatch[1];
    }
  }

  return null;
}

/**
 * Normalize URL to prevent duplicates
 */
function normalizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // Remove tracking parameters
    const trackingParams = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'ref',
      'source',
    ];
    trackingParams.forEach((param) => parsed.searchParams.delete(param));
    // Remove trailing slash
    let normalized = parsed.toString();
    if (normalized.endsWith('/')) {
      normalized = normalized.slice(0, -1);
    }
    return normalized;
  } catch {
    return url;
  }
}

/**
 * Convert parsed items to story input format
 */
export function toStoryInputs(
  items: ParsedFeedItem[],
  sourceId: string
): CreateStoryInput[] {
  return items.map((item) => ({
    source_id: sourceId,
    title: item.title,
    url: item.url,
    description: item.description,
    image_url: item.image_url,
    author: item.author,
    published_at: item.published_at,
  }));
}

import Link from 'next/link';
import { formatTimestamp, isFreshStory } from '@/lib/utils/date';
import type { FeedStory } from '@/types';

interface StoryCardProps {
  story: FeedStory;
  isLead?: boolean;
}

export function StoryCard({ story, isLead = false }: StoryCardProps) {
  const isFresh = isFreshStory(story.published_at);

  return (
    <article className={`py-1.5 ${isLead ? 'border-b border-border-light pb-3 mb-2' : ''}`}>
      {/* Title */}
      <h2 className={isLead ? 'text-lead-title' : 'text-story-title'}>
        <a
          href={story.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-accent transition-colors leading-snug"
        >
          {story.title}
        </a>
      </h2>

      {/* Source and timestamp */}
      <div className="flex items-center gap-1.5 mt-0.5">
        <a
          href={story.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-source text-source hover:underline"
        >
          {story.source_name}
        </a>
        <span className="text-text-muted">•</span>
        <time
          dateTime={story.published_at}
          className={`text-timestamp ${
            isFresh ? 'text-accent font-medium' : 'text-text-muted'
          }`}
        >
          {formatTimestamp(story.published_at)}
        </time>
      </div>
    </article>
  );
}

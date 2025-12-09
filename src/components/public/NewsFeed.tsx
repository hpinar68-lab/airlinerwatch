'use client';

import { useState } from 'react';
import { StoryCard } from './StoryCard';
import { Button } from '@/components/ui/Button';
import { StoryCardSkeleton } from '@/components/ui/Skeleton';
import type { FeedStory } from '@/types';

interface NewsFeedProps {
  initialStories: FeedStory[];
  hasMore: boolean;
}

export function NewsFeed({ initialStories, hasMore: initialHasMore }: NewsFeedProps) {
  const [stories, setStories] = useState(initialStories);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/stories?page=${page}&limit=50`);
      const data = await res.json();
      
      setStories((prev) => [...prev, ...data.stories]);
      setHasMore(data.hasMore);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error('Error loading more stories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <h2 className="text-sm font-medium text-text-muted uppercase tracking-wide mb-3 pb-2 border-b border-border">
        Latest News
      </h2>
      
      <div className="space-y-0.5">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>

      {isLoading && (
        <div className="mt-4 space-y-2">
          <StoryCardSkeleton />
          <StoryCardSkeleton />
          <StoryCardSkeleton />
        </div>
      )}

      {hasMore && !isLoading && (
        <div className="mt-6 text-center">
          <Button variant="secondary" onClick={loadMore}>
            Load more stories
          </Button>
        </div>
      )}

      {!hasMore && stories.length > 0 && (
        <p className="mt-6 text-center text-timestamp text-text-muted">
          You've reached the end
        </p>
      )}
    </section>
  );
}

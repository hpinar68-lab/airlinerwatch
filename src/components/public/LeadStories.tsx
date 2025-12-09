import { StoryCard } from './StoryCard';
import type { LeadStory } from '@/types';

interface LeadStoriesProps {
  stories: LeadStory[];
}

export function LeadStories({ stories }: LeadStoriesProps) {
  if (stories.length === 0) {
    return null;
  }

  // Sort by lead_order
  const sortedStories = [...stories].sort((a, b) => a.lead_order - b.lead_order);

  return (
    <section className="mb-6">
      <h2 className="sr-only">Top Stories</h2>
      <div className="space-y-1">
        {sortedStories.map((story) => (
          <StoryCard key={story.id} story={story} isLead />
        ))}
      </div>
    </section>
  );
}

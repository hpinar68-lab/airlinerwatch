'use client';

import { useEffect, useState } from 'react';
import { LeadStorySelector } from '@/components/admin/LeadStorySelector';
import type { FeedStory, LeadStory } from '@/types';

export default function AdminStoriesPage() {
  const [stories, setStories] = useState<FeedStory[]>([]);
  const [leadStories, setLeadStories] = useState<LeadStory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      // Load all stories
      const storiesRes = await fetch('/api/stories?all=true&limit=100');
      const storiesData = await storiesRes.json();
      setStories(storiesData.stories || []);

      // Load lead stories
      const leadRes = await fetch('/api/lead-stories');
      const leadData = await leadRes.json();
      setLeadStories(leadData || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSetLead = async (storyId: string, order: number) => {
    try {
      await fetch('/api/lead-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story_id: storyId, lead_order: order }),
      });
      await loadData();
    } catch (error) {
      console.error('Error setting lead:', error);
    }
  };

  const handleRemoveLead = async (storyId: string) => {
    try {
      await fetch(`/api/lead-stories?story_id=${storyId}`, {
        method: 'DELETE',
      });
      await loadData();
    } catch (error) {
      console.error('Error removing lead:', error);
    }
  };

  const handleReorderLeads = async (storyIds: string[]) => {
    // TODO: Implement reordering
    console.log('Reorder:', storyIds);
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-surface-tertiary rounded w-48"></div>
        <div className="grid grid-cols-2 gap-6">
          <div className="h-96 bg-surface-tertiary rounded"></div>
          <div className="h-96 bg-surface-tertiary rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-headline text-primary">Lead Stories</h1>
        <p className="text-text-secondary mt-1">
          Select up to 6 stories to feature at the top of the homepage.
        </p>
      </div>

      <LeadStorySelector
        stories={stories}
        leadStories={leadStories}
        onSetLead={handleSetLead}
        onRemoveLead={handleRemoveLead}
        onReorderLeads={handleReorderLeads}
      />
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Search, Star, StarOff, GripVertical, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatTimestamp, formatFullTimestamp } from '@/lib/utils/date';
import type { FeedStory, LeadStory } from '@/types';

interface LeadStorySelectorProps {
  stories: FeedStory[];
  leadStories: LeadStory[];
  onSetLead: (storyId: string, order: number) => Promise<void>;
  onRemoveLead: (storyId: string) => Promise<void>;
  onReorderLeads: (storyIds: string[]) => Promise<void>;
}

export function LeadStorySelector({
  stories,
  leadStories,
  onSetLead,
  onRemoveLead,
  onReorderLeads,
}: LeadStorySelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  // Filter stories by search
  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.source_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get IDs of current lead stories
  const leadStoryIds = new Set(leadStories.map((s) => s.id));

  const handleSetLead = async (storyId: string) => {
    setIsUpdating(storyId);
    try {
      const nextOrder = leadStories.length + 1;
      await onSetLead(storyId, nextOrder);
    } finally {
      setIsUpdating(null);
    }
  };

  const handleRemoveLead = async (storyId: string) => {
    setIsUpdating(storyId);
    try {
      await onRemoveLead(storyId);
    } finally {
      setIsUpdating(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Current Lead Stories */}
      <div className="bg-surface rounded-lg border border-border p-4">
        <h2 className="font-medium text-primary mb-4 flex items-center gap-2">
          <Star className="h-4 w-4 text-yellow-500" />
          Current Lead Stories ({leadStories.length}/6)
        </h2>

        {leadStories.length === 0 ? (
          <p className="text-text-muted text-sm py-8 text-center">
            No lead stories selected. Choose from the list on the right.
          </p>
        ) : (
          <ul className="space-y-2">
            {leadStories
              .sort((a, b) => a.lead_order - b.lead_order)
              .map((story, index) => (
                <li
                  key={story.id}
                  className="flex items-start gap-3 p-3 bg-surface-secondary rounded-md group"
                >
                  <div className="flex items-center gap-2 text-text-muted">
                    <GripVertical className="h-4 w-4 cursor-grab" />
                    <span className="text-sm font-medium w-4">{index + 1}</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <a
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-accent line-clamp-2"
                    >
                      {story.title}
                    </a>
                    <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                      <span className="text-source">{story.source_name}</span>
                      <span>•</span>
                      <span>{formatTimestamp(story.published_at)}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveLead(story.id)}
                    disabled={isUpdating === story.id}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <StarOff className="h-4 w-4 text-text-muted" />
                  </Button>
                </li>
              ))}
          </ul>
        )}
      </div>

      {/* All Stories */}
      <div className="bg-surface rounded-lg border border-border p-4">
        <h2 className="font-medium text-primary mb-4">All Stories</h2>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            type="text"
            placeholder="Search stories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Story list */}
        <div className="max-h-[600px] overflow-y-auto space-y-1">
          {filteredStories.map((story) => {
            const isLead = leadStoryIds.has(story.id);
            const canAddMore = leadStories.length < 6;

            return (
              <div
                key={story.id}
                className={`flex items-start gap-3 p-3 rounded-md hover:bg-surface-secondary transition-colors ${
                  isLead ? 'bg-accent-light' : ''
                }`}
              >
                <div className="flex-1 min-w-0">
                  <a
                    href={story.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-accent line-clamp-2 flex items-start gap-1"
                  >
                    {story.title}
                    <ExternalLink className="h-3 w-3 flex-shrink-0 mt-0.5" />
                  </a>
                  <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                    <span className="text-source">{story.source_name}</span>
                    <span>•</span>
                    <span>{formatTimestamp(story.published_at)}</span>
                  </div>
                </div>

                {isLead ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleRemoveLead(story.id)}
                    disabled={isUpdating === story.id}
                  >
                    <StarOff className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSetLead(story.id)}
                    disabled={isUpdating === story.id || !canAddMore}
                  >
                    <Star className="h-4 w-4" />
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

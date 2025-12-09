export interface Story {
  id: string;
  source_id: string;
  title: string;
  url: string;
  description: string | null;
  image_url: string | null;
  author: string | null;
  published_at: string;
  fetched_at: string;
  is_lead: boolean;
  lead_order: number | null;
  lead_set_at: string | null;
  lead_expires_at: string | null;
  is_hidden: boolean;
  is_duplicate: boolean;
  created_at: string;
  updated_at: string;
}

export interface StoryWithSource extends Story {
  source_name: string;
  source_slug: string;
  source_url: string;
}

export interface FeedStory {
  id: string;
  title: string;
  url: string;
  description: string | null;
  published_at: string;
  is_lead: boolean;
  lead_order: number | null;
  source_name: string;
  source_slug: string;
  source_url: string;
}

export interface LeadStory extends FeedStory {
  lead_order: number;
}

export interface CreateStoryInput {
  source_id: string;
  title: string;
  url: string;
  description?: string | null;
  image_url?: string | null;
  author?: string | null;
  published_at: string;
}

export interface UpdateLeadStoryInput {
  story_id: string;
  lead_order: number;
  expires_hours?: number; // Default 24 hours
}

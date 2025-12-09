export interface Source {
  id: string;
  name: string;
  slug: string;
  url: string;
  rss_url: string | null;
  logo_url: string | null;
  is_active: boolean;
  fetch_interval_minutes: number;
  last_fetched_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateSourceInput {
  name: string;
  slug: string;
  url: string;
  rss_url?: string | null;
  logo_url?: string | null;
  is_active?: boolean;
  fetch_interval_minutes?: number;
}

export interface UpdateSourceInput {
  name?: string;
  url?: string;
  rss_url?: string | null;
  logo_url?: string | null;
  is_active?: boolean;
  fetch_interval_minutes?: number;
}

export interface SourceStats extends Source {
  story_count: number;
  last_story_at: string | null;
}

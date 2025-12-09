-- AirlinerWatch Database Schema
-- Initial migration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- SOURCES TABLE
-- News sources (RSS feeds, websites)
-- ============================================
CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  url TEXT NOT NULL,
  rss_url TEXT,
  logo_url TEXT,
  is_active BOOLEAN DEFAULT true,
  fetch_interval_minutes INTEGER DEFAULT 15,
  last_fetched_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- STORIES TABLE
-- Individual news stories
-- ============================================
CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_id UUID REFERENCES sources(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  author TEXT,
  published_at TIMESTAMPTZ NOT NULL,
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Lead story management
  is_lead BOOLEAN DEFAULT false,
  lead_order INTEGER CHECK (lead_order >= 1 AND lead_order <= 10),
  lead_set_at TIMESTAMPTZ,
  lead_expires_at TIMESTAMPTZ,
  
  -- Moderation
  is_hidden BOOLEAN DEFAULT false,
  is_duplicate BOOLEAN DEFAULT false,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ADMIN USERS TABLE
-- For managing editor access
-- ============================================
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_stories_published_at ON stories(published_at DESC);
CREATE INDEX idx_stories_is_lead ON stories(is_lead, lead_order) WHERE is_lead = true;
CREATE INDEX idx_stories_source_id ON stories(source_id);
CREATE INDEX idx_stories_fetched_at ON stories(fetched_at DESC);
CREATE INDEX idx_stories_url_hash ON stories USING hash(url);
CREATE INDEX idx_sources_is_active ON sources(is_active) WHERE is_active = true;
CREATE INDEX idx_sources_slug ON sources(slug);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_sources_updated_at
  BEFORE UPDATE ON sources
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stories_updated_at
  BEFORE UPDATE ON stories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to clear expired lead stories
CREATE OR REPLACE FUNCTION clear_expired_leads()
RETURNS void AS $$
BEGIN
  UPDATE stories 
  SET is_lead = false, lead_order = NULL, lead_set_at = NULL, lead_expires_at = NULL
  WHERE is_lead = true AND lead_expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Function to get feed stories (lead + chronological)
CREATE OR REPLACE FUNCTION get_feed_stories(
  p_limit INTEGER DEFAULT 50,
  p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  url TEXT,
  description TEXT,
  published_at TIMESTAMPTZ,
  is_lead BOOLEAN,
  lead_order INTEGER,
  source_name TEXT,
  source_slug TEXT,
  source_url TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.id,
    s.title,
    s.url,
    s.description,
    s.published_at,
    s.is_lead,
    s.lead_order,
    src.name AS source_name,
    src.slug AS source_slug,
    src.url AS source_url
  FROM stories s
  JOIN sources src ON s.source_id = src.id
  WHERE s.is_hidden = false AND s.is_duplicate = false
  ORDER BY 
    s.is_lead DESC,
    CASE WHEN s.is_lead THEN s.lead_order ELSE NULL END ASC,
    s.published_at DESC
  LIMIT p_limit
  OFFSET p_offset;
END;
$$ LANGUAGE plpgsql;

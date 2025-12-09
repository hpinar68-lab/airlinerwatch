export const SITE_CONFIG = {
  name: 'AirlinerWatch',
  description: 'Aviation news aggregator - the latest airline and aviation industry news from 50+ sources',
  url: 'https://airlinerwatch.com',
  twitter: '@airlinerwatch',
};

export const FEED_CONFIG = {
  // Number of lead stories to display
  maxLeadStories: 6,
  
  // Default expiration for lead stories (hours)
  leadExpirationHours: 24,
  
  // Number of stories per page in chronological feed
  storiesPerPage: 50,
  
  // Maximum age of stories to display (days)
  maxStoryAgeDays: 7,
  
  // Fetch interval for cron (minutes)
  fetchIntervalMinutes: 15,
};

export const ADMIN_CONFIG = {
  // Minimum role required for admin access
  minRole: 'editor' as const,
  
  // Session duration (hours)
  sessionDurationHours: 24,
};

export const API_CONFIG = {
  // Rate limiting
  maxRequestsPerMinute: 60,
  
  // Cache durations (seconds)
  feedCacheDuration: 60,
  sourceCacheDuration: 300,
};

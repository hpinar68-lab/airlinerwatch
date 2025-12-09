'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Newspaper, Rss, TrendingUp, RefreshCw, Clock } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface DashboardStats {
  totalStories: number;
  totalSources: number;
  activeSources: number;
  leadStories: number;
  storiesLast24h: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastFetch, setLastFetch] = useState<string | null>(null);

  const loadStats = async () => {
    const supabase = createClient();

    // Get total stories
    const { count: totalStories } = await supabase
      .from('stories')
      .select('*', { count: 'exact', head: true });

    // Get sources
    const { data: sources } = await supabase.from('sources').select('is_active');
    const totalSources = sources?.length || 0;
    const activeSources = sources?.filter((s) => s.is_active).length || 0;

    // Get lead stories
    const { count: leadStories } = await supabase
      .from('stories')
      .select('*', { count: 'exact', head: true })
      .eq('is_lead', true);

    // Get stories from last 24h
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const { count: storiesLast24h } = await supabase
      .from('stories')
      .select('*', { count: 'exact', head: true })
      .gte('fetched_at', yesterday.toISOString());

    setStats({
      totalStories: totalStories || 0,
      totalSources,
      activeSources,
      leadStories: leadStories || 0,
      storiesLast24h: storiesLast24h || 0,
    });
    setIsLoading(false);
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleManualFetch = async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/cron/fetch-news', { method: 'POST' });
      const data = await response.json();
      setLastFetch(
        `Fetched ${data.totalInserted} new stories (${data.duration}ms)`
      );
      await loadStats();
    } catch (error) {
      console.error('Manual fetch failed:', error);
      setLastFetch('Fetch failed');
    } finally {
      setIsRefreshing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-surface-tertiary rounded w-48"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-surface-tertiary rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-headline text-primary">Dashboard</h1>
        <Button onClick={handleManualFetch} disabled={isRefreshing}>
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`}
          />
          Fetch News Now
        </Button>
      </div>

      {lastFetch && (
        <div className="bg-accent-light text-accent px-4 py-2 rounded-md text-sm flex items-center gap-2">
          <Clock className="h-4 w-4" />
          {lastFetch}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Total Stories
            </CardTitle>
            <Newspaper className="h-4 w-4 text-text-muted" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {stats?.totalStories.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Active Sources
            </CardTitle>
            <Rss className="h-4 w-4 text-text-muted" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {stats?.activeSources}
              <span className="text-lg text-text-muted">
                /{stats?.totalSources}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Lead Stories
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-text-muted" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {stats?.leadStories}
              <span className="text-lg text-text-muted">/6</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              Last 24 Hours
            </CardTitle>
            <Clock className="h-4 w-4 text-text-muted" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">
              +{stats?.storiesLast24h}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button variant="secondary" onClick={() => window.location.href = '/admin/stories'}>
              Manage Lead Stories
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/admin/sources'}>
              Manage Sources
            </Button>
            <Button variant="ghost" onClick={() => window.open('/', '_blank')}>
              View Public Site
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

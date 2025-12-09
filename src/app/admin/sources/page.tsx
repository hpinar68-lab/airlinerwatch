'use client';

import { useEffect, useState } from 'react';
import { SourceManager } from '@/components/admin/SourceManager';
import type { Source } from '@/types';

export default function AdminSourcesPage() {
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadSources = async () => {
    try {
      const res = await fetch('/api/sources');
      const data = await res.json();
      setSources(data || []);
    } catch (error) {
      console.error('Error loading sources:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  const handleAdd = async (source: Partial<Source>) => {
    try {
      await fetch('/api/sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(source),
      });
      await loadSources();
    } catch (error) {
      console.error('Error adding source:', error);
    }
  };

  const handleUpdate = async (id: string, updates: Partial<Source>) => {
    try {
      await fetch('/api/sources', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });
      await loadSources();
    } catch (error) {
      console.error('Error updating source:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this source?')) return;

    try {
      await fetch(`/api/sources?id=${id}`, {
        method: 'DELETE',
      });
      await loadSources();
    } catch (error) {
      console.error('Error deleting source:', error);
    }
  };

  const handleRefresh = async (id: string) => {
    try {
      await fetch(`/api/sources/refresh?id=${id}`, {
        method: 'POST',
      });
      await loadSources();
    } catch (error) {
      console.error('Error refreshing source:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-surface-tertiary rounded w-48"></div>
        <div className="h-12 bg-surface-tertiary rounded"></div>
        <div className="h-96 bg-surface-tertiary rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-headline text-primary">News Sources</h1>
        <p className="text-text-secondary mt-1">
          Manage RSS feeds and news sources. Currently tracking {sources.length}{' '}
          sources.
        </p>
      </div>

      <SourceManager
        sources={sources}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        onRefresh={handleRefresh}
      />
    </div>
  );
}

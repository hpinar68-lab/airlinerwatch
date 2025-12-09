'use client';

import { useState } from 'react';
import { 
  Search, 
  Plus, 
  Trash2, 
  Edit2, 
  ExternalLink,
  RefreshCw,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatFullTimestamp } from '@/lib/utils/date';
import type { Source } from '@/types';

interface SourceManagerProps {
  sources: Source[];
  onAdd: (source: Partial<Source>) => Promise<void>;
  onUpdate: (id: string, source: Partial<Source>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onRefresh: (id: string) => Promise<void>;
}

export function SourceManager({
  sources,
  onAdd,
  onUpdate,
  onDelete,
  onRefresh,
}: SourceManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    url: '',
    rss_url: '',
  });

  // Filter sources
  const filteredSources = sources.filter(
    (source) =>
      source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await onUpdate(editingId, formData);
      setEditingId(null);
    } else {
      await onAdd(formData);
      setIsAdding(false);
    }
    setFormData({ name: '', slug: '', url: '', rss_url: '' });
  };

  const handleEdit = (source: Source) => {
    setFormData({
      name: source.name,
      slug: source.slug,
      url: source.url,
      rss_url: source.rss_url || '',
    });
    setEditingId(source.id);
    setIsAdding(true);
  };

  const handleRefresh = async (id: string) => {
    setRefreshingId(id);
    try {
      await onRefresh(id);
    } finally {
      setRefreshingId(null);
    }
  };

  const handleToggleActive = async (source: Source) => {
    await onUpdate(source.id, { is_active: !source.is_active });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            type="text"
            placeholder="Search sources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={() => setIsAdding(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Source
        </Button>
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface-secondary rounded-lg p-4 border border-border"
        >
          <h3 className="font-medium mb-4">
            {editingId ? 'Edit Source' : 'Add New Source'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Source Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
            <Input
              placeholder="Slug (e.g., simple-flying)"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
              required
            />
            <Input
              type="url"
              placeholder="Website URL"
              value={formData.url}
              onChange={(e) =>
                setFormData({ ...formData, url: e.target.value })
              }
              required
            />
            <Input
              type="url"
              placeholder="RSS Feed URL (optional)"
              value={formData.rss_url}
              onChange={(e) =>
                setFormData({ ...formData, rss_url: e.target.value })
              }
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
                setFormData({ name: '', slug: '', url: '', rss_url: '' });
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingId ? 'Update' : 'Add'} Source
            </Button>
          </div>
        </form>
      )}

      {/* Sources Table */}
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-secondary border-b border-border">
              <th className="text-left px-4 py-3 text-sm font-medium text-text-secondary">
                Source
              </th>
              <th className="text-left px-4 py-3 text-sm font-medium text-text-secondary">
                Status
              </th>
              <th className="text-left px-4 py-3 text-sm font-medium text-text-secondary">
                Last Fetched
              </th>
              <th className="text-right px-4 py-3 text-sm font-medium text-text-secondary">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredSources.map((source) => (
              <tr
                key={source.id}
                className="border-b border-border-light hover:bg-surface-secondary transition-colors"
              >
                <td className="px-4 py-3">
                  <div>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary hover:text-accent flex items-center gap-1"
                    >
                      {source.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <p className="text-xs text-text-muted mt-0.5">
                      {source.rss_url ? 'RSS enabled' : 'No RSS feed'}
                    </p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleToggleActive(source)}
                    className={`flex items-center gap-1.5 text-sm ${
                      source.is_active
                        ? 'text-green-600'
                        : 'text-text-muted'
                    }`}
                  >
                    {source.is_active ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        Active
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        Inactive
                      </>
                    )}
                  </button>
                </td>
                <td className="px-4 py-3 text-sm text-text-muted">
                  {source.last_fetched_at
                    ? formatFullTimestamp(source.last_fetched_at)
                    : 'Never'}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRefresh(source.id)}
                      disabled={refreshingId === source.id}
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${
                          refreshingId === source.id ? 'animate-spin' : ''
                        }`}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(source)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(source.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSources.length === 0 && (
          <p className="text-center text-text-muted py-8">
            No sources found.
          </p>
        )}
      </div>
    </div>
  );
}

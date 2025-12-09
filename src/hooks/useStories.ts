'use client';

import useSWR from 'swr';
import type { FeedStory, LeadStory } from '@/types';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface FeedData {
  leadStories: LeadStory[];
  stories: FeedStory[];
  hasMore: boolean;
}

export function useStories(page: number = 0) {
  const { data, error, isLoading, mutate } = useSWR<FeedData>(
    `/api/stories?page=${page}`,
    fetcher,
    {
      refreshInterval: 60000, // Refresh every minute
      revalidateOnFocus: false,
      dedupingInterval: 30000,
    }
  );

  return {
    leadStories: data?.leadStories || [],
    stories: data?.stories || [],
    hasMore: data?.hasMore || false,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useLeadStories() {
  const { data, error, isLoading, mutate } = useSWR<LeadStory[]>(
    '/api/lead-stories',
    fetcher,
    {
      refreshInterval: 60000,
      revalidateOnFocus: false,
    }
  );

  return {
    leadStories: data || [],
    isLoading,
    isError: error,
    mutate,
  };
}

export function useAllStories(page: number = 0, limit: number = 50) {
  const { data, error, isLoading, mutate } = useSWR<{
    stories: FeedStory[];
    total: number;
    hasMore: boolean;
  }>(`/api/stories?page=${page}&limit=${limit}&all=true`, fetcher, {
    revalidateOnFocus: false,
  });

  return {
    stories: data?.stories || [],
    total: data?.total || 0,
    hasMore: data?.hasMore || false,
    isLoading,
    isError: error,
    mutate,
  };
}

import { cn } from '@/lib/utils/cn';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded bg-surface-tertiary',
        className
      )}
    />
  );
}

export function StoryCardSkeleton() {
  return (
    <div className="py-2">
      <Skeleton className="h-4 w-3/4 mb-1.5" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
}

export function LeadStorySkeleton() {
  return (
    <div className="py-3 border-b border-border-light">
      <Skeleton className="h-6 w-full mb-2" />
      <Skeleton className="h-6 w-2/3 mb-2" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

export function FeedSkeleton() {
  return (
    <div className="space-y-1">
      {/* Lead stories skeleton */}
      <div className="mb-6">
        <LeadStorySkeleton />
        <LeadStorySkeleton />
        <LeadStorySkeleton />
      </div>
      
      {/* Regular stories skeleton */}
      <StoryCardSkeleton />
      <StoryCardSkeleton />
      <StoryCardSkeleton />
      <StoryCardSkeleton />
      <StoryCardSkeleton />
    </div>
  );
}

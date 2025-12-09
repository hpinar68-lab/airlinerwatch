import {
  formatDistanceToNowStrict,
  format,
  parseISO,
  isToday,
  isYesterday,
  differenceInHours,
  differenceInMinutes,
} from 'date-fns';

/**
 * Format a timestamp for display in the news feed
 * Examples: "2m ago", "5h ago", "Yesterday", "Dec 5"
 */
export function formatTimestamp(dateString: string): string {
  const date = parseISO(dateString);
  const now = new Date();
  const minutesAgo = differenceInMinutes(now, date);
  const hoursAgo = differenceInHours(now, date);

  // Less than 1 hour: show minutes
  if (minutesAgo < 60) {
    return minutesAgo <= 1 ? 'just now' : `${minutesAgo}m ago`;
  }

  // Less than 24 hours: show hours
  if (hoursAgo < 24) {
    return `${hoursAgo}h ago`;
  }

  // Yesterday
  if (isYesterday(date)) {
    return 'Yesterday';
  }

  // Today (shouldn't reach here, but just in case)
  if (isToday(date)) {
    return format(date, 'h:mm a');
  }

  // This year: show month and day
  if (date.getFullYear() === now.getFullYear()) {
    return format(date, 'MMM d');
  }

  // Different year: show full date
  return format(date, 'MMM d, yyyy');
}

/**
 * Format for admin panel with full date/time
 */
export function formatFullTimestamp(dateString: string): string {
  const date = parseISO(dateString);
  return format(date, 'MMM d, yyyy h:mm a');
}

/**
 * Get relative time for sorting/filtering
 */
export function getRelativeTime(dateString: string): string {
  return formatDistanceToNowStrict(parseISO(dateString), { addSuffix: true });
}

/**
 * Check if a story is "fresh" (within last 6 hours)
 */
export function isFreshStory(dateString: string): boolean {
  const hoursAgo = differenceInHours(new Date(), parseISO(dateString));
  return hoursAgo <= 6;
}

/**
 * Format ISO string for API
 */
export function toISOString(date: Date): string {
  return date.toISOString();
}

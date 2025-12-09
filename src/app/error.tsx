'use client';

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="text-center px-4">
        <img src="/favicon.svg" alt="" className="h-16 w-16 mx-auto mb-6 opacity-50" />
        <h1 className="text-2xl font-headline text-primary mb-2">
          Turbulence Detected
        </h1>
        <p className="text-text-muted mb-8 max-w-md">
          We encountered an unexpected error. Our team has been notified.
          Please try again.
        </p>
        <Button onClick={reset}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      </div>
    </div>
  );
}

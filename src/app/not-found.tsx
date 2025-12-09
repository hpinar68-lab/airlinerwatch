import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="text-center px-4">
        <img src="/favicon.svg" alt="" className="h-16 w-16 mx-auto mb-6" />
        <h1 className="text-4xl font-headline text-primary mb-2">404</h1>
        <h2 className="text-xl text-text-secondary mb-6">Page Not Found</h2>
        <p className="text-text-muted mb-8 max-w-md">
          The page you're looking for seems to have taken off without us. 
          Let's get you back on course.
        </p>
        <Link href="/">
          <Button>Back to Homepage</Button>
        </Link>
      </div>
    </div>
  );
}

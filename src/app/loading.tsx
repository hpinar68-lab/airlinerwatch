import { Header } from '@/components/public/Header';
import { Footer } from '@/components/public/Footer';
import { FeedSkeleton } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-content mx-auto px-4 py-6 w-full">
        <FeedSkeleton />
      </main>

      <Footer />
    </div>
  );
}

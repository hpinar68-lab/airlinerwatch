import Link from 'next/link';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      <div className="max-w-content mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image 
              src="/favicon.svg" 
              alt="AirlinerWatch" 
              width={36} 
              height={36}
              className="group-hover:scale-105 transition-transform"
            />
            <h1 className="text-xl font-headline text-primary">
              Airliner<span className="text-accent">Watch</span>
            </h1>
          </Link>
          
          <nav className="flex items-center gap-4">
            <span className="text-timestamp text-text-muted hidden sm:block">
              Aviation news aggregator
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
}

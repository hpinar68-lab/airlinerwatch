'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Newspaper, 
  Rss, 
  LogOut
} from 'lucide-react';
import { useAdmin } from '@/hooks/useAdmin';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/stories', label: 'Lead Stories', icon: Newspaper },
  { href: '/admin/sources', label: 'Sources', icon: Rss },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { adminUser, signOut } = useAdmin();

  return (
    <aside className="w-64 min-h-screen bg-primary text-white flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <img src="/favicon.svg" alt="AirlinerWatch" className="h-8 w-8" />
          <span className="font-headline text-lg">
            Airliner<span className="text-accent">Watch</span>
          </span>
        </Link>
        <p className="text-xs text-white/50 mt-1">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User info & logout */}
      <div className="p-4 border-t border-white/10">
        <div className="mb-3">
          <p className="text-sm text-white/90">{adminUser?.name || adminUser?.email}</p>
          <p className="text-xs text-white/50 capitalize">{adminUser?.role}</p>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

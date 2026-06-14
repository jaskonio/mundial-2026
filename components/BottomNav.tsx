'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/matches', label: 'Matches', icon: 'calendar_today' },
    { href: '/bracket', label: 'Brackets', icon: 'account_tree' },
    { href: '/simulator', label: 'Simulator', icon: 'analytics' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe z-50 rounded-t-xl bg-surface-container/80 dark:bg-surface-container/80 backdrop-blur-lg">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center transition-all duration-200 ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container rounded-full px-5 py-1'
                : 'text-on-surface-variant opacity-70 hover:bg-on-surface/5 active:scale-90 p-2 rounded-xl'
            }`}
          >
            <span
              className="material-symbols-outlined mb-1"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className="text-xs font-bold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

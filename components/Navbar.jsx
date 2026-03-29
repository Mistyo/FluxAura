'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/portfolio', 'Portfolio'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed top-3 z-50 w-full px-4">
      <nav className="section-shell glass neon-border flex items-center justify-between rounded-2xl py-4">
        <Link href="/" className="text-sm font-bold tracking-[0.18em] text-cyan-100">
          FLUX AURA DIGITAL
        </Link>
        <div className="flex gap-1 md:gap-2">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`rounded-full px-3 py-1.5 text-xs transition md:text-sm ${
                pathname === href ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

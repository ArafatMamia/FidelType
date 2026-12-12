'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const allLinks = [
  { href: '/coursemap.html', icon: 'map', label: 'Course Map' },
  { href: '/speed-test', icon: 'speed', label: 'Speed Test' },
  { href: '/games', icon: 'sports_esports', label: 'Games' },
  { href: '/keyboard-layout-guide/KeyboardLayoutGuide.html', icon: 'grid_view', label: 'Keyboard Guide' },
];

export default function Header() {
  const pathname = usePathname();
  const [lang, setLang] = useState('am');
  const [mounted, setMounted] = useState(false);

  useEffect(function () {
    setMounted(true);
    var l = localStorage.getItem('fidelLang');
    if (!l) {
      window.location.replace('/index.html?next=' + encodeURIComponent(window.location.pathname + window.location.search));
      return;
    }
    setLang(l);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <Link href="/coursemap.html" className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
          <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center font-ethiopic text-title-lg shadow-[0_2px_0_#003825]">
            አ
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-headline text-title-lg text-light-on-surface tracking-tight">FidelType</span>
            <span className="hidden sm:inline font-label text-label-sm text-light-primary">Academy</span>
          </div>
        </Link>

        <nav aria-label="Primary workspaces" className="hidden md:flex items-center p-1 rounded-md bg-light-surface-container border border-light-outline-variant gap-1">
          {allLinks.map(function (link) {
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded transition-colors duration-keystroke ' +
                  (active
                    ? 'bg-light-surface-container-lowest text-light-primary font-body text-label-lg'
                    : 'text-light-on-surface-variant hover:text-light-on-surface font-body text-label-lg')
                }
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          {mounted && lang === 'am' ? (
            <div role="tablist" aria-label="Keyboard input method" className="hidden sm:inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1">
              <button role="tab" aria-selected={true} className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-body text-label-md min-w-[84px] text-center">
                <span>GeezIME</span>
              </button>
              <button role="tab" aria-selected={false} className="px-3 py-1 rounded-full text-light-on-surface-variant font-body text-label-md hover:text-light-on-surface">
                <span>Native</span>
              </button>
            </div>
          ) : null}
          <a
            href="/index.html"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">translate</span>
            <span>Change language</span>
          </a>
        </div>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const allLinks = [
  { href: '/index.html', icon: 'map', label: 'Course Map' },
  { href: '/speed-test', icon: 'speed', label: 'Speed Test' },
  { href: '/games', icon: 'sports_esports', label: 'Games' },
  { href: '/keyboard-layout-guide/KeyboardLayoutGuide.html', icon: 'grid_view', label: 'Keyboard Guide' },
];

export default function Header() {
  const pathname = usePathname() || '';
  const [lang, setLang] = useState(function () {
    if (typeof window === 'undefined') return 'am';
    return localStorage.getItem('fidelLang') || 'am';
  });

  useEffect(function () {
    var l = localStorage.getItem('fidelLang');
    if (!l) {
      window.location.replace('/language.html?next=' + encodeURIComponent(window.location.pathname + window.location.search));
      return;
    }
    setLang(l);
  }, []);

  const links = lang === 'am'
    ? allLinks
    : allLinks.filter(function (l) { return l.label !== 'Keyboard Guide'; });

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <Link href="/index.html" className="flex items-center gap-gutter-sm rounded">
          <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-ethiopic text-title-lg font-bold">
            ፊ
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-tight">FidelType</span>
            <span className="font-label text-label-md text-light-on-surface-variant leading-tight">Amharic Tutor</span>
          </div>
        </Link>

        <nav aria-label="Primary workspaces" className="hidden md:flex items-center p-1 rounded-md bg-light-surface-container border border-light-outline-variant gap-1">
          {links.map(function (link) {
            const active = link.href === '/games' ? pathname.startsWith('/games') : pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded text-label-lg transition-colors duration-keystroke ' +
                  (active
                    ? 'bg-light-surface-container-lowest text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface')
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

        <div role="tablist" aria-label="Keyboard input method" className="inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1">
          <button role="tab" aria-selected={true} className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-body text-label-md">
            <span>{lang === 'am' ? 'Phonetic' : (lang === 'om' ? 'Oromic' : 'English')}</span>
          </button>
          <button role="tab" aria-selected={false} className="px-3 py-1 rounded-full text-light-on-surface-variant font-body text-label-md hover:text-light-on-surface">
            <span>Native</span>
          </button>
        </div>
        <a
          href="/language.html"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">translate</span>
          <span>Change language</span>
        </a>
        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container tabular-nums">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            local_fire_department
          </span>
          <span className="font-mono text-mono-md">7d</span>
        </div>
      </div>
    </header>
  );
}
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [modeLabel, setModeLabel] = useState('GeezIME');

  useEffect(function () {
    if (!localStorage.getItem('fidelLang')) {
      window.location.replace('/index.html?next=' + encodeURIComponent(window.location.pathname + window.location.search));
      return;
    }
    var lang = localStorage.getItem('fidelLang');
    setModeLabel(lang === 'en' ? 'English' : lang === 'om' ? 'Oromic' : 'GeezIME');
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
                aria-label={link.label}
                aria-current={active ? 'page' : undefined}
                className={
                  (active
                    ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-surface-container-lowest text-light-primary font-body text-label-lg transition-colors duration-keystroke'
                    : 'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded text-light-on-surface-variant font-body text-label-lg hover:text-light-on-surface transition-colors duration-keystroke')
                }
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {link.icon}
                </span>
                <span className="hidden xl:inline">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <div role="tablist" aria-label="Keyboard input method" className="header-mode-toggle hidden sm:inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1">
            <button role="tab" id="mode-phonetic" aria-selected={true} className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-body text-label-md min-w-[84px] text-center">
              <span data-design-text-token="label-md">{modeLabel}</span>
            </button>
            <button role="tab" id="mode-native" aria-selected={false} className="px-3 py-1 rounded-full text-light-on-surface-variant font-body text-label-md hover:text-light-on-surface">
              <span data-design-text-token="label-md">Native</span>
            </button>
          </div>
          <a
            href="/index.html"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">translate</span>
            <span>Change language</span>
          </a>
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label="Toggle navigation menu"
            onClick={function () { setMenuOpen(!menuOpen); }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">menu</span>
          </button>
        </div>
      </div>
      <div id="mobile-nav-panel" className={(menuOpen ? '' : 'hidden ') + 'md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin py-gutter-md'}>
        <nav aria-label="Mobile workspaces" className="flex flex-col gap-gutter-sm">
          {allLinks.map(function (link) {
            return (
              <Link key={link.label} href={link.href} className="px-gutter-sm py-2 rounded-sm font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

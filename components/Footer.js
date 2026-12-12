import Link from 'next/link';

const appLinks = [
  { href: '/coursemap.html', label: 'Course Map' },
  { href: '/speed-test', label: 'Speed Test' },
  { href: '/games', label: 'Games' },
  { href: '/keyboard-layout-guide/KeyboardLayoutGuide.html', label: 'Keyboard Guide' },
];

export default function Footer() {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-12">
      <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-6 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <div className="w-8 h-8 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center font-ethiopic text-title-md">አ</div>
              <span className="font-headline text-title-lg text-light-on-surface">FidelType Academy</span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
              A modern multilingual typing academy for mastering Amharic, English, and Afaan Oromoo.
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface">Platform</span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2">
              {appLinks.map(function (link) {
                return (
                  <Link key={link.label} href={link.href} className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors">
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface">Languages</span>
            <nav aria-label="Language links" className="flex flex-col gap-2">
              <Link href="/" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors">Amharic</Link>
              <Link href="/" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors">English</Link>
              <Link href="/" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors">Afaan Oromoo</Link>
            </nav>
          </div>
        </div>
        <div className="pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-label text-label-sm text-light-on-surface-variant">© 2026 FidelType Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

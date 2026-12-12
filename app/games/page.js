import Link from 'next/link';

const games = [
  {
    href: '/games/bubbles',
    icon: 'bubble_chart',
    tag: 'Reflex',
    meta: '30 min',
    title: 'Bubbles (ፊደል አረፋ)',
    note: 'Type the GeezIME key sequence before a bubble reaches the bottom line.',
    cta: 'Play Bubbles',
  },
  {
    href: '/games/clouds',
    icon: 'cloud',
    tag: 'Sky practice',
    meta: '30 min',
    title: 'Clouds (የደመና ጨዋታ)',
    note: 'Fidel clouds drift in at random times. Type each one before it leaves the sky.',
    cta: 'Play Clouds',
  },
  {
    href: '/games/wordtris',
    icon: 'text_fields',
    tag: 'Speed and reflex',
    meta: '30 min',
    title: 'Wordtris (የቃላት ጨዋታ)',
    note: 'Amharic words fall in at random times. Type each one before it leaves the screen.',
    cta: 'Play Wordtris',
  },
];

export default function GamesPage() {
  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      <section className="flex flex-col gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-emerald-tint border border-light-outline-variant">
          <span className="inline-block w-2 h-2 rounded-full bg-light-primary" aria-hidden="true"></span>
          <span className="font-label text-label-sm text-light-primary">3 games · 30 minutes each</span>
        </div>
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">Typing Games</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-balance">
            Play Bubbles, Clouds and Wordtris. Each game opens in its own page and runs for 30 minutes.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {games.map(function (g) {
          return (
            <Link
              key={g.title}
              href={g.href}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-lg shadow-sm hover:-translate-y-1.5 hover:border-light-primary hover:shadow-lg transition-[transform,border-color,box-shadow] duration-card-hover ease-card-hover"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md">
                  <div className="w-12 h-12 rounded-md bg-emerald-tint text-light-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-card-hover">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">{g.icon}</span>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">{g.meta}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-primary">{g.tag}</span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">{g.title}</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{g.note}</p>
                </div>
              </div>
              <span className="inline-flex items-center justify-center gap-gutter-sm w-full px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-[0_3px_0_#003825] group-hover:bg-light-primary-container transition-colors duration-key-press">
                <span>{g.cta}</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform duration-key-press" aria-hidden="true">arrow_forward</span>
              </span>
            </Link>
          );
        })}
      </section>
    </main>
  );
}

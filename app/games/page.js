import Link from 'next/link';

const games = [
  {
    href: '/games/bubbles',
    tag: 'Reflex',
    meta: '30 min',
    title: 'Bubbles (ፊደል አረፋ)',
    note: 'Type the GeezIME key sequence before a bubble reaches the bottom line.',
    cta: 'Play Bubbles',
  },
  {
    href: '/games/clouds',
    tag: 'Sky practice',
    meta: '30 min',
    title: 'Clouds (የደመና ጨዋታ)',
    note: 'Fidel clouds drift in at random times. Type each one before it leaves the sky.',
    cta: 'Play Clouds',
  },
  {
    href: '/games/wordtris',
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
      <section className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Typing Games</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Pick a game. Each game opens in its own page and runs for 30 minutes.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {games.map(function (g) {
          return (
            <Link
              key={g.title}
              href={g.href}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-keystroke"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-primary">{g.tag}</span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">{g.meta}</span>
                </div>
                <h2 className="font-headline text-title-lg text-light-on-surface">{g.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{g.note}</p>
              </div>
              <div className="pt-gutter-sm border-t border-light-surface-container flex justify-end">
                <span className="px-4 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-md group-hover:bg-light-primary-container transition-colors duration-keystroke">
                  {g.cta}
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}

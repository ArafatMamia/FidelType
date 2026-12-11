import Link from 'next/link';
import GameHost from '../GameHost';

export default function WordtrisPage() {
  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <Link href="/games" className="inline-flex items-center gap-1 font-body text-label-md text-light-primary hover:underline">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            <span>All games</span>
          </Link>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Wordtris (የቃላት ጨዋታ)</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Word blocks fall and stack. Type a full word to break its block. The game ends at the red line.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            id="game-toggle-btn"
            data-game-toggle
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-keystroke"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              play_arrow
            </span>
            <span>Start Game</span>
          </button>
          <button
            id="game-restart-btn"
            data-game-restart
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-keystroke"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restart_alt
            </span>
            <span>Restart</span>
          </button>
        </div>
      </section>

      <GameHost
        game="wordtris"
        height={440}
        label="Wordtris game field"
        help="Blocks that reach the bottom stack up. The game ends when the stack reaches the red line."
      />
    </main>
  );
}

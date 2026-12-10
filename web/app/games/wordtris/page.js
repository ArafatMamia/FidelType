'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { initWordtris } from '../../../lib/gameLogic';

export default function WordtrisPage() {
  useEffect(function () {
    // The game returns a cleanup, so leaving the page stops it.
    const cleanup = initWordtris();
    return function () {
      if (cleanup) cleanup();
    };
  }, []);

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
            Words fall in at random times. Type a whole Amharic word before it leaves the screen.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md tabular-nums">
          <span className="font-mono text-mono-md text-light-on-surface-variant">Score: <b id="wt-score" className="text-light-primary">0</b></span>
          <span className="font-mono text-mono-md text-light-on-surface-variant">Level: <b id="wt-level" className="text-light-on-surface">1</b></span>
          <span className="font-mono text-mono-md text-light-on-surface-variant">Lives: <b id="wt-lives" className="text-light-secondary">♥♥♥</b></span>
          <span className="font-mono text-mono-md text-light-on-surface-variant">Time: <b id="wt-time" className="text-light-error">30:00</b></span>
          <button id="wt-toggle" type="button" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors duration-keystroke">
            Start
          </button>
          <button id="wt-restart" type="button" className="px-4 py-2 rounded border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container transition-colors duration-keystroke">
            Restart
          </button>
        </div>
      </section>

      <section id="wordtris-root" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col">
        <div id="wt-field" className="relative w-full h-[320px] overflow-hidden rounded-md bg-light-surface" />

        <div className="mt-gutter-md text-center">
          <span className="font-label text-label-md text-light-on-surface-variant">Buffer:</span>
          <span id="wt-buf" className="px-3 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-primary">
            _
          </span>
        </div>

        <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant text-center">
          One word at a time. Up to 3 words can be on screen. A full word gives 200 points.
        </p>
      </section>
    </main>
  );
}

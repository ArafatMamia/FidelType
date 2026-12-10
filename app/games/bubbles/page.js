'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { initBubbles } from '../../../lib/gameLogic';

export default function BubblesPage() {
  useEffect(function () {
    // The game returns a cleanup, so leaving the page stops it.
    const cleanup = initBubbles();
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
          <h1 className="font-headline text-headline-lg text-light-on-surface">Bubbles (ፊደል አረፋ)</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Type the GeezIME key sequence before a bubble reaches the bottom line.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            id="game-toggle-btn"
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

      <section id="bubbles-root" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md tabular-nums">
          <span className="font-body text-body-md text-light-on-surface-variant">
            All Fidel letters fall here. The game runs for 30 minutes and gets faster.
          </span>
          <div className="flex items-center gap-gutter-lg">
            <div className="flex items-center gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">Score:</span>
              <span id="game-score" className="font-mono text-title-lg text-light-primary">0</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">Level:</span>
              <span id="game-level" className="font-mono text-title-lg text-light-on-surface">1</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">Lives:</span>
              <span id="game-lives" className="font-mono text-title-lg text-light-secondary">♥♥♥</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">Time:</span>
              <span id="game-time" className="font-mono text-title-lg text-light-error">30:00</span>
            </div>
          </div>
        </div>

        <div id="bubbles-arena" className="relative bg-light-surface p-gutter-lg flex flex-col gap-gutter-md">
          <div id="bubble-field" className="relative h-[340px] overflow-hidden rounded-md bg-light-surface" />

          <div className="pt-gutter-md border-t-2 border-dashed border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">Active Keystroke Buffer:</span>
              <span id="game-buffer" className="px-3 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-primary">
                _
              </span>
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Use Shift for ejectives (S → ሸ, T → ጠ) and 2 for secondary consonants (s2 → ሠ).
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

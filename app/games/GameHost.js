'use client';

import { useEffect, useRef, useState } from 'react';

const SCRIPTS = [
  '/typing-games/game-words.js',
  '/typing-games/geez-map.js',
  '/typing-games/engine/engine.js',
  '/typing-games/engine/typing.js',
  null, // game script, filled below
  '/typing-games/engine/mount.js',
];

function load(src) {
  return new Promise(function (resolve, reject) {
    if (document.querySelector('script[src="' + src + '"]')) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.body.appendChild(s);
  });
}

export default function GameHost(props) {
  const game = props.game;
  const rootRef = useRef(null);
  const [note, setNote] = useState('');

  useEffect(function () {
    let live = true;
    let host = null;
    const list = SCRIPTS.map(function (s) {
      return s || '/typing-games/engine/' + game + '.js';
    });
    (async function () {
      try {
        for (let i = 0; i < list.length; i++) await load(list[i]);
        if (!live || !rootRef.current || !window.FidelMount) return;
        host = window.FidelMount(rootRef.current, game);
        window.fidelGame = host;
      } catch (e) {
        if (live) setNote('The game did not load. Reload the page.');
      }
    })();
    return function () {
      live = false;
      if (window.fidelGame === host) window.fidelGame = null;
      if (host && host.destroy) host.destroy();
    };
  }, [game]);

  return (
    <section
      ref={rootRef}
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col"
    >
      <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md tabular-nums">
        <span className="font-body text-body-md text-light-on-surface-variant">
          Runs for 30 minutes and gets faster.
        </span>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <div className="flex items-center gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Score:</span>
            <span data-hud="score" className="font-mono text-title-lg text-light-primary">0</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Level:</span>
            <span data-hud="level" className="font-mono text-title-lg text-light-on-surface">1</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Lives:</span>
            <span data-hud="lives" className="font-mono text-title-lg text-light-secondary">♥♥♥</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Accuracy:</span>
            <span data-hud="acc" className="font-mono text-title-lg text-success">100%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Time:</span>
            <span data-hud="time" className="font-mono text-title-lg text-light-error">30:00</span>
          </div>
        </div>
      </div>

      <div className="relative w-full" style={{ height: props.height || 420 }}>
        <canvas
          data-game-canvas
          tabIndex={0}
          aria-label={props.label || 'Typing game field'}
          className="block h-full w-full cursor-pointer outline-none"
        />
      </div>

      <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">Active Keystroke Buffer:</span>
          <span data-hud="buffer" className="px-3 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-primary">
            _
          </span>
        </div>
        <span className="font-body text-body-md text-light-on-surface-variant">{note || props.help}</span>
      </div>
    </section>
  );
}

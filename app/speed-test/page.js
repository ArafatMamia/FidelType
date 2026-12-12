'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import PASSAGES from '../../lib/passages';
import GEEZ from '../../lib/geez';

const MODIFIERS = ['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape', 'CapsLock'];
const DURATIONS = [60, 180, 300];

function clock(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return m + ':' + s;
}
function words(text) {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export default function SpeedTestPage() {
  const [lang, setLang] = useState('am');
  useEffect(function () {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('fidelLang');
      if (stored) setLang(stored);
    }
  }, []);

  useEffect(function () {
    if (typeof window === 'undefined') return;
    if (!window.localStorage.getItem('fidelLang')) {
      window.location.replace('/index.html?next=' + encodeURIComponent(window.location.pathname));
    }
  }, []);
  const [passage, setPassage] = useState(0);
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const [, redraw] = useState(0);
  const startRef = useRef(0);
  // Typing state lives in a ref, so a fast run of keys never reads a stale value.
  const typed = useRef({ idx: 0, buf: [], errors: 0, totalKeys: 0 });

  const passages = PASSAGES[lang] || PASSAGES.am;
  const text = passages[passage].text;
  const KS = useMemo(function () {
    return text.split('').map(function (ch) {
      return { c: ch, k: GEEZ.keymap[ch] || [ch] };
    });
  }, [text]);

  const done = typed.current;
  const idx = done.idx;
  const elapsed = startRef.current ? (Date.now() - startRef.current) / 1000 : 0;
  const wpm = elapsed >= 2 ? Math.round(idx / 5 / (elapsed / 60)) : 0;
  const acc = done.totalKeys + done.errors > 0
    ? ((done.totalKeys / (done.totalKeys + done.errors)) * 100).toFixed(1)
    : '100.0';
  const doneWords = words(KS.slice(0, idx).map(function (o) { return o.c; }).join(''));
  const totalWords = words(text);

  function reset(seconds) {
    typed.current = { idx: 0, buf: [], errors: 0, totalKeys: 0 };
    startRef.current = 0;
    setRunning(false);
    setRemaining(seconds || duration);
    redraw(function (n) { return n + 1; });
  }

  function start() {
    if (running) return;
    if (!startRef.current) startRef.current = Date.now();
    setRunning(true);
  }

  useEffect(function () {
    if (!running) return;
    const id = setInterval(function () {
      setRemaining(function (value) {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return function () { clearInterval(id); };
  }, [running]);

  useEffect(function () {
    function onKey(e) {
      if (MODIFIERS.indexOf(e.key) !== -1) return;
      const s = typed.current;
      if (s.idx >= KS.length) return;
      e.preventDefault();
      start();
      const want = KS[s.idx].k;

      if (e.key === 'Backspace') {
        if (s.buf.length) s.buf.pop();
        else if (s.idx > 0) {
          s.idx -= 1;
          s.buf = KS[s.idx].k.slice(0, -1);
        }
        redraw(function (n) { return n + 1; });
        return;
      }

      s.totalKeys += 1;
      const next = s.buf.concat(e.key);
      const ok = next.every(function (k, i) { return k === want[i]; });
      if (!ok) {
        s.errors += 1;
        s.buf = [];
      } else if (next.length === want.length) {
        s.idx += 1;
        s.buf = [];
        if (s.idx >= KS.length) setRunning(false);
      } else {
        s.buf = next;
      }
      redraw(function (n) { return n + 1; });
    }
    document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('keydown', onKey); };
  }, [KS]);

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      <section className="flex flex-col gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-emerald-tint border border-light-outline-variant">
          <span className="inline-block w-2 h-2 rounded-full bg-light-primary" aria-hidden="true"></span>
          <span className="font-label text-label-sm text-light-primary">Amharic · 10 passages</span>
        </div>
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">Typing Speed Test</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-balance">
            Type against the clock and see your speed and accuracy after every run.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="inline-flex items-center p-1 rounded-md bg-light-surface-container border border-light-outline-variant gap-1">
            {DURATIONS.map(function (sec) {
              const active = duration === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={function () { setDuration(sec); reset(sec); }}
                  className={
                    'px-3 py-1 rounded font-mono text-mono-md ' +
                    (active ? 'bg-light-surface-container-lowest text-light-primary' : 'text-light-on-surface-variant hover:text-light-on-surface')
                  }
                >
                  {sec / 60 + ' min'}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
          <select
            aria-label="Select passage"
            value={passage}
            onChange={function (e) { setPassage(Number(e.target.value)); reset(); }}
            className="max-w-[260px] rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md py-2 pl-3 pr-8"
          >
            {passages.map(function (p, i) {
              return <option key={i} value={i}>{p.title}</option>;
            })}
          </select>
          <button type="button" onClick={start} className="inline-flex items-center gap-1 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">play_arrow</span>
            Start
          </button>
          <button type="button" onClick={function () { setRunning(false); }} className="inline-flex items-center gap-1 px-gutter-md py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">pause</span>
            Pause
          </button>
          <button type="button" onClick={function () { reset(); }} className="inline-flex items-center gap-1 px-gutter-md py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
            Restart
          </button>
          </div>
        </div>
      </section>

          <section className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md tabular-nums">
        {[
          { label: 'Time remaining', value: clock(remaining), tone: 'text-light-primary' },
          { label: 'Live speed', value: wpm + ' WPM', tone: 'text-light-on-surface' },
          { label: 'Accuracy', value: acc + '%', tone: 'text-success' },
          { label: 'Keystrokes', value: idx + ' / ' + done.errors + ' err', tone: 'text-light-on-surface' },
        ].map(function (m) {
          return (
            <div key={m.label} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-gutter-md flex flex-col gap-1 shadow-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">{m.label}</span>
              <span className={'font-mono text-headline-md ' + m.tone}>{m.value}</span>
            </div>
          );
        })}
      </section>

      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
        <div className="flex items-center justify-between border-b border-light-surface-container pb-gutter-sm">
          <span className="font-headline text-title-md text-light-on-surface">{passages[passage].title}</span>
          <span className="font-label text-label-md text-light-on-surface-variant">
            {'Word ' + Math.min(doneWords + 1, totalWords) + ' of ' + totalWords}
          </span>
        </div>

        <p className="font-ethiopic text-headline-md leading-relaxed select-none">
          {KS.map(function (o, i) {
            const cls = i < idx
              ? 'text-success'
              : i === idx
                ? 'bg-light-surface-variant text-light-primary border-b-2 border-light-primary px-1 rounded-sm'
                : 'text-light-on-surface';
            return <span key={i} className={cls}>{o.c}</span>;
          })}
        </p>

        <div className="flex items-center justify-between pt-gutter-sm border-t border-light-surface-container">
          <span className="font-body text-body-md text-light-on-surface-variant">
            Click anywhere on the page and start typing to run the clock.
          </span>
          <span className="font-mono text-mono-md text-light-secondary tabular-nums">Personal best: 42 WPM</span>
        </div>
      </section>
    </main>
  );
}

import GEEZ from './geez';

  const keymap = GEEZ.keymap;
  const words = GEEZ.words;
  // Every Fidel letter in the map: all vowel orders, shift forms and 2-key forms.
  const FIDEL = Object.keys(keymap).filter(function (ch) {
    return ch.length === 1 && [' ', '።', '፣', '፤', '፧'].indexOf(ch) === -1;
  });
  const MODIFIERS = ['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape', 'CapsLock'];
  const TICK = 50; // milliseconds per animation step
  const GAME_SECONDS = 30 * 60; // every game runs for 30 minutes

  function clock(total) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m + ':' + (s < 10 ? '0' + s : s);
  }
  // Speed grows with the time played: twice as fast after 10 minutes, three times after 20.
  function pace(elapsedMs) {
    return 1 + Math.max(0, elapsedMs) / 600000;
  }

  function byId(id) { return document.getElementById(id); }
  function setText(id, text) { const e = byId(id); if (e) e.textContent = text; }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function isModifier(key) { return MODIFIERS.indexOf(key) !== -1; }
  function remove(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function want(target) {
    if (target.length === 1) return keymap[target] || [target];
    const keys = [];
    target.split('').forEach(function (ch) {
      const k = keymap[ch] || [ch];
      k.forEach(function (x) { keys.push(x); });
    });
    return keys;
  }

  // Pick the item that reads this key. A started sequence wins, then the lowest item.
  function chooseItem(items, key, pos) {
    const cands = items.filter(function (it) { return want(it.target)[it.buf.length] === key; });
    if (!cands.length) return null;
    const partial = cands.filter(function (it) { return it.buf.length > 0; });
    const pool = partial.length ? partial : cands;
    pool.sort(function (a, b) { return pos(b) - pos(a); });
    return pool[0];
  }

  // ---------- Bubbles (ፊደል አረፋ) ----------
  function initBubbles() {
    const toggleBtn = byId('game-toggle-btn');
    const restartBtn = byId('game-restart-btn');
    const field = byId('bubble-field');
    const PLAY = '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">play_arrow</span><span data-design-text-token="label-lg">Start Game</span>';
    const PAUSE = '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">pause</span><span data-design-text-token="label-lg">Pause Game</span>';
    let running = false, score = 0, level = 1, lives = 3, timeLeft = GAME_SECONDS;
    let timerId = null, tickId = null, lastTick = 0, nextSpawn = 0, bubbles = [], startAt = 0;

    function updateUI() {
      setText('game-score', score.toLocaleString());
      setText('game-level', String(level));
      setText('game-lives', '♥'.repeat(Math.max(0, lives)));
      setText('game-time', clock(timeLeft));
    }
    function spawn() {
      const word = pick(words);
      const el = document.createElement('div');
      el.className = 'absolute flex flex-col items-center justify-center rounded-full bg-light-surface-container-lowest border-2 border-light-primary shadow-sm';
      el.style.cssText = 'min-width:96px;min-height:96px;max-width:200px;padding:10px 14px;transform:translate(-50%,-50%);left:clamp(110px,' + (15 + Math.random() * 70) + '%,calc(100% - 110px));top:-8%;';
      el.innerHTML = '<span class="font-ethiopic text-label-lg text-light-primary font-bold" style="word-break:break-word;text-align:center;line-height:1.15;">' + word + '</span>' +
        '<span class="font-mono text-light-on-surface-variant" style="font-size:10px;line-height:1.1;word-break:break-all;text-align:center;">' + want(word).join('') + '</span>';
      if (field) field.appendChild(el);
      bubbles.push({ el: el, target: word, buf: [], y: -8, speed: (12 + Math.random() * 3) * pace(Date.now() - startAt) });
    }
    function pop(b) {
      b.el.style.transition = 'transform 130ms ease-out, opacity 130ms ease-out';
      b.el.style.transform = 'translate(-50%,-50%) scale(1.45)';
      b.el.style.opacity = '0';
      setTimeout(function () { remove(b.el); }, 140);
      bubbles = bubbles.filter(function (x) { return x !== b; });
    }
    // A mistake costs a life, but the game always runs to the end of the clock.
    function loseLife() {
      lives = Math.max(0, lives - 1);
      updateUI();
    }
    function clearField() {
      bubbles.forEach(function (b) { remove(b.el); });
      bubbles = [];
    }
    function step() {
      if (!running) return;
      const now = Date.now();
      const dt = lastTick ? Math.min(200, now - lastTick) : TICK;
      lastTick = now;
      if (now >= nextSpawn) {
        spawn();
        nextSpawn = now + Math.max(450, 1500 / pace(now - startAt));
      }
      bubbles.slice().forEach(function (b) {
        b.y += (b.speed * dt) / 1000;
        if (b.y > 104) {
          remove(b.el);
          bubbles = bubbles.filter(function (x) { return x !== b; });
          loseLife();
        } else {
          b.el.style.top = b.y + '%';
        }
      });
    }
    function stop(msg) {
      running = false;
      if (timerId) { clearInterval(timerId); timerId = null; }
      if (tickId) { clearInterval(tickId); tickId = null; }
      if (toggleBtn) toggleBtn.innerHTML = PLAY;
      clearField();
      timeLeft = GAME_SECONDS;
      updateUI();
      if (msg) alert(msg);
    }
    function start() {
      running = true;
      score = 0; level = 1; lives = 3; timeLeft = GAME_SECONDS;
      clearField();
      updateUI();
      if (toggleBtn) toggleBtn.innerHTML = PAUSE;
      lastTick = Date.now();
      nextSpawn = Date.now();
      startAt = Date.now();
      if (timerId) clearInterval(timerId);
      timerId = setInterval(function () {
        if (!running) return;
        timeLeft--;
        updateUI();
        if (timeLeft <= 0) stop('Time up! Score: ' + score);
      }, 1000);
      if (tickId) clearInterval(tickId);
      tickId = setInterval(step, TICK);
    }

    function onToggle() { if (running) stop(null); else start(); }
    function onRestart() { stop(null); start(); }
    if (toggleBtn) toggleBtn.addEventListener('click', onToggle);
    if (restartBtn) restartBtn.addEventListener('click', onRestart);
    function onKey(e) {
      if (!running || isModifier(e.key)) return;
      if (e.key === 'Backspace') {
        const active = bubbles.filter(function (b) { return b.buf.length; })[0];
        if (active) active.buf.pop();
        setText('game-buffer', (active ? active.buf.join('') : '') || '_');
        e.preventDefault(); return;
      }
      const b = chooseItem(bubbles, e.key, function (it) { return it.y; });
      if (!b) {
        setText('game-buffer', '_');
        bubbles.forEach(function (x) { x.buf = []; });
        loseLife();
        e.preventDefault(); return;
      }
      b.buf.push(e.key);
      setText('game-buffer', b.buf.join('') + '_');
      if (b.buf.length === want(b.target).length) {
        pop(b);
        score += 100;
        level = Math.floor(score / 500) + 1;
        setText('game-buffer', '_');
        updateUI();
      }
      e.preventDefault();
    }
    document.addEventListener('keydown', onKey);
    updateUI();
    return function () {
      stop(null);
      document.removeEventListener('keydown', onKey);
      if (toggleBtn) toggleBtn.removeEventListener('click', onToggle);
      if (restartBtn) restartBtn.removeEventListener('click', onRestart);
    };
  }

  // ---------- Wordtris (የቃላት ጨዋታ) ----------
  function initWordtris() {
    const MAX = 3; // words on screen at the same time
    const field = byId('wt-field');
    const toggle = byId('wt-toggle');
    const restart = byId('wt-restart');
    const state = { running: false, score: 0, level: 1, lives: 3, time: GAME_SECONDS, timer: null, move: null, lastTick: 0, items: [], nextSpawn: 0, startAt: 0 };

    function update() {
      setText('wt-score', state.score.toLocaleString());
      setText('wt-level', String(state.level));
      setText('wt-lives', '♥'.repeat(Math.max(0, state.lives)));
      setText('wt-time', clock(state.time));
    }
    function keysOf(it) { return it.target.split('').map(want).flat(); }
    function freeWord() {
      for (let n = 0; n < 40; n++) {
        const w = pick(words);
        if (!state.items.some(function (it) { return it.target === w; })) return w;
      }
      return pick(words);
    }
    function spawn() {
      const word = freeWord();
      const el = document.createElement('div');
      el.className = 'absolute text-center';
      const used = state.items.map(function (it) { return it.lane; });
      const free = [0, 1, 2].filter(function (i) { return used.indexOf(i) === -1; });
      const lane = free.length ? pick(free) : Math.floor(Math.random() * 3);
      el.style.cssText = 'transform:translate(-50%,-50%);white-space:nowrap;left:' + [26, 50, 74][lane] + '%;top:-8%;';
      el.innerHTML = '<div class="font-ethiopic text-headline-lg text-light-primary font-bold">' + word + '</div>' +
        '<div class="font-mono text-label-md text-light-on-surface-variant">' +
        word.split('').map(function (ch) { return want(ch).join(''); }).join('  ') + '</div>';
      if (field) field.appendChild(el);
      state.items.push({ el: el, target: word, buf: [], lane: lane, y: -8, speed: (6 + Math.random() * 2) * pace(Date.now() - state.startAt) });
    }
    function drop(it) {
      it.el.style.transition = 'transform 130ms ease-out, opacity 130ms ease-out';
      it.el.style.transform = 'translate(-50%,-50%) scale(1.2)';
      it.el.style.opacity = '0';
      setTimeout(function () { remove(it.el); }, 140);
      state.items = state.items.filter(function (x) { return x !== it; });
    }
    function loseLife() {
      state.lives = Math.max(0, state.lives - 1);
      update();
    }
    function chooseWord(key) {
      const cands = state.items.filter(function (it) { return keysOf(it)[it.buf.length] === key; });
      if (!cands.length) return null;
      const partial = cands.filter(function (it) { return it.buf.length > 0; });
      const pool = partial.length ? partial : cands;
      pool.sort(function (a, b) { return b.y - a.y; });
      return pool[0];
    }
    function step() {
      if (!state.running) return;
      const now = Date.now();
      const dt = state.lastTick ? Math.min(200, now - state.lastTick) : TICK;
      state.lastTick = now;
      if (now >= state.nextSpawn && state.items.length < MAX) {
        spawn();
        state.nextSpawn = now + Math.max(450, 1600 * (0.6 + Math.random() * 0.8) / pace(now - state.startAt));
      }
      state.items.slice().forEach(function (it) {
        it.y += (it.speed * dt) / 1000;
        if (it.y > 104) {
          remove(it.el);
          state.items = state.items.filter(function (x) { return x !== it; });
          loseLife();
        } else {
          it.el.style.top = it.y + '%';
        }
      });
    }
    function stop(msg) {
      state.running = false;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      if (state.move) { clearInterval(state.move); state.move = null; }
      if (toggle) toggle.textContent = 'Start';
      state.items.forEach(function (it) { remove(it.el); });
      state.items = [];
      state.time = GAME_SECONDS;
      update();
      setText('wt-buf', '_');
      if (msg) alert(msg);
    }
    function start() {
      state.running = true;
      state.score = 0; state.level = 1; state.lives = 3; state.time = GAME_SECONDS;
      if (toggle) toggle.textContent = 'Pause';
      update();
      state.lastTick = Date.now();
      state.nextSpawn = Date.now();
      state.startAt = Date.now();
      setText('wt-buf', '_');
      if (state.timer) clearInterval(state.timer);
      state.timer = setInterval(function () {
        if (!state.running) return;
        state.time--;
        setText('wt-time', clock(state.time));
        if (state.time <= 0) stop('Time up! Score: ' + state.score);
      }, 1000);
      if (state.move) clearInterval(state.move);
      state.move = setInterval(step, TICK);
    }

    function onToggle() { if (state.running) stop(null); else start(); }
    function onRestart() { stop(null); start(); }
    if (toggle) toggle.addEventListener('click', onToggle);
    if (restart) restart.addEventListener('click', onRestart);
    function onKey(e) {
      if (!state.running || isModifier(e.key)) return;
      if (e.key === 'Backspace') {
        const active = state.items.filter(function (it) { return it.buf.length; })[0];
        if (active) active.buf.pop();
        setText('wt-buf', (active ? active.buf.join('') : '') || '_');
        e.preventDefault(); return;
      }
      const it = chooseWord(e.key);
      if (!it) {
        state.items.forEach(function (x) { x.buf = []; });
        setText('wt-buf', '_');
        loseLife();
        e.preventDefault(); return;
      }
      it.buf.push(e.key);
      setText('wt-buf', it.buf.join('') + '_');
      if (it.buf.length === keysOf(it).length) {
        drop(it);
        state.score += 200;
        state.level = Math.floor(state.score / 600) + 1;
        update();
        setText('wt-buf', '_');
      }
      e.preventDefault();
    }
    document.addEventListener('keydown', onKey);
    update();
    return function () {
      stop(null);
      document.removeEventListener('keydown', onKey);
      if (toggle) toggle.removeEventListener('click', onToggle);
      if (restart) restart.removeEventListener('click', onRestart);
    };
  }

  // ---------- Clouds (የደመና ጨዋታ) ----------
  function initClouds() {
    const MAX = 6; // clouds on screen at the same time
    const sky = byId('cd-sky');
    const toggle = byId('cd-toggle');
    const restart = byId('cd-restart');
    const state = { running: false, score: 0, level: 1, lives: 3, time: GAME_SECONDS, timer: null, move: null, lastTick: 0, items: [], active: null, hits: 0, tries: 0, nextSpawn: 0, startAt: 0 };

    function update() {
      setText('cd-score', state.score.toLocaleString());
      setText('cd-level', String(state.level));
      setText('cd-lives', '♥'.repeat(Math.max(0, state.lives)));
      setText('cd-time', clock(state.time));
      setText('cd-acc', (state.tries ? Math.round((state.hits / state.tries) * 100) : 100) + '%');
    }
    function highlight() {
      state.items.forEach(function (it) {
        it.el.style.borderColor = state.active === it ? '#00337F' : '#234B9A';
        it.el.style.boxShadow = state.active === it ? '0 0 0 3px rgba(0,51,127,.20)' : '0 2px 8px rgba(0,0,0,.10)';
      });
    }
    // A cloud crosses the sky in about 6 seconds at the start, and faster as time goes on.
    function speedFor() {
      return (100 / 6000) * (0.85 + Math.random() * 0.45) * pace(Date.now() - state.startAt);
    }
    const ROWS = [3, 19, 35, 51, 67, 83]; // fixed lanes keep the clouds apart
    function spawn() {
      const word = pick(words);
      if (state.items.some(function (it) { return it.target === word; })) return;
      const used = state.items.map(function (it) { return it.row; });
      const free = ROWS.map(function (_, i) { return i; }).filter(function (i) { return used.indexOf(i) === -1; });
      const row = free.length ? pick(free) : Math.floor(Math.random() * ROWS.length);
      const el = document.createElement('div');
      el.style.cssText = 'position:absolute;left:100%;white-space:nowrap;padding:8px 20px;background:#FFFFFF;border:2px solid #234B9A;border-radius:9999px;box-shadow:0 2px 8px rgba(0,0,0,.10);text-align:center;';
      el.style.top = ROWS[row] + '%';
      el.innerHTML = '<div style="font-size:24px;font-family:\'Noto Sans Ethiopic\',sans-serif;color:#00337F;font-weight:700;line-height:1.1;">' + word + '</div>' +
        '<div style="font-family:Geist Mono,monospace;font-size:12px;color:#434651;">' + want(word).join(' ') + '</div>';
      if (sky) sky.appendChild(el);
      const x = 100 + Math.random() * 35; // enter at different times
      el.style.left = x + '%';
      state.items.push({ el: el, target: word, buf: [], row: row, x: x, speed: speedFor() });
    }
    function pop(it) {
      it.el.style.transition = 'transform 130ms ease-out, opacity 130ms ease-out';
      it.el.style.transform = 'scale(1.35)';
      it.el.style.opacity = '0';
      setTimeout(function () { remove(it.el); }, 140);
      state.items = state.items.filter(function (x) { return x !== it; });
    }
    function loseLife() {
      state.lives = Math.max(0, state.lives - 1);
      state.tries++;
      update();
    }
    function step() {
      if (!state.running) return;
      const now = Date.now();
      const dt = state.lastTick ? Math.min(200, now - state.lastTick) : TICK;
      state.lastTick = now;
      if (now >= state.nextSpawn && state.items.length < MAX) {
        spawn();
        state.nextSpawn = now + Math.max(400, 1400 * (0.7 + Math.random() * 0.7) / pace(now - state.startAt));
      }
      state.items.slice().forEach(function (it) {
        it.x -= it.speed * dt;
        if (it.x < -25) {
          remove(it.el);
          state.items = state.items.filter(function (x) { return x !== it; });
          if (state.active === it) { state.active = null; setText('cd-buf', '_'); }
          loseLife();
        } else {
          it.el.style.left = it.x + '%';
        }
      });
      highlight();
    }
    function stop(msg) {
      state.running = false;
      if (state.move) { clearInterval(state.move); state.move = null; }
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      state.active = null;
      if (toggle) toggle.textContent = 'Start';
      state.items.forEach(function (it) { remove(it.el); });
      state.items = [];
      state.time = GAME_SECONDS;
      update();
      setText('cd-buf', '_');
      if (msg) alert(msg);
    }
    function start() {
      state.running = true;
      state.score = 0; state.level = 1; state.lives = 3; state.time = GAME_SECONDS; state.hits = 0; state.tries = 0;
      state.active = null;
      if (toggle) toggle.textContent = 'Pause';
      state.lastTick = Date.now();
      state.nextSpawn = Date.now();
      state.startAt = Date.now();
      update();
      setText('cd-buf', '_');
      if (state.timer) clearInterval(state.timer);
      state.timer = setInterval(function () {
        if (!state.running) return;
        state.time--;
        setText('cd-time', clock(state.time));
        if (state.time <= 0) stop('Time up! Score: ' + state.score);
      }, 1000);
      if (state.move) clearInterval(state.move);
      state.move = setInterval(step, TICK);
    }

    function onToggle() { if (state.running) stop(null); else start(); }
    function onRestart() { stop(null); start(); }
    if (toggle) toggle.addEventListener('click', onToggle);
    if (restart) restart.addEventListener('click', onRestart);
    function onKey(e) {
      if (!state.running || isModifier(e.key)) return;
      if (e.key === 'Backspace') {
        if (state.active) state.active.buf.pop();
        setText('cd-buf', (state.active ? state.active.buf.join('') : '') || '_');
        highlight();
        e.preventDefault(); return;
      }
      const it = chooseItem(state.items, e.key, function (x) { return -x.x; });
      if (!it) {
        state.items.forEach(function (x) { x.buf = []; });
        state.active = null;
        setText('cd-buf', '_');
        loseLife();
        highlight();
        e.preventDefault(); return;
      }
      it.buf.push(e.key);
      state.active = it;
      setText('cd-buf', it.buf.join('') + '_');
      if (it.buf.length === want(it.target).length) {
        state.score += 100;
        state.hits++;
        state.tries++;
        state.level = Math.floor(state.score / 600) + 1;
        state.active = null;
        update();
        setText('cd-buf', '_');
        pop(it);
      }
      highlight();
      e.preventDefault();
    }
    document.addEventListener('keydown', onKey);
    update();
    return function () {
      stop(null);
      document.removeEventListener('keydown', onKey);
      if (toggle) toggle.removeEventListener('click', onToggle);
      if (restart) restart.removeEventListener('click', onRestart);
    };
  }

export { initBubbles, initWordtris, initClouds };

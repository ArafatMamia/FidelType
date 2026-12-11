/* Bubbles: Fidel characters rise in water. Canvas + requestAnimationFrame. */
(function () {
  'use strict';
  window.FidelGames = window.FidelGames || {};

  window.FidelGames.bubbles = function (opts) {
    var FTE = window.FidelEngine;
    var FTY = window.FidelTyping;
    var canvas = opts.canvas;
    var hud = opts.hud;
    var sound = opts.sound;
    var lang = opts.lang || 'am';
    var GEEZ = window.GEEZ || { keymap: {}, allChars: [], words: [] };

    var particles = new FTE.ParticleSystem();
    var anim = new FTE.AnimationManager();
    var score = new FTE.ScoreManager();
    var diff = new FTE.DifficultyManager(FTE.GAME_SECONDS);

    var items = [];
    var lives = 3;
    var flash = 0;
    var over = false;
    var spawnIn = 0.4;
    var W = 800, H = 400;

    // One character pool: all Fidel orders for Amharic, letters otherwise.
    var pool;
    if (lang === 'am') {
      pool = Object.keys(GEEZ.keymap || {}).filter(function (c) {
        var code = c.charCodeAt(0);
        return code >= 0x1200 && code <= 0x135F; // Ethiopic letters only
      });
    } else {
      pool = 'abcdefghijklmnopqrstuvwxyz'.split('');
    }
    if (!pool.length) pool = ['\u1260', '\u1208', '\u1218'];
    var used = {};

    function font(size, weight) {
      return (weight || 700) + ' ' + size + 'px "Noto Sans Ethiopic", "Nyala", Geist, sans-serif';
    }
    function hudTick() {
      hud.set({
        score: score.score,
        level: diff.update(engine.elapsed).level,
        lives: lives,
        time: FTE.clock(FTE.GAME_SECONDS - engine.elapsed),
        acc: score.accuracy(),
        buffer: typing.buffer
      });
    }

    function spawn() {
      var free = pool.filter(function (c) { return !used[c]; });
      if (!free.length) return;
      var ch = FTE.pick(free);
      used[ch] = true;
      var r = FTE.rand(32, 44);
      items.push({
        char: ch,
        x: FTE.rand(r + 16, Math.max(r + 40, W - r - 16)),
        y: H + r + FTE.rand(0, 40),
        r: r,
        vy: FTE.rand(26, 44),
        phase: FTE.rand(0, Math.PI * 2),
        sway: FTE.rand(8, 22),
        pop: 0
      });
    }

    function endGame(reason) {
      if (over) return;
      over = true;
      sound.gameover();
      hud.set({ buffer: '' });
    }

    var typing = new FTY.TypingEngine({
      lang: lang,
      geez: GEEZ,
      onChar: function (ch) {
        if (over || engine.paused || engine.finished) return;
        var hit = null;
        for (var i = 0; i < items.length; i++) {
          if (items[i].char === ch && (!hit || items[i].y < hit.y)) hit = items[i];
        }
        if (hit) {
          used[hit.char] = false;
          particles.burst(hit.x, hit.y, 26, {
            colors: ['#FFFFFF', '#9FC5FF', '#1F6FEB'],
            min: 40, max: 230, gravity: 60, lifeMin: 0.3, lifeMax: 0.75
          });
          items.splice(items.indexOf(hit), 1);
          particles.text(hit.x, hit.y - hit.r, '+' + score.hit(100), '#146C43');
          sound.burst();
        } else {
          score.error();
          flash = 0.4;
          sound.wrong();
        }
        hudTick();
      },
      onError: function () {
        score.error();
        flash = 0.4;
        sound.wrong();
        hudTick();
      }
    });

    function update(dt, elapsed) {
      var d = diff.update(elapsed);
      particles.update(dt);
      anim.update(dt);
      if (flash > 0) flash = Math.max(0, flash - dt * 1.6);
      if (over || engine.finished) return;

      spawnIn -= dt;
      if (spawnIn <= 0 && items.length < 12) {
        spawn();
        spawnIn = FTE.rand(0.62, 1.15) * d.spawnScale;
      }

      for (var i = items.length - 1; i >= 0; i--) {
        var it = items[i];
        it.y -= it.vy * d.pace * dt;
        it.x += Math.cos(elapsed * 1.5 + it.phase) * it.sway * dt;
        if (it.x < it.r) it.x = it.r;
        if (it.x > W - it.r) it.x = W - it.r;
        if (it.y + it.r < 0) {
          used[it.char] = false;
          items.splice(i, 1);
          score.miss();
          lives--;
          flash = 0.5;
          sound.wrong();
          hudTick();
          if (lives <= 0) endGame('lives');
        }
      }
    }

    function draw(ctx, w, h) {
      W = w; H = h;
      ctx.clearRect(0, 0, w, h);
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0B3B70');
      g.addColorStop(0.55, '#0E5C9E');
      g.addColorStop(1, '#0A2C52');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Light rays
      var t = engine.elapsed;
      ctx.save();
      ctx.globalAlpha = 0.10;
      for (var r = 0; r < 5; r++) {
        var x = ((r * 0.23 + 0.08) * w) + Math.sin(t * 0.35 + r) * 18;
        ctx.fillStyle = '#BFE0FF';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 70, 0);
        ctx.lineTo(x + 190, h);
        ctx.lineTo(x + 80, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Background bubbles
      ctx.fillStyle = 'rgba(190,225,255,0.22)';
      for (var b = 0; b < 26; b++) {
        var bx = ((b * 137.5) % w);
        var by = h - ((t * (18 + (b % 5) * 7) + b * 41) % (h + 40));
        ctx.beginPath();
        ctx.arc(bx, by, 2 + (b % 4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Bubbles
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var rad = ctx.createRadialGradient(it.x - it.r * 0.35, it.y - it.r * 0.4, it.r * 0.15, it.x, it.y, it.r);
        rad.addColorStop(0, 'rgba(255,255,255,0.95)');
        rad.addColorStop(0.55, 'rgba(180,214,255,0.65)');
        rad.addColorStop(1, 'rgba(90,155,235,0.55)');
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
        ctx.fillStyle = rad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(230,245,255,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#052A4D';
        ctx.font = font(Math.round(it.r * 0.95));
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.char, it.x, it.y - 4);

        var seq = (GEEZ.keymap && GEEZ.keymap[it.char]) ? GEEZ.keymap[it.char].join('') : it.char;
        ctx.fillStyle = 'rgba(5,42,77,0.8)';
        ctx.font = '600 12px "Geist Mono", monospace';
        ctx.fillText(seq.toUpperCase(), it.x, it.y + it.r * 0.62);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
      }

      particles.draw(ctx);

      if (flash > 0) {
        ctx.fillStyle = 'rgba(214,64,46,' + (0.35 * flash).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
      }

      if (!engine.running || engine.paused || over || engine.finished) {
        ctx.fillStyle = 'rgba(3,20,38,0.62)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = font(26);
        var title = 'Bubbles';
        if (over) title = 'Game over';
        else if (engine.finished) title = 'Time is up';
        else if (engine.paused) title = 'Paused';
        ctx.fillText(title, w / 2, h / 2 - 8);
        ctx.font = '500 15px Geist, sans-serif';
        ctx.fillStyle = '#CFE3FF';
        var sub = 'Press Start, then type the key shown under each bubble.';
        if (over) sub = 'Lives are gone. Press Restart to play again.';
        else if (engine.finished) sub = 'Final score: ' + score.score + '  ·  Accuracy: ' + score.accuracy() + '%';
        else if (engine.paused) sub = 'Press Resume to go on.';
        ctx.fillText(sub, w / 2, h / 2 + 22);
        ctx.textAlign = 'left';
      }
    }

    var engine = new FTE.GameEngine({
      canvas: canvas,
      duration: FTE.GAME_SECONDS,
      update: update,
      draw: draw,
      onEnd: function () { hudTick(); },
      onHud: function () { hudTick(); }
    });

    function onKey(e) {
      if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta' || e.key === 'Tab') return;
      if (engine.finished || over) return;
      if (e.key === 'Escape') { engine.paused ? engine.resume() : engine.pause(); updateToggle(); return; }
      e.preventDefault();
      if (e.key === 'Backspace') { typing.reset(); hudTick(); return; }
      typing.feed(e.key);
      hudTick();
    }
    document.addEventListener('keydown', onKey);

    function updateToggle() {
      var btn = opts.toggleBtn;
      if (!btn) return;
      var label = btn.querySelector('span:last-child') || btn;
      label.textContent = over || engine.finished ? 'Restart' : (engine.paused ? 'Resume' : (engine.running ? 'Pause' : 'Start Game'));
    }

    function start() {
      sound.ensure();
      engine.elapsed = 0;
      engine.fit();
      W = engine.width;
      H = engine.height;
      items = [];
      used = {};
      lives = 3;
      flash = 0;
      over = false;
      spawnIn = 0.3;
      score.reset();
      particles.clear();
      anim.clear();
      engine.start();
      hudTick();
      updateToggle();
    }

    function toggle() {
      sound.ensure();
      if (over || engine.finished) return start();
      if (!engine.running) return start();
      if (engine.paused) engine.resume(); else engine.pause();
      hudTick();
      updateToggle();
    }

    window.addEventListener('resize', function () { engine.fit(); });

    W = engine.width;
    H = engine.height;
    hudTick();
    return {
      engine: engine,
      start: start,
      toggle: toggle,
      restart: start,
      destroy: function () {
        document.removeEventListener('keydown', onKey);
        engine.destroy();
        typing.reset();
      }
    };
  };
})();

/* Clouds: Amharic words drift across the sky. Canvas + requestAnimationFrame. */
(function () {
  'use strict';
  window.FidelGames = window.FidelGames || {};

  window.FidelGames.clouds = function (opts) {
    var FTE = window.FidelEngine;
    var FTY = window.FidelTyping;
    var canvas = opts.canvas;
    var hud = opts.hud;
    var sound = opts.sound;
    var lang = opts.lang || 'am';
    var GEEZ = window.GEEZ || { words: [], keymap: {} };

    var particles = new FTE.ParticleSystem();
    var score = new FTE.ScoreManager();
    var diff = new FTE.DifficultyManager(FTE.GAME_SECONDS);

    var words = (GEEZ.words && GEEZ.words.length) ? GEEZ.words : ['\u1261\u1293'];
    var clouds = [];
    var backClouds = [];
    var active = null;
    var lives = 3;
    var over = false;
    var flash = 0;
    var spawnIn = 0.3;
    var W = 800, H = 400;
    var MAX = 6;
    var usedWords = {};

    function fontText(size) {
      return '700 ' + size + 'px "Noto Sans Ethiopic", "Nyala", Geist, sans-serif';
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

    for (var b = 0; b < 7; b++) {
      backClouds.push({
        x: FTE.rand(-0.2, 1) * 900,
        y: FTE.rand(20, 220),
        s: FTE.rand(0.55, 1.1),
        v: FTE.rand(6, 16),
        a: FTE.rand(0.10, 0.26)
      });
    }

    function measure(word) {
      var c = canvas.getContext('2d');
      c.font = fontText(22);
      return Math.max(96, c.measureText(word).width + 54);
    }

    function spawn() {
      var free = words.filter(function (w) { return !usedWords[w]; });
      if (!free.length) free = words;
      var word = FTE.pick(free);
      usedWords[word] = true;
      var w = measure(word);
      // Sky bands keep clouds apart.
      var bands = [0.08, 0.28, 0.48, 0.68].map(function (k) { return { k: k, y: H * k }; });
      var freeBands = bands.filter(function (bd) {
        return !clouds.some(function (c) { return Math.abs(c.y - bd.y) < 60; });
      });
      var band = freeBands.length ? FTE.pick(freeBands) : FTE.pick(bands);
      clouds.push({
        word: word,
        x: W + 10,
        y: Math.max(16, Math.min(H - 96, band.y)),
        w: w,
        h: 56,
        v: FTE.rand(44, 68),
        index: 0,
        pop: 0
      });
    }

    function finishCloud(cl) {
      particles.burst(cl.x + cl.w / 2, cl.y + cl.h / 2, 34, {
        colors: ['#FFFFFF', '#BFD8FF', '#7FB3FF', '#F6C453'],
        min: 30, max: 200, gravity: 40, lifeMin: 0.35, lifeMax: 0.85, sizeMin: 2, sizeMax: 5
      });
      particles.text(cl.x + cl.w / 2, cl.y, '+' + score.hit(120), '#146C43');
      usedWords[cl.word] = false;
      clouds.splice(clouds.indexOf(cl), 1);
      if (active === cl) active = null;
      sound.complete();
    }

    var typing = new FTY.TypingEngine({
      lang: lang,
      geez: GEEZ,
      onChar: function (ch) {
        if (over || engine.paused || engine.finished) return;
        if (active && clouds.indexOf(active) === -1) active = null;
        if (active) {
          if (active.word.charAt(active.index) === ch) {
            active.index++;
            if (active.index >= active.word.length) finishCloud(active);
          } else {
            score.error();
            flash = 0.35;
            sound.wrong();
          }
          hudTick();
          return;
        }
        // Pick the cloud that is closest to leaving the screen.
        var best = null;
        for (var i = 0; i < clouds.length; i++) {
          if (clouds[i].word.charAt(0) === ch && (!best || clouds[i].x < best.x)) best = clouds[i];
        }
        if (best) {
          best.index = 1;
          active = best;
          sound.click();
          if (best.index >= best.word.length) finishCloud(best);
        } else {
          score.error();
          flash = 0.35;
          sound.wrong();
        }
        hudTick();
      },
      onError: function () {
        score.error();
        flash = 0.35;
        sound.wrong();
        hudTick();
      }
    });

    function update(dt, elapsed) {
      var d = diff.update(elapsed);
      particles.update(dt);
      if (flash > 0) flash = Math.max(0, flash - dt * 1.8);
      for (var i = 0; i < backClouds.length; i++) {
        var bc = backClouds[i];
        bc.x -= bc.v * dt;
        if (bc.x < -260 * bc.s) { bc.x = W + 120 * bc.s; bc.y = FTE.rand(20, 220); }
      }
      if (over || engine.finished) return;

      spawnIn -= dt;
      if (spawnIn <= 0 && clouds.length < MAX) {
        spawn();
        spawnIn = FTE.rand(1.1, 1.9) * d.spawnScale;
      }

      for (var j = clouds.length - 1; j >= 0; j--) {
        var cl = clouds[j];
        cl.x -= cl.v * d.pace * dt;
        if (cl.x + cl.w < 0) {
          usedWords[cl.word] = false;
          clouds.splice(j, 1);
          if (active === cl) active = null;
          score.miss();
          lives--;
          flash = 0.5;
          sound.wrong();
          if (lives <= 0) {
            over = true;
            sound.gameover();
          }
        }
      }
    }

    // The cloud is a group of filled circles. They have no outline, so no
    // circle edges show inside the cloud.
    function drawCloud(ctx, x, y, w, h) {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.arc(w * 0.24, h * 0.62, h * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w * 0.44, h * 0.44, h * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w * 0.68, h * 0.5, h * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w * 0.84, h * 0.64, h * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect
        ? ctx.roundRect(w * 0.18, h * 0.46, w * 0.68, h * 0.46, h * 0.2)
        : ctx.rect(w * 0.18, h * 0.46, w * 0.68, h * 0.46);
      ctx.fill();
      ctx.restore();
    }

    function draw(ctx, w, h) {
      W = w; H = h;
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1E5AA8');
      g.addColorStop(0.45, '#4E8FD6');
      g.addColorStop(1, '#CFE6FF');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Sun
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,238,180,0.8)';
      ctx.arc(w - 74, 60, 34, 0, Math.PI * 2);
      ctx.fill();

      // Background clouds (depth)
      for (var i = 0; i < backClouds.length; i++) {
        var bc = backClouds[i];
        ctx.globalAlpha = bc.a;
        ctx.fillStyle = '#FFFFFF';
        drawCloud(ctx, bc.x, bc.y, 170 * bc.s, 70 * bc.s);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Foreground clouds with words
      for (var j = 0; j < clouds.length; j++) {
        var cl = clouds[j];
        var full = cl.word;
        // Fit the word inside the cloud. Long words get a smaller font.
        ctx.font = fontText(22);
        var wide = ctx.measureText(full).width;
        var maxW = Math.max(120, w * 0.82);
        var size = Math.min(22, 22 * (maxW - 54) / Math.max(1, wide));
        if (size < 12) size = 12;
        ctx.font = fontText(size);
        wide = ctx.measureText(full).width;
        cl.w = Math.max(96, wide + 54);

        // The active cloud gets a warm glow behind it.
        if (active === cl) {
          ctx.save();
          ctx.shadowColor = '#FFD166';
          ctx.shadowBlur = 20;
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          drawCloud(ctx, cl.x, cl.y, cl.w, cl.h);
          ctx.restore();
        }
        // Soft shadow under the cloud.
        ctx.save();
        ctx.shadowColor = 'rgba(0,51,127,0.22)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = 'rgba(255,255,255,0.97)';
        drawCloud(ctx, cl.x, cl.y, cl.w, cl.h);
        ctx.restore();

        var cx = cl.x + cl.w / 2;
        var cy = cl.y + cl.h * 0.55;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        var typed = full.slice(0, cl.index);
        var rest = full.slice(cl.index);
        var typedW = ctx.measureText(typed).width;
        var restW = ctx.measureText(rest).width;
        var startX = cx - (typedW + restW) / 2;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#146C43';
        ctx.fillText(typed, startX, cy);
        ctx.fillStyle = '#00337F';
        ctx.fillText(rest, startX + typedW, cy);
        if (active === cl && cl.index < full.length) {
          ctx.strokeStyle = '#C2410C';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(startX + typedW, cy + 16);
          ctx.lineTo(startX + typedW + ctx.measureText(full.charAt(cl.index)).width, cy + 16);
          ctx.stroke();
        }
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
      }

      particles.draw(ctx);

      if (flash > 0) {
        ctx.fillStyle = 'rgba(214,64,46,' + (0.32 * flash).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
      }

      if (!engine.running || engine.paused || over || engine.finished) {
        ctx.fillStyle = 'rgba(8,26,48,0.55)';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 26px Geist, sans-serif';
        var title = over ? 'Game over' : (engine.finished ? 'Time is up' : (engine.paused ? 'Paused' : 'Clouds'));
        ctx.fillText(title, w / 2, h / 2 - 8);
        ctx.font = '500 15px Geist, sans-serif';
        ctx.fillStyle = '#E3F0FF';
        var sub = 'Type the word on a cloud before it leaves the sky.';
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
      if (e.key === 'Backspace') { typing.reset(); if (active) active.index = 0, active = null; hudTick(); return; }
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
      clouds = [];
      usedWords = {};
      active = null;
      lives = 3;
      flash = 0;
      over = false;
      spawnIn = 0.2;
      score.reset();
      particles.clear();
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

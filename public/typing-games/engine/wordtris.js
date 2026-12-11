/* Wordtris: Amharic word blocks fall, stack and are typed away. Canvas + rAF. */
(function () {
  'use strict';
  window.FidelGames = window.FidelGames || {};

  window.FidelGames.wordtris = function (opts) {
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

    var LANES = 4;
    var BLOCK_H = 68;
    var GAP = 6;
    var TOP = 46;
    var words = (GEEZ.words && GEEZ.words.length) ? GEEZ.words : ['\u1261\u1293'];
    var blocks = [];
    var usedWords = {};
    var active = null;
    var lives = 3;
    var over = false;
    var flash = 0;
    var spawnIn = 0.5;
    var W = 800, H = 440;

    function fontWord(size) {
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
    function laneW() { return W / LANES; }
    function floorY() { return H - 10; }

    function settledInLane(lane) {
      return blocks.filter(function (b) { return b.lane === lane && b.settled; })
        .sort(function (a, b) { return a.y - b.y; });
    }
    function stackTop(lane) {
      var list = settledInLane(lane);
      return list.length ? list[0].y : floorY();
    }
    function laneBusy(lane) {
      return blocks.some(function (b) { return b.lane === lane && !b.settled; });
    }
    function blockWidth() { return laneW() - 18; }

    function spawn() {
      var free = [];
      for (var i = 0; i < LANES; i++) if (!laneBusy(i)) free.push(i);
      if (!free.length) return;
      var lane = FTE.pick(free);
      var top = stackTop(lane);
      if (top - BLOCK_H - GAP < TOP + BLOCK_H) return; // lane is too full
      var freeWords = words.filter(function (w) { return !usedWords[w]; });
      if (!freeWords.length) freeWords = words;
      var word = FTE.pick(freeWords);
      usedWords[word] = true;
      blocks.push({
        lane: lane,
        x: lane * laneW() + 9,
        y: TOP + 4,
        w: blockWidth(),
        h: BLOCK_H,
        word: word,
        index: 0,
        speed: FTE.rand(52, 70),
        settled: false,
        tilt: 0,
        hitFlash: 0
      });
    }

    function destroyBlock(b) {
      particles.burst(b.x + b.w / 2, b.y + b.h / 2, 40, {
        colors: ['#FFD166', '#F6C453', '#FFFFFF', '#7FB3FF'],
        min: 40, max: 260, gravity: 260, lifeMin: 0.35, lifeMax: 0.9, sizeMin: 2, sizeMax: 6
      });
      particles.text(b.x + b.w / 2, b.y, '+' + score.hit(150), '#FFD166');
      usedWords[b.word] = false;
      blocks.splice(blocks.indexOf(b), 1);
      if (active === b) active = null;
      closeGaps(b.lane, b.y);
      sound.complete();
    }

    // Real collision: a block that is gone lets the blocks above it fall down.
    function closeGaps(lane, fromY) {
      var list = settledInLane(lane);
      var y = floorY();
      for (var i = list.length - 1; i >= 0; i--) {
        var b = list[i];
        y -= b.h;
        if (b.y < y) {
          b.y = y;
        }
        y -= GAP;
      }
    }

    function gameOver() {
      if (over) return;
      over = true;
      sound.gameover();
    }

    var typing = new FTY.TypingEngine({
      lang: lang,
      geez: GEEZ,
      onChar: function (ch) {
        if (over || engine.paused || engine.finished) return;
        if (active && blocks.indexOf(active) === -1) active = null;
        if (active) {
          if (active.word.charAt(active.index) === ch) {
            active.index++;
            if (active.index >= active.word.length) destroyBlock(active);
          } else {
            active.hitFlash = 0.35;
            score.error();
            flash = 0.22;
            sound.wrong();
          }
          hudTick();
          return;
        }
        var best = null;
        for (var i = 0; i < blocks.length; i++) {
          var b = blocks[i];
          if (b.word.charAt(0) === ch && (!best || b.y > best.y)) best = b;
        }
        if (best) {
          best.index = 1;
          active = best;
          sound.click();
          if (best.index >= best.word.length) destroyBlock(best);
        } else {
          score.error();
          flash = 0.22;
          sound.wrong();
        }
        hudTick();
      },
      onError: function () {
        score.error();
        flash = 0.22;
        sound.wrong();
        hudTick();
      }
    });

    function update(dt, elapsed) {
      var d = diff.update(elapsed);
      particles.update(dt);
      if (flash > 0) flash = Math.max(0, flash - dt * 2);
      if (over || engine.finished) return;

      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawn();
        spawnIn = FTE.rand(0.9, 1.6) * d.spawnScale;
      }

      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);
        if (b.settled) continue;
        b.tilt = Math.sin(elapsed * 2 + b.lane) * 0.04;
        b.y += b.speed * d.pace * dt;
        var top = stackTop(b.lane);
        if (b.y + b.h >= top) {
          b.y = top - b.h;
          b.settled = true;
          b.tilt = 0;
          sound.land();
          particles.burst(b.x + b.w / 2, b.y + b.h, 10, {
            colors: ['#94A3B8', '#CBD5E1'], min: 20, max: 90, gravity: 260, lifeMin: 0.2, lifeMax: 0.5
          });
          if (b.y < TOP + 60) {
            lives--;
            flash = 0.45;
            hudTick();
            if (lives <= 0) gameOver();
          }
        }
      }
      // Settled blocks never float in the air.
      for (var l = 0; l < LANES; l++) closeGaps(l);
    }

    function drawBlock(ctx, b) {
      ctx.save();
      ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
      ctx.rotate(b.tilt || 0);
      var x = -b.w / 2, y = -b.h / 2;
      var g = ctx.createLinearGradient(x, y, x, y + b.h);
      if (b.settled) { g.addColorStop(0, '#1E293B'); g.addColorStop(1, '#0F172A'); }
      else { g.addColorStop(0, '#24406B'); g.addColorStop(1, '#162A47'); }
      ctx.fillStyle = b.hitFlash > 0 ? 'rgba(214,64,46,0.9)' : g;
      ctx.strokeStyle = active === b ? '#FFD166' : 'rgba(148,197,255,0.55)';
      ctx.lineWidth = active === b ? 3 : 1.5;
      var r = 10;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + b.w, y, x + b.w, y + b.h, r);
      ctx.arcTo(x + b.w, y + b.h, x, y + b.h, r);
      ctx.arcTo(x, y + b.h, x, y, r);
      ctx.arcTo(x, y, x + b.w, y, r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      var full = b.word;
      var typed = full.slice(0, b.index);
      var rest = full.slice(b.index);
      ctx.font = fontWord(19);
      ctx.textBaseline = 'middle';
      var tw = ctx.measureText(typed).width;
      var rw = ctx.measureText(rest).width;
      var size = Math.min(19, 19 * Math.min(1, (b.w - 16) / Math.max(1, tw + rw)));
      ctx.font = fontWord(size);
      tw = ctx.measureText(typed).width;
      rw = ctx.measureText(rest).width;
      var startX = -(tw + rw) / 2;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#7BE3A6';
      ctx.fillText(typed, startX, 0);
      ctx.fillStyle = '#EAF2FF';
      ctx.fillText(rest, startX + tw, 0);
      if (active === b && b.index < full.length) {
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(startX + tw, 13);
        ctx.lineTo(startX + tw + ctx.measureText(full.charAt(b.index)).width, 13);
        ctx.stroke();
      }
      ctx.restore();
    }

    function draw(ctx, w, h) {
      W = w; H = h;
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0B1220');
      g.addColorStop(1, '#111C2E');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // lanes
      ctx.strokeStyle = 'rgba(148,163,184,0.16)';
      ctx.lineWidth = 1;
      for (var i = 1; i < LANES; i++) {
        ctx.beginPath();
        ctx.moveTo(i * laneW(), 0);
        ctx.lineTo(i * laneW(), h);
        ctx.stroke();
      }
      // danger line
      ctx.strokeStyle = 'rgba(248,113,113,0.85)';
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, TOP);
      ctx.lineTo(w, TOP);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(248,113,113,0.85)';
      ctx.font = '600 11px Geist, sans-serif';
      ctx.fillText('TOP', 6, TOP - 7);

      for (var b = 0; b < blocks.length; b++) drawBlock(ctx, blocks[b]);
      particles.draw(ctx);

      if (flash > 0) {
        ctx.fillStyle = 'rgba(214,64,46,' + (0.3 * flash).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
      }

      if (!engine.running || engine.paused || over || engine.finished) {
        ctx.fillStyle = 'rgba(5,10,20,0.62)';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 26px Geist, sans-serif';
        var title = over ? 'Game over' : (engine.finished ? 'Time is up' : (engine.paused ? 'Paused' : 'Wordtris'));
        ctx.fillText(title, w / 2, h / 2 - 8);
        ctx.font = '500 15px Geist, sans-serif';
        ctx.fillStyle = '#D8E6FF';
        var sub = 'Type the word on a block. A full word breaks the block.';
        if (over) sub = 'The stack reached the top line. Press Restart to play again.';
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
      if (e.key === 'Backspace') { typing.reset(); if (active) { active.index = 0; active = null; } hudTick(); return; }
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
      blocks = [];
      usedWords = {};
      active = null;
      lives = 3;
      flash = 0;
      over = false;
      spawnIn = 0.3;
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

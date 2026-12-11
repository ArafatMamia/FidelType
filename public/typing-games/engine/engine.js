/* FidelType game engine.
 * Shared pieces: game loop, particles, animation, collision, sound, score, difficulty.
 * Classic script. Attaches window.FidelEngine.
 */
(function () {
  'use strict';

  var FT = {};
  FT.GAME_SECONDS = 1800; // 30 minutes

  FT.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  FT.rand = function (a, b) { return a + Math.random() * (b - a); };
  FT.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  FT.shuffle = function (list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  FT.clock = function (s) {
    s = Math.max(0, Math.floor(s));
    var m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  };

  // ---------- SoundManager (Web Audio API) ----------
  function SoundManager() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
  }
  SoundManager.prototype.ensure = function () {
    if (!this.ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  };
  SoundManager.prototype.tone = function (freq, dur, type, delay, slideTo) {
    if (!this.enabled) return;
    var ctx = this.ensure();
    if (!ctx) return;
    var t0 = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(1, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  };
  SoundManager.prototype.click = function () { this.tone(680, 0.05, 'triangle'); };
  SoundManager.prototype.correct = function () { this.tone(620, 0.09, 'sine'); };
  SoundManager.prototype.wrong = function () { this.tone(180, 0.16, 'sawtooth', 0, 90); };
  SoundManager.prototype.burst = function () { this.tone(520, 0.12, 'sine', 0, 1040); this.tone(880, 0.16, 'triangle', 0.04, 1600); };
  SoundManager.prototype.complete = function () {
    this.tone(523, 0.1, 'sine');
    this.tone(659, 0.1, 'sine', 0.08);
    this.tone(784, 0.16, 'sine', 0.16);
  };
  SoundManager.prototype.land = function () { this.tone(140, 0.1, 'square', 0, 90); };
  SoundManager.prototype.gameover = function () {
    this.tone(392, 0.16, 'sine');
    this.tone(330, 0.16, 'sine', 0.15);
    this.tone(262, 0.3, 'sine', 0.3);
  };

  // ---------- ParticleSystem ----------
  function ParticleSystem() { this.parts = []; this.texts = []; }
  ParticleSystem.prototype.burst = function (x, y, count, opt) {
    opt = opt || {};
    var colors = opt.colors || ['#1F6FEB', '#7FB3FF', '#BBD4FF', '#FFFFFF'];
    for (var i = 0; i < count; i++) {
      var a = FT.rand(0, Math.PI * 2);
      var sp = FT.rand(opt.min || 60, opt.max || 260);
      this.parts.push({
        x: x, y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (opt.lift || 0),
        life: 0,
        max: FT.rand(opt.lifeMin || 0.4, opt.lifeMax || 0.9),
        size: FT.rand(opt.sizeMin || 2, opt.sizeMax || 5),
        gravity: opt.gravity == null ? 140 : opt.gravity,
        color: FT.pick(colors),
        ring: !!opt.ring
      });
    }
  };
  ParticleSystem.prototype.floatText = function (x, y, text, color) {
    this.texts.push({ x: x, y: y, text: text, color: color || '#146C43', life: 0, max: 0.9 });
  };
  ParticleSystem.prototype.update = function (dt) {
    for (var i = this.parts.length - 1; i >= 0; i--) {
      var p = this.parts[i];
      p.life += dt;
      if (p.life >= p.max) { this.parts.splice(i, 1); continue; }
      p.vy += p.gravity * dt;
      p.vx *= 1 - 1.6 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (var j = this.texts.length - 1; j >= 0; j--) {
      var t = this.texts[j];
      t.life += dt;
      t.y -= 46 * dt;
      if (t.life >= t.max) this.texts.splice(j, 1);
    }
  };
  ParticleSystem.prototype.draw = function (ctx) {
    for (var i = 0; i < this.parts.length; i++) {
      var p = this.parts[i];
      var k = 1 - p.life / p.max;
      ctx.globalAlpha = k;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.6 + 0.4 * k), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (var j = 0; j < this.texts.length; j++) {
      var t = this.texts[j];
      var a = 1 - t.life / t.max;
      ctx.globalAlpha = a;
      ctx.fillStyle = t.color;
      ctx.font = '700 18px Geist, Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  };
  ParticleSystem.prototype.text = ParticleSystem.prototype.floatText;
  ParticleSystem.prototype.clear = function () { this.parts.length = 0; this.texts.length = 0; };

  // ---------- AnimationManager ----------
  function AnimationManager() { this.list = []; }
  AnimationManager.prototype.add = function (tween) {
    tween.t = 0;
    tween.duration = Math.max(0.01, tween.duration || 0.3);
    this.list.push(tween);
    return tween;
  };
  AnimationManager.prototype.update = function (dt) {
    for (var i = this.list.length - 1; i >= 0; i--) {
      var tw = this.list[i];
      tw.t += dt;
      var k = Math.min(1, tw.t / tw.duration);
      var e = tw.ease ? tw.ease(k) : (1 - Math.pow(1 - k, 3));
      if (tw.apply) tw.apply(e, k);
      if (k >= 1) {
        this.list.splice(i, 1);
        if (tw.done) tw.done();
      }
    }
  };
  AnimationManager.prototype.clear = function () { this.list.length = 0; };

  // ---------- CollisionManager ----------
  var CollisionManager = {
    rectRect: function (a, b) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    },
    circleCircle: function (a, b) {
      var dx = a.x - b.x, dy = a.y - b.y, r = a.r + b.r;
      return dx * dx + dy * dy <= r * r;
    },
    pointInRect: function (px, py, r) {
      return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    },
    pointInCircle: function (px, py, c) {
      var dx = px - c.x, dy = py - c.y;
      return dx * dx + dy * dy <= c.r * c.r;
    }
  };

  // ---------- ScoreManager ----------
  function ScoreManager() { this.reset(); }
  ScoreManager.prototype.reset = function () {
    this.score = 0; this.hits = 0; this.errors = 0; this.misses = 0; this.streak = 0; this.best = 0;
  };
  ScoreManager.prototype.hit = function (points) {
    this.hits++;
    this.streak++;
    if (this.streak > this.best) this.best = this.streak;
    var bonus = Math.min(50, (this.streak - 1) * 5);
    this.score += points + bonus;
    return points + bonus;
  };
  ScoreManager.prototype.error = function () {
    this.errors++;
    this.streak = 0;
  };
  ScoreManager.prototype.miss = function () {
    this.misses++;
    this.streak = 0;
  };
  ScoreManager.prototype.accuracy = function () {
    var total = this.hits + this.errors;
    return total ? Math.round((this.hits / total) * 100) : 100;
  };

  // ---------- DifficultyManager ----------
  function DifficultyManager(duration) {
    this.duration = duration || FT.GAME_SECONDS;
    this.elapsed = 0;
  }
  DifficultyManager.prototype.update = function (elapsed) {
    this.elapsed = elapsed;
    var p = Math.min(1, elapsed / this.duration);
    return {
      level: 1 + Math.floor(elapsed / 60),
      pace: 1 + p * 1.4,            // 1 -> 2.4
      spawnScale: 1 / (1 + p * 0.9)  // shorter wait between spawns
    };
  };

  // ---------- GameEngine ----------
  function GameEngine(opt) {
    this.canvas = opt.canvas;
    this.ctx = this.canvas.getContext('2d');
    this.update = opt.update || function () {};
    this.draw = opt.draw || function () {};
    this.duration = opt.duration || FT.GAME_SECONDS;
    this.onEnd = opt.onEnd || function () {};
    this.onHud = opt.onHud || function () {};
    this.running = false;
    this.paused = false;
    this.finished = false;
    this.elapsed = 0;
    this.width = 0;
    this.height = 0;
    this.last = 0;
    this.raf = 0;
    this._frame = this._frame.bind(this);
    this.fit();
  }
  GameEngine.prototype.fit = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = this.canvas.clientWidth || 800;
    var h = this.canvas.clientHeight || 400;
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  GameEngine.prototype.start = function () {
    this.running = true;
    this.paused = false;
    this.finished = false;
    this.elapsed = 0;
    this.last = 0;
    this.fit();
    if (!this.raf) this.raf = requestAnimationFrame(this._frame);
  };
  GameEngine.prototype.pause = function () {
    if (!this.running || this.finished) return;
    this.paused = true;
    this.last = 0;
  };
  GameEngine.prototype.resume = function () {
    if (!this.running || this.finished) return;
    this.paused = false;
    this.last = 0;
  };
  GameEngine.prototype.stop = function () {
    this.running = false;
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
  };
  GameEngine.prototype._frame = function (ts) {
    this.raf = requestAnimationFrame(this._frame);
    if (!this.running) return;
    if (!this.last) this.last = ts;
    var dt = (ts - this.last) / 1000;
    this.last = ts;
    if (dt > 0.1) dt = 0.1; // keep motion smooth after a slow frame
    if (!this.paused && !this.finished) {
      this.elapsed += dt;
      if (this.elapsed >= this.duration) {
        this.elapsed = this.duration;
        this.finished = true;
        this.onEnd('time');
      }
      this.update(dt, this.elapsed);
      this.onHud(this.elapsed);
    }
    this.draw(this.ctx, this.width, this.height);
  };
  GameEngine.prototype.destroy = function () {
    this.stop();
    window.removeEventListener('resize', this._onResize);
  };

  FT.SoundManager = SoundManager;
  FT.ParticleSystem = ParticleSystem;
  FT.AnimationManager = AnimationManager;
  FT.CollisionManager = CollisionManager;
  FT.ScoreManager = ScoreManager;
  FT.DifficultyManager = DifficultyManager;
  FT.GameEngine = GameEngine;
  window.FidelEngine = FT;
})();

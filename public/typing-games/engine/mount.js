/* Mount a canvas game on a root element and wire the HUD and buttons. */
(function () {
  'use strict';

  window.FidelMount = function (root, name) {
    if (!root) return null;
    var byId = function (id) {
      return document.querySelector('[data-hud="' + id + '"]') || document.getElementById('game-' + id);
    };
    var hud = {
      score: byId('score'),
      level: byId('level'),
      lives: byId('lives'),
      time: byId('time'),
      acc: byId('acc'),
      buffer: byId('buffer'),
      set: function (o) {
        if (!o) return;
        if (this.score && o.score != null) this.score.textContent = Number(o.score).toLocaleString();
        if (this.level && o.level != null) this.level.textContent = o.level;
        if (this.lives && o.lives != null) this.lives.textContent = o.lives > 0 ? new Array(o.lives + 1).join('\u2665') : '\u2014';
        if (this.time && o.time != null) this.time.textContent = o.time;
        if (this.acc && o.acc != null) this.acc.textContent = o.acc + '%';
        if (this.buffer) this.buffer.textContent = o.buffer ? o.buffer : '_';
      }
    };

    var canvas = root.querySelector('[data-game-canvas]') || root.querySelector('canvas');
    if (!canvas) return null;

    var lang = 'am';
    try { lang = localStorage.getItem('fidelLang') || 'am'; } catch (e) { lang = 'am'; }
    var sound = new window.FidelEngine.SoundManager();
    var toggleBtn = document.querySelector('[data-game-toggle]') || document.getElementById('game-toggle-btn');
    var restartBtn = document.querySelector('[data-game-restart]') || document.getElementById('game-restart-btn');

    var game = window.FidelGames[name]({
      canvas: canvas,
      hud: hud,
      sound: sound,
      lang: lang,
      toggleBtn: toggleBtn
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        sound.ensure();
        game.toggle();
        var label = toggleBtn.querySelector('span:last-child');
        if (!label) return;
        var locked = game.engine.finished;
        label.textContent = locked ? 'Restart' : (game.engine.paused ? 'Resume' : (game.engine.running ? 'Pause' : 'Start Game'));
        if (window.FidelUi) window.FidelUi.apply();
      });
    }
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        sound.ensure();
        game.restart();
        var label = toggleBtn && toggleBtn.querySelector('span:last-child');
        if (label) label.textContent = 'Pause';
        if (window.FidelUi) window.FidelUi.apply();
      });
    }

    // Clicking the canvas also starts the game, so the keyboard gets focus.
    canvas.addEventListener('click', function () {
      if (!game.engine.running || game.engine.finished) {
        sound.ensure();
        game.start();
        var label = toggleBtn && toggleBtn.querySelector('span:last-child');
        if (label) label.textContent = 'Pause';
        if (window.FidelUi) window.FidelUi.apply();
      }
      canvas.focus();
    });

    return game;
  };

  // Auto-mount when the page sets data-fidel-game on the game root.
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.querySelector('[data-fidel-game]');
    if (root) window.fidelGame = window.FidelMount(root, root.getAttribute('data-fidel-game'));
  });
})();

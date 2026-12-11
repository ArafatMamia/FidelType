/* FidelType typing engine.
 * Turns real keystrokes into Amharic Unicode characters (or Latin letters).
 * It knows nothing about the games. Attaches window.FidelTyping.
 */
(function () {
  'use strict';

  var AMBIGUOUS_WAIT = 420; // ms: wait before a short sequence commits

  function TypingEngine(opt) {
    opt = opt || {};
    this.lang = opt.lang || 'am';
    this.geez = opt.geez || window.GEEZ || null;
    this.sequence = {};  // "ka" -> "ካ"
    this.prefix = {};    // "k" -> true (a longer sequence may follow)
    this.buffer = '';
    this.timer = 0;
    this.enabled = true;
    this.onChar = opt.onChar || function () {};
    this.onError = opt.onError || function () {};
    this.build();
  }

  TypingEngine.prototype.build = function () {
    var self = this;
    if (this.lang === 'am' && this.geez && this.geez.keymap) {
      Object.keys(this.geez.keymap).forEach(function (ch) {
        var seq = self.geez.keymap[ch];
        if (!seq || !seq.length) return;
        var key = seq.join('');
        if (!self.sequence[key]) self.sequence[key] = ch;
        // Only shorter prefixes wait. A full sequence commits at once.
        for (var i = 1; i < key.length; i++) self.prefix[key.slice(0, i)] = true;
      });
    } else {
      'abcdefghijklmnopqrstuvwxyz'.split('').forEach(function (c) {
        self.sequence[c] = c;
        self.sequence[c.toUpperCase()] = c;
      });
      this.sequence[' '] = ' ';
    }
  };

  TypingEngine.prototype.reset = function () {
    this.buffer = '';
    if (this.timer) { clearTimeout(this.timer); this.timer = 0; }
  };

  TypingEngine.prototype._commit = function (ch) {
    this.buffer = '';
    if (this.timer) { clearTimeout(this.timer); this.timer = 0; }
    this.onChar(ch);
  };

  // Returns { char } when a character is ready, { pending } while waiting, { error } on a wrong key.
  TypingEngine.prototype.feed = function (key) {
    if (!this.enabled) return { blocked: true };
    if (key === 'Backspace') { this.reset(); return { cleared: true }; }
    if (key.length !== 1) return { blocked: true };
    var self = this;
    var next = this.buffer + key;
    if (this.sequence[next]) {
      if (this.prefix[next]) {
        // A longer sequence may still come. Wait a short time, then commit.
        this.buffer = next;
        if (this.timer) clearTimeout(this.timer);
        var ch = this.sequence[next];
        this.timer = setTimeout(function () {
          self.timer = 0;
          if (self.buffer === next) self._commit(ch);
        }, AMBIGUOUS_WAIT);
        return { pending: true };
      }
      this._commit(this.sequence[next]);
      return { char: this.sequence[next] };
    }
    if (this.prefix[next]) {
      this.buffer = next;
      return { pending: true };
    }
    // Smart fallback: commit a complete short sequence, then read the key again.
    // So "s" + "k" gives ስክ without a pause.
    if (this.buffer && this.sequence[this.buffer]) {
      var done = this.sequence[this.buffer];
      this.buffer = '';
      if (this.timer) { clearTimeout(this.timer); this.timer = 0; }
      this.onChar(done);
      return this.feed(key);
    }
    this.reset();
    this.onError(key);
    return { error: key };
  };

  // Word matcher: checks one character at a time and never skips a letter.
  function WordMatcher() {
    this.index = 0;
    this.target = '';
  }
  WordMatcher.prototype.set = function (word) {
    this.target = word;
    this.index = 0;
  };
  WordMatcher.prototype.resetIndex = function () {
    this.index = 0;
  };
  WordMatcher.prototype.next = function () {
    return this.target.charAt(this.index);
  };
  WordMatcher.prototype.feed = function (ch) {
    if (this.next() === ch) {
      this.index++;
      return { ok: true, done: this.index >= this.target.length };
    }
    return { ok: false };
  };

  window.FidelTyping = {
    TypingEngine: TypingEngine,
    WordMatcher: WordMatcher
  };
})();

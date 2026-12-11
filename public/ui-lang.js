/* FidelType website language.
 * The user picks English or Amharic text for the site on language.html.
 * The choice is saved in localStorage as "fidelUiLang".
 * The lesson content stays in the lesson language (fidelLang).
 */
(function () {
  'use strict';

  var KEY = 'fidelUiLang';

  var AM = {
    'Course Map': 'የትምህርት ካርታ',
    'Speed Test': 'የፍጥነት ፈተና',
    'Games': 'ጨዋታዎች',
    'Keyboard Guide': 'የቁልፍ ሰሌዳ መመሪያ',
    'Change language': 'ቋንቋ ይቀይሩ',
    'Choose language': 'ቋንቋ ይምረጡ',
    'Course Progress': 'የትምህርት ሂደት',
    'Avg. Speed': 'አማካይ ፍጥነት',
    'stages': 'ደረጃዎች',
    'Amharic Tutor': 'የአማርኛ ማስተማሪያ',
    'All games': 'ሁሉም ጨዋታዎች',
    'Typing Games': 'የመተየብ ጨዋታዎች',
    'Pick a game. Each game opens in its own page and runs for 30 minutes.':
      'ጨዋታ ይምረጡ። እያንዳንዱ ጨዋታ በራሱ ገጽ ይከፈታል፣ 30 ደቂቃ ይቆያል።',
    'Start Game': 'ጨዋታ ይጀምሩ',
    'Start': 'ይጀምሩ',
    'Restart': 'እንደገና ይጀምሩ',
    'Pause': 'ያቁሙ',
    'Resume': 'ይቀጥሉ',
    'Score': 'ነጥብ',
    'Level': 'ደረጃ',
    'Lives': 'ሕይወት',
    'Time': 'ጊዜ',
    'Accuracy': 'ትክክለኛነት',
    'Buffer': 'የተጻፈ ጽሑፍ',
    'Buffer:': 'የተጻፈ ጽሑፍ:',
    'Active Keystroke Buffer': 'የተጻፉ ፊደላት',
    'Active Keystroke Buffer:': 'የተጻፉ ፊደላት:',
    'Score:': 'ነጥብ:',
    'Level:': 'ደረጃ:',
    'Lives:': 'ሕይወት:',
    'Time:': 'ጊዜ:',
    'Accuracy:': 'ትክክለኛነት:',
    'Choose your language': 'ቋንቋዎን ይምረጡ',
    'Pick a language. The typing lessons will use it.':
      'ቋንቋ ይምረጡ። የመተየብ ትምህርቶቹ ይህን ቋንቋ ይጠቀማሉ።',
    'Website language': 'የድረ-ገጹ ቋንቋ',
    'Choose the language for the site text.': 'የድረ-ገጹ ጽሑፍ ቋንቋ ይምረጡ።',
    'Choose the website language': 'የድረ-ገጹን ቋንቋ ይምረጡ',
    'Pick the language for the site text: English or Amharic.':
      'የድረ-ገጹ ጽሑፍ ቋንቋ ይምረጡ፦ እንግሊዝኛ ወይም አማርኛ።',
    'English text': 'የእንግሊዝኛ ጽሑፍ',
    'Back': 'ተመለስ',
    'English Typing Curriculum': 'የእንግሊዝኛ መተየብ ትምህርት',
    'Afaan Oromo Typing Curriculum': 'የአፋን ኦሮሞ መተየብ ትምህርት',
    'Amharic Touch Typing Curriculum': 'የአማርኛ መተየብ ትምህርት',
    'Step-by-step mastery from single letters to words and full paragraphs.':
      'ከነጠላ ፊደላት ጀምሮ እስከ ቃላትና ሙሉ አንቀጾች ደረጃ በደረጃ ይማሩ።',
    'Step-by-step mastery from single Fidel letters to 7-order syllables, short words, and full Amharic paragraphs.':
      'ከነጠላ ፊደላት ጀምሮ እስከ 7 ቅደም ተከተሎች፣ አጫጭር ቃላትና ሙሉ አንቀጾች ደረጃ በደረጃ ይማሩ።'
  };

  function uiLang() {
    try { return localStorage.getItem(KEY) || 'en'; } catch (e) { return 'en'; }
  }

  function swap(text) {
    var plain = String(text).replace(/\s+/g, ' ').trim();
    if (!plain) return text;
    var am = AM[plain];
    if (!am) return text;
    var lead = String(text).match(/^\s*/)[0];
    var tail = String(text).match(/\s*$/)[0];
    return lead + am + tail;
  }

  function walk(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);
    for (var i = 0; i < nodes.length; i++) {
      var parent = nodes[i].parentNode;
      if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE')) continue;
      nodes[i].nodeValue = swap(nodes[i].nodeValue);
    }
  }

  function apply() {
    if (uiLang() !== 'am') return;
    document.documentElement.lang = 'am';
    walk(document.querySelector('header'));
    walk(document.querySelector('main'));
    document.querySelectorAll('button, .level-btn, [data-ui]').forEach(function (el) {
      walk(el);
    });
  }

  function set(lang) {
    try { localStorage.setItem(KEY, lang === 'am' ? 'am' : 'en'); } catch (e) { /* ignore */ }
    location.reload();
  }

  window.FidelUi = { lang: uiLang, set: set, apply: apply };

  function boot() { setTimeout(apply, 0); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  window.addEventListener('load', apply);

  // Language page buttons.
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('[data-ui-lang]');
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      var on = btn.getAttribute('data-ui-lang') === uiLang();
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('bg-light-primary', on);
      btn.classList.toggle('text-light-on-primary', on);
      btn.classList.toggle('border-light-primary', on);
      if (!on) {
        btn.classList.add('border-light-outline-variant', 'text-light-on-surface');
      }
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-ui-lang') === 'am' ? 'am' : 'en';
        try { localStorage.setItem(KEY, value); } catch (e) { /* ignore */ }
        if (typeof window.FIDEL_UI_AFTER === 'function') {
          window.FIDEL_UI_AFTER();
          return;
        }
        location.reload();
      });
    });
  });
})();

(function () {
  var lang = localStorage.getItem('fidelLang');
  if (!lang) {
    var next = location.pathname + location.search;
    location.replace('language.html?next=' + encodeURIComponent(next));
    return;
  }
  // These pages contain Amharic-only practice content.
  var amOnly = /\/(typing-lesson|syllables|words|paragraphs|lesson-\d+|KeyboardLayoutGuide)\.html$/.test(location.pathname);
  if (amOnly && lang !== 'am') {
    var target = 'stage.html?s=5';
    if (/\/(typing-lesson|syllables|lesson-\d+|KeyboardLayoutGuide)\.html$/.test(location.pathname)) target = 'stage.html?s=1';
    else if (/\/words\.html$/.test(location.pathname)) target = 'stage.html?s=3';
    else if (/\/paragraphs\.html$/.test(location.pathname)) target = 'stage.html?s=4';
    location.replace(target);
  }

  var phoneticLabel = (lang === 'en') ? 'English' : (lang === 'om') ? 'Oromic' : 'Phonetic';
  window.PHONETIC_LABEL = phoneticLabel;

  function applyAll() {
    // Hide links to Amharic-only pages when another language is selected.
    if (lang && lang !== 'am') {
      document.querySelectorAll('a[href*="KeyboardLayoutGuide"]').forEach(function (a) { a.style.display = 'none'; });
      document.querySelectorAll('[aria-label="Amharic virtual keyboard"]').forEach(function (e) { e.style.display = 'none'; });
      document.querySelectorAll('[aria-label="QWERTY virtual keyboard"]').forEach(function (e) { e.style.display = ''; });
      var hr = document.getElementById('home-row-grid');
      if (hr && hr.parentElement) hr.parentElement.style.display = 'none';
      // Hide am-only toggle buttons and show non-am cards on course map.
      document.querySelectorAll('.am-only').forEach(function (e) { e.style.display = 'none'; });
      document.querySelectorAll('.nonam-only').forEach(function (e) { e.style.display = ''; });
      // Adapt the course map heading for non-Amharic users.
      var h1 = document.querySelector('h1[data-design-text-token="headline-lg"]');
      if (h1) h1.textContent = (lang === 'om') ? 'Afaan Oromo Typing Curriculum' : 'English Typing Curriculum';
      var sub = document.querySelector('p[data-design-text-token="body-md"]');
      if (sub) sub.textContent = 'Step-by-step mastery from single letters to words and full paragraphs.';
    }
    // Show QWERTY keyboard only for non-Amharic; hide it for Amharic.
    document.querySelectorAll('[aria-label="QWERTY virtual keyboard"]').forEach(function (e) {
      e.style.display = (lang === 'am') ? 'none' : '';
    });
    // Language-aware switcher labels.
    var btn = document.getElementById('mode-phonetic');
    if (btn) {
      var span = btn.querySelector('span');
      if (span) span.textContent = phoneticLabel;
    }
    var tag = document.getElementById('sidebar-mode-tag');
    if (tag && (tag.textContent === 'Phonetic' || tag.textContent === 'GeezIME')) tag.textContent = phoneticLabel;
    // Strip Amharic glyph from the stage hand cue for non-Amharic users.
    var hc = document.getElementById('hand-cue-text');
    if (hc && lang !== 'am') {
      hc.textContent = hc.textContent.replace(/\s+[\u1200-\u137F]+\s*$/, '').trim();
    }
    document.querySelectorAll('button span[data-design-text-token="label-md"]').forEach(function (s) {
      if (s.textContent === 'Phonetic' || s.textContent === 'GeezIME') s.textContent = phoneticLabel;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyAll);
  else applyAll();
})();
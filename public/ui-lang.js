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
      'ከነጠላ ፊደላት ጀምሮ እስከ 7 ቅደም ተከተሎች፣ አጫጭር ቃላትና ሙሉ አንቀጾች ደረጃ በደረጃ ይማሩ።',
    'Chapter 1': 'ምዕራፍ 1',
    'Foundations — Stages 1–4': 'መሠረታዊ — ደረጃ 1–4',
    'Single Letters': 'ነጠላ ፊደላት',
    'Individual Fidel keys & finger reach': 'ነጠላ ፊደላትና የጣት ርቀት',
    'Individual letters & finger reach': 'ነጠላ ፊደላትና የጣት ርቀት',
    '7-Order Syllables': '7-ቅደም ተከተል ቅኔዎች',
    'Consonant + vowel combinations': ' እና ድምጽ ውህደት',
    'Letter Combinations': 'የፊደል ውህደቶች',
    'Two-letter groups': 'የሁለት ፊደል ቡድኖች',
    'Short Words': 'አጫጭር ቃላት',
    'Beginner, Intermediate and Advanced word sets': 'የጀማሪ፣ መካከለኛ እና የላቀ ቃል ስብስቦች',
    'Paragraphs & Speed': 'አንቀጾች እና ፍጥነት',
    'Fluent sentences & punctuation': 'ፈሳሽ ዓረፍተ ነገሮች እና ስርዓተ ነጥብ',
    'Chapter 2': 'ምዕራፍ 2',
    'Everyday Typing': 'የዕለት ተዕለት መተየብ',
    'Common Amharic Vocabulary': 'የተለመዱ የአማርኛ ቃላት',
    'Everyday nouns, verbs and abstract words.': 'የዕለት ተዕለት ስሞች፣ ግሶች እና',
    'Long and Complex Words': 'ረጅምና ውስብስብ ቃላት',
    'Longer words and professions, one at a time.': 'ረጅም ቃላትና ሙያዎች፣ አንድ በአንድ',
    'Sentences & Conversations': 'ዓረፍተ ነገሮች እና ውይይቶች',
    'Short sentences you use each day.': 'የዕለት ተዕለት አጭር ዓረፍተ ነገሮች',
    'Questions, Answers & Punctuation': 'ጥያቄ፣ መልስ እና ስርዓተ ነጥብ',
    'Questions with ፧ and full answers.': 'ጥያቄዎች በ ፧ እና ሙሉ መልሶች',
    'Everyday Paragraphs': 'የዕለት ተዕለት አንቀጾች',
    'Short paragraphs about daily life.': 'ስለ ዕለት ተዕለት ሕይወት አጭር አንቀጾች',
    'Chapter 2 Speed Test': 'የምዕራፍ 2 የፍጥነት ፈተና',
    'Timed set of the chapter 2 texts.': 'የምዕራፍ 2 ጽሑፎች በጊዜ',
    'Chapter 3': 'ምዕራፍ 3',
    'Advanced Typing': 'የላቀ መተየብ',
    'Advanced Vocabulary': 'የላቀ ቃላት',
    'Society, technology and academic words.': 'የማህበረሰብ፣ ቴክኖሎጂ እና የአካዳሚክ ቃላት',
    'Numbers, Dates & Symbols': 'ቁጥሮች፣ ቀናት እና ምልክቶች',
    'Digits, dates and Ethiopic marks.': 'አሃዞች፣ ቀናት እና የኢትዮጵያ ምልክቶች',
    'Long Sentences': 'ረጅም ዓረፍተ ነገሮች',
    'Long lines with two clauses.': 'ሁለት አረፍተ ነገር ያላቸው ረጅም ረድፎች',
    'News and Articles': 'ዜና እና ጽሑፎች',
    'Short news items and articles.': 'አጭር ዜናዎችና ጽሑፎች',
    'Long-form Paragraphs': 'ረጅም አንቀጾች',
    'Long passages for steady rhythm.': 'ለማንጋጋት ረጅም ጽሑፎች',
    'Accuracy Challenge': 'ትክክለኛነት ፈተና',
    'Tricky letters and punctuation.': 'አስቸጋሪ ፊደላትና ስርዓተ ነጥብ',
    'Chapter 4': 'ምዕራፍ 4',
    'Professional Practice': 'የሙያ ልምምድ',
    'Professional Speed Test': 'የሙያ የፍጥነት ፈተና',
    'Timed office texts at full speed.': 'የቢሮ ጽሑፎች በሙሉ ፍጥነት',
    'Document Typing': 'የሰነድ መተየብ',
    'Title block and body of a document.': 'የሰነድ ርዕስና አካል',
    'Business Letters': 'የንግድ ደብዳቤዎች',
    'Formal greeting and request.': 'መደበኛ ሰላምታ እና ጥያቄ',
    'Educational Texts': 'የትምህርት ጽሑፎች',
    'Lesson texts for teaching.': 'ለማስተማር የትምህርት ጽሑፎች',
    'Office Documents': 'የቢሮ ሰነዶች',
    'Memo and meeting agenda.': 'ማስታወሻ እና የስብሰባ አጀንዳ',
    'Free Typing Practice': 'ነጻ የመተየብ ልምምድ',
    'Open practice at your own pace.': 'በራስዎ ፍጥነት ክፍት ልምምድ',
    'Final Typing Assessment': 'የመጨረሻ የመተየብ ግምገማ',
    'Mixed texts to test the full course.': 'ሙሉ ኮርሱን ለመፈተሽ የተቀላቀሉ ጽሑፎች'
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

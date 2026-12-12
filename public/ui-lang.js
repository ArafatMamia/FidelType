/* FidelType website language.
 * The user picks English or Amharic text for the site on index.html.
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
    '3 games · 30 minutes each': '3 ጨዋታዎች · አንዳንዱ 30 ደቂቃ',
    'Play Bubbles, Clouds and Wordtris. Each game opens in its own page and runs for 30 minutes.':
      'ቡብል፣ ደመና እና ወርድትሪስ ይጫወቱ። እያንዳንዱ ጨዋታ በራሱ ገጽ ይከፈታል፣ 30 ደቂቃ ይቆያል።',
    'Play Bubbles': 'ቡብል ይጫወቱ',
    'Play Clouds': 'ደመና ይጫወቱ',
    'Play Wordtris': 'ወርድትሪስ ይጫወቱ',
    'Reflex': 'ምላሽ',
    'Sky practice': 'የሰማይ ልምምድ',
    'Speed and reflex': 'ፍጥነትና ምላሽ',
    '30 min': '30 ደቂቃ',
    'Bubbles (ፊደል አረፋ)': 'ቡብል (ፊደል አረፋ)',
    'Clouds (የደመና ጨዋታ)': 'ደመና (የደመና ጨዋታ)',
    'Wordtris (የቃላት ጨዋታ)': 'ወርድትሪስ (የቃላት ጨዋታ)',
    'Type the word in each bubble before it leaves the water.':
      'በየእረፋው ያለውን ቃል ከውኃው ከመውጣቱ በፊት ይጻፉ።',
    'Type each word before its bubble leaves the top.':
      'እያንዳንዱን ቃል እረፋው ከላይ ከመውጣቱ በፊት ይጻፉ።',
    'Fidel clouds drift in at random times. Type each one before it leaves the sky.':
      'የፊደል ደመናዎች በየጊዜው ይመጣሉ። ከሰማይ ከመውጣታቸው በፊት እያንዳንዱን ይጻፉ።',
    'Amharic words fall in at random times. Type each one before it leaves the screen.':
      'የአማርኛ ቃላት በየጊዜው ይወርዳሉ። ከማያ ከመውጣታቸው በፊት እያንዳንዱን ይጻፉ።',
    'Typing Speed Test': 'የመተየብ ፍጥነት ፈተና',
    'Amharic · 10 passages': 'አማርኛ · 10 ጽሑፎች',
    'Type against the clock and see your speed and accuracy after every run.':
      'በሰዓት ይጻፉ፤ ከየሩጫው በኋላ ፍጥነትዎንና ትክክለኛነትዎን ይመልከቱ።',
    '1 min': '1 ደቂቃ',
    '3 min': '3 ደቂቃ',
    '5 min': '5 ደቂቃ',
    'Time remaining': 'የቀረ ጊዜ',
    'Live speed': 'የአሁኑ ፍጥነት',
    'Keystrokes': 'የተጫኑ ቁልፎች',
    'Click anywhere on the page and start typing to run the clock.':
      'በገጹ ላይ ተጭነው መጻፍ ይጀምሩ፤ ሰዓቱ ይጀምራል።',
    'WPM': 'ቃላት/ደቂቃ',
    'Platform': 'መድረክ',
    'Languages': 'ቋንቋዎች',
    'A modern multilingual typing academy for mastering Amharic, English, and Afaan Oromoo.':
      'ዘመናዊ ብዙ ቋንቋ የመተየብ አካዳሚ፤ አማርኛ፣ እንግሊዝኛ እና አፋን ኦሮሞ ለመማር።',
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
    if (!am) {
      // Text with a number in it. The number stays as it is.
      var m = plain.match(/^Word (\d+) of (\d+)$/);
      if (m) am = '\u1243\u120B\u1275 ' + m[1] + ' \u12A8 ' + m[2];
      var p = plain.match(/^Personal best: (\d+) WPM$/);
      if (!am && p) am = '\u12E8\u130D\u120D \u121D\u122D\u1325\u1366 ' + p[1] + ' \u1243\u120B\u1275/\u12F0\u1242\u1243';
      var w = plain.match(/^(\d+) WPM$/);
      if (!am && w) am = w[1] + ' \u1243\u120B\u1275/\u12F0\u1242\u1243';
      if (!am) return text;
    }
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
      if (parent && parent.nodeType === 1 && parent.closest('.material-symbols-outlined')) continue;
      var next = swap(nodes[i].nodeValue);
      if (next !== nodes[i].nodeValue) nodes[i].nodeValue = next;
    }
  }

  function apply() {
    if (uiLang() !== 'am') return;
    document.documentElement.lang = 'am';
    walk(document.querySelector('header'));
    walk(document.querySelector('main'));
    walk(document.querySelector('footer'));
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

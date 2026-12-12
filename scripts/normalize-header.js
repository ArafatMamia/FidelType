/*
 * Replaces the top header on every static page with the one shared app header.
 * The same markup is rendered by components/Header.js on Next pages.
 */
const fs = require('fs');
const path = require('path');

const PUB = path.join(__dirname, '..', 'public');

const files = [
  'index.html', 'coursemap.html', 'about.html', 'features.html', 'contact.html',
  'typing-lesson.html', 'stage.html', 'syllables.html', 'words.html', 'paragraphs.html',
  'lesson-1.html', 'lesson-2.html', 'lesson-3.html', 'lesson-4.html', 'lesson-5.html',
  'lesson-6.html', 'lesson-7.html', 'lesson-8.html', 'lesson-9.html',
  'keyboard-layout-guide/KeyboardLayoutGuide.html',
  'typing-games/TypingGames.html', 'typing-games/bubbles.html',
  'typing-games/clouds.html', 'typing-games/wordtris.html',
  'timed-speed-test/TimedSpeedTest.html',
];

function activeFor(file) {
  if (file === 'coursemap.html') return 'map';
  if (file === 'timed-speed-test/TimedSpeedTest.html') return 'speed';
  if (file.startsWith('typing-games/')) return 'games';
  if (file === 'keyboard-layout-guide/KeyboardLayoutGuide.html') return 'guide';
  return '';
}

function buildHeader(file, indent) {
  const sub = file.includes('/');
  const root = sub ? '../' : '';
  const active = activeFor(file);
  const links = [
    { key: 'map', href: root + 'coursemap.html', icon: 'map', label: 'Course Map' },
    { key: 'speed', href: '/speed-test', icon: 'speed', label: 'Speed Test' },
    { key: 'games', href: '/games', icon: 'sports_esports', label: 'Games' },
    { key: 'guide', href: root + 'keyboard-layout-guide/KeyboardLayoutGuide.html', icon: 'grid_view', label: 'Keyboard Guide' },
  ];

  const in1 = indent + '  ';
  const in2 = in1 + '  ';
  const in3 = in2 + '  ';
  const in4 = in3 + '  ';

  const navLinks = links.map(function (l) {
    const isActive = l.key === active;
    const cls = isActive
      ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-surface-container-lowest text-light-primary font-body text-label-lg transition-colors duration-keystroke'
      : 'inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded text-light-on-surface-variant font-body text-label-lg hover:text-light-on-surface transition-colors duration-keystroke';
    return [
      in3 + '<a href="' + l.href + '"' + (isActive ? ' aria-current="page"' : '') + ' aria-label="' + l.label + '" class="' + cls + '">',
      in4 + '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">' + l.icon + '</span>',
      in4 + '<span class="hidden xl:inline">' + l.label + '</span>',
      in3 + '</a>',
    ].join('\n');
  }).join('\n');

  return [
    indent + '<header class="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant">',
    in1 + '<div class="max-w-[1200px] mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">',
    in2 + '<a href="' + root + 'coursemap.html" class="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">',
    in3 + '<div class="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center font-ethiopic text-title-lg shadow-[0_2px_0_#003825]">አ</div>',
    in3 + '<div class="flex items-baseline gap-1.5">',
    in4 + '<span class="font-headline text-title-lg text-light-on-surface tracking-tight">FidelType</span>',
    in4 + '<span class="hidden sm:inline font-label text-label-sm text-light-primary">Academy</span>',
    in3 + '</div>',
    in2 + '</a>',
    '',
    in2 + '<nav aria-label="Primary workspaces" class="hidden md:flex items-center p-1 rounded-md bg-light-surface-container border border-light-outline-variant gap-1">',
    navLinks,
    in2 + '</nav>',
    '',
    in2 + '<div class="flex items-center gap-gutter-sm">',
    in3 + '<div role="tablist" aria-label="Keyboard input method" class="header-mode-toggle hidden sm:inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1">',
    in4 + '<button role="tab" id="mode-phonetic" aria-selected="true" class="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-body text-label-md min-w-[84px] text-center"><span data-design-text-token="label-md">GeezIME</span></button>',
    in4 + '<button role="tab" id="mode-native" aria-selected="false" class="px-3 py-1 rounded-full text-light-on-surface-variant font-body text-label-md hover:text-light-on-surface"><span data-design-text-token="label-md">Native</span></button>',
    in3 + '</div>',
    in3 + '<a href="' + root + 'index.html" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors">',
    in4 + '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">translate</span>',
    in4 + '<span>Change language</span>',
    in3 + '</a>',
    in3 + '<button id="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav-panel" aria-label="Toggle navigation menu" class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors">',
    in4 + '<span class="material-symbols-outlined text-[20px]" aria-hidden="true">menu</span>',
    in3 + '</button>',
    in2 + '</div>',
    in1 + '</div>',
    in1 + '<div id="mobile-nav-panel" class="hidden md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin py-gutter-md">',
    in2 + '<nav aria-label="Mobile workspaces" class="flex flex-col gap-gutter-sm">',
    links.map(function (l) {
      return in3 + '<a href="' + l.href + '" class="px-gutter-sm py-2 rounded-sm font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">' + l.label + '</a>';
    }).join('\n'),
    in2 + '</nav>',
    in1 + '</div>',
    indent + '</header>',
  ].join('\n');
}

const TOGGLE_SCRIPT = '<script>(function(){var b=document.getElementById("mobile-menu-toggle");var p=document.getElementById("mobile-nav-panel");if(b&&p)b.addEventListener("click",function(){var open=p.classList.toggle("hidden");b.setAttribute("aria-expanded",open?"false":"true");});})();</script>';

const MODE_SCRIPT = '<script>(function(){var l=localStorage.getItem("fidelLang");var b=document.getElementById("mode-phonetic");if(!b||(l!=="en"&&l!=="om"))return;var s=b.querySelector("span");if(s)s.textContent=(l==="en")?"English":"Oromic";})();</script>';

let changed = 0;
files.forEach(function (file) {
  const full = path.join(PUB, file);
  let html = fs.readFileSync(full, 'utf8');
  while (html.indexOf(TOGGLE_SCRIPT) !== -1) html = html.replace(TOGGLE_SCRIPT, '');
  while (html.indexOf(MODE_SCRIPT) !== -1) html = html.replace(MODE_SCRIPT, '');
  html = html.split('<style>html.nonam .header-mode-toggle { display: none !important; }</style>').join('');
  const start = html.indexOf('<header');
  if (start === -1) {
    console.log('NO HEADER ' + file);
    return;
  }
  const end = html.indexOf('</header>', start) + '</header>'.length;
  const lineStart = html.lastIndexOf('\n', start) + 1;
  const prefix = html.slice(lineStart, start);
  const indent = /^[ \t]*$/.test(prefix) ? prefix : '';
  const from = /^[ \t]*$/.test(prefix) ? lineStart : start;
  // index.html already wires the mobile menu in its own page script.
  const block = buildHeader(file, indent) + (file === 'index.html' ? '' : '\n' + TOGGLE_SCRIPT) + '\n' + MODE_SCRIPT;
  const next = html.slice(0, from) + block + html.slice(end);
  fs.writeFileSync(full, next, 'utf8');
  changed++;
});

console.log('headers replaced: ' + changed);

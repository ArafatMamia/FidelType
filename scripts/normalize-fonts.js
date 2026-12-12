/* Adds the Noto Sans Ethiopic fallback to the Tailwind font stacks in static pages. */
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

let n = 0;
files.forEach(function (file) {
  const full = path.join(PUB, file);
  let html = fs.readFileSync(full, 'utf8');
  const before = html;
  html = html.replace(/'([a-z]+)':\['"Sora"','sans-serif'\]/g, "'$1':['\"Sora\"','\"Noto Sans Ethiopic\"','sans-serif']");
  html = html.replace(/'([a-z]+)':\['"Spline Sans"','sans-serif'\]/g, "'$1':['\"Spline Sans\"','\"Noto Sans Ethiopic\"','sans-serif']");
  if (html !== before) {
    fs.writeFileSync(full, html, 'utf8');
    n++;
  }
});
console.log('font stacks updated: ' + n);

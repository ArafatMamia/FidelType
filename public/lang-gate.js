(function () {
  var lang = localStorage.getItem('fidelLang');
  if (!lang) {
    var next = location.pathname + location.search;
    location.replace('language.html?next=' + encodeURIComponent(next));
    return;
  }
  // These pages contain Amharic-only practice content.
  var amOnly = /\/(typing-lesson|syllables|words|paragraphs|lesson-\d+)\.html$/.test(location.pathname);
  if (amOnly && lang !== 'am') {
    location.replace('stage.html?s=5');
  }
})();
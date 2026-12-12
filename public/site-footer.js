/* Adds the same footer as the home page to pages that have none. */
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // A page footer is a direct child of the page wrapper. Card footers are deeper.
    if (document.querySelector('body > div > footer, body > footer')) return;

    var links = [
      { href: '/coursemap.html', label: 'Course Map' },
      { href: '/speed-test', label: 'Speed Test' },
      { href: '/games', label: 'Games' },
      { href: '/keyboard-layout-guide/KeyboardLayoutGuide.html', label: 'Keyboard Guide' }
    ];

    function linkList(items, aria) {
      return '<nav aria-label="' + aria + '" class="flex flex-col gap-2">' +
        items.map(function (item) {
          return '<a href="' + item.href + '" class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors">' + item.label + '</a>';
        }).join('') +
        '</nav>';
    }

    var footer = document.createElement('footer');
    footer.className = 'bg-light-surface-container-lowest border-t border-light-outline-variant py-12';
    footer.innerHTML =
      '<div class="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">' +
        '<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">' +
          '<div class="md:col-span-6 flex flex-col gap-gutter-sm">' +
            '<div class="inline-flex items-center gap-gutter-sm">' +
              '<div class="w-8 h-8 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center font-ethiopic text-title-md">አ</div>' +
              '<span class="font-headline text-title-lg text-light-on-surface">FidelType Academy</span>' +
            '</div>' +
            '<p class="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">A modern multilingual typing academy for mastering Amharic, English, and Afaan Oromoo.</p>' +
          '</div>' +
          '<div class="md:col-span-3 flex flex-col gap-gutter-sm">' +
            '<span class="font-label text-label-md text-light-on-surface">Platform</span>' +
            linkList(links, 'Footer navigation') +
          '</div>' +
          '<div class="md:col-span-3 flex flex-col gap-gutter-sm">' +
            '<span class="font-label text-label-md text-light-on-surface">Languages</span>' +
            linkList([
              { href: '/index.html', label: 'Amharic' },
              { href: '/index.html', label: 'English' },
              { href: '/index.html', label: 'Afaan Oromoo' }
            ], 'Language links') +
          '</div>' +
        '</div>' +
        '<div class="pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">' +
          '<p class="font-label text-label-sm text-light-on-surface-variant">© 2026 FidelType Academy. All rights reserved.</p>' +
        '</div>' +
      '</div>';

    document.body.appendChild(footer);
  });
})();

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Runs the website language script again after each page change.
// The static pages call the same function on load.
export default function UiLang() {
  const pathname = usePathname();

  useEffect(function () {
    var timers = [];
    function apply() {
      if (window.FidelUi && typeof window.FidelUi.apply === 'function') {
        window.FidelUi.apply();
      }
    }
    apply();
    [80, 250, 600, 1200].forEach(function (ms) {
      timers.push(setTimeout(apply, ms));
    });
    return function () {
      timers.forEach(function (id) { clearTimeout(id); });
    };
  }, [pathname]);

  return null;
}

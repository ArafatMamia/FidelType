/* FidelType PWA registration + install button. */
(function () {
  if (!('serviceWorker' in navigator)) return;
  function registerSW() {
    navigator.serviceWorker.register('/sw.js').catch(function () { /* ignore */ });
  }
  if (document.readyState === 'complete') registerSW();
  else window.addEventListener('load', registerSW);

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });

  function makeButton() {
    if (document.getElementById('pwa-install-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'pwa-install-btn';
    btn.type = 'button';
    btn.textContent = 'Install app';
    btn.setAttribute('aria-label', 'Install FidelType app');
    btn.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:9999;padding:10px 16px;border-radius:9999px;background:#00337F;color:#fff;font-family:inherit;font-size:14px;border:none;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer;';
    btn.addEventListener('click', function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () {
          deferredPrompt = null;
        });
      } else {
        alert('To install: open your browser menu and choose "Install app" or "Add to Home Screen".');
      }
    });
    document.body.appendChild(btn);
  }

  function schedule() {
    setTimeout(makeButton, 500);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    var btn = document.getElementById('pwa-install-btn');
    if (btn) btn.remove();
  });
})();
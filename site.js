// "Watch video" buttons: <button data-video="VIMEO_ID" data-title="..."> opens the Vimeo player over the page.
// The player is loaded only when a button is clicked, so the page itself stays light.
(function () {
  var box = null, last = null;
  function close() {
    if (!box) return;
    box.remove(); box = null;
    document.removeEventListener('keydown', onKey);
    if (last) last.focus();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function open(btn) {
    close();
    last = btn;
    var id = String(btn.getAttribute('data-video') || '').replace(/\D/g, '');
    if (!id) return;
    var title = btn.getAttribute('data-title') || 'Video';
    box = document.createElement('div');
    box.className = 'video-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', title);
    var inner = document.createElement('div'); inner.className = 'video-inner';
    var x = document.createElement('button'); x.className = 'video-close'; x.setAttribute('aria-label', 'Close video'); x.textContent = '×';
    var frame = document.createElement('iframe');
    frame.src = 'https://player.vimeo.com/video/' + id + '?autoplay=1&title=0&byline=0&portrait=0';
    frame.title = title;
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.setAttribute('allowfullscreen', '');
    inner.appendChild(x); inner.appendChild(frame); box.appendChild(inner);
    box.addEventListener('click', function (e) { if (e.target === box || e.target === x) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
    x.focus();
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-video]') : null;
    if (btn) { e.preventDefault(); open(btn); }
  });
})();

// Products drop-down: on a touch screen the first tap on "Products" opens the list, the second follows the link.
// Choosing an item closes it (also while the mouse is still over it); a click elsewhere or Escape closes it.
(function () {
  var menus = document.querySelectorAll('nav .menu');
  function shut(m) { m.classList.remove('open'); m.firstElementChild.setAttribute('aria-expanded', 'false'); }
  Array.prototype.forEach.call(menus, function (m) {
    var t = m.firstElementChild;
    t.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches && !m.classList.contains('open')) { e.preventDefault(); m.classList.add('open'); t.setAttribute('aria-expanded', 'true'); }
    });
    m.addEventListener('mouseleave', function () { m.classList.remove('shut'); });
    Array.prototype.forEach.call(m.querySelectorAll('.drop a'), function (a) {
      a.addEventListener('click', function () { shut(m); m.classList.add('shut'); a.blur(); });
    });
  });
  document.addEventListener('click', function (e) { Array.prototype.forEach.call(menus, function (m) { if (!m.contains(e.target)) shut(m); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    Array.prototype.forEach.call(menus, function (m) { shut(m); if (m.contains(document.activeElement)) document.activeElement.blur(); });
  });
})();

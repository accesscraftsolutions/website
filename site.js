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

/* 라온스토리 — 샘플 영상 클릭 재생 (썸네일 → 유튜브 iframe) */
(function () {
  'use strict';

  var players = document.querySelectorAll('.video[data-video-id]');

  Array.prototype.forEach.call(players, function (button) {
    button.addEventListener('click', function () {
      var id = button.getAttribute('data-video-id');
      if (!id) return;

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = button.getAttribute('aria-label') || '라온스토리 샘플 영상';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');

      button.innerHTML = '';
      button.appendChild(iframe);
      button.classList.add('playing');
      button.removeAttribute('data-video-id');
      button.setAttribute('aria-label', iframe.title);
    });
  });
})();

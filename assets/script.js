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

/* 라온스토리 — 1월 무료 초대장 신청: 신청 양식 복사 + 카톡 채널 새 창 열기 */
(function () {
  'use strict';

  var cta = document.getElementById('freeInviteCta');
  var toast = document.getElementById('inviteToast');
  var formEl = document.getElementById('inviteFormText');
  if (!cta) return;

  var TOAST_MSG = '신청 양식이 복사되었어요! 카톡 채팅창에 붙여넣고 아기 사진(표지컷 1장 + 갤러리 7~10장)을 함께 보내 주세요';
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      ok = document.execCommand('copy');
    } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  cta.addEventListener('click', function () {
    var text = formEl ? formEl.textContent : '';
    /* 복사 실패는 무시하고, 카톡 채팅은 링크의 새 창 열기로 이어서 연다 */
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        var p = navigator.clipboard.writeText(text);
        if (p && typeof p.then === 'function') {
          p.then(null, function () { legacyCopy(text); });
        } else {
          legacyCopy(text);
        }
      } else {
        legacyCopy(text);
      }
    } catch (e) { /* ignore */ }
    showToast(TOAST_MSG);
  });
})();

// 칼럼 공유 버튼: <div class="share"></div> 자리에 버튼을 만듭니다.
(function () {
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : location.href.split('#')[0];
  var ogt = document.querySelector('meta[property="og:title"]');
  var title = ogt ? ogt.content : document.title;
  var e = encodeURIComponent;
  var links = [
    { cls: 'fb', label: '페이스북', href: 'https://www.facebook.com/sharer/sharer.php?u=' + e(url) },
    { cls: 'x', label: 'X', href: 'https://twitter.com/intent/tweet?url=' + e(url) + '&text=' + e(title) },
    { cls: 'nb', label: '네이버 블로그', href: 'https://share.naver.com/web/shareView?url=' + e(url) + '&title=' + e(title) },
    { cls: 'li', label: '링크드인', href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(url) }
  ];
  document.querySelectorAll('.share').forEach(function (box) {
    var html = '<span class="share-label">이 칼럼 공유하기</span><div class="share-btns">';
    if (navigator.share) html += '<button type="button" class="sb native">공유하기 (카카오톡 등)</button>';
    html += '<button type="button" class="sb copy">링크 복사</button>';
    links.forEach(function (l) { html += '<a class="sb ' + l.cls + '" href="' + l.href + '" target="_blank" rel="noopener">' + l.label + '</a>'; });
    html += '</div>';
    box.innerHTML = html;
    var nb = box.querySelector('.native');
    if (nb) nb.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
    var cb = box.querySelector('.copy');
    cb.addEventListener('click', function () {
      var done = function () { cb.textContent = '복사됨 ✓'; cb.classList.add('ok'); setTimeout(function () { cb.textContent = '링크 복사'; cb.classList.remove('ok'); }, 2000); };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        if (ok) { done(); return; }
        var box2 = box.querySelector('.share-url');
        if (!box2) { box2 = document.createElement('input'); box2.className = 'share-url'; box2.readOnly = true; box2.value = url; box.appendChild(box2); }
        box2.focus(); box2.select();
        cb.textContent = '주소를 길게 눌러 복사하세요';
      };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done, fallback); }
      else { fallback(); }
    });
  });
})();

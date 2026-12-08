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
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done, function () { prompt('아래 주소를 복사하세요', url); }); }
      else { prompt('아래 주소를 복사하세요', url); }
    });
  });
})();

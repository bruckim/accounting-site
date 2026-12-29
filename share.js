// 칼럼 공유 버튼: <div class="share"></div> 자리에 버튼을 만듭니다.
(function () {
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : location.href.split('#')[0];
  var ogt = document.querySelector('meta[property="og:title"]');
  var title = ogt ? ogt.content : document.title;
  var e = encodeURIComponent;
  // 카카오톡 등으로 공유하거나 복사한 링크로 들어온 방문을 통계에서 구분하기 위한 꼬리표
  var tagged = url + (url.indexOf('?') < 0 ? '?' : '&') + 'utm_source=share';
  var links = [
    { cls: 'fb', label: '페이스북', href: 'https://www.facebook.com/sharer/sharer.php?u=' + e(url) },
    { cls: 'x', label: 'X', href: 'https://twitter.com/intent/tweet?url=' + e(url) + '&text=' + e(title) },
    { cls: 'nb', label: '네이버 블로그', href: 'https://share.naver.com/web/shareView?url=' + e(url) + '&title=' + e(title) },
    { cls: 'li', label: '링크드인', href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(url) }
  ];
  document.querySelectorAll('.share').forEach(function (box) {
    // 구독 안내: 공유 버튼 바로 위에 한 번만 넣습니다.
    if (!document.querySelector('.subscribe')) {
      var sub = document.createElement('div');
      sub.className = 'subscribe';
      sub.innerHTML = '<div class="sub-text"><b>매주 토요일, 새 칼럼과 영상</b>' +
        '<span>재무제표로 읽는 기업과 자본시장 이야기를 4분 영상과 1분 쇼츠로도 전합니다.</span></div>' +
        '<div class="sub-btns"><a class="sub-yt" href="https://www.youtube.com/@accountingorkr?sub_confirmation=1" target="_blank" rel="noopener">▶ 유튜브 구독하기</a>' +
        '<a class="sub-rss" href="feed.xml">RSS로 받아보기</a></div>';
      box.parentNode.insertBefore(sub, box);
    }
    var html = '<span class="share-label">이 칼럼 공유하기</span><div class="share-btns">';
    if (navigator.share) html += '<button type="button" class="sb native">공유하기 (카카오톡 등)</button>';
    html += '<button type="button" class="sb copy">링크 복사</button>';
    links.forEach(function (l) { html += '<a class="sb ' + l.cls + '" href="' + l.href + '" target="_blank" rel="noopener">' + l.label + '</a>'; });
    html += '</div>';
    box.innerHTML = html;
    var nb = box.querySelector('.native');
    if (nb) nb.addEventListener('click', function () { navigator.share({ title: title, url: tagged }).catch(function () {}); });
    var cb = box.querySelector('.copy');
    cb.addEventListener('click', function () {
      var done = function () { cb.textContent = '복사됨 ✓'; cb.classList.add('ok'); setTimeout(function () { cb.textContent = '링크 복사'; cb.classList.remove('ok'); }, 2000); };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = tagged; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        if (ok) { done(); return; }
        var box2 = box.querySelector('.share-url');
        if (!box2) { box2 = document.createElement('input'); box2.className = 'share-url'; box2.readOnly = true; box2.value = tagged; box.appendChild(box2); }
        box2.focus(); box2.select();
        cb.textContent = '주소를 길게 눌러 복사하세요';
      };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(tagged).then(done, fallback); }
      else { fallback(); }
    });
  });
})();

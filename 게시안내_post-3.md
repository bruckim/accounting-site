# accounting.or.kr 칼럼 게시 안내 — post-3

저장소: `bruckim/accounting-site` (branch `main`)
새 칼럼: 「미국 기업은 왜 IFRS가 아닌 US GAAP을 쓰는가 — 빅테크 재무제표 읽기와 투자 판단」 (2026-12-01)

## 1. 새 파일 추가

- `post-3.html` — 함께 전달한 파일을 저장소 루트에 그대로 추가합니다. (머리글·바닥글·style.css는 기존 post-1, post-2와 동일하며, 표·목록 스타일만 파일 안 `<style>`에 추가되어 있습니다.)

## 2. `column.html` 수정

`<!-- 새 글은 이 줄 바로 아래에 추가합니다 (최신 글이 맨 위) -->` 줄 바로 아래, 기존 post-2 항목 위에 다음을 넣습니다.

```html
      <li>
        <a class="title" href="post-3.html">미국 기업은 왜 IFRS가 아닌 US GAAP을 쓰는가 — 빅테크 재무제표 읽기와 투자 판단</a>
        <div class="date">2026-12-01</div>
        <p>140여 개국이 IFRS를 쓰는데 미국은 왜 US GAAP을 고수할까. 그 제도적 배경과 함께, Apple·Alphabet·Amazon 사례로 회계기준 차이가 투자 판단에 미치는 영향을 살펴봅니다.</p>
      </li>
```

## 3. `index.html` 수정 (첫 화면 칼럼 목록)

`<section id="column">` 안의 `<ul class="posts">` 바로 아래, 기존 post-2 항목 위에 다음을 넣습니다.

```html
      <li>
        <a class="title" href="post-3.html">미국 기업은 왜 IFRS가 아닌 US GAAP을 쓰는가 — 빅테크 재무제표 읽기와 투자 판단</a>
        <div class="date">2026-12-01</div>
      </li>
```

## 4. `sitemap.xml` 수정

`post-2.html` 줄 바로 아래에 다음 한 줄을 넣습니다.

```xml
  <url><loc>https://accounting.or.kr/post-3.html</loc><lastmod>2026-12-01</lastmod></url>
```

## 5. 커밋 메시지 예시

```
Add column: 미국 기업은 왜 IFRS가 아닌 US GAAP을 쓰는가 (post-3)
```

게시 후 1~2분 뒤 https://accounting.or.kr/post-3.html 과 https://accounting.or.kr/column.html 에서 확인합니다.

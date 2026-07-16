# 반응형 상품 카드 갤러리

교재 27~30쪽 "종합실습① 반응형 상품 카드 갤러리" (Day 2 · CSS 심화) 구현 결과 정리 문서.

## 파일 구조

```
product-gallery/
├── index.html   # 상단바 · 히어로 · 상품 그리드(카드 6개) · 푸터
├── css/style.css
└── js/app.js    # 다크모드 토글 클릭 핸들러 (6줄)
```

## 요구사항 체크리스트

**필수**
- [x] `:root`에 색상 변수 8개 정의(`--bg --surface --text --text-muted --primary --border --shadow --shadow-hover`) 후 전 구간 `var()` 사용, `body.dark`에서 값만 교체
- [x] 상품 카드 `display:grid` + `repeat(3,1fr)` 3열 배치, 카드 6개
- [x] 상단바 `justify-content:space-between` + `.nav-menu{margin-left:auto}` Flexbox 정렬

**세부**
- [x] `@media(max-width:900px)` → 2열, `@media(max-width:600px)` → 1열 + 내비 메뉴 숨김
- [x] 카드 `:hover` → `transform:translateY(-8px)` + `box-shadow` 강화, `transition` 적용
- [x] 히어로 제목/부제 `@keyframes fade-up` 등장 애니메이션(0.1s/0.35s 순차 delay), 다크모드 버튼(🌙↔☀️)으로 테마 전환
- [x] `prefers-reduced-motion: reduce` 대응 블록 추가(접근성)

## 상품 이미지

전부 Wikimedia Commons의 CC 라이선스 실사진(핫링크 가능, 저작권 문제 없음)을 사용. 실제 쇼핑몰(무신사 등) 이미지는 저작권·핫링크 차단 문제로 배제.

| 카드 | 상품명 | 원본 파일 |
|---|---|---|
| 1 | 네이비 롱슬리브 티셔츠 | `Men's_long-sleeve_T-shirt.jpg` |
| 2 | 다크 데님 팬츠 | `Blue_Blood_jeans.JPG` |
| 3 | 아란 니트 가디건 | `Aran_cardigan.jpg` |
| 4 | 내추럴 우븐 숄더백 | `Jute_Bag.JPG` |
| 5 | 화이트 레더 스니커즈 | `Nike_Air_Force_1.jpg` |
| 6 | 블랙 니트 머플러 | `Tiias_scarf_(5282068621).jpg` |

## 실행 방법

VS Code에서 `product-gallery/index.html` 우클릭 → **Open with Live Server** (포트 5501, `.vscode/settings.json` 설정) 또는 `python -m http.server`로 정적 서버를 띄워 접속.

## 테스트 결과 (헤드리스 브라우저 자동 검증, 6개 시나리오 모두 통과)

| # | 시나리오 | 결과 |
|---|---|---|
| 1 | 반응형 3→2→1열 (900px/600px 기준) | ✅ 1200px=3열, 800px=2열, 500px=1열 |
| 2 | 600px 이하에서 내비 메뉴 숨김 | ✅ |
| 3 | 다크모드 토글 클릭 → 색상 반전 + 아이콘 전환 | ✅ 배경 `#f5f6f8`→`#121212`, 🌙→☀️ |
| 4 | 카드 hover → 위로 뜨며 그림자 강화 | ✅ `translateY(-8px)` 적용 |
| 5 | 히어로 제목/부제 순차 등장 애니메이션 | ✅ |
| 6 | 상단바 Flexbox 정렬(로고 좌/내비·버튼 우) | ✅ |
| 7 | `prefers-reduced-motion` 시 애니메이션 비활성화 | ✅ |
| — | 콘솔 에러 / 이미지 로드 실패 | 없음 |

## 참고

원본 계획: `~/.claude/plans/27p-graceful-forest.md`

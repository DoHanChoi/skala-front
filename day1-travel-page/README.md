# ② 여행지 소개 페이지

시맨틱 구조의 여행지(제주도) 소개 페이지입니다. 고정 내비게이션의 바로가기(앵커), 이미지 갤러리, 영상, 팁(aside)을 배치했습니다.

## 요구사항 체크리스트

### 필수 요구사항
- [x] 전체 구조를 `header`/`nav`/`main`/`section`/`article`/`aside`/`footer` 시맨틱 요소로 구성
- [x] 내비게이션(`nav`)을 `position: fixed`로 고정하고 링크를 섹션 `id`로 연결

### 세부 요구사항
- [x] 명소 갤러리를 `figure` + `figcaption` 3개(성산일출봉·협재해수욕장·우도)로 구성
- [x] 먹거리 섹션은 본문 `article`(흑돼지 구이·고기국수) + 팁 `aside` 2단 배치

### 추가 요구사항
- [x] `video` 요소에 `controls`·`poster` 적용
- [x] 히어로 배경은 gradient 오버레이 + 이미지, 카드 hover 시 `transform: scale()` 확대

### 추가과제
- [x] 스크롤 위치에 따라 현재 보고 있는 섹션의 nav 링크를 자동으로 강조하는 스크롤 스파이 내비게이션 (`js/app.js`, `IntersectionObserver`)

## 핵심 개념

- **시맨틱 요소**: `div`와 화면상 같지만 역할을 명시 → SEO·접근성·가독성 향상, `main`은 페이지당 하나
- **미디어 요소**: `figure`+`figcaption`으로 이미지와 설명을 묶고, `img`의 `alt`·`video`의 `controls`/`poster`/`source`를 사용
- **앵커 이동**: `a href="#id"`로 섹션 점프, `html { scroll-behavior: smooth }` 한 줄로 부드럽게. 고정 내비 높이만큼 `scroll-margin-top`을 섹션에 줘서 제목이 내비에 가리지 않도록 처리
- **CSS 핵심**: gradient+이미지 배경 겹치기, `position: fixed` + `z-index`, 자손 결합자, `hover` + `scale`
- **스크롤 스파이**: `IntersectionObserver`로 각 섹션의 뷰포트 진입을 감지해 nav 링크에 `active` 클래스 토글. `scroll` 이벤트를 직접 리스닝하는 방식보다 스크롤 중 불필요한 연산이 없고, `rootMargin`으로 "현재 섹션"의 판정 기준선을 자유롭게 조정 가능

## 설계 노트 (요구사항 외 판단)

- 영상은 저작권이 명확한 실제 "제주" 영상을 찾지 못해, Wikimedia Commons의 자유이용 해안 드론 영상(Oregon Coast)으로 대체했습니다. `video controls poster` 태그 사용법을 검증하는 것이 실습 목적이므로 콘텐츠는 예시로 대체했음을 화면에 문구로 명시했습니다.

## 테스트 방법

### 기본 테스트
- **앵커 이동**: 내비의 '먹거리' 클릭 → 해당 섹션으로 부드럽게 스크롤 (내비에 가리지 않고 제목이 보임)
- **고정 내비**: 아래로 스크롤 → 상단 내비게이션이 계속 고정

### 검증 테스트
- **이미지 hover**: 명소 카드에 마우스 오버 → 카드가 떠오르고 이미지가 살짝 확대(zoom)
- **맨 위로**: 푸터의 '↑ 맨 위로' 클릭 → 최상단으로 이동
- **스크롤 스파이**: 페이지를 아래로 스크롤 → 현재 화면에 보이는 섹션에 맞춰 상단 nav 링크가 색상·굵기·밑줄로 자동 강조되고, 항상 하나의 링크만 강조됨

### 결과 확인 테스트
- **alt 확인**: 개발자도구에서 이미지 로딩 차단 → 모든 `img`에 의미 있는 `alt` 존재
- **영상 재생**: 영상 섹션 재생 버튼 → `controls`로 재생/정지 동작 (인터넷 필요, Wikimedia hotlink)

## 실행 방법

- VS Code Live Server 또는 `index.html` 더블클릭

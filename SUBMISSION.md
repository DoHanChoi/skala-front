# 자기평가

4개 과제를 진행하면서 느낀 점을 자유 양식으로 정리했습니다.

> 각 프로젝트를 브라우저에서 실행해 캡처한 화면입니다. 이미지는 GitHub 저장소의 [`submission-images/`](https://github.com/DoHanChoi/skala-front/tree/main/submission-images)에서 불러오므로, 보려면 인터넷 연결이 필요합니다.

## ① 회원가입 & 결과 페이지 (`day1-signup-form/`)

이름·아이디·비밀번호·이메일·전화번호·생년월일·성별·관심분야·지역·자기소개·약관동의로 구성된 회원가입 폼과, 제출값을 표로 보여주는 결과 페이지를 만들었다. 아이디는 `pattern`으로 영문/숫자 4~12자만, 비밀번호는 `minlength=8`, 전화번호는 `010-0000-0000` 형식만 통과하도록 브라우저 자체 유효성 검증을 적용했다.

**스크린샷**:
- 데스크톱 폼
  ![회원가입 폼](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-1-signup-desktop.png)
- 모바일 폼
  ![회원가입 폼 모바일](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-1-signup-mobile.png)
- 유효성 검증 실패(아이디 2자·비밀번호 3자)
  ![검증 실패](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-1-signup-validation.png)
- result.html 결과 테이블(비밀번호 미노출 확인)
  ![결과 페이지](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-1-result.png)

**배운 점 / 어려웠던 점**: `required`·`pattern`·`minlength` 같은 HTML 표준 속성만으로도 자바스크립트 없이 상당한 검증이 가능하다는 걸 확인했다. 반대로 `method="get"`으로 폼을 전송하면 값이 그대로 URL 쿼리스트링에 노출된다는 점(특히 비밀번호)이 마음에 걸려서, 결과 페이지에서 비밀번호만 화면에 표시하지 않도록 처리했다 — 근본적으로는 POST + 서버 저장이 맞는 방식이라는 점을 인지하고 있다.

**개선하고 싶은 점**: 실제 서비스라면 아이디 중복 확인, 비밀번호 확인 필드, 서버 측 검증이 추가로 필요하다. 이번 실습에서는 가이드가 요구한 클라이언트 검증 범위까지만 구현했다.

## ② 여행지 소개 페이지 (`day1-travel-page/`)

제주도를 주제로, `header`/`nav`/`main`/`section`/`article`/`aside`/`footer`를 모두 사용한 시맨틱 페이지를 만들었다. 명소 3곳을 `figure`/`figcaption`으로 소개하고, 먹거리는 `article`(본문) + `aside`(여행 팁) 2단으로 배치했으며, gradient 오버레이가 걸린 히어로와 `video controls poster`를 넣었다. 여기에 스크롤 위치에 따라 nav 링크가 자동 강조되는 기능을 추가했는데, 자세한 내용은 아래 "추가과제" 참고.

**스크린샷**:
- 데스크톱 전체 페이지(히어로·갤러리·먹거리·영상)
  ![데스크톱 전체](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-desktop-full-page.png)
- 명소 갤러리 hover(확대 + 그림자)
  ![갤러리 hover](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-gallery-hover.png)
- 모바일 전체 페이지
  ![모바일](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-mobile.png)

**배운 점 / 어려웠던 점**: 고정 내비게이션(`position: fixed`) 아래로 앵커 이동을 하면 섹션 제목이 내비에 가려지는 문제가 있었는데, `scroll-margin-top`을 섹션에 주는 것으로 해결했다 — `scroll-behavior: smooth` 한 줄만으로는 부족했던 부분이라 기억해둘 만하다. 실제 제주 여행 영상을 저작권 문제없이 구하기 어려워, 용도가 명확한 자유이용 영상(해안 드론 영상)으로 대체하고 화면에 대체 사실을 문구로 밝혔다.

**개선하고 싶은 점**: 이미지·영상을 전부 외부 링크(Wikimedia Commons)에 의존하고 있어 오프라인이거나 원본이 삭제되면 깨질 수 있다. 제출용 실습이라 우선 이렇게 두었지만, 실제 서비스라면 직접 호스팅하는 것이 맞다.

## ③ 반응형 상품 카드 갤러리 (`day2-product-gallery/`)

CSS 변수(`:root`) 8개로 색 테마를 정의하고 `body.dark` 오버라이드로 다크모드를 구현했다. CSS Grid로 3열 상품 카드 그리드를 만들고 900px/600px 기준으로 2열→1열로 반응형 전환되도록 했다. 카드 hover 시 `translateY` + 그림자, 히어로 문구는 `@keyframes`로 순차 등장하게 했다.

**스크린샷**:
- 데스크톱 3열 라이트 모드
  ![라이트 모드](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day2-1-desktop-light.png)
- 데스크톱 3열 다크 모드
  ![다크 모드](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day2-1-desktop-dark.png)
- 모바일 1열
  ![모바일](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day2-1-mobile-light.png)

**배운 점 / 어려웠던 점**: CSS 변수를 쓰면 다크모드 전환이 클래스 하나(`body.dark`) 토글만으로 끝난다는 걸 직접 체감했다. `prefers-reduced-motion` 미디어쿼리로 모션 최소화 접근성까지 챙긴 점이 만족스럽다.

**개선하고 싶은 점**: 상품 데이터가 HTML에 하드코딩되어 있어, 상품이 늘어나면 배열/JSON 기반 렌더링으로 바꾸는 게 낫다.

## ④ 인터랙티브 할 일 관리 앱 (`day2-todo-app/`)

할 일을 추가·완료·삭제·필터링(전체/진행중/완료)할 수 있는 앱을 만들었다. `storage.js`(데이터)와 `app.js`(화면)로 모듈을 분리했고, `localStorage`로 새로고침 후에도 데이터가 유지되도록 했다. "오늘의 한마디"는 `data/quotes.json`을 `fetch`로 비동기 로드하며, 실패 시 기본 문구로 대체(`try/catch`)한다.

**스크린샷**:
- 할 일 추가 + 완료 토글(취소선) + 하단 요약
  ![할 일 목록](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day2-2-all.png)
- 다크 모드
  ![다크 모드](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day2-2-dark.png)

**배운 점 / 어려웠던 점**: 이벤트 위임(부모 `<ul>`에 리스너 1회)을 쓰니 항목을 추가/삭제해도 별도로 리스너를 다시 붙일 필요가 없다는 걸 확인했다. ES 모듈은 `file://`에서 CORS 오류가 나서 반드시 서버로 열어야 한다는 점을 README에 명시해두었다.

**개선하고 싶은 점**: "오늘의 한마디"를 외부 공개 API 대신 로컬 JSON으로 대체했는데, 실제 API 연동(에러 처리 포함)까지 해보면 더 좋은 학습이 될 것 같다.

## 추가과제

**스크롤 스파이 내비게이션** (`day1-travel-page/js/app.js`)

여행지 소개 페이지의 필수 요구사항은 "내비 클릭 시 해당 섹션으로 이동"까지였는데, 여기에 더해 스크롤 위치에 따라 지금 보고 있는 섹션의 메뉴가 자동으로 강조되도록 만들었다. `IntersectionObserver`로 각 섹션(홈·명소·먹거리·영상)의 뷰포트 진입을 감지해 해당 nav 링크에 `active` 클래스를 토글하는 방식이다. 고정 내비게이션 높이를 고려해 `rootMargin`을 화면 상단 40%~하단 55% 구간으로 좁혀서, 섹션이 "화면 중앙 부근에 있을 때"를 현재 섹션으로 판정하도록 했다. `scroll` 이벤트를 직접 리스닝하지 않기 때문에 스크롤 중 불필요한 연산이 없다는 것도 이 방식의 장점이다.

- 명소 섹션을 보는 중 → nav의 "명소"가 강조
  ![스크롤 스파이 - 명소](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-scrollspy-gallery.png)
- 먹거리 섹션을 보는 중 → nav의 "먹거리"가 강조
  ![스크롤 스파이 - 먹거리](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-scrollspy-food.png)
- 영상 섹션을 보는 중 → nav의 "영상"이 강조
  ![스크롤 스파이 - 영상](https://raw.githubusercontent.com/DoHanChoi/skala-front/main/submission-images/day1-2-scrollspy-video.png)

### 요구사항 외 추가로 고민한 부분

- **회원가입 & 결과 페이지**: `method="get"`이라 값이 URL 쿼리스트링에 그대로 남는다는 점을 인지해, 비밀번호만큼은 결과 화면 표에 표시하지 않도록 처리했다.
- **여행지 소개 페이지**: 이미지는 실제 존재하는 파일인지 `curl`로 응답 코드를 확인한 뒤 사용했고, 고정 내비(`position: fixed`) 때문에 앵커로 삼기 애매한 "맨 위로" 이동은 `body` 최상단에 빈 `<a id="top">`를 두어 해결했다.
- **인터랙티브 할 일 관리 앱**: 다른 프로젝트(`day2-product-gallery`)와 색상 팔레트를 공유하지 않고, 할 일 앱만의 독립적인 CSS 변수(틸 계열 `--primary`)를 새로 정의해 프로젝트마다 다른 톤을 갖도록 했다.

## 소스 코드

각 과제의 소스 코드는 GitHub에서 확인할 수 있습니다.

| 과제 | 소스 코드 | 실행 방법 |
|---|---|---|
| 회원가입 & 결과 페이지 | [day1-signup-form](https://github.com/DoHanChoi/skala-front/tree/main/day1-signup-form) | VS Code Live Server 또는 `index.html` 더블클릭 |
| 여행지 소개 페이지 | [day1-travel-page](https://github.com/DoHanChoi/skala-front/tree/main/day1-travel-page) | VS Code Live Server 또는 `index.html` 더블클릭 |
| 반응형 상품 카드 갤러리 | [day2-product-gallery](https://github.com/DoHanChoi/skala-front/tree/main/day2-product-gallery) | Live Server 또는 `python -m http.server` |
| 인터랙티브 할 일 관리 앱 | [day2-todo-app](https://github.com/DoHanChoi/skala-front/tree/main/day2-todo-app) | Live Server 또는 `python -m http.server 5500` (ES 모듈 사용, 더블클릭 실행 불가) |

## GitHub 저장소

- https://github.com/DoHanChoi/skala-front

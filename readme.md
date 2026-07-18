# HTML·CSS·JS 실습 종합 과제

Day 1~2 수업에서 진행한 HTML/CSS/JS 실습 4개를 모은 저장소입니다. 프로젝트마다 폴더가 분리되어 있고, 빌드 도구 없이 HTML/CSS/JS 파일만으로 동작합니다.

## 프로젝트 목록

| Day | 프로젝트 | 핵심 개념 | 폴더 |
|---|---|---|---|
| Day 1 | ① 회원가입 & 결과 페이지 | Form/Input 유형, `required`/`pattern`/`minlength` 유효성 검증, `fieldset`, 고정 헤더, GET 쿼리스트링 → 결과 테이블 렌더링 | [`day1-signup-form/`](day1-signup-form/) |
| Day 1 | ② 여행지 소개 페이지 | 시맨틱 HTML(`header`/`nav`/`main`/`section`/`article`/`aside`/`footer`), `figure`/`figcaption`, `video`, 고정 내비 + 앵커 스크롤, gradient 히어로, 스크롤 스파이(`IntersectionObserver`) | [`day1-travel-page/`](day1-travel-page/) |
| Day 2 | ③ 반응형 상품 카드 갤러리 | CSS 변수(`:root`)·다크모드, CSS Grid + Flexbox, Media Query 반응형, `@keyframes` 등장 애니메이션 | [`day2-product-gallery/`](day2-product-gallery/) |
| Day 2 | ④ 인터랙티브 할 일 관리 앱 | 배열/객체 상태 관리, DOM·이벤트 위임, ES 모듈 분리, `localStorage`, `async`/`await` + `fetch` | [`day2-todo-app/`](day2-todo-app/) |

## 둘러보는 법

- **각 프로젝트 폴더의 `README.md`** — 요구사항 체크리스트, 핵심 개념, 테스트 방법, 실행 방법이 프로젝트별로 정리되어 있습니다.
- **[`SUBMISSION.md`](SUBMISSION.md)** — 4개 과제를 직접 실행해 캡처한 화면, 배운 점·개선하고 싶은 점, 소스 코드 링크, 추가과제 내용을 담은 자기평가 문서입니다. 결과물을 빠르게 훑어보려면 여기부터 보시면 됩니다.

## 기술 스택

- HTML5, CSS3, Vanilla JavaScript (ES6+)
- 빌드 도구/프레임워크 없음 — 폴더별로 독립된 정적 사이트

## 실행 방법

1. **Live Server (권장)**: VS Code에서 폴더를 열고 각 프로젝트의 `index.html`을 우클릭 → `Open with Live Server`
2. **터미널 서버**: 프로젝트 폴더에서 `python -m http.server 5500` 실행 후 `http://localhost:5500` 접속
3. **더블클릭**: `day1-signup-form`, `day1-travel-page`는 모듈을 쓰지 않아 더블클릭으로도 실행 가능하지만, `day2-todo-app`은 ES 모듈(`type="module"`)을 사용하므로 반드시 Live Server나 터미널 서버로 실행해야 합니다.

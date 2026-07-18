# HTML·CSS·JS 실습 종합 과제

SK㈜ AX 「HTML·CSS·JavaScript 실습 가이드」의 Day 1~2 종합실습 4개 과제를 정리한 저장소입니다. HTML로 뼈대를 만들고 CSS로 꾸미고 JavaScript로 동작을 붙이는 순서로, 각 과제는 빌드 도구 없이 순수 HTML/CSS/JS로만 구현했습니다.

## 프로젝트 목록

| Day | 프로젝트 | 핵심 개념 | 폴더 |
|---|---|---|---|
| Day 1 | ① 회원가입 & 결과 페이지 | Form/Input 유형, `required`/`pattern`/`minlength` 유효성 검증, `fieldset`, 고정 헤더, GET 쿼리스트링 → 결과 테이블 렌더링 | [`day1-signup-form/`](day1-signup-form/) |
| Day 1 | ② 여행지 소개 페이지 | 시맨틱 HTML(`header`/`nav`/`main`/`section`/`article`/`aside`/`footer`), `figure`/`figcaption`, `video`, 고정 내비 + 앵커 스크롤, gradient 히어로 | [`day1-travel-page/`](day1-travel-page/) |
| Day 2 | ③ 반응형 상품 카드 갤러리 | CSS 변수(`:root`)·다크모드, CSS Grid + Flexbox, Media Query 반응형, `@keyframes` 등장 애니메이션 | [`day2-product-gallery/`](day2-product-gallery/) |
| Day 2 | ④ 인터랙티브 할 일 관리 앱 | 배열/객체 상태 관리, DOM·이벤트 위임, ES 모듈 분리, `localStorage`, `async`/`await` + `fetch` | [`day2-todo-app/`](day2-todo-app/) |

각 폴더의 `README.md`에 과제별 요구사항 체크리스트와 테스트 방법이 정리되어 있습니다.

## 기술 스택

- HTML5, CSS3, Vanilla JavaScript (ES6+)
- 빌드 도구/프레임워크 없음 — 폴더별로 독립된 정적 사이트

## 실행 방법

1. **Live Server (권장)**: VS Code에서 폴더를 열고 각 프로젝트의 `index.html`을 우클릭 → `Open with Live Server`
2. **터미널 서버**: 프로젝트 폴더에서 `python -m http.server 5500` 실행 후 `http://localhost:5500` 접속
3. **더블클릭**: `day1-signup-form`, `day1-travel-page`는 모듈을 쓰지 않아 더블클릭으로도 실행 가능하지만, `day2-todo-app`은 ES 모듈(`type="module"`)을 사용하므로 반드시 Live Server나 터미널 서버로 실행해야 합니다.

## 제출 체크리스트

과제 공지 기준 필수 제출물입니다.

- [x] 각 과제 실행 결과 캡처화면 (4개 프로젝트) → [`submission-images/`](submission-images/), [`SUBMISSION.md`](SUBMISSION.md)에 삽입
- [x] 소스코드 (본 저장소)
- [x] 본인이 직접 정리한 결과물에 대한 평가 → [`SUBMISSION.md`](SUBMISSION.md)
- [ ] 본인 GitHub 주소를 텍스트파일로 구글드라이브에 업로드
- [ ] (옵션) 추가과제 진행 여부 명시 → `SUBMISSION.md`에 기재

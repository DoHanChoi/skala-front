# 인터랙티브 할 일 관리 앱 — 구현 계획 & 요구사항

> 출처: 「HTML·CSS·JavaScript 실습 가이드」(SK㈜ AX) p.31~34, Day 2 종합실습② (난이도: 중상)

## 1. 개요

할 일을 추가·완료·삭제·필터링하는 앱을 만든다. 데이터는 `{id, text, done}` 객체 배열로 관리하고
`localStorage`에 저장한다. 로직은 `storage.js`(데이터) / `app.js`(화면)로 모듈 분리하며, "오늘의 한마디"를
비동기(`fetch`)로 불러온다.

### 학습 목표

**기본**
- 변수·데이터타입·연산자·조건문·반복문을 실제 로직에 적용
- 배열과 객체로 상태 설계 및 `push`·`filter` 등 배열 메서드 활용
- DOM 생성/수정과 이벤트 핸들링(이벤트 위임, Enter 키) 구현

**심화**
- `async`/`await` + `fetch`로 비동기 데이터 로드, `try`/`catch`로 예외 처리
- `import`/`export`로 모듈 분리, `localStorage`로 데이터 영속화

## 2. 파일 구조 (구현 예정)

```
todo-app/
├── CLAUDE.md
├── index.html          # <script type="module" src="js/app.js"> 로 진입
├── css/
│   └── style.css        # product-gallery와 동일한 CSS 변수 + 다크모드 패턴 재사용
├── js/
│   ├── storage.js        # 데이터 모듈: state 배열, add/toggle/remove/save/load export
│   └── app.js             # 화면 모듈: DOM 렌더링, 이벤트 바인딩, entry point
└── data/
    └── quotes.json         # "오늘의 한마디" 로컬 데이터 (fetch 대상)
```

> ES 모듈(`type="module"`, `import`/`export`)은 `file://`에서 CORS 오류가 나므로 **반드시 서버로 실행**해야 한다.
> Live Server(포트 5501, 기존 `.vscode/settings.json` 설정과 동일) 또는 `python -m http.server`를 사용한다.
> 파일 더블클릭 실행은 모듈 오류가 발생하므로 지양한다.

## 3. 데이터 모델 & 상태 흐름

- 할 일 1건: `{ id, text, done }`
- 전체 상태: 배열로 관리 → **"상태 변경(push/filter/map) → render()"** 단방향 흐름을 따른다.
- `storage.js`가 상태 배열과 `add/toggle/remove/save/load` 함수를 export하고, `app.js`는 이를 import해
  DOM 렌더링과 이벤트만 담당한다 (데이터 로직과 화면 로직을 분리).

## 4. 요구사항 체크리스트

### 필수
- [x] 추가 버튼 또는 Enter 키로 할 일 추가 (빈 값 방지)
- [x] 체크박스로 완료 토글(취소선 표시), ✕ 버튼으로 삭제

### 세부
- [x] 전체 / 진행중 / 완료 필터 + 하단 요약(전체 개수 · 완료 개수)
- [x] 이벤트 위임(부모 `<ul>`에 리스너 1회)으로 동적으로 추가되는 항목까지 처리

### 추가
- [x] `storage.js`(데이터) / `app.js`(화면)로 모듈 분리, `type="module"` 사용
- [x] `localStorage`로 저장·복원 (새로고침해도 목록 유지)
- [x] "오늘의 한마디"는 `fetch`로 비동기 로드, 실패 시 기본 문구로 폴백

## 5. 구현 설계 메모

- **오늘의 한마디 데이터 소스**: 교재에 특정 API가 지정되어 있지 않다. 외부 공개 API는 CORS·가용성이
  불안정할 수 있으므로, `data/quotes.json`에 문구 배열을 두고 `fetch('data/quotes.json')`으로 불러와 그중
  하나를 무작위로 표시하는 방식을 사용한다. 이렇게 해도 `async/await` + `try/catch` + 폴백 문구라는 학습
  목표는 동일하게 달성되며, "인터넷(네트워크) 차단 시 기본 문구" 테스트는 fetch 실패(파일 접근 차단/404)
  시 `catch`에서 기본 문구를 쓰는 것으로 동일하게 검증할 수 있다.
- **이벤트 위임**: 목록 `<ul>` 한 곳에만 `click` 리스너를 등록하고, `event.target.closest()`로 체크박스와
  삭제(✕) 버튼 클릭을 구분해 처리한다.
- **필터 상태**: `all | active | completed` 값을 변수(또는 storage 상태)로 관리하고, 필터 버튼 클릭 시 값만
  바꾼 뒤 `render()`를 재호출한다.
- **렌더링**: `createElement` + `dataset.id`로 각 `<li>`에 항목 id를 심어, 이벤트 위임 시 클릭된 항목을
  식별한다.
- **스타일**: `product-gallery`는 상품 카드 갤러리용 팔레트라 할 일 앱과 톤이 맞지 않으므로, 이번 실습은
  독립적인 디자인 시스템을 새로 정의한다(변수 이름·구조 패턴만 CSS 커스텀 프로퍼티 + `body.dark` 오버라이드
  방식을 따르되, 색상은 완전히 별도로 고른다). 잘 만들어진 TodoMVC류 앱(예:
  [modern-todomvc-vanillajs](https://github.com/1Marc/modern-todomvc-vanillajs))의 화면 구성을 참고하되, "완료"를
  연상시키는 그린/틸 계열 포인트 컬러로 이 앱만의 톤을 잡는다.

  ```css
  :root {
  	--bg: #eef2f3;
  	--surface: #ffffff;
  	--text: #1e2a26;
  	--text-muted: #8a978f;
  	--primary: #0d9488;      /* 틸: 추가/포커스/필터 강조 */
  	--primary-hover: #0f766e;
  	--success: #22c55e;      /* 완료 체크 */
  	--danger: #ef4444;       /* 삭제(✕) hover */
  	--border: #e2e8e6;
  	--shadow: 0 2px 8px rgba(15, 42, 36, 0.08);
  	--shadow-hover: 0 12px 24px rgba(15, 42, 36, 0.14);
  	--radius: 12px;
  }

  body.dark {
  	--bg: #101614;
  	--surface: #1a2320;
  	--text: #eef2f3;
  	--text-muted: #7d8c85;
  	--primary: #2dd4bf;
  	--primary-hover: #5eead4;
  	--success: #4ade80;
  	--danger: #f87171;
  	--border: #2a3532;
  	--shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  	--shadow-hover: 0 12px 24px rgba(0, 0, 0, 0.6);
  }
  ```

  - 폰트는 시스템 폰트 스택(`-apple-system, "Pretendard", "Segoe UI", sans-serif`)을 사용해 별도 로딩 없이
    깔끔한 기본 타이포를 얻는다.
  - 중앙 정렬된 카드형 컨테이너(`max-width` 제한 + `--surface` 배경 + `--shadow` + `--radius`)로 앱 전체를
    감싸 배경(`--bg`)과 분리되어 보이게 한다.
  - 입력창은 크고 여백이 넉넉한 한 줄 필드로, 포커스 시 `--primary` 테두리/box-shadow로 강조한다.
  - 목록 항목은 `hover` 시에만 삭제(✕) 버튼이 `--danger` 색으로 나타나도록 해 평소엔 목록이 정돈되어 보이게
    한다.
  - 체크박스는 `--success` 색 체크로, 완료된 항목은 취소선 + `--text-muted` 색으로 흐리게 표시해 완료/미완료가
    한눈에 구분되게 한다.
  - 필터 탭(전체/진행중/완료)은 현재 선택된 항목만 `--primary` 배경(알약형 버튼) 또는 밑줄로 강조한다.
  - 하단 요약 영역(남은 개수 · 완료 개수)은 옅은 상단 경계선(`--border`)으로 목록과 구분한다.
  - 할 일이 하나도 없을 때는 빈 목록 대신 "할 일을 추가해보세요" 같은 안내 문구(empty state)를 보여준다
    (교재에는 없는 내용이지만 완성도를 위해 추가).

## 6. 테스트 계획 (구현 후 실행)

| 구분 | 시나리오 | 기대 결과 |
|---|---|---|
| 기본 | Live Server로 열기 | 모듈 오류 없이 정상 로드 (더블클릭 시 오류 재현도 확인) |
| 기본 | 입력 후 Enter | 목록에 추가되고 입력창이 비워짐 |
| 기본 | 빈 값으로 추가 시도 | 추가되지 않음 |
| 검증 | 체크박스 클릭 | 취소선 표시, 하단 완료 개수 +1 |
| 검증 | '완료' 필터 클릭 | 완료 항목만 표시 |
| 검증 | '진행중' 필터 클릭 | 미완료 항목만 표시 |
| 결과 | ✕ 클릭 → 새로고침 | 삭제가 반영되고 localStorage로 상태 유지 |
| 결과 | quotes.json 접근 차단 후 새로고침 | 기본 문구로 대체 표시 |

## 7. 실행 방법

- VS Code Live Server (포트 5501) — 권장
- 대안: `todo-app/` 폴더에서 `python -m http.server 5500` 실행 후 `http://localhost:5500` 접속

---

**진행 상태**: `index.html`/`css/style.css`/`js/storage.js`/`js/app.js`/`data/quotes.json` 구현 완료.
Playwright로 golden path(추가/완료 토글/필터 3종/삭제/새로고침 후 유지/한마디 로드/다크모드)를 검증했으며
콘솔 오류 없음을 확인했다.

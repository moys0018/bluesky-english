# Bluesky 영어 플래시카드 모음집

오프라인 영어 모임(60인치 16:9 TV)과 카카오톡 공유 복습(스마트폰 세로 화면)을 위해 만든 순수 HTML/CSS/JS 플래시카드 웹 모음집입니다.  
별도의 서버나 빌드 도구 없이 **GitHub Pages**에 올려 무료로 운영하며, 매주 새로운 덱(`#1`, `#2`, `#3`...)을 한 주소에 계속 쌓아갈 수 있습니다.

---

## 폴더 구조

```text
Bluesky_English/
├── index.html      # 메인 모음집 페이지 (덱 목록, 정렬/필터, 전체 문장 검색)
├── deck.html       # 플래시카드 학습 페이지 (?id=deck01 형식으로 바로 접속)
├── style.css       # 공통 반응형 스타일시트 (다크 고대비 / TV·모바일 대응)
├── data/
│   └── decks.js    # 모든 주차의 덱 정보와 문장 데이터 (매주 이 파일만 수정)
└── README.md       # 초보자용 배포 및 매주 업데이트 가이드
```

---

## 로컬(내 PC)에서 미리 확인하기

별도 설치 없이 탐색기에서 **`index.html` 파일을 더블클릭**하면 크롬/엣지 브라우저에서 바로 열립니다.  
(각 덱 클릭, 전체 검색, 음성 읽기, 키보드 단축키 모두 로컬에서 바로 동작합니다.)

---

## 1. GitHub Pages로 처음 배포하는 방법

### 1단계: GitHub 저장소(Repository) 만들기
1. [GitHub](https://github.com)에 로그인합니다.
2. 오른쪽 위 `+` 버튼 → **New repository**를 클릭합니다.
3. **Repository name**에 원하는 이름(예: `bluesky-english`)을 입력합니다.
4. 공개 범위를 **Public**으로 선택합니다. (무료 GitHub Pages 필수)
5. **Create repository** 버튼을 누릅니다.

### 2단계: 프로젝트 파일 올리기
**방법 A — 웹 브라우저에서 드래그 앤 드롭 (가장 쉬움)**
1. 새로 만든 저장소 화면에서 **uploading an existing file** 링크를 클릭합니다.
2. `index.html`, `deck.html`, `style.css`, `README.md`, 그리고 `data` 폴더 전체를 한꺼번에 끌어다 놓습니다.
3. 아래 **Commit changes** 버튼을 클릭합니다.

**방법 B — 터미널(Git)으로 올리기**
```powershell
git init
git add .
git commit -m "Bluesky 영어 플래시카드 모음집 초기 배포"
git branch -M main
git remote add origin https://github.com/내아이디/bluesky-english.git
git push -u origin main
```

### 3단계: GitHub Pages 켜기
1. 저장소 상단 탭에서 **Settings** → 왼쪽 메뉴 **Pages**를 클릭합니다.
2. **Build and deployment** 아래 **Source**가 `Deploy from a branch`인지 확인합니다.
3. **Branch**를 `main`, 폴더를 `/ (root)`로 선택한 뒤 **Save**를 누릅니다.
4. 약 1~2분 뒤 새로고침하면 상단에 배포된 고정 주소가 표시됩니다.
   - 메인 모음집 주소: `https://내아이디.github.io/bluesky-english/`
   - 특정 덱 바로가기: `https://내아이디.github.io/bluesky-english/deck.html?id=deck01`

> 💡 **카톡 공유 팁**: 메인 화면의 각 덱 카드에 있는 **`🔗 링크 복사`** 버튼을 누르면 해당 덱의 바로가기 주소가 자동으로 복사됩니다.

---

## 2. 매주 새 덱(#3, #4...) 추가하고 GitHub에 업데이트하기

매주 새 문장을 추가할 때는 **`data/decks.js` 파일 하나만 수정**하면 됩니다.

### 1단계: `data/decks.js` 파일에 새 덱 추가
1. `data/decks.js`를 메모장 또는 VS Code로 엽니다.
2. 마지막 덱(`deck02`)의 닫는 중괄호 `}` 바로 뒤에 **쉼표(`,`)**를 붙이고 아래처럼 새 덱을 붙여넣습니다.

```javascript
  ,
  {
    id: "deck03",          // 중복되지 않는 고유 아이디 (deck03, deck04...)
    number: 3,             // 주차 번호 (#3으로 표시됨)
    title: "쇼핑 & 길 묻기", // 덱 제목
    topic: "여행·일상",      // 주제 태그 (새 주제를 적으면 필터 버튼이 자동 생성됨)
    date: "2026-04-15",    // 학습일
    cards: [
      {
        ko: "이거 다른 색상도 있나요?",
        en: "Do you have this in another color?"
      },
      {
        ko: "입어 봐도 될까요?",
        en: "Can I try this on?"
      }
    ]
  }
```

> ⚠️ **주의할 점**
> - 이전 덱의 `}` 뒤에 **쉼표(`,`)**를 빼먹지 마세요.
> - `id` 값(`deck03`, `deck04`...)은 겹치지 않게 영문+숫자로 적어주세요.
> - 문장 안에 큰따옴표(`"`)가 필요하면 `\"`로 적거나 작은따옴표(`'`)를 사용하세요.

### 2단계: GitHub에 반영하기 (커밋 · 푸시)

**방법 A — GitHub 웹에서 바로 수정하기 (가장 간편)**
1. GitHub 저장소에서 `data/decks.js` 파일을 클릭합니다.
2. 오른쪽 위 연필 아이콘(Edit this file)을 눌러 새 덱을 추가합니다.
3. 오른쪽 위 **Commit changes...** 버튼을 눌러 저장합니다.
4. 약 1분 뒤 기존 사이트 주소에 `#3` 덱이 자동으로 반영됩니다.

**방법 B — 내 PC에서 수정 후 Git 명령어로 올리기**
```powershell
git add data/decks.js
git commit -m "Add #3 쇼핑 & 길 묻기 덱"
git push
```

---

## 주요 기능 요약

- **메인 모음집 (`index.html`)**
  - 정렬: `배운 순서대로 (#1→최신)` / `최신순 (최신→#1)`
  - 주제별 필터: `data/decks.js`의 `topic` 값을 읽어 자동으로 필터 버튼 생성
  - 전체 덱 통합 검색: 한글·영어 단어 입력 시 모든 과거 덱에서 문장을 찾아주고, 클릭하면 해당 덱의 그 카드로 바로 이동
  - `🔗 링크 복사` 버튼으로 카카오톡 공유용 주소 원클릭 복사
- **플래시카드 학습 (`deck.html`)**
  - TV 16:9 가로 화면: 스크롤 없는 한 화면 구성, 큰 글씨, 얇은 한 줄 하단 컨트롤 바
  - 스마트폰 세로 화면: `100dvh` 기반, 손가락으로 누르기 편한 다중 행 버튼 + 좌우 스와이프 지원
  - `한 → 영` / `영 → 한` 방향 전환, 카드 섞기(셔플)
  - Web Speech API 음성 읽기 (`ko-KR`, `en-US`, `1.0배속` / `0.8배속`)
  - `알고 있음` / `다시 보기` 체크 및 `다시 보기만` 필터, 진행률 바, 초기화 (기기별 자동 저장)
  - 키보드 단축키: `Space`(뒤집기), `←`(이전), `→`(다음)

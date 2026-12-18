/**
 * Bluesky 영어 플래시카드 모음집 - 통합 데이터 파일
 *
 * [매주 새 덱 추가하는 방법]
 * 아래 BLUESKY_DECKS 배열의 맨 끝(] 바로 위)에 새 덱 객체를 복사해서 붙여넣기만 하면 됩니다.
 * - id: URL 주소에 쓰이는 고유 영문/숫자 아이디 (예: "deck03", "deck04") - 중복 금지!
 * - number: 주차/순서 번호 (예: 3, 4)
 * - title: 덱 제목
 * - topic: 주제 태그 (메인 화면의 주제별 필터에 자동 반영됩니다)
 * - date: 학습일 (YYYY-MM-DD 형식 권장)
 * - cards: { ko: "한국어 문장", en: "영어 문장" } 배열
 */

window.BLUESKY_DECKS = [
  {
    id: "deck01",
    number: 1,
    title: "매일 여행·일상",
    topic: "여행·일상",
    date: "2026-04-01",
    cards: [
      {
        ko: "여기서 가장 가까운 지하철역이 어디인가요?",
        en: "Where is the nearest subway station from here?"
      },
      {
        ko: "체크인 시간보다 조금 일찍 짐을 맡길 수 있을까요?",
        en: "Could I leave my luggage here a bit before check-in?"
      },
      {
        ko: "오늘은 날씨가 생각보다 훨씬 선선하네요.",
        en: "The weather is much cooler today than I expected."
      },
      {
        ko: "실례지만 사진 한 장만 찍어 주실 수 있나요?",
        en: "Excuse me, could you take a picture for us?"
      },
      {
        ko: "조금 천천히 말씀해 주시겠어요? 영어가 아직 서툴러서요.",
        en: "Could you speak a little slower? I'm still learning English."
      }
    ]
  },
  {
    id: "deck02",
    number: 2,
    title: "카페·식당 & 스몰토크",
    topic: "카페·식당",
    date: "2026-04-08",
    cards: [
      {
        ko: "아이스 아메리카노 한 잔 테이크아웃으로 주세요.",
        en: "Can I get an iced Americano to go, please?"
      },
      {
        ko: "이 가게에서 가장 인기 있는 메뉴가 뭔가요?",
        en: "What's the most popular dish on the menu here?"
      },
      {
        ko: "각자 계산해도 될까요, 아니면 한 번에 결제해야 하나요?",
        en: "Can we pay separately, or should we pay together?"
      },
      {
        ko: "이번 주말에 특별한 계획 있으세요?",
        en: "Do you have any special plans for this weekend?"
      },
      {
        ko: "요즘 어떻게 지내세요? 오랜만이에요!",
        en: "How have you been lately? Long time no see!"
      }
    ]
  }

  /* =========================================================
   * [새 덱 추가 템플릿] 아래 주석을 복사해서 위 덱 뒤에 쉼표(,)를 붙이고 추가하세요.
   *
  ,{
    id: "deck03",
    number: 3,
    title: "쇼핑 & 길 묻기",
    topic: "여행·일상",
    date: "2026-04-15",
    cards: [
      {
        ko: "한국어 문장 1",
        en: "English sentence 1"
      },
      {
        ko: "한국어 문장 2",
        en: "English sentence 2"
      }
    ]
  }
   * ========================================================= */
];

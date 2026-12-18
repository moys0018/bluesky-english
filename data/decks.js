/**
 * Bluesky 영어 플래시카드 모음집 - 통합 데이터 파일
 * 출처 채널: 유튜브 "패턴영어 하루에 한개씩"
 *
 * [카드 데이터 구조]
 * - ko: 한국어 문장
 * - situation: 한국어 면에 표시되는 상황 힌트 (영작할 때 뉘앙스 파악용)
 * - en: 영어 문장
 * - pattern: 사용된 핵심 패턴
 * - patternNote: 영어 면에 표시되는 패턴 간략 설명
 * - idioms: 문장에 쓰인 숙어/관용 표현 배열 [{ expr: "숙어", meaning: "뜻" }] (선택)
 */

window.BLUESKY_DECKS = [
  {
    id: "deck001",
    number: 1,
    title: "패턴영어 모음 #001 (기분·성향·가정·조언·쿠션어)",
    topic: "패턴영어",
    date: "2026-12-18",
    cards: [
      /* 1. I feel like ~ing (6문장) */
      {
        ko: "오늘 밤은 그냥 집에서 쉬고 싶어요.",
        situation: "퇴근 후 피곤해서 외출하기 싫을 때",
        en: "I feel like just staying home tonight.",
        pattern: "I feel like ~ing",
        patternNote: "지금 ~하고 싶은 기분이다 / ~가 당긴다 (feel like 뒤에는 동사+ing)",
        idioms: [{ expr: "stay home", meaning: "집에 머물다 / 집에서 쉬다" }]
      },
      {
        ko: "오늘은 뭔가 매콤한 게 먹고 싶네요.",
        situation: "점심 메뉴를 고민하며 입맛을 말할 때",
        en: "I feel like eating something spicy today.",
        pattern: "I feel like ~ing",
        patternNote: "지금 ~하고 싶은 기분이다 / ~가 당긴다 (feel like 뒤에는 동사+ing)",
        idioms: [{ expr: "something + 형용사", meaning: "~한 무언가 (형용사가 뒤에서 꾸밈)" }]
      },
      {
        ko: "저녁 먹고 나서 산책하고 싶은 기분이에요.",
        situation: "식사 후 가볍게 바람 쐬고 싶을 때",
        en: "I feel like going for a walk after dinner.",
        pattern: "I feel like ~ing",
        patternNote: "지금 ~하고 싶은 기분이다 / ~가 당긴다 (feel like 뒤에는 동사+ing)",
        idioms: [{ expr: "go for a walk", meaning: "산책하러 가다" }]
      },
      {
        ko: "지금은 아무랑도 이야기하고 싶지 않아요.",
        situation: "기분이 가라앉아서 혼자 있고 싶을 때",
        en: "I don't feel like talking to anyone right now.",
        pattern: "I feel like ~ing",
        patternNote: "부정형 I don't feel like ~ing: 지금 ~할 기분이 아니다",
        idioms: [{ expr: "right now", meaning: "바로 지금 당장" }]
      },
      {
        ko: "오늘 밤은 요리하기 싫어요. 그냥 배달 시켜 먹을까요?",
        situation: "부엌에 들어가기 귀찮은 저녁 시간",
        en: "I don't feel like cooking tonight. Should we just order in?",
        pattern: "I feel like ~ing",
        patternNote: "부정형 I don't feel like ~ing: 지금 ~할 기분이 아니다",
        idioms: [{ expr: "order in", meaning: "집으로 음식을 배달 시켜 먹다" }]
      },
      {
        ko: "오랜만에 코미디 영화 한 편 보고 싶어요.",
        situation: "주말에 가볍게 웃으며 쉬고 싶을 때",
        en: "I feel like watching a comedy movie for a change.",
        pattern: "I feel like ~ing",
        patternNote: "지금 ~하고 싶은 기분이다 / ~가 당긴다 (feel like 뒤에는 동사+ing)",
        idioms: [{ expr: "for a change", meaning: "기분 전환으로 / 오랜만에 색다르게" }]
      },

      /* 2. I tend to ~ (6문장) */
      {
        ko: "저는 스트레스를 받으면 과식하는 편이에요.",
        situation: "자신의 평소 식습관을 솔직하게 말할 때",
        en: "I tend to overeat when I'm stressed.",
        pattern: "I tend to ~",
        patternNote: "나는 평소 ~하는 편이다 / ~한 경향이 있다 (성향·습관을 부드럽게 표현)",
        idioms: [{ expr: "be stressed", meaning: "스트레스를 받다" }]
      },
      {
        ko: "저는 사람 이름을 금방 까먹는 편이에요.",
        situation: "초면인 사람의 이름이 잘 기억 안 날 때",
        en: "I tend to forget people's names pretty quickly.",
        pattern: "I tend to ~",
        patternNote: "나는 평소 ~하는 편이다 / ~한 경향이 있다 (tend to + 동사원형)",
        idioms: [{ expr: "pretty quickly", meaning: "꽤 금방 / 생각보다 빨리 (pretty = 꽤)" }]
      },
      {
        ko: "저는 밤늦게까지 깨어 있는 편이에요.",
        situation: "올빼미형 생활 패턴을 설명할 때",
        en: "I tend to stay up late at night.",
        pattern: "I tend to ~",
        patternNote: "나는 평소 ~하는 편이다 / ~한 경향이 있다 (tend to + 동사원형)",
        idioms: [{ expr: "stay up late", meaning: "밤늦게까지 안 자고 깨어 있다" }]
      },
      {
        ko: "저는 처음 만난 사람들 앞에서는 좀 조용한 편이에요.",
        situation: "낯을 가리는 성격을 소개할 때",
        en: "I tend to be a bit quiet around new people.",
        pattern: "I tend to be ~",
        patternNote: "형용사·상태가 올 때는 tend to 뒤에 be를 붙여 '나는 ~한 편이다'",
        idioms: [{ expr: "around new people", meaning: "처음 보는 사람들 곁에서 / 앞에서" }]
      },
      {
        ko: "저는 여행 갈 때 짐을 너무 많이 싸는 편이에요.",
        situation: "캐리어가 항상 꽉 차는 습관을 말할 때",
        en: "I tend to overpack whenever I travel.",
        pattern: "I tend to ~",
        patternNote: "나는 평소 ~하는 편이다 / ~한 경향이 있다 (tend to + 동사원형)",
        idioms: [{ expr: "overpack", meaning: "짐을 필요 이상으로 많이 싸다" }]
      },
      {
        ko: "저는 커피를 마시면 잠을 잘 못 자는 편이에요.",
        situation: "오후에 카페인 음료를 사양하며 이유를 말할 때",
        en: "I tend to have trouble sleeping if I drink coffee.",
        pattern: "I tend to ~",
        patternNote: "나는 평소 ~하는 편이다 / ~한 경향이 있다 (tend to + 동사원형)",
        idioms: [{ expr: "have trouble ~ing", meaning: "~하는 데 어려움을 겪다" }]
      },

      /* 3. What if ~? (6문장) */
      {
        ko: "내일 비가 오면 어쩌죠?",
        situation: "야외 소풍이나 여행을 앞두고 날씨가 걱정될 때",
        en: "What if it rains tomorrow?",
        pattern: "What if ~?",
        patternNote: "만약 ~라면 어쩌지? / ~하면 어떨까? (걱정이나 가정을 던질 때)"
      },
      {
        ko: "우리가 비행기를 놓치면 어떡해요?",
        situation: "공항으로 가는 길이 막혀서 초조할 때",
        en: "What if we miss our flight?",
        pattern: "What if ~?",
        patternNote: "만약 ~라면 어쩌지? (What if + 주어 + 동사)",
        idioms: [{ expr: "miss one's flight", meaning: "비행기를 놓치다" }]
      },
      {
        ko: "그 사람이 내 선물을 마음에 안 들어 하면 어쩌지?",
        situation: "생일 선물을 고르고 나서 살짝 걱정될 때",
        en: "What if he doesn't like my gift?",
        pattern: "What if ~?",
        patternNote: "만약 ~하지 않으면 어쩌지? (부정 상황 가정)"
      },
      {
        ko: "대신 내일 만나면 어떨까요?",
        situation: "오늘 일정이 애매해서 대안을 제안할 때",
        en: "What if we meet tomorrow instead?",
        pattern: "What if ~?",
        patternNote: "걱정뿐 아니라 '~하면 어떨까?' 하고 부드럽게 제안할 때도 자주 씀",
        idioms: [{ expr: "instead", meaning: "그 대신에 (문장 끝에 붙여 대안 제시)" }]
      },
      {
        ko: "혹시 식당에 자리가 다 차 있으면 어쩌죠?",
        situation: "예약 없이 인기 식당에 가려는 상황",
        en: "What if the restaurant is completely full?",
        pattern: "What if ~?",
        patternNote: "만약 ~한 상태라면 어쩌지? (가정 상황 묻기)",
        idioms: [{ expr: "completely full", meaning: "완전히 만석이다 / 자리가 꽉 차다" }]
      },
      {
        ko: "그냥 한번 시도해 보면 어떨까요?",
        situation: "망설이는 상대에게 용기를 주며 제안할 때",
        en: "What if we just give it a try?",
        pattern: "What if ~?",
        patternNote: "'~해 보면 어떨까?' 하고 부드럽게 제안할 때 쓰는 표현",
        idioms: [{ expr: "give it a try", meaning: "한번 시도해 보다 / 밑져야 본전으로 해보다" }]
      },

      /* 4. I'd better ~ (6문장) */
      {
        ko: "이제 슬슬 가봐야겠어요. 시간이 벌써 늦었네요.",
        situation: "모임이 즐거웠지만 막차나 귀가 시간을 챙겨야 할 때",
        en: "I'd better get going. It's getting late.",
        pattern: "I'd better ~",
        patternNote: "~하는 편이 좋겠다 (I had better의 줄임말, 안 하면 곤란할 때 사용)",
        idioms: [
          { expr: "get going", meaning: "슬슬 출발하다 / 자리를 뜨다" },
          { expr: "It's getting late", meaning: "시간이 늦어지고 있다" }
        ]
      },
      {
        ko: "우산을 챙겨 가는 게 좋겠어요. 곧 비가 올 것 같아요.",
        situation: "외출 전 먹구름 낀 하늘을 보며",
        en: "I'd better take an umbrella. It looks like rain.",
        pattern: "I'd better ~",
        patternNote: "~하는 편이 좋겠다 (I'd better + 동사원형, 뒤에 to를 쓰지 않음!)",
        idioms: [{ expr: "It looks like rain", meaning: "비가 올 것 같은 날씨다" }]
      },
      {
        ko: "까먹기 전에 지금 메모해 두는 게 좋겠어요.",
        situation: "중요한 약속이나 아이디어를 들었을 때",
        en: "I'd better write this down before I forget.",
        pattern: "I'd better ~",
        patternNote: "~하는 편이 좋겠다 (안 적으면 잊어버릴 것 같은 상황)",
        idioms: [{ expr: "write ~ down", meaning: "~을 적어 두다 / 메모하다" }]
      },
      {
        ko: "내일 일찍 일어나야 해서 오늘은 일찍 자는 게 좋겠어요.",
        situation: "다음 날 중요한 일정이 있어서 밤에 마무리할 때",
        en: "I'd better go to bed early tonight.",
        pattern: "I'd better ~",
        patternNote: "~하는 편이 좋겠다 (실질적인 필요·당위성을 담을 때)",
        idioms: [{ expr: "go to bed", meaning: "잠자리에 들다 / 자러 가다" }]
      },
      {
        ko: "다시 한번 확인해 보는 게 좋겠어요.",
        situation: "문단속이나 예약 시간을 확실히 체크하려 할 때",
        en: "I'd better double-check just to be sure.",
        pattern: "I'd better ~",
        patternNote: "~하는 편이 좋겠다 (I'd better + 동사원형)",
        idioms: [
          { expr: "double-check", meaning: "재확인하다 / 두 번 확인하다" },
          { expr: "just to be sure", meaning: "확실히 해 두려고 / 혹시 몰라서" }
        ]
      },
      {
        ko: "오늘은 커피를 더 안 마시는 편이 좋겠어요.",
        situation: "이미 두 잔째 마셔서 속이 쓰리거나 잠이 걱정될 때",
        en: "I'd better not drink any more coffee today.",
        pattern: "I'd better not ~",
        patternNote: "부정형 I'd better not + 동사원형: ~하지 않는 편이 좋겠다",
        idioms: [{ expr: "not ~ any more", meaning: "더 이상 ~하지 않다" }]
      },

      /* 5. I'm afraid (that) ~ (6문장) */
      {
        ko: "죄송하지만 오늘 모임에는 참석하기 어려울 것 같아요.",
        situation: "급한 일이 생겨 정중히 불참을 알릴 때",
        en: "I'm afraid I can't make it to the meeting today.",
        pattern: "I'm afraid (that) ~",
        patternNote: "유감스럽게도 ~이다 / 죄송하지만 ~ (정중한 거절·쿠션어 표현)",
        idioms: [{ expr: "make it to ~", meaning: "~에 참석하다 / 제시간에 도착하다" }]
      },
      {
        ko: "죄송한데, 지금 이 메뉴는 품절이에요.",
        situation: "카페나 식당에서 손님에게 품절 소식을 알릴 때",
        en: "I'm afraid we're out of this menu item right now.",
        pattern: "I'm afraid (that) ~",
        patternNote: "안 좋은 소식을 부드럽게 전하는 쿠션어 표현",
        idioms: [{ expr: "be out of ~", meaning: "~가 다 떨어지다 / 품절이다" }]
      },
      {
        ko: "유감스럽지만 그 질문에는 답을 잘 모르겠어요.",
        situation: "상대가 물어본 정보를 알지 못할 때 정중히 말하기",
        en: "I'm afraid I don't know the answer to that.",
        pattern: "I'm afraid (that) ~",
        patternNote: "무섭다는 뜻이 아니라 '미안하지만 / 아쉽게도'라는 정중한 뉘앙스",
        idioms: [{ expr: "the answer to ~", meaning: "~에 대한 답 (전치사 to 사용)" }]
      },
      {
        ko: "죄송하지만 조금 늦을 것 같아요.",
        situation: "차가 막혀서 약속 시간에 10분쯤 늦게 생겼을 때",
        en: "I'm afraid I'm going to be a little late.",
        pattern: "I'm afraid (that) ~",
        patternNote: "상대방에게 미안한 소식을 먼저 완충해 주는 실전 회화 필수 패턴",
        idioms: [{ expr: "be a little late", meaning: "조금 늦다" }]
      },
      {
        ko: "아쉽게도 이번 주말에는 이미 약속이 있어요.",
        situation: "친구의 주말 제안을 기분 상하지 않게 거절할 때",
        en: "I'm afraid I already have plans this weekend.",
        pattern: "I'm afraid (that) ~",
        patternNote: "거절할 때 I'm afraid를 앞에 붙이면 훨씬 부드럽고 예의 바른 어감",
        idioms: [{ expr: "have plans", meaning: "선약이 있다 / 계획이 있다 (복수형 plans)" }]
      },
      {
        ko: "아무래도 잘못 거신 것 같아요.",
        situation: "모르는 사람에게 잘못 걸려온 전화를 받았을 때",
        en: "I'm afraid you have the wrong number.",
        pattern: "I'm afraid (that) ~",
        patternNote: "상대의 실수를 정중하게 알려줄 때 쓰는 대표적인 원어민 표현",
        idioms: [{ expr: "have the wrong number", meaning: "전화를 잘못 걸다" }]
      }
    ]
  }
];

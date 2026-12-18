const content = {
  brand: {
    name: '달밥',
    ariaLabel: '달밥 홈으로 이동',
  },
  navigation: {
    label: '페이지 내비게이션',
    links: [
      { href: '#problems', label: '공감할 고민' },
      { href: '#how-it-works', label: '이용 방식' },
      { href: '#faq', label: '자주 묻는 질문' },
      { href: '#expectations', label: '기대되는 점' },
      { href: '#open-news', label: '오픈 소식' },
    ],
  },
  hero: {
    eyebrow: '아이와 보호자를 위한 식사 준비',
    title: '아이 식단 고민은 덜고, 직접 차리는 즐거움은 그대로',
    description:
      '아이의 월령과 기호를 반영한 식단에 필요한 식재료를 소분해 보내드려요. 이용 후기를 바탕으로 다음 식단도 조정합니다.',
    action: '오픈 알림 받기',
    note: '아이에게 맞춘 식단부터 정기배송까지, 달밥이 함께할게요.',
  },
  problems: {
    eyebrow: '매일의 식사 준비',
    title: '아이 밥 준비, 이런 점이 고민이셨나요?',
    cards: [
      {
        title: '식단 결정',
        description: '오늘은 무엇을 먹일지, 아이에게 맞는 식단을 매번 고민해요.',
        symbol: '✳',
      },
      {
        title: '장보기와 손질',
        description: '식단에 맞춰 장을 보고 재료를 손질하는 일이 부담스러워요.',
        symbol: '⌁',
      },
      {
        title: '남은 재료',
        description: '필요한 만큼 쓰고 남은 재료를 어떻게 처리할지 고민돼요.',
        symbol: '♡',
      },
    ],
  },
  process: {
    eyebrow: '달밥 이용 방식',
    title: '달밥은 이렇게 함께해요',
    stepLabel: 'STEP',
    steps: [
      {
        title: '아이에게 맞춘 식단',
        description: '아이의 월령과 기호를 반영해 식단을 준비해요.',
        symbol: '☼',
      },
      {
        title: '필요한 식재료를 소분해 정기배송',
        description: '식단에 필요한 식재료를 소분해 보내드려요.',
        symbol: '▧',
      },
      {
        title: '피드백으로 다음 식단 조정',
        description: '이용 후 들려주신 의견을 다음 식단에 반영해요.',
        symbol: '↗',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '달밥이 궁금하신가요?',
    items: [
      {
        question: '달밥은 어떤 서비스인가요?',
        answer:
          '아이의 월령과 기호를 반영한 식단을 준비하고, 식단에 필요한 식재료를 소분해 정기배송해요.',
      },
      {
        question: '완성된 식사를 배송해 주나요?',
        answer:
          '완성된 식사가 아닌 식재료를 보내드려요. 보호자님이 직접 차리는 즐거움은 그대로 이어가실 수 있어요.',
      },
      {
        question: '아이의 기호나 이용 피드백도 반영되나요?',
        answer:
          '네. 아이의 기호를 고려하고, 이용 후 들려주신 의견을 다음 식단에 반영해요.',
      },
    ],
  },
  expectations: {
    eyebrow: '달밥에게 들려주세요',
    title: '달밥에서 가장 기대하는 점은 무엇인가요?',
    description: '가장 공감되는 항목을 선택해 주세요.',
    options: [
      { id: 'meal-planning', label: '식단 결정 부담 덜기' },
      { id: 'shopping-prep', label: '장보기와 손질 부담 덜기' },
      { id: 'leftovers', label: '남은 재료 고민 덜기' },
    ],
  },
  closing: {
    eyebrow: '곧 만나요',
    title: '달밥의 오픈 소식을 받아보세요',
    description: '아이 식단 고민을 덜어줄 달밥의 시작을 준비하고 있어요.',
  },
  waitlist: {
    eyebrow: '오픈 알림 신청',
    title: '달밥의 시작 소식을 가장 먼저 만나보세요',
    description: '이메일 주소를 남겨주시면 달밥의 오픈 소식을 전해드릴게요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    submitButton: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    chooseExpectation: '기대되는 점을 먼저 선택해 주세요.',
    done: '대기자 등록이 완료됐어요. 달밥의 오픈 소식을 전해드릴게요.',
    voteLinked: '선택한 항목을 기존 이메일 등록 정보에 연결했어요.',
    alreadyRegistered: '이미 등록된 이메일 주소예요.',
    storageError: '등록 정보를 저장하거나 불러오지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
  },
  footer: {
    note: '아이와 함께하는 식사 시간이 더 다정해지도록.',
  },
}

export default content

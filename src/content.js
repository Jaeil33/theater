const content = {
  brand: {
    name: '무대너머',
    englishName: 'BEYOND THE STAGE',
    tagline: 'AI로 연극 속 등장인물과 이어가는 대화',
    navigationLabel: '주요 메뉴',
  },
  navigation: [
    { label: '무대너머', href: '#home' },
    { label: '관객의 고민', href: '#questions' },
    { label: '관람 전후', href: '#experience' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '등장인물과 대화', href: '#conversation' },
    { label: '대기 안내', href: '#waitlist' },
  ],
  hero: {
    eyebrow: 'AI로 만나는 연극 속 실제 등장인물',
    title: '무대에서 만난 그 인물과, AI로 다시 대화하다',
    description:
      'AI가 실제 연극 작품 속 등장인물의 성격과 말투를 담아, 마치 인물과 직접 대화하는 듯한 경험을 선사합니다. 관람 전에는 스포일러 없이, 관람 후에는 인물의 마음과 작품의 의미를 더 깊이 이야기해 보세요.',
    action: '대기자 등록하기',
    visualLabel: 'AI와 연극 속 등장인물이 나누는 대화를 표현한 무대',
    visualQuote: '당신은 그때 왜 그런 선택을 했나요?',
    visualReply: '그 인물의 목소리로 답할게요.',
    visualStar: '✳',
    visualNumber: 'I / II',
    scrollLabel: 'SCROLL TO DISCOVER',
  },
  concerns: {
    id: 'questions',
    eyebrow: 'A MOMENT BEFORE THE STORY',
    title: '공연을 보기 전에도, 보고 난 뒤에도 궁금한 것들',
    cards: [
      {
        number: '01',
        label: '관람 전',
        text: '작품의 세계와 등장인물이 낯설어, 공연을 보기 전부터 이해하기 어렵게 느껴질 수 있어요.',
        ornament: 'curtain',
        marker: '✳',
      },
      {
        number: '02',
        label: '관람 후',
        text: '인물의 감정과 행동이 궁금해도, 공연이 끝난 뒤 그 여운을 이어갈 방법은 많지 않아요.',
        ornament: 'echo',
        marker: '◌',
      },
    ],
  },
  experience: {
    id: 'experience',
    eyebrow: 'BEFORE & AFTER',
    sectionEyebrow: 'ONE STORY, TWO MOMENTS',
    title: '관람 전과 후, 다른 방식으로 작품을 만나보세요',
    cards: [
      {
        index: '01',
        label: '관람 전, 스포일러 없이',
        text: 'AI가 연극 속 등장인물로 대화하며 작품을 미리 만나보세요. 이야기의 중요한 내용은 알리지 않고 인물에게 다가갑니다.',
        marker: 'PRELUDE',
      },
      {
        index: '02',
        label: '관람 후, 더 깊이',
        text: '공연에서 만난 바로 그 등장인물과 AI로 대화하며, 인물의 심리와 작품의 의미를 탐색해 보세요.',
        marker: 'ENCORE',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: 'GOOD TO KNOW',
    title: '자주 묻는 질문',
    items: [
      {
        number: '01',
        question: '관람 전 대화에서 작품의 스포일러를 알려주나요?',
        answer:
          '관람 전에는 스포일러 없이 인물을 소개하고 대화하도록 설계됩니다. 작품의 중요한 전개는 미리 드러내지 않습니다.',
      },
      {
        number: '02',
        question: '실제 배우가 직접 답변하나요?',
        answer:
          '대화 상대는 실제 연극 작품 속 등장인물을 바탕으로 한 AI입니다. 실제 배우가 직접 답변하거나 배우의 개인적인 견해를 대신하는 것은 아닙니다.',
      },
      {
        number: '03',
        question: '공연을 관람하지 않아도 이용할 수 있나요?',
        answer:
          '네. 관람 전에는 AI가 연극 속 등장인물로서 스포일러 없이 대화하고, 공연을 본 뒤에는 같은 인물과 심리 및 작품의 의미를 더 깊이 탐색할 수 있습니다.',
      },
    ],
  },
  conversation: {
    id: 'conversation',
    eyebrow: 'A VOICE THAT STAYS',
    title: 'AI가 연극 속 실제 등장인물이 되어, 무대 밖 대화를 이어갑니다',
    description:
      '실제 연극 작품의 등장인물과 AI로 직접 대화를 나눠보세요. 인물의 성격·말투·배경을 반영해, 관람 전후에도 그 인물의 관점으로 답합니다.',
    cards: [
      {
        index: '01',
        label: '성격',
        text: 'AI가 등장인물의 성격과 관점을 반영해 답변합니다',
        icon: 'mask',
      },
      {
        index: '02',
        label: '말투',
        text: '작품 속 등장인물의 말투를 살려 대화합니다',
        icon: 'voice',
      },
      {
        index: '03',
        label: '배경',
        text: '연극 작품과 등장인물의 배경을 바탕으로 답변합니다',
        icon: 'book',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: 'THE STORY BEGINS SOON',
    title: '무대너머의 시작을 기다려 주세요',
    description: '이메일을 등록하고 무대너머의 소식을 받아보세요.',
    inputLabel: '이메일 주소',
    placeholder: 'name@example.com',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다. 무대너머의 소식을 기대해 주세요.',
    duplicate: '이미 등록된 이메일 주소입니다.',
    storageError: '저장 정보를 읽거나 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
    note: '이메일 주소는 현재 브라우저에 저장됩니다.',
  },
  footer: {
    note: '공연이 끝난 뒤에도, 이야기는 계속됩니다.',
    copyright: '무대너머 · Beyond the Stage',
  },
}

export default content

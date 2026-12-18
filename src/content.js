const content = {
  brand: {
    name: '무대너머',
    englishName: 'BEYOND THE STAGE',
    tagline: '무대 밖에서 이어지는 이야기',
    navigationLabel: '주요 메뉴',
  },
  navigation: [
    { label: '무대너머', href: '#home' },
    { label: '관객의 고민', href: '#questions' },
    { label: '관람 전후', href: '#experience' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: 'AI 대화', href: '#conversation' },
    { label: '대기 안내', href: '#waitlist' },
  ],
  hero: {
    eyebrow: '연극을 만나는 새로운 방식',
    title: '보기 전엔 가볍게 만나고, 본 뒤엔 깊이 이야기하고',
    description:
      '관람 전에는 스포일러 없이 등장인물을 만나고, 관람 후에는 인물의 마음과 작품의 의미를 AI와 함께 더 깊이 들여다보세요.',
    action: '대기자 등록하기',
    visualLabel: '무대 위 조명 아래 놓인 두 개의 대화 말풍선',
    visualQuote: '당신은 그때 왜 그런 선택을 했나요?',
    visualReply: '그 마음을 이제야 들려드릴게요.',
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
        text: '등장인물과 대화하며 작품을 미리 만나보세요. 이야기의 중요한 내용을 미리 알리지 않고 인물에게 다가갑니다.',
        marker: 'PRELUDE',
      },
      {
        index: '02',
        label: '관람 후, 더 깊이',
        text: '인물의 심리와 행동, 작품의 의미에 대해 대화하며 공연의 여운을 이어가 보세요.',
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
          '아니요. 인물의 성격과 말투, 배경을 반영한 AI가 대화합니다. 배우의 개인적인 견해를 대신하는 답변은 아닙니다.',
      },
      {
        number: '03',
        question: '공연을 관람하지 않아도 이용할 수 있나요?',
        answer:
          '네. 관람 전에는 스포일러 없이 인물을 만나고, 공연을 본 뒤에는 인물의 심리와 작품의 의미를 더 깊이 탐색할 수 있습니다.',
      },
    ],
  },
  conversation: {
    id: 'conversation',
    eyebrow: 'A VOICE THAT STAYS',
    title: '인물의 성격과 말투를 담아, 무대 밖에서 이어지는 대화',
    description:
      '등장인물의 성격·말투·배경을 반영한 AI와 작품 속 인물에 대해 이야기해 보세요.',
    cards: [
      {
        index: '01',
        label: '성격',
        text: '인물의 성격을 반영한 대화',
        icon: 'mask',
      },
      {
        index: '02',
        label: '말투',
        text: '인물의 목소리가 느껴지는 대화',
        icon: 'voice',
      },
      {
        index: '03',
        label: '배경',
        text: '인물과 작품의 배경을 바탕으로 한 대화',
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

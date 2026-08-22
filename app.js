const topics = {
  photo: {
    label: "사진", icon: "camera", category: "사진 입문",
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=800&q=85",
    tasks: [
      ["빛이 들어오는 창가에서\n사진 3장 찍어보기", "구도나 설정은 신경 쓰지 마세요. 같은 물건을 위치만 바꿔 찍어보면 빛의 차이가 보여요."],
      ["좋아하는 사진 5장\n한곳에 모아보기", "왜 좋은지 설명하지 않아도 괜찮아요. 취향을 모으는 것부터 사진 공부가 시작돼요."],
      ["하루의 색 한 가지를\n사진으로 남겨보기", "오늘 눈에 자주 들어오는 색을 정하고, 그 색이 담긴 장면을 찾아보세요."]
    ],
    message: "처음에는 결과보다 관찰하는 습관을 만드는 게 더 중요해요.",
    roadmap: [["눈으로 관찰하기", "좋아하는 사진을 모으며 취향 찾기", "1~2일"], ["빛과 친해지기", "시간대에 따른 빛의 차이 느끼기", "3~5일"], ["구도 하나 배우기", "삼분할 구도만 가볍게 연습하기", "1주"], ["작은 기록 만들기", "한 주제를 7일 동안 찍어보기", "1주"]]
  },
  language: {
    label: "외국어", icon: "languages", category: "외국어 입문",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=85",
    tasks: [["오늘 쓸 수 있는 인사말\n3개 소리 내어 읽기", "완벽한 발음보다 입 밖으로 내는 것이 먼저예요. 세 번씩 천천히 따라 해보세요."], ["좋아하는 노래에서\n한 문장 찾아보기", "뜻을 확인하고 원곡을 들으며 한 소절만 따라 불러보세요."], ["내 소개 한 문장을\n외국어로 적어보기", "이름과 좋아하는 것 하나면 충분해요. 짧을수록 더 자주 쓸 수 있어요."]],
    message: "단어를 많이 아는 것보다 오늘 한 문장을 직접 쓰는 게 오래 남아요.",
    roadmap: [["소리와 친해지기", "인사말과 자주 쓰는 표현 듣기", "1~2일"], ["내 문장 만들기", "나를 설명하는 문장 5개 익히기", "3~5일"], ["짧게 주고받기", "질문과 답변 한 쌍씩 연습하기", "1주"], ["생활에 붙이기", "매일 10분 듣고 한 문장 말하기", "2주"]]
  },
  coding: {
    label: "코딩", icon: "code-2", category: "코딩 입문",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=85",
    tasks: [["브라우저 개발자 도구를\n열어 한 줄 바꿔보기", "웹페이지에서 F12를 누르고 제목 글자를 찾아 원하는 문장으로 바꿔보세요."], ["내가 만들고 싶은 것을\n한 문장으로 적기", "기술보다 해결하고 싶은 문제를 먼저 정하면 배울 방향이 선명해져요."], ["HTML 태그 3개로\n첫 페이지 만들기", "제목, 문단, 버튼만으로 충분해요. 저장한 파일을 브라우저로 열어보세요."]],
    message: "코딩은 외우는 공부보다 작은 결과물을 바꾸며 익히는 편이 훨씬 쉬워요.",
    roadmap: [["결과물 상상하기", "만들고 싶은 작은 화면 정하기", "오늘"], ["HTML 만나기", "제목과 버튼이 있는 페이지 만들기", "2~3일"], ["스타일 더하기", "색상과 간격을 CSS로 바꾸기", "3~5일"], ["상호작용 만들기", "버튼 클릭에 반응 연결하기", "1주"]]
  },
  certificate: {
    label: "자격증", icon: "badge-check", category: "자격증 준비",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=85",
    tasks: [["시험 과목과 날짜만\n10분 동안 확인하기", "합격 후기까지 모두 읽지 않아도 돼요. 공식 사이트에서 일정과 과목만 메모하세요."], ["기출문제 5개를\n정답 없이 훑어보기", "풀려고 애쓰지 말고 어떤 것을 묻는 시험인지 분위기만 확인해보세요."], ["공부할 수 있는 시간을\n달력에 세 번 표시하기", "길게 잡기보다 이번 주에 가능한 20분짜리 시간 세 개를 골라보세요."]],
    message: "시험 전체를 생각하면 무거워져요. 오늘은 출제 범위의 지도만 펼쳐봐요.",
    roadmap: [["시험 구조 알기", "일정, 과목, 합격 기준 확인하기", "오늘"], ["현재 위치 보기", "기출문제 한 회분 가볍게 훑기", "1일"], ["범위 나누기", "과목별 학습량을 주 단위로 배치하기", "1~2일"], ["반복 루틴 만들기", "학습과 복습 시간을 고정하기", "시험일까지"]]
  },
  finance: {
    label: "재테크", icon: "wallet-cards", category: "재테크 입문",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=85",
    tasks: [["지난 일주일 지출을\n세 종류로만 나눠보기", "필수, 즐거움, 나도 모름 세 가지면 충분해요. 정확한 가계부는 나중에 시작해도 돼요."], ["내 통장들의 역할을\n한 줄씩 적어보기", "생활비, 저축, 비상금처럼 현재 쓰임을 적고 겹치는 통장이 있는지 살펴보세요."], ["경제 용어 하나를\n쉬운 설명으로 찾아보기", "복리, 금리, ETF 중 궁금한 하나만 골라 초등학생도 이해할 설명을 찾아보세요."]],
    message: "돈 관리는 아끼기보다 지금 어디로 흐르는지 편하게 보는 것부터 시작해요.",
    roadmap: [["흐름 관찰하기", "일주일 수입과 지출 확인하기", "1주"], ["목적 정하기", "비상금과 단기 목표 구분하기", "1일"], ["기초 용어 익히기", "금리, 복리, 분산 이해하기", "3~5일"], ["자동화 시작하기", "목표별 자동이체 하나 설정하기", "1일"]]
  },
  fitness: {
    label: "운동", icon: "dumbbell", category: "운동 입문",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=85",
    tasks: [["좋아하는 노래 한 곡 동안\n가볍게 스트레칭하기", "정해진 동작은 없어요. 목, 어깨, 허리를 천천히 움직이며 몸의 상태를 살펴보세요."], ["집 주변을 10분만\n편한 속도로 걸어보기", "운동복도 기록도 필요 없어요. 돌아오고 싶을 때 바로 돌아오면 됩니다."], ["스쿼트 동작을 익히며\n5번만 해보기", "횟수보다 무릎과 허리가 편안한 범위를 찾는 데 집중하세요."]],
    message: "힘든 운동보다 내일도 할 수 있을 만큼 가볍게 끝내는 것이 좋은 시작이에요.",
    roadmap: [["몸 상태 살피기", "불편한 곳과 가능한 시간 확인하기", "오늘"], ["움직임 만들기", "걷기와 스트레칭 번갈아 하기", "1주"], ["기초 동작 익히기", "스쿼트, 밀기, 당기기 연습하기", "1주"], ["나만의 루틴 만들기", "주 3회 20분 일정으로 고정하기", "2주"]]
  }
};

function createBeginnerTopic({ label, icon, category, image, firstTask, firstDescription, message, roadmap }) {
  return {
    label, icon, category, image, message, roadmap,
    tasks: [
      [firstTask, firstDescription],
      [`${label} 입문 자료 하나를\n10분만 살펴보기`, "전부 이해하려 하지 않아도 괜찮아요. 가장 흥미로운 부분 하나만 찾아보세요."],
      [`오늘 알게 된 ${label} 팁을\n한 문장으로 적어보기`, "짧게 기록하면 다음에 무엇을 해볼지 훨씬 쉽게 떠올릴 수 있어요."]
    ]
  };
}

Object.assign(topics, {
  drawing: createBeginnerTopic({
    label: "그림", icon: "palette", category: "그림 입문",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=800&q=85",
    firstTask: "책상 위 물건 하나를\n선으로만 그려보기", firstDescription: "지우개 없이 5분만 관찰하며 그려보세요. 닮게 그리는 것보다 끝까지 보는 게 목표예요.",
    message: "잘 그리기 전에 오래 관찰하는 눈부터 만들면 그림이 훨씬 편해져요.",
    roadmap: [["도구 고르기", "연필과 종이 한 장 준비하기", "오늘"], ["선 익히기", "직선과 곡선을 편하게 그리기", "2~3일"], ["형태 관찰하기", "사물을 원, 네모로 나눠 보기", "1주"], ["작은 작품 완성", "좋아하는 대상을 한 장에 담기", "1주"]]
  }),
  cooking: createBeginnerTopic({
    label: "요리", icon: "cooking-pot", category: "요리 입문",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=85",
    firstTask: "냉장고 재료 3개로\n만들 메뉴 찾아보기", firstDescription: "새 재료를 사기보다 지금 있는 재료를 검색해 가장 간단한 조리법 하나를 골라보세요.",
    message: "레시피를 많이 모으기보다 한 가지 기본 메뉴를 반복하면 응용력이 생겨요.",
    roadmap: [["주방 살피기", "도구와 재료 위치 익히기", "오늘"], ["불과 칼 익히기", "안전한 기본 사용법 알아보기", "1일"], ["한 그릇 완성", "볶음밥이나 파스타 만들기", "2~3일"], ["내 메뉴 만들기", "익숙한 요리에 재료 바꿔보기", "1주"]]
  }),
  music: createBeginnerTopic({
    label: "악기", icon: "music-2", category: "악기 입문",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=85",
    firstTask: "좋아하는 곡의 리듬을\n손뼉으로 따라 해보기", firstDescription: "악기가 없어도 시작할 수 있어요. 한 소절의 박자를 반복해서 몸으로 느껴보세요.",
    message: "처음부터 한 곡을 끝내기보다 좋아하는 한 소절을 연주하는 즐거움이 먼저예요.",
    roadmap: [["악기 고르기", "소리와 예산에 맞는 악기 찾기", "1일"], ["자세 익히기", "편안한 자세와 소리 내기", "2~3일"], ["기본 리듬", "간단한 박자 반복하기", "1주"], ["한 소절 연주", "좋아하는 곡 일부 완성하기", "2주"]]
  }),
  reading: createBeginnerTopic({
    label: "독서", icon: "book-open", category: "독서 습관",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=85",
    firstTask: "끌리는 책 한 권의\n첫 5페이지만 읽기", firstDescription: "끝까지 읽을 책인지 판단하지 마세요. 오늘은 첫 문장과 마음에 드는 구절 하나면 충분해요.",
    message: "완독보다 책을 다시 펼치기 쉬운 환경을 만드는 것이 좋은 독서 습관이에요.",
    roadmap: [["책 한 권 고르기", "지금 궁금한 주제로 선택하기", "오늘"], ["5분 자리 만들기", "매일 펼칠 시간과 장소 정하기", "1일"], ["한 줄 남기기", "마음에 든 문장 기록하기", "1주"], ["생각 연결하기", "읽은 내용을 생활에 적용하기", "2주"]]
  }),
  writing: createBeginnerTopic({
    label: "글쓰기", icon: "pencil-line", category: "글쓰기 입문",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=85",
    firstTask: "오늘 기억하고 싶은 장면을\n세 문장으로 적기", firstDescription: "멋진 표현은 필요 없어요. 어디서, 무엇을, 어떻게 느꼈는지만 솔직하게 적어보세요.",
    message: "좋은 문장은 고쳐 쓰며 생겨요. 처음에는 생각을 종이 위에 꺼내는 것만으로 충분해요.",
    roadmap: [["소재 모으기", "하루의 장면 세 개 메모하기", "1일"], ["짧게 쓰기", "매일 세 문장 기록하기", "1주"], ["구조 익히기", "시작, 전개, 마무리 나누기", "3일"], ["한 편 완성", "짧은 글을 다듬어 공유하기", "1주"]]
  }),
  design: createBeginnerTopic({
    label: "디자인", icon: "shapes", category: "디자인 입문",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=85",
    firstTask: "마음에 드는 앱 화면을\n3개 캡처해보기", firstDescription: "왜 좋은지 아직 설명하지 않아도 돼요. 색, 글자, 배치 중 눈에 띄는 것을 표시해보세요.",
    message: "디자인은 꾸미기보다 정보를 더 쉽게 이해하도록 순서를 정하는 일이에요.",
    roadmap: [["좋은 화면 모으기", "취향이 담긴 참고 자료 찾기", "1일"], ["원리 관찰하기", "정렬, 간격, 대비 찾아보기", "3일"], ["화면 따라 만들기", "간단한 화면 하나 재현하기", "1주"], ["문제 해결하기", "불편한 화면을 다시 설계하기", "1주"]]
  }),
  video: createBeginnerTopic({
    label: "영상", icon: "clapperboard", category: "영상 제작 입문",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=85",
    firstTask: "10초짜리 일상 장면을\n세 가지 각도로 찍기", firstDescription: "같은 행동을 멀리서, 가까이서, 옆에서 촬영해 이어 붙일 재료를 만들어보세요.",
    message: "좋은 장비보다 무엇을 보여줄지 정한 짧은 이야기가 영상을 완성해줘요.",
    roadmap: [["주제 한 줄", "보여주고 싶은 장면 정하기", "오늘"], ["숏 구성", "시작과 끝을 세 장면으로 나누기", "1일"], ["촬영하기", "여러 거리와 각도로 담기", "2~3일"], ["첫 영상 완성", "30초 영상으로 편집하기", "1주"]]
  }),
  gardening: createBeginnerTopic({
    label: "식물", icon: "sprout", category: "식물 키우기",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=85",
    firstTask: "집에서 햇빛이 드는 곳을\n세 군데 찾아보기", firstDescription: "오전과 오후의 빛을 확인하세요. 식물을 사기 전에 환경을 아는 것이 가장 좋은 시작이에요.",
    message: "물을 자주 주는 것보다 식물의 잎과 흙을 자주 관찰하는 게 더 중요해요.",
    roadmap: [["환경 확인", "빛과 통풍이 좋은 자리 찾기", "오늘"], ["식물 고르기", "환경에 맞는 한 포트 선택하기", "1일"], ["신호 관찰", "흙과 잎 상태 기록하기", "1주"], ["돌봄 루틴", "물 주기와 성장을 달력에 남기기", "2주"]]
  }),
  travel: createBeginnerTopic({
    label: "여행", icon: "map", category: "여행 계획",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=85",
    firstTask: "가고 싶은 장소 하나를\n지도에 저장해보기", firstDescription: "일정 전체를 짜지 말고 그곳에서 하고 싶은 일 한 가지만 함께 메모하세요.",
    message: "완벽한 일정표보다 꼭 하고 싶은 경험 한두 개가 기억에 남는 여행을 만들어요.",
    roadmap: [["여행 목적 정하기", "쉬기, 먹기, 보기 중 하나 고르기", "오늘"], ["예산 범위 잡기", "교통과 숙박 상한선 정하기", "1일"], ["동선 만들기", "지도에 핵심 장소 세 곳 저장하기", "1일"], ["예약과 준비", "필수 예약과 준비물 확인하기", "1주"]]
  }),
  coffee: createBeginnerTopic({
    label: "커피", icon: "coffee", category: "커피 입문",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=85",
    firstTask: "오늘 마신 커피의 맛을\n세 단어로 표현해보기", firstDescription: "정답은 없어요. 고소함, 산뜻함, 묵직함처럼 떠오르는 느낌을 편하게 적어보세요.",
    message: "도구를 사기 전에 내가 어떤 맛을 좋아하는지 알아가는 과정부터 즐겨보세요.",
    roadmap: [["취향 관찰", "마신 커피 맛을 세 단어로 기록", "3일"], ["원두 알아보기", "산지와 로스팅 차이 살펴보기", "2일"], ["추출 경험", "같은 원두를 다르게 내려보기", "1주"], ["나만의 레시피", "좋아하는 비율과 시간을 기록", "1주"]]
  }),
  presentation: createBeginnerTopic({
    label: "발표", icon: "presentation", category: "발표 입문",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=85",
    firstTask: "전하고 싶은 핵심을\n한 문장으로 말해보기", firstDescription: "자료를 만들기 전에 청중이 발표 후 기억할 문장 하나를 소리 내어 읽어보세요.",
    message: "슬라이드보다 청중에게 남길 한 문장을 먼저 정하면 발표가 단단해져요.",
    roadmap: [["핵심 한 문장", "청중에게 남길 메시지 정하기", "오늘"], ["세 부분 구성", "시작, 근거, 마무리로 나누기", "1일"], ["간단한 자료", "슬라이드당 메시지 하나만 담기", "2일"], ["소리 내어 연습", "시간을 재며 세 번 말해보기", "3일"]]
  }),
  data: createBeginnerTopic({
    label: "데이터", icon: "chart-scatter", category: "데이터 분석 입문",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=85",
    firstTask: "궁금한 질문 하나를\n숫자로 바꿔보기", firstDescription: "예를 들어 ‘언제 집중이 잘 될까’를 시간대별 집중 시간으로 바꿔 적어보세요.",
    message: "도구보다 먼저 무엇을 알고 싶은지 좋은 질문을 만드는 것이 데이터 분석의 시작이에요.",
    roadmap: [["질문 만들기", "알고 싶은 것을 한 문장으로 쓰기", "오늘"], ["자료 모으기", "작은 표로 직접 기록하기", "3일"], ["패턴 찾기", "평균과 차이를 비교해보기", "2일"], ["결론 표현", "차트 하나와 한 문장으로 설명", "1주"]]
  }),
  interview: createBeginnerTopic({
    label: "취업", icon: "briefcase-business", category: "취업 준비",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85",
    firstTask: "관심 있는 채용 공고를\n한 개만 읽어보기", firstDescription: "지원 여부는 결정하지 않아도 돼요. 반복해서 나오는 업무와 역량에 밑줄만 그어보세요.",
    message: "막연한 준비보다 실제 공고 하나를 읽으면 필요한 경험과 다음 행동이 선명해져요.",
    roadmap: [["방향 탐색", "관심 직무 공고 세 개 읽기", "1일"], ["경험 정리", "내 경험과 요구 역량 연결하기", "2~3일"], ["서류 초안", "핵심 경험 중심으로 작성하기", "1주"], ["대화 연습", "예상 질문에 소리 내어 답하기", "1주"]]
  }),
  meditation: createBeginnerTopic({
    label: "명상", icon: "flower-2", category: "명상 입문",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=85",
    firstTask: "눈을 감고 호흡을\n열 번만 세어보기", firstDescription: "딴생각이 들어도 실패가 아니에요. 알아차릴 때마다 다음 호흡으로 돌아오면 됩니다.",
    message: "마음을 비우려 애쓰기보다 지금 무슨 생각을 하는지 알아차리는 것부터 시작해요.",
    roadmap: [["호흡 세기", "편한 자세로 열 번 세기", "오늘"], ["몸 관찰", "발끝부터 긴장된 곳 살피기", "2~3일"], ["5분 머물기", "정해진 시간에 짧게 반복하기", "1주"], ["일상에 연결", "걷기나 식사 중 감각 관찰하기", "2주"]]
  })
});

const certificateGroups = {
  all: "전체",
  office: "IT·사무",
  data: "데이터",
  accounting: "회계·금융",
  language: "어학·한국사",
  engineering: "기술·안전",
  professional: "전문·유통",
  craft: "조리·생활"
};

const certificateSpecs = [
  ["computer", "컴퓨터활용능력", "office", "스프레드시트·데이터베이스", "컴활 1급 2급 엑셀 액세스"],
  ["word", "워드프로세서", "office", "문서 작성·편집 실무", "워드 문서 사무"],
  ["engineer-info", "정보처리기사", "office", "소프트웨어 개발 전반", "정처기 개발 기사"],
  ["industrial-info", "정보처리산업기사", "office", "정보 시스템 기초", "정처산기 산업기사"],
  ["network", "네트워크관리사", "office", "네트워크 구축·운용", "네트워크 2급 서버"],
  ["linux", "리눅스마스터", "office", "리눅스 운영·관리", "리눅스 1급 2급 서버"],
  ["security", "정보보안기사", "office", "정보보호·보안 실무", "보안 사이버 기사"],
  ["office-auto", "사무자동화산업기사", "office", "사무 정보 시스템", "사무자동화 산업기사"],
  ["gtq", "GTQ 그래픽기술자격", "office", "포토샵 그래픽 실무", "GTQ 포토샵 디자인"],
  ["sqld", "SQLD", "data", "SQL·데이터 모델링", "sql 개발자 데이터베이스"],
  ["sqlp", "SQLP", "data", "고급 SQL·성능 최적화", "sql 전문가 튜닝"],
  ["adsp", "ADsP", "data", "데이터 분석 기초", "데이터분석 준전문가"],
  ["adp", "ADP", "data", "데이터 분석·모델링", "데이터분석 전문가"],
  ["bigdata", "빅데이터분석기사", "data", "빅데이터 분석 실무", "빅분기 통계 파이썬"],
  ["accounting", "전산회계", "accounting", "회계 원리·전산 처리", "전산회계 1급 2급 케이렙"],
  ["tax", "전산세무", "accounting", "세무 회계·신고 실무", "전산세무 1급 2급"],
  ["finance-manager", "재경관리사", "accounting", "재무·세무·원가 회계", "회계 자격 재경"],
  ["fat", "FAT", "accounting", "회계정보 처리", "FAT 1급 2급 더존"],
  ["tat", "TAT", "accounting", "세무정보 처리", "TAT 1급 2급 더존"],
  ["history", "한국사능력검정시험", "language", "한국사 시대 흐름", "한능검 심화 기본 한국사"],
  ["korean", "KBS한국어능력시험", "language", "국어 사용 능력", "KBS 한국어 어휘 문법"],
  ["toeic", "TOEIC", "language", "영어 듣기·읽기", "토익 영어 lc rc"],
  ["toeic-speaking", "TOEIC Speaking", "language", "비즈니스 영어 말하기", "토익스피킹 토스 영어"],
  ["opic", "OPIc", "language", "상황 중심 영어 말하기", "오픽 영어 회화"],
  ["jlpt", "JLPT", "language", "일본어 문자·독해·청해", "일본어 능력시험 n1 n2 n3"],
  ["hsk", "HSK", "language", "중국어 듣기·읽기·쓰기", "중국어 능력시험"],
  ["electric", "전기기사", "engineering", "전기 설비·회로", "전기 기사 공학"],
  ["industrial-safety", "산업안전기사", "engineering", "산업 현장 안전 관리", "산안기 안전 기사"],
  ["fire", "소방설비기사", "engineering", "소방 기계·전기 설비", "소방 기사 기계 전기"],
  ["hazard", "위험물산업기사", "engineering", "위험물 성질·안전 관리", "위험물 산업기사 화학"],
  ["architecture", "건축기사", "engineering", "건축 계획·시공", "건축 기사 구조"],
  ["forklift", "지게차운전기능사", "engineering", "지게차 운전·안전", "중장비 지게차 기능사"],
  ["career-counselor", "직업상담사", "professional", "직업 심리·노동 시장", "직상사 상담 2급"],
  ["social-worker", "사회복지사", "professional", "사회복지 이론·현장", "사회복지 1급 2급"],
  ["realtor", "공인중개사", "professional", "부동산 법령·중개", "공인중개 부동산"],
  ["housing", "주택관리사", "professional", "공동주택 시설·관계법규", "주택 관리 회계"],
  ["distribution", "유통관리사", "professional", "유통·상권·물류", "유통 2급 상권"],
  ["logistics", "물류관리사", "professional", "물류 운영·국제 물류", "물류 무역"],
  ["korean-food", "한식조리기능사", "craft", "한식 위생·조리 실기", "한식 요리 조리사 기능사"],
  ["confectionery", "제과기능사", "craft", "과자류 제조 실기", "제과 베이킹 기능사"],
  ["bread", "제빵기능사", "craft", "빵류 제조 실기", "제빵 베이킹 기능사"],
  ["barista", "바리스타", "craft", "커피 추출·서비스", "커피 바리스타 자격"],
  ["beauty", "미용사", "craft", "미용 이론·실기", "헤어 피부 네일 메이크업"],
  ["sports", "생활스포츠지도사", "craft", "운동 지도·스포츠 윤리", "생활체육 스포츠 2급"],
  ["youth-counselor", "청소년상담사", "professional", "상담 이론·청소년 이해", "청소년 상담 3급 2급"]
];

const groupRoadmaps = {
  office: [["시험 구조 확인", "등급, 과목, 실기 프로그램 확인", "오늘"], ["핵심 기능 익히기", "출제 기능을 직접 따라 해보기", "1~2주"], ["기출 반복", "틀린 유형 중심으로 다시 풀기", "2~3주"], ["실전 점검", "시간을 재고 모의시험 보기", "시험 전"]],
  data: [["범위 지도 만들기", "통계, 분석, 데이터 영역 구분", "오늘"], ["개념과 도구 익히기", "핵심 용어를 예제로 확인", "1~2주"], ["문제 유형 연습", "영역별 기출문제 풀기", "2~3주"], ["실전 연결", "모의시험과 약점 복습", "시험 전"]],
  accounting: [["급수와 프로그램 확인", "시험 범위와 실무 프로그램 확인", "오늘"], ["회계 흐름 익히기", "분개와 재무제표 관계 이해", "1~2주"], ["전산 입력 연습", "유형별 거래를 직접 처리", "2~3주"], ["기출 실전", "이론과 실무 시간을 나눠 점검", "시험 전"]],
  language: [["목표 등급 정하기", "활용 목적과 필요한 점수 확인", "오늘"], ["현재 수준 진단", "샘플 문제로 영역별 위치 확인", "1일"], ["약한 영역 집중", "매일 짧게 듣고 읽고 말하기", "2~4주"], ["실전 감각 만들기", "시간을 재고 모의시험 보기", "시험 전"]],
  engineering: [["응시 조건 확인", "학력, 경력, 관련 전공 여부 확인", "오늘"], ["과목 지도 만들기", "공식 출제기준을 단원별로 나누기", "1~2일"], ["이론과 기출 반복", "계산과 암기 유형을 구분해 학습", "4~8주"], ["실기 대비", "작업형·필답형 방식에 맞춰 연습", "시험 전"]],
  professional: [["취득 절차 확인", "응시 조건과 단계별 시험 확인", "오늘"], ["법령과 개념 익히기", "과목별 핵심 용어 정리", "2~4주"], ["기출로 범위 좁히기", "빈출 영역과 판례 중심 복습", "4~8주"], ["합격 전략 점검", "과락과 평균 기준에 맞춰 배분", "시험 전"]],
  craft: [["시험 방식 확인", "필기와 실기 과제 목록 확인", "오늘"], ["도구와 안전 익히기", "준비물과 위생·안전 수칙 연습", "1주"], ["과제별 반복 실습", "완성도보다 순서와 시간 익히기", "2~4주"], ["실전처럼 완성", "제한 시간과 채점 기준으로 점검", "시험 전"]]
};

function createCertificate(spec) {
  const [key, name, group, focus, aliases] = spec;
  return [key, {
    name, group, focus, aliases,
    category: `${name} 입문`,
    image: topics.certificate.image,
    tasks: [
      [`${name} 공식 정보를\n15분만 확인하기`, `시행처에서 응시 조건, 시험 과목, 필기·실기 구성을 확인하고 ${focus} 항목에 표시해보세요.`],
      [`${name} 기출문제\n5개만 훑어보기`, "정답을 맞히려 하지 말고 어떤 방식으로 묻는지와 낯선 용어만 표시하세요."],
      ["이번 주 공부 시간\n세 번만 예약하기", "한 번에 20분씩 가능한 시간을 달력에 먼저 넣으면 시작이 쉬워져요."]
    ],
    message: `${name} 전체를 한 번에 공부하지 말고, 먼저 시험 구조와 ${focus}의 출제 비중부터 확인해요.`,
    roadmap: groupRoadmaps[group]
  }];
}

const certificates = Object.fromEntries(certificateSpecs.map(createCertificate));

function createCustomCertificate(name) {
  return {
    name, group: "professional", focus: "응시 조건·시험 과목 확인", aliases: name,
    category: `${name} 입문`,
    image: topics.certificate.image,
    tasks: [
      [`${name} 공식 시행처를\n15분 동안 찾아보기`, "비슷한 이름의 자격증을 구분하고 발급 기관, 응시 조건, 시험 과목을 한곳에 적어보세요."],
      [`${name} 활용 사례를\n세 가지만 확인하기`, "채용 공고나 현업 후기를 살펴보고 내 목표에 실제로 필요한 자격인지 판단해보세요."],
      ["첫 학습 범위를\n한 단원만 정해보기", "공식 출제기준에서 가장 기초적인 단원 하나를 골라 이번 주 시작점으로 삼으세요."]
    ],
    message: `${name}의 명칭과 발급 기관이 정확한지 먼저 확인하면 불필요한 준비를 줄일 수 있어요.`,
    roadmap: [["자격 확인", "발급 기관과 공신력 확인하기", "오늘"], ["시험 구조 파악", "응시 조건, 과목, 실기 여부 정리", "1일"], ["학습 계획 만들기", "출제기준을 주 단위로 나누기", "1~2일"], ["기출과 실전", "공식 예시 문제로 준비 상태 점검", "시험 전"]]
  };
}

const savedCustomCertificate = localStorage.getItem("firststep-custom-certificate");
if (savedCustomCertificate) certificates.custom = createCustomCertificate(savedCustomCertificate);

const guideAreas = {
  creative: { label: "취미·창작", icon: "palette", description: "손으로 만들고 표현해보기" },
  learning: { label: "학습·언어", icon: "book-open", description: "궁금한 것을 새롭게 배우기" },
  digital: { label: "디지털·기술", icon: "cpu", description: "도구와 기술로 직접 만들기" },
  certificate: { label: "시험·자격증", icon: "file-badge", description: "목표 시험을 작게 나눠 준비하기" },
  career: { label: "커리어·비즈니스", icon: "briefcase-business", description: "일과 성장의 다음 단계 찾기" },
  life: { label: "생활·라이프", icon: "home", description: "매일을 더 즐겁고 편하게" },
  health: { label: "건강·운동", icon: "heart-pulse", description: "몸과 마음을 가볍게 돌보기" },
  money: { label: "돈·경제", icon: "landmark", description: "내 돈의 흐름부터 이해하기" },
  relationship: { label: "관계·마음", icon: "messages-square", description: "사람과 나를 더 잘 이해하기" }
};

const areaImages = {
  creative: topics.drawing.image, learning: topics.reading.image, digital: topics.coding.image,
  certificate: topics.certificate.image, career: topics.interview.image, life: topics.cooking.image,
  health: topics.fitness.image, money: topics.finance.image, relationship: topics.meditation.image
};

const areaRoadmaps = {
  creative: [["취향 모으기", "좋아하는 예시 세 개 찾아보기", "오늘"], ["도구와 친해지기", "기본 도구로 짧게 따라 해보기", "2~3일"], ["작은 결과 만들기", "완벽하지 않아도 하나 끝내보기", "1주"], ["나만의 방식 찾기", "좋았던 과정을 반복하고 바꿔보기", "2주"]],
  learning: [["궁금증 한 줄", "배우고 싶은 이유를 한 문장으로 쓰기", "오늘"], ["기초 지도 보기", "핵심 개념과 순서 훑어보기", "1일"], ["짧게 반복하기", "매일 15분 예제와 문제 만나기", "1~2주"], ["내 말로 설명하기", "배운 것을 간단히 정리해보기", "2주"]],
  digital: [["결과 상상하기", "만들거나 해결할 것 한 줄로 정하기", "오늘"], ["기본 도구 익히기", "핵심 기능 세 개 직접 써보기", "2~3일"], ["작은 프로젝트", "작동하는 최소 결과물 만들기", "1주"], ["고치며 배우기", "피드백을 받고 한 번 개선하기", "2주"]],
  career: [["목표 장면 정하기", "원하는 변화와 이유 적어보기", "오늘"], ["현재 위치 보기", "강점과 부족한 점 세 개씩 정리", "1일"], ["작은 증거 만들기", "보여줄 경험이나 결과 하나 만들기", "1~2주"], ["실전에서 써보기", "지원, 발표, 제안으로 연결하기", "2주"]],
  life: [["내 환경 살피기", "지금 가진 도구와 조건 확인하기", "오늘"], ["기본 하나 익히기", "가장 자주 쓸 기술부터 따라 하기", "2~3일"], ["생활에 한 번 적용", "실제 일상에서 직접 사용해보기", "1주"], ["내 방식으로 정리", "편했던 순서를 루틴으로 남기기", "2주"]],
  health: [["현재 상태 보기", "몸과 마음의 상태를 짧게 기록", "오늘"], ["10분 움직이기", "무리 없는 강도로 기본 동작 익히기", "3일"], ["반복 가능한 시간", "주 3회 일정에 가볍게 넣기", "1주"], ["내 루틴 만들기", "몸의 반응에 맞춰 강도 조절하기", "2주"]],
  money: [["흐름 관찰하기", "현재 숫자와 궁금한 점 확인", "오늘"], ["기초 용어 익히기", "핵심 개념 세 개를 쉬운 말로 정리", "2~3일"], ["작게 경험하기", "위험 없는 기록이나 모의 활동 해보기", "1주"], ["원칙 세우기", "내 상황에 맞는 기준과 한도 정하기", "2주"]],
  relationship: [["상황 관찰하기", "바꾸고 싶은 장면 하나 적기", "오늘"], ["작은 표현 연습", "듣기와 말하기 방법 하나 써보기", "2~3일"], ["대화에 적용하기", "안전한 관계에서 짧게 시도하기", "1주"], ["돌아보고 조정", "잘된 점과 어려운 점 기록하기", "2주"]]
};

const pathSpecText = {
  creative: ["photo|사진|빛과 구도|창가에서 사진 3장 찍기", "drawing|그림|선과 형태|책상 위 물건 하나 그리기", "writing|글쓰기|관찰과 문장|오늘의 장면 세 문장 쓰기", "video|영상 제작|장면과 편집|10초 장면을 세 각도로 찍기", "anime|애니메이션 감상|작품과 취향|끌리는 애니 예고편 3개 보기|애니 애니메이션 만화 일본애니 작품추천 감상", "music|악기|리듬과 연주|좋아하는 곡 리듬 따라 하기", "composition|작곡|멜로디와 구조|흥얼거린 멜로디 녹음하기", "craft|공예|재료와 제작|종이로 작은 물건 만들어보기", "knitting|뜨개질|코와 패턴|기본 뜨기 영상 10분 보기", "calligraphy|캘리그라피|글씨와 균형|좋아하는 단어 한 번 써보기", "dance|춤|리듬과 동작|좋아하는 곡 한 동작 따라 하기"],
  learning: ["language|영어 회화|듣기와 말하기|인사말 세 개 소리 내기", "japanese|일본어|문자와 회화|히라가나 다섯 글자 써보기", "chinese|중국어|성조와 회화|성조 네 가지 들어보기", "reading|독서|읽기와 생각|책 첫 5페이지만 읽기", "math|수학|개념과 문제 해결|궁금한 개념 하나 쉽게 찾아보기", "science|과학|관찰과 원리|생활 속 현상 하나 질문하기", "history-study|역사|시대 흐름과 사건|관심 시대 영상 10분 보기", "philosophy|철학|질문과 논증|요즘 고민을 질문 한 줄로 쓰기", "study-method|공부법|기억과 복습|오늘 공부할 한 페이지 정하기", "korean-writing|국어·문해력|어휘와 독해|짧은 칼럼 한 문단 요약하기"],
  digital: ["coding|코딩|논리와 구현|브라우저에서 코드 한 줄 바꾸기", "web-dev|웹 개발|HTML·CSS·JavaScript|제목과 버튼이 있는 페이지 만들기", "app-dev|앱 개발|화면과 기능|만들고 싶은 앱 한 줄로 쓰기", "ai-use|AI 활용|질문과 자동화|반복 업무 하나 AI에 설명하기", "data|데이터 분석|질문과 시각화|궁금한 질문을 숫자로 바꾸기", "design|UX·UI 디자인|사용자와 화면|좋아하는 앱 화면 세 개 모으기", "automation|업무 자동화|반복과 연결|매주 반복하는 일 세 개 적기", "three-d|3D 모델링|공간과 형태|기본 도형 세 개 배치해보기", "security-study|사이버 보안|계정과 네트워크|내 계정 보안 설정 하나 점검", "no-code|노코드|도구와 워크플로|만들 자동화 흐름을 화살표로 그리기"],
  career: ["interview|취업·이직|직무와 경험|관심 채용 공고 하나 읽기", "resume|자기소개서|경험과 메시지|기억에 남는 경험 세 개 적기", "portfolio|포트폴리오|과정과 결과|보여주고 싶은 결과물 하나 고르기", "presentation|발표|구조와 전달|핵심 메시지 한 문장 말하기", "marketing|마케팅|고객과 가치|좋아하는 광고 하나 분석하기", "startup|창업|문제와 고객|불편한 문제 하나 적어보기", "project|프로젝트 관리|범위와 일정|해야 할 일을 세 단계로 나누기", "leadership|리더십|방향과 피드백|좋았던 리더 행동 하나 적기", "negotiation|협상|요구와 선택지|원하는 것과 이유를 나눠 적기", "freelance|프리랜서|서비스와 고객|내가 도울 수 있는 일 세 개 적기"],
  life: ["cooking|요리|재료와 조리|냉장고 재료 세 개 확인하기", "baking|베이킹|계량과 반죽|집에 있는 도구부터 확인하기", "coffee|커피|원두와 추출|오늘 커피 맛을 세 단어로 쓰기", "gardening|식물 키우기|빛과 물|집에서 햇빛 드는 곳 찾기", "organizing|정리 수납|분류와 동선|서랍 한 칸만 비워보기", "interior|인테리어|공간과 분위기|바꾸고 싶은 공간 한 곳 찍기", "travel|여행 계획|목적과 동선|가고 싶은 장소 하나 저장하기", "pet|반려동물|행동과 돌봄|하루 돌봄 흐름 적어보기", "driving|운전|안전과 판단|자주 가는 경로 지도로 살펴보기", "sewing|재봉|도구와 바느질|기본 바느질 한 종류 찾아보기"],
  health: ["fitness|홈트|기초 동작과 루틴|노래 한 곡 동안 스트레칭하기", "running|러닝|호흡과 페이스|편한 속도로 10분 걷기", "gym|헬스|자세와 근력|운동 목표 한 문장으로 쓰기", "yoga|요가|호흡과 유연성|편한 자세로 호흡 다섯 번 하기", "swimming|수영|호흡과 영법|가까운 수영장 일정 확인하기", "hiking|등산|체력과 안전|초보 코스 하나 지도에서 보기", "cycling|자전거|균형과 주행|자전거 안전 상태 확인하기", "meditation|명상|호흡과 알아차림|호흡을 열 번만 세어보기", "sleep|수면|환경과 리듬|어제 잠든 시간 기록하기", "nutrition|영양|식사와 균형|오늘 식사 사진 한 장 남기기"],
  money: ["finance|재테크 기초|돈의 흐름과 목표|일주일 지출 세 종류로 나누기", "budget|가계부|수입과 지출|오늘 쓴 돈 세 가지만 적기", "saving|저축|목표와 자동화|모으고 싶은 이유 한 줄 쓰기", "stock|주식|기업과 가격|관심 기업이 하는 일 찾아보기", "etf|ETF|지수와 분산|ETF와 주식 차이 쉽게 찾아보기", "property|부동산|입지와 자금|관심 지역 시세 한 번 보기", "tax|세금|소득과 공제|내가 내는 세금 종류 적어보기", "insurance|보험|위험과 보장|가입한 보험 이름만 모아보기", "pension|연금|노후와 복리|내 연금 계좌 유무 확인하기", "economy|경제 뉴스|지표와 흐름|뉴스 용어 하나 쉬운 말로 찾기"],
  relationship: ["conversation|대화|듣기와 표현|오늘 상대 말 한 번 요약해보기", "friendship|친구 관계|관심과 경계|고마운 친구에게 짧게 연락하기", "dating|연애|이해와 소통|내가 중요하게 여기는 것 세 개 쓰기", "family|가족 관계|역할과 대화|가족에게 궁금한 것 하나 묻기", "parenting|육아|발달과 상호작용|아이 행동 하나 판단 없이 기록하기", "networking|네트워킹|소개와 연결|나를 소개하는 한 문장 쓰기", "emotion|감정 관리|인식과 조절|지금 감정을 세 단어로 쓰기", "volunteer|봉사|관심과 참여|관심 분야 봉사처 하나 찾아보기", "conflict|갈등 해결|요구와 합의|사실과 감정을 나눠 적기", "self-care|자기 돌봄|회복과 경계|오늘 쉬고 싶은 방식 하나 고르기"]
};

function createBroadPath(area, spec) {
  const [key, name, focus, firstTask, extraAliases = ""] = spec.split("|");
  if (topics[key]) return [key, { ...topics[key], name, focus, area, aliases: `${name} ${focus} ${topics[key].category}` }];
  return [key, {
    name, focus, area, aliases: `${name} ${focus} ${extraAliases}`,
    category: `${name} 입문`, image: areaImages[area],
    tasks: [[firstTask.replace(/(.{9,15})\s/, "$1\n"), `핵심인 ${focus}부터, 오늘은 15분 동안 직접 경험해보세요.`], [`${name} 입문 자료 하나를\n10분만 살펴보기`, "전부 이해하지 않아도 괜찮아요. 흥미로운 한 가지에만 표시해두세요."], ["오늘 알게 된 것을\n한 문장으로 남기기", "짧은 기록이 다음 행동을 훨씬 가볍게 만들어줘요."]],
    message: `${name}, ${focus}부터 아주 작게 경험하면 나에게 맞는 분야인지 금방 알 수 있어요.`,
    roadmap: areaRoadmaps[area]
  }];
}

const allPaths = {};
Object.entries(pathSpecText).forEach(([area, specs]) => specs.forEach(spec => {
  const [key, path] = createBroadPath(area, spec);
  allPaths[key] = path;
}));
Object.entries(certificates).forEach(([key, certificate]) => {
  allPaths[`cert-${key}`] = { ...certificate, area: "certificate", aliases: `${certificate.name} ${certificate.focus} ${certificate.aliases}` };
});

let storedCustomPaths = {};
try { storedCustomPaths = JSON.parse(localStorage.getItem("firststep-custom-paths") || "{}"); } catch { storedCustomPaths = {}; }
Object.assign(allPaths, storedCustomPaths);

const customAreaRules = [
  ["certificate", /자격|시험|기사|기능사|산업기사|능력검정|토익|토플|공무원/],
  ["health", /운동|헬스|스포츠|클라이밍|골프|테니스|축구|농구|배드민턴|필라테스|건강|다이어트/],
  ["money", /돈|경제|금융|투자|주식|코인|부동산|저축|세금|보험|연금/],
  ["digital", /개발|코딩|컴퓨터|AI|인공지능|로봇|데이터|웹|앱|게임제작|프로그래밍|디지털/],
  ["career", /취업|직업|커리어|사업|창업|마케팅|영업|기획|면접|포트폴리오|프리랜서/],
  ["health", /명상|수면|요가|러닝|수영|등산|자전거|영양/],
  ["relationship", /연애|친구|가족|육아|대화|상담|심리|감정|관계|소통/],
  ["life", /요리|베이킹|커피|식물|정리|인테리어|여행|반려|운전|재봉|캠핑/],
  ["creative", /애니|만화|영화|드라마|사진|그림|미술|음악|악기|춤|공예|뜨개|글쓰기|소설|시|디자인|꽃꽂이/],
  ["learning", /영어|일본어|중국어|언어|수학|과학|역사|철학|문학|천문|공부|학습/]
];

const customPathTemplates = {
  creative: ["작품과 취향", name => [`${name}에서 마음에 드는\n예시 3개 모아보기`, "잘 아는 것보다 끌리는 것을 찾는 게 먼저예요. 이유는 몰라도 좋으니 마음에 드는 예시만 가볍게 모아보세요."]],
  learning: ["기초 개념과 이해", name => [`${name}을 가장 쉽게 설명한\n영상 10분 보기`, "모든 내용을 외우지 말고 ‘이런 분야구나’ 하고 이해되는 한 문장만 남겨보세요."]],
  digital: ["도구와 작은 결과", name => [`${name}으로 만들 수 있는\n작은 결과 3개 찾아보기`, "기술 용어보다 실제 결과물을 먼저 보면 무엇을 배우게 될지 훨씬 쉽게 감이 와요."]],
  certificate: ["시험 구조와 활용", name => [`${name} 공식 정보를\n15분만 확인하기`, "시행 기관, 응시 조건, 시험 과목만 확인하세요. 합격 후기까지 모두 읽을 필요는 없어요."]],
  career: ["역할과 실제 업무", name => [`${name}을 하는 사람의\n하루를 하나 찾아보기`, "멋진 성공담보다 실제로 어떤 일을 하는지 살펴보면 나와 맞는지 빨리 알 수 있어요."]],
  life: ["도구와 생활 경험", name => [`${name}을 오늘 맛볼 수 있는\n가장 쉬운 방법 찾기`, "새 도구를 사지 말고 지금 가진 것으로 10분 안에 해볼 수 있는 경험 하나를 골라보세요."]],
  health: ["기초 동작과 안전", name => [`${name} 초보자 동작을\n10분만 따라 해보기`, "몸이 편한 범위까지만 움직이세요. 힘든 정도보다 끝난 뒤 기분이 어떤지 살피는 게 중요해요."]],
  money: ["기초 용어와 위험", name => [`${name} 핵심 용어 3개를\n쉬운 말로 찾아보기`, "돈을 움직이기 전에 무엇이며 어떤 위험이 있는지 내 말로 설명할 수 있는지만 확인해보세요."]],
  relationship: ["이해와 작은 실천", name => [`${name}에서 바꾸고 싶은\n장면 하나 적어보기`, "누가 옳은지 판단하지 말고 언제, 어떤 일이 있었는지만 짧게 적어보세요."]]
};

const internalLessons = [
  {
    matches: path => /수능|대학수학능력시험/.test(path.name || path.category),
    title: "수능, 5분 안에 구조 이해하기",
    summary: "영상을 찾지 않아도 괜찮아요. 아래 설명을 읽고 문제 하나로 바로 확인해보세요.",
    points: [
      ["무엇을 보는 시험인가요?", "고등학교에서 배운 내용을 바탕으로 대학 공부에 필요한 사고력을 확인하는 시험이에요."],
      ["어떤 영역이 있나요?", "국어, 수학, 영어, 한국사, 탐구가 중심이고 제2외국어·한문을 선택할 수 있어요."],
      ["점수는 어떻게 보나요?", "원점수보다 표준점수, 백분위, 등급을 주로 활용해요. 영어와 한국사는 등급으로 표시되는 절대평가예요."],
      ["처음엔 무엇을 하나요?", "희망 대학의 반영 영역을 확인한 뒤, 최근 기출 한 회로 현재 위치를 파악하면 돼요."]
    ],
    example: "예: 수학 원점수가 같아도 시험 난이도에 따라 표준점수는 달라질 수 있어요.",
    question: "영어 성적은 수능에서 주로 어떻게 표시될까요?",
    options: ["백분위만 표시", "1~9등급으로 표시", "합격·불합격으로 표시"],
    answer: 1,
    correct: "맞아요. 영어는 절대평가이며 1~9등급으로 표시돼요.",
    incorrect: "영어는 절대평가예요. 점수 구간에 따라 1~9등급으로 표시됩니다."
  }
];

function getInternalLesson(path) {
  return internalLessons.find(lesson => lesson.matches(path));
}

function getCurrentTask(path) {
  const lesson = getInternalLesson(path);
  return lesson ? [lesson.title, lesson.summary] : path.tasks[appState.taskIndex % path.tasks.length];
}

function inferCustomArea(name) {
  return customAreaRules.find(([, pattern]) => pattern.test(name))?.[0] || "learning";
}

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readStoredNumber(key, fallback) {
  const storedValue = localStorage.getItem(key);
  if (storedValue === null) return fallback;
  const value = Number(storedValue);
  return Number.isFinite(value) ? value : fallback;
}

const appState = {
  area: localStorage.getItem("firststep-area") || "creative",
  path: localStorage.getItem("firststep-path") || "photo",
  previewPath: null,
  enrolledPaths: readStoredArray("firststep-enrolled-paths"),
  taskIndex: readStoredNumber("firststep-task", 0),
  completed: localStorage.getItem("firststep-completed") === "true",
  weekCount: readStoredNumber("firststep-week", 2),
  filter: "all"
};
if (!allPaths[appState.path]) appState.path = "photo";

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
let checklistCursor = new Date(today);
let checklistCompletions = {};
try { checklistCompletions = JSON.parse(localStorage.getItem("firststep-daily-checklist") || "{}"); } catch { checklistCompletions = {}; }
let aiChecklistCache = {};
try { aiChecklistCache = JSON.parse(localStorage.getItem("firststep-ai-checklists") || "{}"); } catch { aiChecklistCache = {}; }

const areaList = document.querySelector("#areaList");
const pathExplorer = document.querySelector("#pathExplorer");
const pathFilters = document.querySelector("#pathFilters");
const pathGrid = document.querySelector("#pathGrid");
const roadmapElement = document.querySelector("#roadmap");
const completeTaskButton = document.querySelector("#completeButton");
const toastElement = document.querySelector("#toast");
const pathPreview = document.querySelector("#pathPreview");
const previewStartButton = document.querySelector("#previewStartButton");
const myPathsList = document.querySelector("#myPathsList");
const dailyChecklist = document.querySelector("#dailyChecklist");

function getWeekKey() {
  const date = new Date();
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}

let productivityState = { week: getWeekKey(), goal: 3, completed: 0, focusSeconds: 0 };
try {
  const savedProductivity = JSON.parse(localStorage.getItem("firststep-productivity") || "null");
  if (savedProductivity?.week === getWeekKey()) productivityState = { ...productivityState, ...savedProductivity };
  else if (savedProductivity?.goal) productivityState.goal = savedProductivity.goal;
} catch { /* Start with a fresh weekly rhythm. */ }

const focusDuration = 15 * 60;
let focusRemaining = focusDuration;
let focusInterval = null;
let focusHasStarted = false;

const areaIntroductions = {
  creative: "머릿속 느낌을 눈에 보이는 결과로 바꾸는 분야예요. 잘해야 재미있는 게 아니라, 내 취향을 하나씩 발견할수록 더 하고 싶어져요.",
  learning: "세상을 보는 새 창을 하나 여는 일이에요. 어려운 이론보다 ‘아, 이런 뜻이구나’ 하는 작은 이해에서 재미가 시작돼요.",
  digital: "아이디어를 실제로 움직이게 만드는 분야예요. 처음엔 작은 버튼 하나, 짧은 자동화 하나만 만들어도 꽤 짜릿해요.",
  certificate: "막연한 공부를 눈에 보이는 목표로 바꿔줘요. 시험 전체보다 출제 지도를 먼저 보면 생각보다 길이 단순해져요.",
  career: "내가 잘하는 일을 더 선명하게 보여주는 연습이에요. 거창한 계획보다 지금 가진 경험 하나를 꺼내는 데서 시작해요.",
  life: "평범한 하루를 조금 더 맛있고 편안하게 만드는 기술이에요. 배운 것을 오늘 바로 써볼 수 있다는 게 가장 큰 재미예요.",
  health: "몸과 마음의 신호를 알아가는 분야예요. 힘들게 버티기보다 하고 나서 기분 좋은 정도를 찾으면 오래 이어져요.",
  money: "숫자 때문에 막막했던 내 생활을 이해하는 일이에요. 돈을 많이 알아야 하는 게 아니라, 지금 흐름 하나를 보는 것부터면 충분해요.",
  relationship: "나와 다른 사람을 조금 더 편하게 이해하는 연습이에요. 대화 한마디가 달라지는 작은 경험부터 시작할 수 있어요."
};

const pathOverviewTemplates = {
  creative: path => `${path.name}은 ${path.focus} 중심으로 생각을 빠르게 결과물로 바꾸는 분야예요. 표현 습관과 몰입 시간을 만들어 개인 생산성을 높일 수 있어요.`,
  learning: path => `${path.name}은 ${path.focus}의 핵심을 이해하고 문제 해결에 적용하는 분야예요. 학습 속도와 기억 효율을 높여 개인 생산성을 키울 수 있어요.`,
  digital: path => `${path.name}은 ${path.focus} 중심으로 실제로 작동하는 결과를 만드는 분야예요. 반복 작업을 줄이고 더 빠르게 결과물을 완성하는 데 도움이 돼요.`,
  certificate: path => `${path.name}은 ${path.focus}에 대한 지식과 활용 능력을 확인하는 시험이에요. 목표 중심의 학습 습관과 실무 역량을 만들어 개인 생산성을 높여요.`,
  career: path => `${path.name}은 ${path.focus} 중심으로 일의 방향과 성과를 만드는 분야예요. 우선순위와 실행력을 개선해 업무 생산성을 높일 수 있어요.`,
  life: path => `${path.name}은 ${path.focus} 중심으로 일상을 더 편리하게 만드는 분야예요. 생활의 반복 과정과 시간을 정리해 개인 생산성을 높일 수 있어요.`,
  health: path => `${path.name}은 ${path.focus} 중심으로 몸과 마음의 상태를 관리하는 분야예요. 체력과 회복 리듬을 만들어 집중 가능한 시간을 늘릴 수 있어요.`,
  money: path => `${path.name}은 ${path.focus} 중심으로 돈의 흐름과 선택 기준을 세우는 분야예요. 기록과 판단을 체계화해 재정 관리의 생산성을 높일 수 있어요.`,
  relationship: path => `${path.name}은 ${path.focus} 중심으로 사람을 더 잘 이해하는 분야예요. 소통 비용과 불필요한 갈등을 줄여 함께 일하고 생활하는 효율을 높여요.`
};

function getPathOverview(path) {
  return (pathOverviewTemplates[path.area] || pathOverviewTemplates.learning)(path);
}

function getProductivityRoadmap(path) {
  return path.roadmap || areaRoadmaps[path.area] || areaRoadmaps.learning;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function escapeChecklistHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]);
}

function getPathPlanColor(index) {
  return `hsl(${Math.round(index * 137.508) % 360} 52% 43%)`;
}

const dailyProgression = [
  ["핵심 이해", description => `${description}에 필요한 핵심을 확인하고 오늘 할 일을 한 문장으로 정리하기`],
  ["첫 시도", description => `${description}를 15분 동안 직접 시도하고 막힌 점 하나 표시하기`],
  ["반복 연습", description => `${description}를 어제보다 한 번 더 정확하게 반복하기`],
  ["실전 적용", description => `${description}를 실제 생활이나 작은 결과물에 적용하기`],
  ["변형 도전", description => `${description}의 조건이나 방법 하나를 바꿔 시도하기`],
  ["결과 만들기", description => `${description}의 결과를 남기고 배운 점 한 줄 기록하기`],
  ["주간 점검", description => `${description}에서 나아진 점과 다음에 보완할 점 하나씩 정리하기`]
];

function getProgressiveTask(path, dayOffset) {
  const roadmap = getProductivityRoadmap(path);
  const elapsedDays = Math.max(dayOffset, 0);
  const cycleLength = roadmap.length * dailyProgression.length;
  const cycle = Math.floor(elapsedDays / cycleLength);
  const cycleDay = elapsedDays % cycleLength;
  const stepIndex = Math.floor(cycleDay / dailyProgression.length);
  const [dailyLabel, createDescription] = dailyProgression[cycleDay % dailyProgression.length];
  const step = roadmap[stepIndex];
  return {
    stepTitle: `${step[0]}${cycle ? ` · 심화 ${cycle + 1}회차` : ""}`,
    title: `${step[0]} · ${dailyLabel}`,
    description: createDescription(step[1])
  };
}

function getAiChecklistKey() {
  return `${dateKey(checklistCursor)}:${appState.enrolledPaths.filter(pathKey => allPaths[pathKey]).join(",")}`;
}

function getDailyChecklistItems() {
  const dayOffset = Math.round((checklistCursor - today) / 86400000);
  const aiItems = aiChecklistCache[getAiChecklistKey()]?.items || [];
  return appState.enrolledPaths.filter(pathKey => allPaths[pathKey]).map((pathKey, pathIndex) => {
    const path = allPaths[pathKey];
    const generatedTask = aiItems.find(item => item.pathKey === pathKey);
    const task = generatedTask || getProgressiveTask(path, dayOffset);
    const completionKey = `${dateKey(checklistCursor)}:${pathKey}`;
    return {
      pathKey,
      pathName: path.name,
      color: getPathPlanColor(pathIndex),
      title: task.title,
      description: task.description,
      stepTitle: task.stepTitle,
      completionKey,
      completed: Boolean(checklistCompletions[completionKey])
    };
  });
}

function renderDailyChecklist() {
  const items = getDailyChecklistItems();
  const completedCount = items.filter(item => item.completed).length;
  const progress = items.length ? Math.round((completedCount / items.length) * 100) : 0;
  const isToday = dateKey(checklistCursor) === dateKey(today);
  const formattedDate = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(checklistCursor);

  document.querySelector("#checklistTitle").textContent = isToday ? "오늘의 입문 체크리스트" : "선택한 날의 입문 체크리스트";
  document.querySelector("#checklistDateLabel").textContent = `${formattedDate}${isToday ? " · 오늘" : ""}`;
  document.querySelector("#checklistProgressText").textContent = `${items.length}개 중 ${completedCount}개 완료`;
  const progressElement = document.querySelector("#checklistProgress");
  progressElement.setAttribute("aria-valuenow", String(progress));
  progressElement.querySelector("span").style.width = `${progress}%`;
  const aiResult = aiChecklistCache[getAiChecklistKey()];
  document.querySelector("#checklistSource").innerHTML = `<i data-lucide="${aiResult ? "sparkles" : "route"}"></i> ${aiResult ? "GPT 맞춤 추천" : "단계별 발전 추천"}`;
  dailyChecklist.innerHTML = items.length ? items.map(item => `
    <label class="daily-check-item ${item.completed ? "completed" : ""}" style="--plan-color:${item.color}">
      <input type="checkbox" data-checklist-key="${item.completionKey}" ${item.completed ? "checked" : ""}>
      <span class="daily-check-copy"><small>${escapeChecklistHtml(item.pathName)} · ${escapeChecklistHtml(item.stepTitle)}</small><strong>${escapeChecklistHtml(item.title)}</strong><span>${escapeChecklistHtml(item.description)}</span></span>
      <i data-lucide="${item.completed ? "check-circle-2" : "circle"}" aria-hidden="true"></i>
    </label>`).join("") : `<p class="daily-checklist-empty">먼저 관심 분야를 내 입문 분야에 추가해보세요.</p>`;
  lucide.createIcons();
}

function getCompletedCount(pathKey) {
  return Object.entries(checklistCompletions).filter(([key, completed]) => completed && key.endsWith(`:${pathKey}`)).length;
}

function isValidAiItem(item, pathKeys) {
  return item && pathKeys.includes(item.pathKey) && [item.title, item.description, item.stepTitle].every(value => typeof value === "string" && value.trim() && value.length <= 240);
}

async function requestAiChecklist() {
  const button = document.querySelector("#aiRecommendButton");
  const buttonLabel = button.querySelector("span");
  const pathKeys = appState.enrolledPaths.filter(pathKey => allPaths[pathKey]);
  if (!pathKeys.length || button.disabled) return;
  button.disabled = true;
  buttonLabel.textContent = "추천 만드는 중";
  try {
    const response = await fetch("/api/checklist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: dateKey(checklistCursor),
        dayOffset: Math.round((checklistCursor - today) / 86400000),
        paths: pathKeys.map(pathKey => {
          const path = allPaths[pathKey];
          return { pathKey, name: path.name, focus: path.focus, area: path.area, roadmap: getProductivityRoadmap(path), completedCount: getCompletedCount(pathKey) };
        })
      })
    });
    if (!response.ok) throw new Error("AI recommendation unavailable");
    const result = await response.json();
    if (!Array.isArray(result.items) || result.items.length !== pathKeys.length || !result.items.every(item => isValidAiItem(item, pathKeys))) {
      throw new Error("Invalid AI recommendation");
    }
    aiChecklistCache[getAiChecklistKey()] = { items: result.items, createdAt: new Date().toISOString() };
    localStorage.setItem("firststep-ai-checklists", JSON.stringify(aiChecklistCache));
    renderDailyChecklist();
    showAppToast("GPT가 오늘의 발전 과제를 추천했어요");
  } catch {
    showAppToast("AI 서버 연결 전이라 단계별 발전 추천을 유지해요");
  } finally {
    button.disabled = false;
    buttonLabel.textContent = "GPT로 맞춤 추천";
  }
}

function normalized(value) { return value.toLocaleLowerCase().replace(/\s+/g, ""); }
function matchingPaths(query = "") {
  const normalizedQuery = normalized(query);
  return Object.entries(allPaths).filter(([, path]) => {
    const matchesArea = query || path.area === appState.area;
    const matchesFilter = path.area !== "certificate" || appState.filter === "all" || path.group === appState.filter;
    return matchesArea && matchesFilter && normalized(`${path.name} ${path.category} ${path.focus} ${path.aliases}`).includes(normalizedQuery);
  });
}

function renderAreas(query = "") {
  const matchedAreas = new Set(matchingPaths(query).map(([, path]) => path.area));
  areaList.innerHTML = Object.entries(guideAreas).filter(([key]) => !query || matchedAreas.has(key)).map(([key, area]) => `
    <button class="area-card ${key === appState.area ? "active" : ""}" data-area="${key}">
      <span class="area-icon"><i data-lucide="${area.icon}"></i></span><span><strong>${area.label}</strong><small>${area.description}</small></span>
    </button>`).join("");
  areaList.querySelectorAll("[data-area]").forEach(button => button.addEventListener("click", () => selectArea(button.dataset.area)));
}

function renderPathFilters() {
  const showFilters = appState.area === "certificate";
  pathFilters.hidden = !showFilters;
  pathFilters.innerHTML = showFilters ? Object.entries(certificateGroups).map(([key, label]) => `
    <button class="certificate-filter ${key === appState.filter ? "active" : ""}" data-path-filter="${key}">${label}</button>`).join("") : "";
  pathFilters.querySelectorAll("[data-path-filter]").forEach(button => button.addEventListener("click", () => {
    appState.filter = button.dataset.pathFilter;
    renderExplorer(document.querySelector("#searchInput").value.trim());
  }));
}

function renderExplorer(query = "") {
  const entries = matchingPaths(query);
  const area = guideAreas[appState.area];
  document.querySelector("#pathCount").textContent = query ? `${entries.length}개의 검색 결과` : `${entries.length}개의 쉬운 시작점`;
  document.querySelector("#pathTitle").textContent = query ? `‘${query}’ 검색 결과예요` : `${area.label}, 무엇부터 해볼까요?`;
  document.querySelector("#pathDescription").textContent = appState.area === "certificate" ? "종류를 좁혀 찾고, 짧은 소개부터 편하게 읽어보세요." : "누르면 먼저 짧은 소개를 보여드려요. 마음이 갈 때만 시작하면 돼요.";
  renderPathFilters();
  pathGrid.innerHTML = entries.length ? entries.map(([key, path]) => `
    <button class="certificate-card ${key === appState.path ? "active" : ""}" data-path="${key}">
      <i data-lucide="${guideAreas[path.area].icon}"></i><div><strong>${path.name}</strong><small>${path.focus}</small></div><i class="chevron" data-lucide="chevron-right"></i>
    </button>`).join("") : `<button class="certificate-card" data-custom-path="${query.replace(/["<>]/g, "")}"><i data-lucide="sparkles"></i><div><strong>‘${query.replace(/["<>]/g, "")}’ 가이드 만들기</strong><small>목록에 없어도 쉬운 시작점을 만들어요</small></div><i class="chevron" data-lucide="chevron-right"></i></button>`;
  pathGrid.querySelectorAll("[data-path]").forEach(button => button.addEventListener("click", () => previewPathDetails(button.dataset.path)));
  pathGrid.querySelectorAll("[data-custom-path]").forEach(button => button.addEventListener("click", () => selectCustomPath(button.dataset.customPath)));
  lucide.createIcons();
}

function previewPathDetails(pathKey) {
  const path = allPaths[pathKey];
  appState.previewPath = pathKey;
  document.querySelector("#previewTitle").textContent = `${path.name}, 이런 재미가 있어요`;
  document.querySelector("#previewDescription").textContent = areaIntroductions[path.area];
  document.querySelector("#previewTaste").textContent = `첫 맛보기: ${path.tasks[0][0].replace("\n", " ")}`;
  const isEnrolled = appState.enrolledPaths.includes(pathKey);
  previewStartButton.classList.toggle("added", isEnrolled);
  previewStartButton.innerHTML = `<i data-lucide="${isEnrolled ? "check" : "plus"}"></i><span>${isEnrolled ? "내 목록에서 시작하기" : "이 분야 시작하기"}</span>`;
  pathPreview.hidden = false;
  pathGrid.querySelectorAll("[data-path]").forEach(card => card.classList.toggle("active", card.dataset.path === pathKey));
  lucide.createIcons();
  pathPreview.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function enrollPreviewPath() {
  const pathKey = appState.previewPath;
  if (!pathKey) return;
  if (!appState.enrolledPaths.includes(pathKey)) {
    appState.enrolledPaths.push(pathKey);
    localStorage.setItem("firststep-enrolled-paths", JSON.stringify(appState.enrolledPaths));
    showAppToast(`${allPaths[pathKey].name}을 내 입문 목록에 추가했어요`);
  }
  selectPath(pathKey);
  previewPathDetails(pathKey);
}

function renderMyPaths() {
  const validPaths = appState.enrolledPaths.filter(pathKey => allPaths[pathKey]);
  if (validPaths.length !== appState.enrolledPaths.length) {
    localStorage.setItem("firststep-enrolled-paths", JSON.stringify(validPaths));
  }
  appState.enrolledPaths = validPaths;
  document.body.classList.toggle("has-no-paths", validPaths.length === 0);
  document.querySelector("#myPathsCount").textContent = `${validPaths.length}개 · 눌러서 가이드 보기`;
  document.querySelector("#navPathsCount").textContent = validPaths.length;
  myPathsList.innerHTML = validPaths.length ? validPaths.map((pathKey, index) => {
    const path = allPaths[pathKey];
    return `<div class="my-path-row" style="--path-color:${getPathPlanColor(index)}"><button class="my-path ${pathKey === appState.path ? "active" : ""}" data-my-path="${pathKey}"><span class="my-path-icon"><i data-lucide="${guideAreas[path.area].icon}"></i></span><span><strong>${path.name}</strong><small>${path.focus}</small></span><i data-lucide="chevron-right"></i></button><button class="my-path-remove" data-remove-path="${pathKey}" aria-label="${path.name} 삭제"><i data-lucide="x"></i></button></div>`;
  }).join("") : `<p class="my-paths-empty">관심 분야를 눌러 짧은 소개를 읽고, 마음이 가면 내 목록에 담아보세요.</p>`;
  myPathsList.querySelectorAll("[data-my-path]").forEach(button => button.addEventListener("click", () => selectPath(button.dataset.myPath)));
  myPathsList.querySelectorAll("[data-remove-path]").forEach(button => button.addEventListener("click", () => removeEnrolledPath(button.dataset.removePath)));
  lucide.createIcons();
}

function removeEnrolledPath(pathKey) {
  const removedName = allPaths[pathKey].name;
  appState.enrolledPaths = appState.enrolledPaths.filter(key => key !== pathKey);
  if (appState.path === pathKey && appState.enrolledPaths.length) {
    appState.path = appState.enrolledPaths[0];
    appState.area = allPaths[appState.path].area;
    appState.taskIndex = 0;
    appState.completed = false;
    localStorage.setItem("firststep-path", appState.path);
    localStorage.setItem("firststep-area", appState.area);
    localStorage.setItem("firststep-task", "0");
    localStorage.setItem("firststep-completed", "false");
  }
  localStorage.setItem("firststep-enrolled-paths", JSON.stringify(appState.enrolledPaths));
  renderAll();
  showAppToast(`${removedName}을 내 목록에서 뺐어요`);
}

function renderCurrentPath() {
  const path = allPaths[appState.path];
  const lesson = getInternalLesson(path);
  const task = getCurrentTask(path);
  document.querySelector("#taskCategory").textContent = path.category;
  document.querySelector("#taskTitle").innerHTML = task[0].replace("\n", "<br />");
  document.querySelector("#taskDescription").textContent = task[1];
  document.querySelector("#taskDuration").textContent = lesson ? "약 5분" : "약 15분";
  document.querySelector("#changeTaskButton").hidden = Boolean(lesson);
  document.querySelector("#selectedGuideCategory").textContent = path.category;
  document.querySelector("#selectedGuideTitle").textContent = `${path.name || path.category}을 가볍게 시작해요`;
  document.querySelector("#selectedGuideDescription").textContent = getPathOverview(path);
  document.querySelector("#selectedGuideFocus").textContent = `핵심: ${path.focus}`;
  document.querySelector("#selectedGuideStart").textContent = task[0].replace("\n", " ");
  document.querySelector("#selectedGuideStartDescription").textContent = task[1];
  renderInternalLesson(lesson);
  document.querySelector("#agentMessage").textContent = `“${path.message}”`;
  document.querySelector("#todayVisual").style.backgroundImage = `url('${path.image}')`;
  roadmapElement.innerHTML = getProductivityRoadmap(path).map((step, index) => `<article class="roadmap-item"><span class="roadmap-number">${index + 1}</span><h3>${step[0]}</h3><p>${step[1]}</p><small>${step[2]}</small></article>`).join("");
  renderDailyChecklist();
  completeTaskButton.classList.toggle("done", appState.completed);
  completeTaskButton.querySelector("span").textContent = appState.completed ? "오늘 완료" : "해냈어요";
  renderProductivity();
}

function renderInternalLesson(lesson) {
  const lessonElement = document.querySelector("#internalLesson");
  lessonElement.hidden = !lesson;
  if (!lesson) return;

  document.querySelector("#lessonContent").innerHTML = `
    <div class="lesson-points">${lesson.points.map(([heading, body]) => `
      <section><strong>${heading}</strong><p>${body}</p></section>`).join("")}</div>
    <p class="lesson-example">${lesson.example}</p>`;
  document.querySelector("#lessonCheck").innerHTML = `
    <strong>${lesson.question}</strong>
    <div class="lesson-options">${lesson.options.map((option, index) => `
      <button type="button" data-lesson-answer="${index}">${option}</button>`).join("")}</div>`;
  const feedback = document.querySelector("#lessonFeedback");
  feedback.hidden = true;
  feedback.className = "lesson-feedback";
  document.querySelectorAll("[data-lesson-answer]").forEach(button => button.addEventListener("click", () => {
    const isCorrect = Number(button.dataset.lessonAnswer) === lesson.answer;
    document.querySelectorAll("[data-lesson-answer]").forEach(option => option.classList.remove("selected"));
    button.classList.add("selected");
    feedback.textContent = isCorrect ? lesson.correct : lesson.incorrect;
    feedback.className = `lesson-feedback ${isCorrect ? "correct" : "incorrect"}`;
    feedback.hidden = false;
  }));
}

function saveProductivity() {
  localStorage.setItem("firststep-productivity", JSON.stringify(productivityState));
}

function formatFocusTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function renderProductivity() {
  const path = allPaths[appState.path];
  const focusMinutesLabel = productivityState.focusSeconds > 0 && productivityState.focusSeconds < 60 ? "<1분" : `${Math.floor(productivityState.focusSeconds / 60)}분`;
  document.querySelector("#focusPathName").textContent = path.name || path.category;
  document.querySelector("#focusTaskLabel").textContent = getCurrentTask(path)[0].replace("\n", " ");
  document.querySelector("#weeklyCompleted").textContent = productivityState.completed;
  document.querySelector("#focusedMinutes").textContent = focusMinutesLabel;
  document.querySelector("#goalRate").textContent = `${Math.min(Math.round(productivityState.completed / productivityState.goal * 100), 100)}%`;
  document.querySelector("#weekCount").textContent = `${Math.min(productivityState.completed, productivityState.goal)}/${productivityState.goal}`;
  document.querySelector("#weekBar").style.width = `${Math.min(productivityState.completed / productivityState.goal * 100, 100)}%`;
  document.querySelector("#focusTimer").textContent = formatFocusTime(focusRemaining);
  document.querySelectorAll("[data-goal]").forEach(button => button.classList.toggle("active", Number(button.dataset.goal) === productivityState.goal));
  document.querySelector("#rhythmProgress").innerHTML = Array.from({ length: productivityState.goal }, (_, index) => `<span class="rhythm-step ${index < productivityState.completed ? "done" : ""} ${index === productivityState.completed ? "current" : ""}"></span>`).join("");
}

function stopFocusTimer() {
  clearInterval(focusInterval);
  focusInterval = null;
}

function finishFocusSession(completedNaturally = false) {
  const elapsed = completedNaturally ? focusDuration : focusDuration - focusRemaining;
  stopFocusTimer();
  if (elapsed > 0) {
    productivityState.focusSeconds += elapsed;
    saveProductivity();
    showAppToast(`${Math.max(1, Math.round(elapsed / 60))}분 집중을 기록했어요`);
  }
  focusRemaining = focusDuration;
  focusHasStarted = false;
  document.querySelector("#focusFinishButton").hidden = true;
  document.querySelector("#focusStartButton").innerHTML = `<i data-lucide="play"></i><span>집중 시작</span>`;
  renderProductivity();
  lucide.createIcons();
}

function toggleFocusTimer() {
  const button = document.querySelector("#focusStartButton");
  if (focusInterval) {
    stopFocusTimer();
    button.innerHTML = `<i data-lucide="play"></i><span>계속하기</span>`;
  } else {
    focusHasStarted = true;
    document.querySelector("#focusFinishButton").hidden = false;
    button.innerHTML = `<i data-lucide="pause"></i><span>잠시 멈춤</span>`;
    focusInterval = setInterval(() => {
      focusRemaining -= 1;
      document.querySelector("#focusTimer").textContent = formatFocusTime(focusRemaining);
      if (focusRemaining <= 0) finishFocusSession(true);
    }, 1000);
  }
  lucide.createIcons();
}

function selectArea(area) {
  appState.area = area;
  appState.filter = "all";
  const firstPath = Object.keys(allPaths).find(key => allPaths[key].area === area);
  if (firstPath) appState.path = firstPath;
  appState.taskIndex = 0;
  appState.completed = false;
  appState.previewPath = null;
  pathPreview.hidden = true;
  document.querySelector("#searchInput").value = "";
  localStorage.setItem("firststep-area", area);
  localStorage.setItem("firststep-path", appState.path);
  renderAll();
  pathExplorer.scrollIntoView({ behavior: "smooth", block: "center" });
}

function selectPath(path) {
  appState.path = path;
  appState.area = allPaths[path].area;
  appState.taskIndex = 0;
  appState.completed = false;
  localStorage.setItem("firststep-area", appState.area);
  localStorage.setItem("firststep-path", path);
  localStorage.setItem("firststep-task", "0");
  localStorage.setItem("firststep-completed", "false");
  setAppView("manage");
  renderAll(document.querySelector("#searchInput").value.trim());
  document.querySelector(".dashboard-grid").scrollIntoView({ behavior: "smooth", block: "center" });
}

function selectCustomPath(name) {
  const cleanName = name.trim();
  const key = `custom-${normalized(cleanName)}`;
  if (!allPaths[key]) {
    const area = inferCustomArea(cleanName);
    const [focus, createFirstTask] = customPathTemplates[area];
    const firstTask = createFirstTask(cleanName);
    allPaths[key] = {
      name: cleanName, focus, area, aliases: cleanName,
      category: `${cleanName} 입문`, image: areaImages[area],
      tasks: [firstTask, [`${cleanName} 입문 자료 하나를\n10분만 살펴보기`, "전부 이해하지 않아도 괜찮아요. 흥미로운 한 가지에만 표시해두세요."], ["오늘 발견한 재미를\n한 문장으로 남기기", "짧은 기록이 다음에 무엇을 해볼지 자연스럽게 알려줘요."]],
      message: `${cleanName}, 오늘은 잘하려 하지 말고 어떤 재미가 있는지 가볍게 맛보기만 해도 충분해요.`,
      roadmap: areaRoadmaps[area] || areaRoadmaps.learning
    };
    storedCustomPaths[key] = allPaths[key];
    localStorage.setItem("firststep-custom-paths", JSON.stringify(storedCustomPaths));
  }
  appState.area = allPaths[key].area;
  appState.previewPath = key;
  renderAreas(document.querySelector("#searchInput").value.trim());
  renderExplorer(document.querySelector("#searchInput").value.trim());
  previewPathDetails(key);
}

function showAppToast(message) {
  toastElement.querySelector("span").textContent = message;
  toastElement.classList.add("show");
  clearTimeout(showAppToast.timer);
  showAppToast.timer = setTimeout(() => toastElement.classList.remove("show"), 2400);
}

function renderAll(query = "") {
  renderAreas(query);
  renderExplorer(query);
  renderMyPaths();
  renderCurrentPath();
}

previewStartButton.addEventListener("click", enrollPreviewPath);
document.querySelector("#aiRecommendButton").addEventListener("click", requestAiChecklist);
dailyChecklist.addEventListener("change", event => {
  const input = event.target.closest("[data-checklist-key]");
  if (!input) return;
  if (input.checked) checklistCompletions[input.dataset.checklistKey] = true;
  else delete checklistCompletions[input.dataset.checklistKey];
  localStorage.setItem("firststep-daily-checklist", JSON.stringify(checklistCompletions));
  renderDailyChecklist();
});

completeTaskButton.addEventListener("click", () => {
  const isNewCompletion = !appState.completed;
  if (isNewCompletion) appState.weekCount = Math.min(appState.weekCount + 1, 5);
  appState.completed = true;
  if (isNewCompletion) {
    productivityState.completed += 1;
    saveProductivity();
  }
  localStorage.setItem("firststep-completed", "true");
  localStorage.setItem("firststep-week", String(appState.weekCount));
  renderCurrentPath();
  showAppToast("오늘의 한 걸음을 기록했어요");
});

document.querySelectorAll("[data-goal]").forEach(button => button.addEventListener("click", () => {
  productivityState.goal = Number(button.dataset.goal);
  saveProductivity();
  renderProductivity();
}));
document.querySelector("#focusStartButton").addEventListener("click", toggleFocusTimer);
document.querySelector("#focusFinishButton").addEventListener("click", () => finishFocusSession(false));

document.querySelector("#changeTaskButton").addEventListener("click", () => {
  const path = allPaths[appState.path];
  appState.taskIndex = (appState.taskIndex + 1) % path.tasks.length;
  appState.completed = false;
  localStorage.setItem("firststep-task", String(appState.taskIndex));
  localStorage.setItem("firststep-completed", "false");
  renderCurrentPath();
});

const globalSearch = document.querySelector("#searchInput");
globalSearch.addEventListener("input", event => {
  const query = event.target.value.trim();
  if (query) setAppView("explore");
  renderAreas(query);
  renderExplorer(query);
});
globalSearch.addEventListener("keydown", event => {
  if (event.key !== "Enter") return;
  const firstPath = pathGrid.querySelector("[data-path], [data-custom-path]");
  if (firstPath) firstPath.click();
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); globalSearch.focus(); }
});

document.querySelector("#saveRoadmapButton").addEventListener("click", event => {
  const button = event.currentTarget;
  button.classList.toggle("saved");
  button.querySelector("span").textContent = button.classList.contains("saved") ? "저장됨" : "가이드 저장";
  showAppToast(button.classList.contains("saved") ? "가이드를 저장했어요" : "저장을 취소했어요");
});

document.querySelector("#checklistPrevButton").addEventListener("click", () => {
  checklistCursor = addDays(checklistCursor, -1);
  renderDailyChecklist();
});
document.querySelector("#checklistNextButton").addEventListener("click", () => {
  checklistCursor = addDays(checklistCursor, 1);
  renderDailyChecklist();
});
document.querySelector("#checklistTodayButton").addEventListener("click", () => {
  checklistCursor = new Date(today);
  renderDailyChecklist();
});

const durationOptions = ["10분", "15분", "30분"];
const difficultyOptions = ["아주 가볍게", "조금 도전", "집중해서"];
function addOptionCycle(selector, options) {
  document.querySelector(selector).addEventListener("click", event => {
    const value = event.currentTarget.parentElement.querySelector("strong");
    value.textContent = options[(options.indexOf(value.textContent) + 1) % options.length];
  });
}
addOptionCycle("#timeButton", durationOptions);
addOptionCycle("#levelButton", difficultyOptions);

function setAppView(view) {
  document.body.dataset.view = view;
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === view));
  document.querySelector("#viewTitle").textContent = view === "explore" ? "입문할 분야 찾기" : "내 입문 분야 관리";
  if (view !== "explore" && globalSearch.value) {
    globalSearch.value = "";
    renderAreas();
    renderExplorer();
  }
  scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  setAppView("explore");
});
document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => {
  setAppView(button.dataset.view);
}));

renderAll();
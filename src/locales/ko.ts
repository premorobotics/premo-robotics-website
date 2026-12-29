/**
 * 한국어 사전 — 키 구조의 기준(source of truth)입니다.
 * en.ts 는 `Dictionary` 타입을 따르므로 키가 빠지면 타입 에러가 납니다.
 * 템플릿 변수는 {{ name }} 형식입니다.
 */
export const ko = {
  meta: {
    description:
      '프리모 로보틱스 — 제어 프로그램 없이 누구나 즉시 사용하는 지능형 이송 로봇 시스템',
  },

  nav: {
    technology: '핵심 기술',
    products: '제품',
    company: '회사 소개',
    notice: '공지사항',
    resources: '자료실',
    contact: '문의하기',
    openMenu: '메뉴 열기',
    switchLang: 'Switch to English',
    switchLangTitle: 'English',
    toDark: '야간 모드로 전환',
    toLight: '라이트 모드로 전환',
    dark: '야간 모드',
    light: '라이트 모드',
  },

  footer: {
    tagline1: '제어 프로그램 없이 누구나 즉시 사용하는',
    tagline2: '국내 최초 지능형 이송 로봇 시스템',
    quickLinks: '바로가기',
    contact: '연락처',
    address: '경기도 의왕시 경수대로 257, 대영골든밸리 1006호',
    copyright: '© {{ year }} 주식회사 프리모 로보틱스. All rights reserved.',
  },

  hero: {
    videoTitle: '프리모 로보틱스 소개 영상',
    eyebrow: 'Intelligent Transport System',
    sub1: '제어 프로그램 없이 누구나 즉시 사용하는',
    sub2: '국내 최초 지능형 이송 로봇 시스템',
    ctaProducts: '제품 살펴보기',
    ctaContact: '도입 문의',
    stats: [
      { value: '10', unit: '년+', label: 'R&D 연구개발' },
      { value: '3', unit: '-step', label: 'P·C·U 즉시 가동' },
      { value: '70', unit: '%', label: '전력 사용량 절감' },
      { value: '10', unit: 'MD', label: '이내 셋업 완료' },
    ],
  },

  intro: {
    eyebrow: 'About Premo Robotics',
    title1: '지능형 이송시스템의',
    title2: '새로운 표준',
    desc: '(주)프리모 로보틱스는 세계 최고 수준의 분산 제어기술을 바탕으로 시장의 핵심 플레이어들에게 그 가치를 입증하여 지능형 자동화의 미래를 주도하고 있습니다.',
    ctaProducts: '제품 자세히 보기',
    ctaContact: '문의하기',
    badges: [
      { value: '±20 μm', label: '반복 정밀도' },
      { value: '3,000 mm/s', label: '최고 속도' },
      { value: 'Moving Magnet', label: '구동 방식' },
      { value: 'Modular', label: '자유 확장' },
    ],
  },

  lineup: {
    eyebrow: 'Products',
    title: '제품 라인업',
    items: {
      pmms: {
        desc: '국내 최고의 제어기와 모듈 방식의 선형 무빙 마그넷 이송 제품. PMMS15(15 kg)·PMMS30(30 kg) 두 모델로 구성되며, 모듈 단위로 자유롭게 길이를 확장할 수 있습니다. 수량·모터 용량·크기·형태·재질·Elevation 추가까지 고객 공정에 맞춰 설계합니다.',
        tags: ['무빙 마그넷', 'Dual Hall Sensor', '모듈 확장'],
        imgAlt: 'PMMS 시리즈 3D 렌더',
      },
      pmxt: {
        desc: '경량 제품을 고속으로 다수의 무버를 이용해 이송할 수 있도록 개발된 시리즈. 모듈 추가를 통해 직선·곡선·순환 등 다양한 형태로 자유롭게 확장이 가능합니다. 롤러 가이드와 LM 가이드 중 공정에 맞는 옵션을 선택할 수 있습니다.',
        tags: ['CC-Link V2', 'EtherCAT', '롤러 / LM 가이드'],
        imgAlt: 'PMXT 시리즈 로봇 적용',
      },
      pmls: {
        desc: 'PMMS·PMXT의 성능과 기술력을 바탕으로 개발된 경제형 라인업. 전용 컨트롤러를 이용해 별도 드라이버·위치결정 장치가 불필요하며, Hall Sensor 내장으로 오염 환경에서도 안정적인 구동이 가능합니다.',
        tags: ['무빙 코일', 'CC-Link V2', '경제적 합리성'],
        imgAlt: 'PMLS Scaleless Linear',
      },
      lmd: {
        desc: '3축 모터를 제어할 수 있도록 개발된 스마트 드라이버. LMD1500간 고속 통신을 통해 시스템이 요구하는 수량에 따라 연속적인 확장이 가능하며, 다양한 형태와 길이의 시스템 구현이 가능합니다.',
        tags: ['3축 제어', 'CC-Link V2', 'EtherCAT'],
        imgAlt: 'LMD1500 컨트롤러',
      },
    },
  },

  news: {
    eyebrow: 'Newsroom',
    title: '언론 보도',
    sub: '프리모 로보틱스의 최신 소식과 기술을 국내 주요 매체에서 확인하세요.',
    readMore: '기사 보기',
    featuredAlt: 'AW2025 프리모 로보틱스 부스',
    items: {
      zdnet: {
        outlet: 'ZDNET',
        date: '2024. 3. 10',
        title: '프리모 로보틱스, AW2025 고속정밀 이송 시스템 선봬',
        desc: '프리모 로보틱스가 출품한 이번 전시품목은 무빙 마그넷 이송방식의 물류및 이송 솔루션인 PMMS와 PMXT다. PMMS는 장거리 이송이 끊임없이 가능하고 다수의 캐리어를 묶어서 제어하는 그룹 이송을 지원한다. PLC 하나로 장비나 PMMS를 제어한다.',
      },
      newspim: {
        outlet: '뉴스핌',
        date: '2025. 3. 10',
        title: '프리모로보틱스, 고속정밀 이송 시스템 ‘최초 공개’',
        desc: "프리모 로보틱스는 코엑스에서 열리는 ‘2025 스마트공장·자동화산업전(AW 2025)'에 참여한다",
      },
      kidd: {
        outlet: '산업일보',
        date: '2024. 10. 25',
        title: '분산 제어 기술 국산화… "수백 개 이송로봇 동시 제어"',
        desc: '병렬 컴퓨팅 기반 지능형 이송 시스템 전시. 구간별 분산 제어로 속도 저하 없이 전체 제조 라인 제어 가능, 이차전지 분야 중심 활용.',
      },
      fnnews: {
        outlet: '파이낸셜 뉴스',
        date: '2024. 10. 17',
        title: "프리모 로보틱스, '2024 로보월드' 참가",
        desc: 'PC프로그램 없이 작동하는 PLC 기반 자체 분산제어 기술과 스마트 드라이버 LMD 1500을 선보였습니다',
      },
    },
  },

  about: {
    eyebrow: 'About Us',
    title: '우리가 나아가는 방향',
    sub: '㈜프리모 로보틱스는 병렬 컴퓨팅 기반의 지능형 모션 제어 기술로 스마트 자동화의 새로운 기준을 만들어갑니다.',
    facts: [
      { value: '2022', label: '법인 설립' },
      { value: '10년+', label: '모션 제어 R&D' },
      { value: '2곳', label: '사업장 · 의왕 본사 / 수원' },
      { value: '4곳+', label: '납품 고객사' },
    ],
    cards: [
      {
        label: 'Mission',
        title: '미션',
        items: [
          {
            key: 'TECHNOLOGY',
            text: '고속 통신·병렬 컴퓨팅·모션 제어 기술의 융합으로 차세대 모션 시스템을 구현합니다.',
          },
          {
            key: 'CUSTOMER VALUE',
            text: '누구나 쉽고 빠르게 사용할 수 있는 지능형 모션 솔루션을 제공합니다.',
          },
        ],
      },
      {
        label: 'Vision',
        title: '목표',
        items: [
          {
            key: 'INDUSTRY EXPANSION',
            text: '물류·설비·자동화 산업 전반으로 스마트 솔루션을 확장합니다.',
          },
          {
            key: 'GLOBAL GROWTH',
            text: '세계 시장에서 신뢰받는 글로벌 스마트 모션 기업으로 성장합니다.',
          },
        ],
      },
    ],
  },

  history: {
    eyebrow: 'History',
    title: '프리모 로보틱스 연혁',
    sub1: 'No Coding — 제어 프로그램이 필요없는 모션.',
    sub2: '프리모 로보틱스는 과거에 없는 새로운 기술을 만들어갑니다.',
    years: '연도 선택',
    count: '{{ n }}건의 기록',
    key: '주요',
    groups: [
      {
        year: '2026',
        events: [
          {
            month: 'Apr',
            tag: '회사',
            title: '프리모 로보틱스',
            desc: '회사명 ‘피엠에프(PMF)’를 ‘프리모 로보틱스’로 변경',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: '회사',
            title: '무빙 마그넷캐리어 특허 등록',
            desc: '무빙 마그넷캐리어를 이용한 물품 이송 및 이송 시스템 특허 등록',
            highlight: true,
          },
        ],
      },
      {
        year: '2025',
        events: [
          {
            month: 'Nov',
            tag: '납품',
            title: '연구기관 평가설비',
            desc: '연구기관 평가설비 수주',
            highlight: false,
          },
          {
            month: 'Jul',
            tag: '납품',
            title: '식품분야설비',
            desc: '식품분야설비 시제품 수주',
            highlight: false,
          },
          {
            month: 'Jun',
            tag: '납품',
            title: '창업성장기술 개발 사업 과제',
            desc: '창업성장기술 개발 사업 과제 종료',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: '전시',
            title: '2025 AW 스마트공장·자동화산업전 참가',
            desc: '최신 소형 이송 시스템 PMXT 전시 및 다양한 물류·자동화 시스템 소개. 총 4개 고객사 납품 이력과 25년 신규 4건 수주 달성.',
            highlight: true,
          },
        ],
      },
      {
        year: '2024',
        events: [
          {
            month: 'Oct',
            tag: '전시',
            title: '2024 로보월드 전시회 참가 (킨텍스)',
            desc: '지능형 이송 시스템 기반 자동화 물류 이송 시스템 및 이송 로봇 전시. 다양한 업계 관계자 교류.',
            highlight: true,
          },
          {
            month: 'Sep',
            tag: '기술',
            title: 'PMXT 소형 순환형 로봇시스템 개발',
            desc: '타사 XTS 와 유사한, 50mm 마그넷 캐리어가 별도 간격 없이, 다수의 병렬 배치 및 이송이 가능한 시스템 개발 및 데모 구현',
            highlight: false,
          },
          {
            month: 'Aug',
            tag: '투자',
            title: '개인투자조합 제3자 유상증자 완료 — Seed 투자 마무리',
            desc: 'Seed 단계 투자 모집 종료. 지능형 이송 시스템 개발을 통해 세계 최고 수준의 자동화 물류 이송 시스템을 목표로 성장 지속.',
            highlight: false,
          },
          {
            month: 'Jul',
            tag: '기술',
            title: 'PMMS (순환형 로봇 시스템) 개발',
            desc: '타사 LMS 와 유사한, 무빙 마그넷 캐리어 기반의 모듈형 이송 시스템 모듈 출시',
            highlight: false,
          },
          {
            month: 'Jun',
            tag: 'R&D',
            title: '중소벤처기업부 디딤돌창업과제 R&D 협약 완료',
            desc: '이송 시스템 관련 특허 출원 및 SW 지적재산권 등록 완료.',
            highlight: true,
          },
          {
            month: 'May',
            tag: '납품',
            title: '이차전지 장비 선두 기업 — 선형 로봇 시스템 납품 완료',
            desc: '지능형 이송 시스템 자동화 라인에 선형 로봇 시스템 일체 납품.',
            highlight: true,
          },
          {
            month: 'Apr',
            tag: '기술',
            title: '모션제어저작권 등록',
            desc: '모션제어 저작권 등록 및 특허 등록',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: '기술',
            title: 'PMMS 48(순환형 로봇 시스템)',
            desc: '타사 마그넷 캐리어를 구동할 수 있는 48mm magnet pitch carrier 호환 시스템 개발 및 구현',
            highlight: false,
          },
          {
            month: 'Feb',
            tag: '수주',
            title: '협력 파트너사로부터 선형 로봇 시스템 수주',
            desc: '이차전지 장비 선두 기업 자동화 라인 전체 수주.',
            highlight: false,
          },
        ],
      },
      {
        year: '2023',
        events: [
          {
            month: 'Dec',
            tag: '사무실',
            title: '델타원 지식산업센터 사무실 추가 개설',
            desc: '신규 사무실 추가. 데모 및 로봇 개발 활성화.',
            highlight: false,
          },
          {
            month: 'Nov',
            tag: '투자',
            title: '제3자 배정 유상증자 약 완료',
            desc: '신규 인력 합류 및 시스템 개발 확대.',
            highlight: true,
          },
          {
            month: 'Sep',
            tag: '기술',
            title: '9축 순환형 로봇 시스템 개발',
            desc: '타 제어기와의 연계, PLC 의 유틸리티 프로그램만으로 구동하는 No Coding 운영 데모 구현',
            highlight: false,
          },
          {
            month: 'Aug',
            tag: '인증',
            title: '벤처기업 확인 (혁신성장 유형)',
            desc: '혁신성장 유형 벤처기업 인증 획득.',
            highlight: true,
          },
          {
            month: 'Jun',
            tag: '기술',
            title: '15축 양산용 로봇 시스템 개발',
            desc: '수원 고색동 로봇 사업 본부 내 데모',
            highlight: false,
          },
          {
            month: 'Q2',
            tag: '투자',
            title: '1차 Seed 투자 마무리',
            desc: '약 4억 5천만 원 자본 확보.',
            highlight: false,
          },
          {
            month: 'May',
            tag: '기술',
            title: '모션제어 스마트 드라이버 데모',
            desc: '모션제어 스마트 드라이버 데모 조립 완료.',
            highlight: false,
          },
          {
            month: 'Apr',
            tag: '설립',
            title: '수원 공장 개설',
            desc: '수원에 공장 설립.',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: '기술',
            title: '통합형 선형 로봇 모듈 개발',
            desc: '15축 Demo 시스템 구축',
            highlight: false,
          },
        ],
      },
      {
        year: '2022',
        events: [
          {
            month: 'Sep',
            tag: '설립',
            title: '로봇 사업본부 설립',
            desc: '수원 고색동 사업장 구축.',
            highlight: true,
          },
        ],
      },
    ],
  },

  location: {
    eyebrow: 'Location',
    title: '찾아오시는 길',
    address: '주소',
    phone: '전화',
    email: '이메일',
    postal: '우편번호 {{ code }}',
    naverMap: '네이버맵으로 보기',
    offices: {
      uiwang: {
        label: '의왕 본사',
        name: '대영골든밸리',
        address: '경기도 의왕시 경수대로 257',
        detail: '대영골든밸리 1006호',
        mapAlt: '의왕 사무소 지도 - 경기도 의왕시 경수대로 257',
      },
      suwon: {
        label: '수원 사무소',
        name: '래피젠 제 2공장',
        address: '경기도 수원시 권선구 산업로 155번길 205',
        detail: '래피젠 3층',
        mapAlt: '수원 사무소 지도 - 경기도 수원시 권선구 산업로 155번길 205',
      },
    },
  },

  tech: {
    eyebrow: 'Core Technology',
    title: '핵심 기술',
    sub: '병렬 컴퓨팅 기반 분산 제어 기술로, 복잡한 제어 프로그램 없이 누구나 즉시 운영할 수 있는 이송 시스템을 만듭니다.',
    cards: [
      {
        name: '제품의 노코딩 구현',
        desc: 'IT 기반의 모션·제어 시스템과 소프트웨어를 통합하여 복잡한 프로그램 없이 운영 가능',
      },
      {
        name: '쉽고 빠른 셋업',
        desc: 'Control Network 기반 모듈형 선형 로봇 시스템 PMMS로 누구나 쉽게 사용',
      },
      {
        name: '더욱 높은 운영 효율',
        desc: '전력 사용량 절감, 재사용 가능한 모듈 구조로 운영 효율 극대화',
      },
      {
        name: '커스텀 솔루션',
        desc: '다축 다중 헤드 기반 제어 기술로 조립·확장이 쉬워 다양한 산업에 유연하게 적용',
      },
    ],
  },

  techJourney: {
    eyebrow: 'R&D Journey',
    title1: '10년 이상의 연구개발과',
    title2: '지속적인 기술 투자',
    sub: '독자적인 병렬 컴퓨팅 기반 모션 제어 기술을 구축하였습니다',
    items: [
      {
        period: '2014 – 2018',
        tag: 'R&D',
        title: '기술 벤치마킹',
        desc: '정부지원사업 선진 장비사 제어기 벤치마킹 — 고속 다중 다축 제어 기술 개발',
      },
      {
        period: '2018 – 2022',
        tag: '개발',
        title: '자체 LMS 제어기 개발',
        desc: 'LMS 제어기 자체 개발 착수. 3축 LMS 제어기 상용 버전 개발 (FPGA & DSP)',
      },
      {
        period: '2022',
        tag: '설립',
        title: '법인 설립',
        desc: '프리모 로보틱스 법인 설립',
      },
      {
        period: '2023',
        tag: '성장',
        title: '벤처기업 인증 & 투자 유치',
        desc: '벤처기업 인증 및 중앙연구소 설립. 미래에셋 컴퍼니제어 투자 유치',
      },
      {
        period: '2024',
        tag: '출시',
        title: '제품 상용화',
        desc: '시제품 첫 수주 및 납품 성공. Smart Driver LMD 1500 상용 제품 출시. 15축 확장형 로봇 데모기 개발 완료',
      },
    ],
  },

  techArch: {
    eyebrow: 'Architecture',
    title1: '하드웨어와 소프트웨어가',
    title2: '완벽하게 통합된 기술',
    sub: '상위 제어기는 명령만 내리고, 각 드라이버가 스스로 판단해 Mover를 움직입니다. 항목을 선택하면 구조도에서 해당 계층을 볼 수 있습니다.',
    diagram: {
      caption: '프리모 분산 제어 구조',
      controller: 'PLC · 상위 제어기',
      controllerSub: '목표 위치만 전달',
      network: '고속 네트워크',
      networkSub: 'CC-Link V2 / EtherCAT',
      driver: 'Smart Driver',
      driverSub: '온보드 연산',
      track: '이송 트랙 — 모든 Mover가 독립적으로 이동',
    },
    cards: [
      {
        label: 'NETWORK',
        title: '네트워크 병렬 컴퓨팅',
        sub: '분산 제어 기술',
        body: '고속 네트워크 통신 기술과 다중 채널 통신에 기반하여 데이터 전송과 제어 명령을 효율적으로 처리하며, 시스템의 높은 신뢰성과 운용 효율성을 확보했습니다.',
      },
      {
        label: 'INTELLIGENCE',
        title: '온보드 인텔리전스',
        sub: '내장형 지능 소프트웨어',
        body: '온보드 인텔리전스와 고속 네트워크 인터페이스를 갖춘 모듈식 설계를 통해 수많은 Mover를 정밀하고 효율적으로 제어합니다.',
      },
      {
        label: 'MOVER CONTROL',
        title: 'Mover 중심 제어',
        sub: '모터가 아닌 Mover',
        body: '실시간으로 공유되는 정보와 분산제어를 통해, 중앙 집중식 모션 시스템의 복잡함을 없애고, 모든 Mover를 독립적으로 제어합니다.',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title1: '프로젝트를',
    title2: '시작하세요',
    sub: '프리모 로보틱스의 전문가가 최적의 이송 솔루션을 제안해드립니다.',
    emailLabel: '이메일',
    phoneLabel: '전화',
    addressLabel: '주소',
    address1: '경기도 의왕시 경수대로 257, 대영골든밸리 1006호, 16074',
    address2:
      '경기도 수원시 권선구 산업로 155번길 205, 래피젠 제 2공장 3층, 16648',
    name: '성함',
    namePlaceholder: '홍길동',
    company: '회사명',
    companyPlaceholder: '회사명을 입력해주세요',
    email: '이메일',
    emailPlaceholder: 'name@company.com',
    message: '문의 내용',
    messagePlaceholder:
      '도입 목적, 이송 거리·하중 등 공정 정보를 알려주시면 더 정확한 제안이 가능합니다.',
    errorMissing: '입력되지 않은 항목이 있습니다. 모든 필드를 확인해주세요.',
    success: '문의가 정상적으로 전송되었습니다.',
    submit: '문의 보내기',
    sending: '전송 중…',
  },

  board: {
    no: '번호',
    category: '분류',
    title: '제목',
    date: '작성일',
  },

  notice: {
    eyebrow: 'Notice',
    title: '공지사항',
    sub: '주식회사 프리모 로보틱스의 공지사항입니다.',
    admin: '관리자 공지 등록',
    empty: '등록된 공지사항이 없습니다.',
  },

  dataRoom: {
    eyebrow: 'Resources',
    title: '자료실',
    sub: '주식회사 프리모 로보틱스의 자료실입니다.',
    admin: '관리자 자료 등록',
    empty: '등록된 자료가 없습니다.',
  },

  applications: {
    eyebrow: 'Applications',
    title: '응용 분야',
    sub: '반도체, 식품, 연구기관 등 다양한 분야에서 Premo Robotics의 정밀 이송 시스템이 활용됩니다.',
    items: {
      app1: {
        title: '스마트 팩토리 이송 라인',
        desc: '로봇 암과 연계하여 다수의 무버가 협력하는 고속 선형 이송 라인을 구현합니다.',
      },
      app2: {
        title: '로터리 이송 시스템',
        desc: '원형 경로에서 다수의 로봇 암과 연동되는 복합 이송 시스템 구성이 가능합니다.',
      },
      app3: {
        title: '링형 모듈 확장 시스템',
        desc: 'PMXT 모듈의 확장성을 활용한 링형 레이아웃으로 공간 효율을 극대화합니다.',
      },
    },
  },

  productDetail: {
    drawingAlt: '{{ name }} 도면',
    viewDrawing: '{{ name }} 도면 크게 보기',
    viewLarger: '이미지 크게 보기',
    download: '이미지 다운로드',
    close: '닫기',
    lightbox: '도면 전체화면',
    items: {
      pmms: {
        tagline: '고정밀 선형 무빙 마그넷 이송 시스템',
        desc: `국내 최고의 제어기와 모듈 방식의 선형 무빙 마그넷 이송 제품입니다.
PMMS15(15 kg)·PMMS30(30 kg) 두 모델로 구성되며, 모듈 단위로 자유롭게 길이를 확장할 수 있습니다.
수량·모터 용량·크기·형태·재질·Elevation 추가까지 고객 공정에 맞춰 설계합니다.`,
        specs: [
          { label: '최고 속도', value: '3,000 mm/s' },
          { label: '최대 가속도', value: '2.4 G' },
          { label: '반복 정밀도', value: '±20 μm' },
          { label: '가반 하중', value: '15 / 30 kg' },
          { label: '구동 방식', value: '무빙 마그넷' },
          { label: '위치 검출', value: 'Dual Hall Sensor' },
          { label: '마그넷 Pole 피치', value: '30 mm' },
          { label: '모듈 전원', value: 'DC 120V, 11.4A' },
        ],
        tags: [
          '무빙 마그넷',
          'Dual Hall Sensor',
          '모듈 확장',
          '코어 타입 리니어 모터',
        ],
      },
      pmxt: {
        tagline: '다수 무버 고속 이송 모듈 확장형 시스템',
        desc: `경량 제품을 고속으로 다수의 무버를 이용해 이송할 수 있도록 개발된 시리즈입니다.
모듈 추가를 통해 직선·곡선·순환 등 다양한 형태로 자유롭게 확장이 가능합니다.
롤러 가이드와 LM 가이드 중 공정에 맞는 옵션을 선택할 수 있습니다.`,
        specs: [
          { label: '최고 속도', value: '3 m/s' },
          { label: '최대 가속도', value: '2 G' },
          { label: '반복 정밀도', value: '±20 μm' },
          { label: '확장 방식', value: '모듈 확장' },
          { label: '구동 방식', value: '무빙 마그넷' },
          { label: '위치 검출', value: 'Dual Hall Sensor' },
          { label: '통신 방식', value: 'CC-Link V2 / EtherCAT' },
          { label: '가이드 옵션', value: '롤러 / LM Guide' },
        ],
        tags: ['CC-Link V2', 'EtherCAT', '롤러 / LM Guide', '모듈 확장'],
      },
      pmls: {
        tagline: '정밀·편의 그대로, 경제성을 더한 라인업',
        desc: `PMMS·PMXT의 성능과 기술력을 바탕으로 개발된 경제형 라인업입니다.
전용 컨트롤러를 이용해 별도 드라이버·위치결정 장치가 불필요하며,
Hall Sensor 내장으로 오염 환경에서도 안정적인 구동이 가능합니다.`,
        specs: [
          { label: '가반 하중', value: '15 kg' },
          { label: '최고 속도', value: '3,000 mm/s' },
          { label: '최대 가속도', value: '2.4 G' },
          { label: '반복 정밀도', value: '±10 μm' },
          { label: '구동 방식', value: '무빙 코일' },
          { label: '위치 검출', value: 'Dual Hall Sensor' },
          { label: '통신 방식', value: 'CC-Link V2 / EtherCAT' },
          { label: '외형', value: '360 × 300 × 148 mm' },
        ],
        tags: ['무빙 코일', 'CC-Link V2', 'EtherCAT', '경제적 합리성'],
      },
      lmd: {
        tagline: '3축 제어 · 연속 확장 가능 스마트 드라이버',
        desc: `3축의 모터를 제어할 수 있도록 개발된 스마트 드라이버입니다.
LMD1500간 고속 통신을 통해 시스템이 요구하는 수량에 따라 연속적인 확장이 가능하며,
다양한 형태와 길이의 시스템 구현이 가능합니다.`,
        specs: [
          { label: '외형 사이즈 (상면)', value: '198 × 164 mm' },
          { label: '외형 사이즈 (정면)', value: '195.4 × 81.3 mm' },
          { label: '외형 사이즈 (측면)', value: '143.3 × 78 mm' },
          { label: '제어 전원', value: '12VDC 1A 이상' },
          { label: '구동 입력', value: '24~400 VDC' },
          { label: '구동 출력', value: '120VAC 3Phase' },
          { label: '위치 검출', value: '내부 인코더' },
          { label: '통신 방식', value: 'CC-Link V2 / EtherCAT' },
        ],
        tags: ['3축 제어', 'CC-Link V2', 'EtherCAT', '연속 확장'],
      },
    },
  },

  videos: {
    eyebrow: 'Videos',
    title: '제품 소개 영상',
    sub: 'PMMS Robot 시스템의 주요 기능과 현장 적용 사례를 영상으로 확인하세요.',
    play: '{{ title }} 재생',
    items: {
      lms108: {
        tag: '현장 적용',
        title: '국책 과제 LMS 멀티축 제어 수행 완',
        description:
          '미쯔비시 PLC 1세트 CC-LINK V2 제어 구성\n단일 PLC 모션108축 제어 / 이송 무버 104개 가동 영상 (LMS 기준 기존 92축 최다 제어 기록 / 경신 108축)\n속도 1.2M/s / 3M/s 가능',
      },
      robotworld2024: {
        tag: '현장 적용',
        title: '피엠에프 물류 시스템 (로보월드 2024, 전시회) 동영상',
        description:
          '전체 물류 시스템은 PLC 하나로 구성, 모션 및 물류 전체를 구동할 수 있도록 하였습니다. 물류의 반입과 반출구를 자유롭게 구성할 수 있으며, 모든 모션은 케이블 없는 마그넷 캐리어를 이용하였습니다',
      },
      rockwell: {
        tag: '제품 소개',
        title: 'Battery Line RockWell 연동 제어 영상',
        description:
          '좌측 PMF LMS / 우측 RockWell LMS 연동 제어\n자사 제어기로 RockWell LMS 모듈 제어 영상',
      },
      groupMove: {
        tag: '제품 소개',
        title: '무빙 마그넷 캐리어 그룹 이동 기능 및 초소형 이송 시스템',
        description:
          '국내 유일한 동기식 그룹 이동을 지원\n5키로 이하의 제품 에 적합한 소형 이송 시스템 동영상, 이송 무버는 54mm 폭으로 구성됨\n개별 캐리어가 그룹으로 묶여서, 일정 간격으로 자유롭게 이동하는 기능을 선택하여 사용',
      },
      xts: {
        tag: '제품 소개',
        title: 'PMXT-XTS 제어기 데모 동영상',
        description: '하이비젼시스템 데모장비 테스트 동영상',
      },
      scaleless: {
        tag: '제품 소개',
        title: 'Video ScaleLess Linear Dual Synchronous Driving',
        description: '',
      },
    },
  },
};

export type Dictionary = typeof ko;

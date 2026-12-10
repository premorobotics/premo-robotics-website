/**
 * 화면에 표시되는 문구(설명·태그·스펙 등)는 src/locales/ko.ts · en.ts 에서 관리합니다.
 * 이 파일은 id·이미지 등 구조 데이터의 기준이며, 아래 텍스트 필드는
 * 라우트에 연결되지 않은 레거시 컴포넌트에서만 사용됩니다.
 */
// src/data/content.ts

export interface Product {
  tag: string;
  featured: boolean;
  title: string;
  desc: string;
  imgKey: string;
  chips: string[];
}

export interface TimelineEvent {
  month: string;
  text: string;
}

export interface TimelineGroup {
  year: string;
  events: TimelineEvent[];
}

export interface AppItem {
  imgKey: string;
  title: string;
  desc: string;
}

export interface SpecTable {
  caption: string;
  rows: [string, string][];
}

export const products: Product[] = [
  {
    tag: 'PMMS Series',
    featured: true,
    title: '무빙 마그넷 선형 이송 시스템',
    desc: '코어 타입 리니어 모터 기반 고정밀 이송 시스템. Hall Sensor 방식 내장 Encoder로 오염 환경에서도 안정적인 구동이 가능합니다.',
    imgKey: 'pmms',
    chips: ['PMMS 15 · 30', '±20㎛ 정밀도', '3,000mm/s', '2.4G 가속'],
  },
  {
    tag: 'PMXT Series',
    featured: false,
    title: '모듈 확장형 이송 시스템',
    desc: '경량 제품을 고속·다수 무버로 이송. 모듈 추가를 통해 다양한 형태로 손쉽게 확장 가능합니다.',
    imgKey: 'pmxt',
    chips: ['최고속 3m/s', 'EtherCAT', 'CC-Link V2'],
  },
  {
    tag: 'LMD1500 Controller',
    featured: false,
    title: '고속통신 모터 컨트롤러',
    desc: '3축 모터 제어 가능. 컨트롤러 간 고속통신으로 시스템 요구에 따라 연속 확장이 가능합니다.',
    imgKey: 'ctrl',
    chips: ['3축 제어', '24~400 VDC', 'EtherCAT'],
  },
];

export const timeline: TimelineGroup[] = [
  {
    year: '2022',
    events: [{ month: '09월', text: '(주)피엠에프 법인 설립' }],
  },
  {
    year: '2023',
    events: [
      { month: '04월', text: '수원 공장 개설' },
      { month: '05월', text: '모션제어 스마트 드라이버 데모' },
      { month: '08월', text: '벤처기업 인증' },
      { month: '12월', text: '중앙 연구소 설립 · Seed 투자 유치' },
    ],
  },
  {
    year: '2024',
    events: [
      { month: '02월', text: '시제품 첫 수주 (장비 분야) · 특허 출원' },
      { month: '05월', text: '시제품 첫 납품' },
      { month: '08월', text: 'LMD 제품 수주 (기계 분야)' },
      { month: '09월', text: '개인투자조합 2호·3호 투자유치' },
      { month: '12월', text: 'VC 투자유치' },
    ],
  },
  {
    year: '2025',
    events: [
      { month: '03월', text: 'PMXT 시제품 첫 수주' },
      { month: '06월', text: '창업성장기술개발사업 과제 종료' },
      { month: '07월', text: '식품분야 설비 시제품 수주' },
      { month: '11월', text: '연구기관 평가설비 수주' },
    ],
  },
];

export const apps: AppItem[] = [
  {
    imgKey: 'app1',
    title: '스마트 팩토리 이송 라인',
    desc: '로봇 암과 연계하여 다수의 무버가 협력하는 고속 선형 이송 라인을 구현합니다.',
  },
  {
    imgKey: 'app2',
    title: '로터리 이송 시스템',
    desc: '원형 경로에서 다수의 로봇 암과 연동되는 복합 이송 시스템 구성이 가능합니다.',
  },
  {
    imgKey: 'app3',
    title: '링형 모듈 확장 시스템',
    desc: 'PMXT 모듈의 확장성을 활용한 링형 레이아웃으로 공간 효율을 극대화합니다.',
  },
];

export const specTables: SpecTable[] = [
  {
    caption: 'PMMS Series 기본 사양',
    rows: [
      ['구동방식', '무빙 마그넷 / 코어타입 리니어 모터'],
      ['위치 검출', '내부 인코더 (Dual Hall Sensor)'],
      ['가반하중', '15kg / 30kg'],
      ['최고 속도', '3,000 mm/s'],
      ['최대 가속도', '2.4 G'],
      ['반복위치 정밀도', '±20 ㎛'],
      ['마그넷 Pole 피치', '30 mm'],
    ],
  },
  {
    caption: '모듈 / 제어기 사양',
    rows: [
      ['모듈 외형 (PMMS15)', '972 × 90 × 82 mm'],
      ['모듈 무게', '14.5 kg / 18 kg'],
      ['전원 용량', 'DC 120V, 11.4A/module'],
      ['제어기 외형', '170 × 140 × 80 mm'],
      ['파워유닛 입력', 'AC 220V 단상 40A × 2'],
      ['파워유닛 출력', 'DC 12V 17A / DC 120V 50A'],
    ],
  },
  {
    caption: 'LMD1500 Controller 사양',
    rows: [
      ['외형 사이즈', '184 × 147 × 78 mm'],
      ['구동 입력전압', '24 ~ 400 VDC'],
      ['구동 출력전압', '120 VAC 3Phase'],
      ['통신방식', 'CC Link v2, EtherCAT'],
    ],
  },
];

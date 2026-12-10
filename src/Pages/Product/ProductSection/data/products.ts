/**
 * 화면에 표시되는 문구(설명·태그·스펙 등)는 src/locales/ko.ts · en.ts 에서 관리합니다.
 * 이 파일은 id·이미지 등 구조 데이터의 기준이며, 아래 텍스트 필드는
 * 라우트에 연결되지 않은 레거시 컴포넌트에서만 사용됩니다.
 */
import type { Product, GalleryItem, Stat } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'pmms',
    category: 'Moving Magnet Series',
    name: 'PMMS Series',
    subtitle: 'PMMS 15 / PMMS 30',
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
    heroImg: '/images/pmms-3d.jpg',
    drawingImg: '/images/pmms15-drawing.png',
    drawingFile: '/images/pmms15-drawing.png',
    drawingLabel: 'PMMS15 도면 다운로드',
    variant: 'light',
  },
  {
    id: 'pmxt',
    category: 'Multi-Mover Series',
    name: 'PMXT Series',
    subtitle: 'PMXT',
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
    heroImg: '/images/pmxt-oval.png',
    drawingImg: '/images/pmxt-drawing.png',
    drawingFile: '/images/pmxt-drawing.png',
    drawingLabel: 'PMXT 도면 다운로드',
    variant: 'gray',
  },
  {
    id: 'pmls',
    category: 'Scaleless Linear — Economy',
    name: 'PMLS Series',
    subtitle: 'PMLS 15',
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
    heroImg: '/images/scaleless.png',
    drawingImg: '/images/pmls-drawing.png',
    drawingFile: '/images/pmls-drawing.png',
    drawingLabel: 'PMLS 도면 다운로드',
    variant: 'light',
  },
  {
    id: 'lmd',
    category: 'Controller — Smart Driver',
    name: 'LMD 1500',
    subtitle: 'LMD-1500',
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
    heroImg: '/images/lmd-3d.png',
    drawingImg: '/images/lmd-drawing.png',
    drawingFile: '/images/lmd-drawing.png',
    drawingLabel: 'LMD-1500 도면 다운로드',
    variant: 'gray',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    img: '/images/pmms-real.jpg',
    alt: '클린룸 설치',
    label: '클린룸 설치 사례',
  },
  {
    img: '/images/pmxt-oval.png',
    alt: 'PMXT 순환 레이아웃',
    label: 'PMXT 순환 구성',
    imgStyle: 'object-fit:contain;background:#1a1a1a;padding:20px',
  },
  {
    img: '/images/factory.png',
    alt: '스마트팩토리 적용',
    label: '스마트팩토리 적용',
  },
  {
    img: '/images/hero-bg.jpg',
    alt: '이송 시스템 비전',
    label: '미래 물류 이송 시스템',
  },
];

export const STATS: Stat[] = [
  { value: '3,000', suffix: ' mm/s', label: '최고 이송 속도' },
  { value: '±20', suffix: ' μm', label: '반복 위치 정밀도' },
  { value: '2.4', suffix: ' G', label: '최대 가속도' },
  { value: '70', suffix: '%+', label: '전력 사용량 절감' },
];

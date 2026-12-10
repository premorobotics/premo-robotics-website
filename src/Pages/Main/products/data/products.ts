/**
 * 화면에 표시되는 문구(설명·태그·스펙 등)는 src/locales/ko.ts · en.ts 에서 관리합니다.
 * 이 파일은 id·이미지 등 구조 데이터의 기준이며, 아래 텍스트 필드는
 * 라우트에 연결되지 않은 레거시 컴포넌트에서만 사용됩니다.
 */
import type { ProductSection, GalleryItem, Stat } from '../types';

export const PRODUCTS: ProductSection[] = [
  {
    id: 'pmms',
    eyebrow: 'Flagship · Moving Magnet',
    name: 'PMMS Series',
    desc: `국내 최고의 제어기와 모듈 방식의 선형 무빙 마그넷 이송 제품.
PMMS15(15 kg)·PMMS30(30 kg) 두 모델로 구성되며,
모듈 단위로 자유롭게 길이를 확장할 수 있습니다.
수량·모터 용량·크기·형태·재질·Elevation 추가까지
고객 공정에 맞춰 설계합니다.`,
    specs: [
      { label: '최고 속도', value: '3,000 mm/s' },
      { label: '최대 가속도', value: '2.4 G' },
      { label: '반복 정밀도', value: '±20 μm' },
      { label: '가반 하중', value: '15 / 30 kg' },
    ],
    tags: ['무빙 마그넷', 'Dual Hall Sensor', '모듈 확장'],
    img: '/images/pmms-3d.jpg',
    imgAlt: 'PMMS 시리즈 3D 렌더',
    variant: 'light',
    reverse: false,
  },
  {
    id: 'pmxt',
    eyebrow: 'Multi-Mover · Expandable',
    name: 'PMXT Series',
    desc: `경량 제품을 고속으로 다수의 무버를 이용해 이송할 수 있도록 개발된 시리즈.
모듈 추가를 통해 직선·곡선·순환 등 다양한 형태로 자유롭게 확장이 가능합니다.
롤러 가이드와 LM 가이드 중 공정에 맞는 옵션을 선택할 수 있습니다.`,
    specs: [
      { label: '최고 속도', value: '3 m/s' },
      { label: '최대 가속도', value: '2 G' },
      { label: '반복 정밀도', value: '±20 μm' },
      { label: '확장 방식', value: '모듈 확장' },
    ],
    tags: ['CC-Link V2', 'EtherCAT', '롤러 / LM 가이드'],
    img: '/images/pmxt-oval.png',
    imgAlt: 'PMXT 시리즈 로봇 적용',
    variant: 'gray',
    reverse: true,
  },
  {
    id: 'pmls',
    eyebrow: 'Scaleless Linear · Economy',
    name: 'PMLS Series',
    desc: `PMMS·PMXT의 성능과 기술력을 바탕으로 개발된 경제형 라인업.
전용 컨트롤러를 이용해 별도 드라이버·위치결정 장치가 불필요하며,
Hall Sensor 내장으로 오염 환경에서도 안정적인 구동이 가능합니다.`,
    specs: [
      { label: '가반 하중', value: '15 kg' },
      { label: '최고 속도', value: '3,000 mm/s' },
      { label: '최대 가속도', value: '2.4 G' },
      { label: '반복 정밀도', value: '±10 μm' },
    ],
    tags: ['무빙 코일', 'CC-Link V2', '경제적 합리성'],
    img: '/images/scaleless.png',
    imgAlt: 'PMLS Scaleless Linear',
    imgStyle: 'object-fit:contain;background:#fff;padding:32px',
    variant: 'light',
    reverse: false,
  },
  {
    id: 'lmd',
    eyebrow: 'Controller · Smart Driver',
    name: 'LMD 1500',
    desc: `3축 모터를 제어할 수 있도록 개발된 스마트 드라이버.
LMD1500간 고속 통신을 통해 시스템이 요구하는 수량에 따라
연속적인 확장이 가능하며, 다양한 형태와 길이의 시스템 구현이 가능합니다.`,
    specs: [
      { label: '외형 사이즈', value: '184×147×78 mm' },
      { label: '구동 입력', value: '24~400 VDC' },
      { label: '구동 출력', value: '120VAC 3Phase' },
      { label: '제어 전원', value: '12VDC 1A+' },
    ],
    tags: ['3축 제어', 'CC-Link V2', 'EtherCAT'],
    img: '/images/lmd-3d.png',
    imgAlt: 'LMD1500 컨트롤러',
    imgStyle: 'object-fit:contain;background:#fff;padding:10px',
    variant: 'gray',
    reverse: true,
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

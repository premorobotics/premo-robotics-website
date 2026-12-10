import type { ProductSection } from '../types';

// 설명·태그 등 화면 문구는 src/locales/{ko,en}.ts 의 `lineup.items` 에 있습니다.
export const PRODUCTS: ProductSection[] = [
  {
    id: 'pmms',
    eyebrow: 'Flagship · Moving Magnet',
    name: 'PMMS Series',
    img: '/images/pmms-3d.jpg',
  },
  {
    id: 'pmxt',
    eyebrow: 'Multi-Mover · Expandable',
    name: 'PMXT Series',
    img: '/images/pmxt-oval.png',
  },
  {
    id: 'pmls',
    eyebrow: 'Scaleless Linear · Economy',
    name: 'PMLS Series',
    img: '/images/scaleless.png',
  },
  {
    id: 'lmd',
    eyebrow: 'Controller · Smart Driver',
    name: 'LMD 1500',
    img: '/images/lmd-3d.png',
  },
];

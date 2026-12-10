import type { Product } from '../types';

// 태그라인·설명·스펙·태그 등 화면 문구는 src/locales/{ko,en}.ts 의 `productDetail.items` 에 있습니다.
export const PRODUCTS: Product[] = [
  {
    id: 'pmms',
    name: 'PMMS Series',
    subtitle: 'PMMS 15 / PMMS 30',
    heroImg: '/images/pmms-3d.jpg',
    drawingImg: '/images/pmms15-drawing.png',
    drawingFile: '/images/pmms15-drawing.png',
    variant: 'light',
  },
  {
    id: 'pmxt',
    name: 'PMXT Series',
    subtitle: 'PMXT',
    heroImg: '/images/pmxt-oval.png',
    drawingImg: '/images/pmxt-drawing.png',
    drawingFile: '/images/pmxt-drawing.png',
    variant: 'gray',
  },
  {
    id: 'pmls',
    name: 'PMLS Series',
    subtitle: 'PMLS 15',
    heroImg: '/images/scaleless.png',
    drawingImg: '/images/pmls-drawing.png',
    drawingFile: '/images/pmls-drawing.png',
    variant: 'light',
  },
  {
    id: 'lmd',
    name: 'LMD 1500',
    subtitle: 'LMD-1500',
    heroImg: '/images/lmd-3d.png',
    drawingImg: '/images/lmd-drawing.png',
    drawingFile: '/images/lmd-drawing.png',
    variant: 'gray',
  },
];

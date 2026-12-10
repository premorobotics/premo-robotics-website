import type { Dictionary } from '../../../../locales/ko';

/** Product detail section. Text (tagline, desc, specs, tags) lives in `productDetail.items`. */
export interface Product {
  id: keyof Dictionary['productDetail']['items'];
  name: string;
  subtitle: string;
  heroImg: string;
  drawingImg: string;
  drawingFile: string;
  variant: 'light' | 'gray';
}

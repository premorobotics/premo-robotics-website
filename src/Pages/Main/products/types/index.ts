import type { Dictionary } from '../../../../locales/ko';

/** Card on the main page. Text (desc, tags, alt) lives in `lineup.items`. */
export interface ProductSection {
  id: keyof Dictionary['lineup']['items'];
  eyebrow: string;
  name: string;
  img: string;
}

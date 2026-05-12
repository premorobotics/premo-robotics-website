export interface Spec {
  label: string;
  value: string;
}

export interface ProductSection {
  id: string;
  eyebrow: string;
  name: string;
  desc: string;
  specs: Spec[];
  tags: string[];
  img: string;
  imgAlt: string;
  imgStyle?: string;
  variant: "light" | "dark" | "gray";
  reverse: boolean;
}

export interface GalleryItem {
  img: string;
  alt: string;
  label: string;
  imgStyle?: string;
}

export interface Stat {
  value: string;
  suffix: string;
  label: string;
}

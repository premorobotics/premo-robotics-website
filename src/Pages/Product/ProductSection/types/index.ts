export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  category: string;
  name: string;
  subtitle: string;
  tagline: string;
  desc: string;
  specs: Spec[];
  tags: string[];
  heroImg: string;
  drawingImg: string;
  drawingFile: string;
  drawingLabel: string;
  variant: "light" | "dark" | "gray";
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

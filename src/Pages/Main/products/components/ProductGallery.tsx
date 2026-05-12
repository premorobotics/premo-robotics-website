import { Component, For } from "solid-js";
import type { GalleryItem } from "../types";
import "./ProductGallery.css";

interface Props {
  items: GalleryItem[];
}

const ProductGallery: Component<Props> = (props) => (
  <div class="gallery-strip">
    <For each={props.items}>
      {(item) => (
        <div class="gs-item">
          <img
            src={item.img}
            alt={item.alt}
            style={item.imgStyle ?? ""}
          />
          <div class="gs-overlay">
            <span class="gs-label">{item.label}</span>
          </div>
        </div>
      )}
    </For>
  </div>
);

export default ProductGallery;

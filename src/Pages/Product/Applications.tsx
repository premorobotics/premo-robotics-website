// src/components/Applications.tsx
import { Component, For } from "solid-js";
import { apps, AppItem } from "../data/content";
import { IMGS, ImgKey } from "../../assets/images";
import { useReveal } from "../hooks/useReveal";
import styles from "./Applications.module.css";

interface AppCardProps {
  item: AppItem;
}

const AppCard: Component<AppCardProps> = (props) => {
  let cardRef!: HTMLDivElement;
  useReveal(() => cardRef);

  return (
    <div ref={cardRef} class={`${styles.appCard} reveal`}>
      <div class={styles.appImg}>
        <img
          src={IMGS[props.item.imgKey as ImgKey]}
          alt={props.item.title}
          loading="lazy"
        />
      </div>
      <div class={styles.appCardBody}>
        <h4>{props.item.title}</h4>
        <p>{props.item.desc}</p>
      </div>
    </div>
  );
};

const Applications: Component = () => {
  let headerRef!: HTMLDivElement;
  useReveal(() => headerRef);

  return (
    <section id="applications">
      <div ref={headerRef} class={`${styles.appHeader} reveal`}>
        <p class="section-label">Application Examples</p>
        <h2 class="section-title">응용 분야</h2>
        <div class="divider" />
        <p class="section-sub">
          반도체, 식품, 연구기관 등 다양한 분야에서 Premo Robotics의 정밀 이송
          시스템이 활용됩니다.
        </p>
      </div>

      <div class={styles.appGrid}>
        <For each={apps}>{(item) => <AppCard item={item} />}</For>
      </div>
    </section>
  );
};

export default Applications;

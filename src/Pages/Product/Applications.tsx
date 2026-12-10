// src/components/Applications.tsx
import { Component, For } from 'solid-js';
import { apps, AppItem } from '../data/content';
import { IMGS, ImgKey } from '../../assets/images';
import { useReveal } from '../hooks/useReveal';
import styles from './Applications.module.css';
import { t } from '../../i18n';
import type { Dictionary } from '../../locales/ko';

type AppId = keyof Dictionary['applications']['items'];

interface AppCardProps {
  item: AppItem;
}

const AppCard: Component<AppCardProps> = (props) => {
  let cardRef!: HTMLDivElement;
  useReveal(() => cardRef);
  const text = () => t('applications.items')[props.item.imgKey as AppId];

  return (
    <div ref={cardRef} class={`${styles.appCard} reveal`}>
      <div class={styles.appImg}>
        <img
          src={IMGS[props.item.imgKey as ImgKey]}
          alt={text().title}
          loading="lazy"
        />
      </div>
      <div class={styles.appCardBody}>
        <h4>{text().title}</h4>
        <p>{text().desc}</p>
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
        <span class="eyebrow">{t('applications.eyebrow')}</span>
        <h2 class="section-title">{t('applications.title')}</h2>
        <p class="section-sub">{t('applications.sub')}</p>
      </div>

      <div class={styles.appGrid}>
        <For each={apps}>{(item) => <AppCard item={item} />}</For>
      </div>
    </section>
  );
};

export default Applications;

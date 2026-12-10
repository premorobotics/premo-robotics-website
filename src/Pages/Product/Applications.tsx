// src/components/Applications.tsx
import { Component, For } from 'solid-js';
import { useReveal } from '../hooks/useReveal';
import styles from './Applications.module.css';
import { t } from '../../i18n';
import type { Dictionary } from '../../locales/ko';

type AppId = keyof Dictionary['applications']['items'];

interface AppItem {
  id: AppId;
  img: string;
}

const APPS: AppItem[] = [
  { id: 'app1', img: '/images/application-1.png' },
  { id: 'app2', img: '/images/application-2.png' },
  { id: 'app3', img: '/images/application-3.png' },
];

interface AppCardProps {
  item: AppItem;
}

const AppCard: Component<AppCardProps> = (props) => {
  let cardRef!: HTMLDivElement;
  useReveal(() => cardRef);
  const text = () => t('applications.items')[props.item.id];

  return (
    <div ref={cardRef} class={`${styles.appCard} reveal`}>
      <div class={styles.appImg}>
        <img src={props.item.img} alt={text().title} loading="lazy" />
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
        <For each={APPS}>{(item) => <AppCard item={item} />}</For>
      </div>
    </section>
  );
};

export default Applications;

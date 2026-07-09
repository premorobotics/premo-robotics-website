// src/hooks/useReveal.ts
import { onMount } from 'solid-js';

/**
 * Attaches an IntersectionObserver to the given element ref.
 * Adds the "visible" class once the element enters the viewport.
 *
 * Usage:
 *   let el!: HTMLDivElement;
 *   useReveal(() => el);
 *   return <div class="reveal" ref={el}> ... </div>
 */
export function useReveal(getEl: () => Element | undefined) {
  onMount(() => {
    const el = getEl();
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
  });
}

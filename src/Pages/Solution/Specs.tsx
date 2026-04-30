// src/components/Specs.tsx
import { Component, For } from "solid-js";
import { specTables, SpecTable as SpecTableType } from "../data/content";
import { IMGS } from "../../assets/images";
import { useReveal } from "../hooks/useReveal";
import styles from "./Specs.module.css";

interface SpecTableProps {
  data: SpecTableType;
}

const SpecTable: Component<SpecTableProps> = (props) => {
  return (
    <div class={styles.specTableWrap}>
      <p class={styles.specCaption}>{props.data.caption}</p>
      <table class={styles.specTable}>
        <tbody>
          <For each={props.data.rows}>
            {([label, value]) => (
              <tr>
                <td>{label}</td>
                <td>{value}</td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
};

const Specs: Component = () => {
  let headerRef!: HTMLDivElement;
  let imgRef!: HTMLDivElement;
  let tablesRef!: HTMLDivElement;

  useReveal(() => headerRef);
  useReveal(() => imgRef);
  useReveal(() => tablesRef);

  return (
    <section class={styles.specsSection} id="specs">
      <div ref={headerRef} class="reveal">
        <p class="section-label" style={{ color: "var(--blue-light)" }}>
          Technical Specifications
        </p>
        <h2 class="section-title" style={{ color: "var(--white)" }}>
          제품 사양
        </h2>
        <div class="divider" />
        <p class="section-sub" style={{ color: "rgba(255,255,255,0.4)" }}>
          PMMS 시리즈의 상세 기술 사양을 확인하세요.
        </p>
      </div>

      <div class={styles.specsLayout}>
        <div ref={imgRef} class={`${styles.specsImg} reveal`}>
          <img src={IMGS.pmms} alt="PMMS 제품 이미지" />
        </div>

        <div ref={tablesRef} class={`${styles.specsTables} reveal`}>
          <For each={specTables}>{(table) => <SpecTable data={table} />}</For>
        </div>
      </div>
    </section>
  );
};

export default Specs;

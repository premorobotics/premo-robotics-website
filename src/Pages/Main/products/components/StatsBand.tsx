import { Component, For } from "solid-js";
import type { Stat } from "../types";
import "./StatsBand.css";

interface Props {
  stats: Stat[];
}

const StatsBand: Component<Props> = (props) => (
  <div class="stats-band">
    <For each={props.stats}>
      {(s) => (
        <div class="sb-item">
          <div class="sb-val">
            {s.value}
            <span>{s.suffix}</span>
          </div>
          <div class="sb-label">{s.label}</div>
        </div>
      )}
    </For>
  </div>
);

export default StatsBand;

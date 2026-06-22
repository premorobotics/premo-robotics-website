import { Show } from "solid-js";

export function ViewModal(props: {
  title: string;
  description: string;
  kind: string;
  date: string;
  fileName?: string;
  fileUrl?: string;
}) {
  return (
    <div>
      {/*
        <button class="modal-close" onclick="closeViewModal()">
          ✕
        </button>
        */}
      <div class="view-meta" id="view-meta">
        {props.kind}
      </div>
      <div
        class="modal-title"
        id="view-title"
        style={{
          "margin-bottom": "16px",
        }}
      >
        {props.title}
      </div>
      <div
        class="view-body"
        id="view-body"
        style={{ "margin-bottom": "1.5rem" }}
      >
        {props.description}
      </div>
      <Show when={props.fileUrl && props.fileName}>
        <a
          href={props.fileUrl}
          download="true"
          class="view-body"
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--gray-1)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
          style={{
            width: "100%",
            "margin-top": "1rem",
            background: "#fff",
            "text-decoration": "none",
            padding: "1rem",
            height: "2rem",
            transition: "background ease-in-out 0.2s",
          }}
        >
          <span>{props.fileName}</span>
        </a>
      </Show>
      <div class="view-footer">
        <div class="view-date-info" id="view-date-info">
          {props.date}
        </div>

        {/*
        <button
          class="view-delete-btn"
          id="view-delete-btn"
          style={{ display: "none" }}
          onclick="deleteNotice()"
        >
          🗑 삭제
        </button>
        */}
      </div>
    </div>
  );
}

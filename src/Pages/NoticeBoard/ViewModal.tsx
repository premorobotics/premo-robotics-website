export function ViewModal(props: {
  title: string;
  description: string;
  kind: string;
  date: string;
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
      <div class="view-body" id="view-body">
        {props.description}
      </div>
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

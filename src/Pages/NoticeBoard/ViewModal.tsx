export function ViewModal() {
  return (
    <div class="modal-overlay" id="view-modal">
      <div class="modal-box view-modal-box">
        <button class="modal-close" onclick="closeViewModal()">
          ✕
        </button>
        <div class="view-meta" id="view-meta"></div>
        <div
          class="modal-title"
          id="view-title"
          style={{
            "margin-bottom": "16px",
          }}
        ></div>
        <div class="view-body" id="view-body"></div>
        <div class="view-footer">
          <div class="view-date-info" id="view-date-info"></div>
          <button
            class="view-delete-btn"
            id="view-delete-btn"
            style={{ display: "none" }}
            onclick="deleteNotice()"
          >
            🗑 삭제
          </button>
        </div>
      </div>
    </div>
  );
}

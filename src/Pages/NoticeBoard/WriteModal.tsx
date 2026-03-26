export function WriteModal() {
  return (
    <div class="modal-overlay" id="write-modal">
      <div class="modal-box write-modal-box">
        <button class="modal-close" onclick="closeWriteModal()">
          ✕
        </button>
        <div class="modal-title">공지사항 등록</div>
        <p class="modal-sub">주주총회 관련 공식 공지를 작성합니다.</p>

        <div class="modal-row" style={{ marginBottom: "20px" }}>
          <div>
            <label class="modal-field-label">분류</label>
            <select class="modal-select" id="w-cat">
              <option value="주주총회">주주총회</option>
              <option value="임시주주총회">임시주주총회</option>
              <option value="배당공지">배당공지</option>
              <option value="공시">공시</option>
              <option value="기타">기타</option>
            </select>
          </div>
          <div>
            <label class="modal-field-label">공지 날짜</label>
            <input class="modal-input" type="date" id="w-date" />
          </div>
        </div>

        <label class="modal-field-label">제목</label>
        <input
          class="modal-input"
          type="text"
          id="w-title"
          placeholder="공지사항 제목을 입력하세요"
        />

        <label class="modal-field-label">내용</label>
        <textarea
          class="modal-textarea"
          id="w-body"
          placeholder="공지사항 내용을 입력하세요."
        ></textarea>

        <div class="modal-pin-row">
          <input type="checkbox" id="w-pin" />
          <label htmlFor="w-pin">📌 상단 고정 (중요 공지)</label>
        </div>

        <div class="modal-btn-row">
          <button class="modal-btn-cancel" onclick="closeWriteModal()">
            취소
          </button>
          <button class="modal-btn-post" onclick="submitNotice()">
            공지 등록 →
          </button>
        </div>
      </div>
    </div>
  );
}

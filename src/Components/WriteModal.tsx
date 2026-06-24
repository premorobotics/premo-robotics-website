import { IconX } from "@tabler/icons-solidjs";
import { createSignal, For } from "solid-js";

export function WriteModal(props: {
  modalTitle: string;
  modalSub: string;
  kindOptions: string[];
  onClose?: () => void;
  onSubmit?: (
    title: string,
    description: string,
    date: string,
    kind: string,
    isPinTop: boolean,
    file?: File,
  ) => void;
}) {
  const [title, setTitle] = createSignal<string>("");
  const [description, setDescription] = createSignal<string>("");
  const [date, setDate] = createSignal<string>("");
  const [kind, setKind] = createSignal<string>("");
  const [isPinTop, setIsPinTop] = createSignal<boolean>(false);
  const [file, setFile] = createSignal<File | null>(null);

  return (
    <div>
      <button class="modal-close" onClick={() => props.onClose?.()}>
        <IconX />
      </button>
      <div class="modal-title">{props.modalTitle}</div>
      <p class="modal-sub">{props.modalSub}</p>

      <div class="modal-row" style={{ "margin-bottom": "20px" }}>
        <div>
          <label class="modal-field-label">분류</label>
          <select
            class="modal-select"
            id="w-cat"
            value={kind()}
            onChange={(e) => setKind(e.currentTarget.value)}
          >
            <For each={props.kindOptions}>
              {(option) => {
                return <option value={`${option}`}>{option}</option>;
              }}
            </For>
          </select>
        </div>
        <div>
          <label class="modal-field-label">공지 날짜</label>
          <input
            class="modal-input"
            type="date"
            id="w-date"
            value={date()}
            onChange={(e) => setDate(e.currentTarget.value)}
          />
        </div>
      </div>

      <label class="modal-field-label">제목</label>
      <input
        class="modal-input"
        type="text"
        id="w-title"
        placeholder="공지사항 제목을 입력하세요"
        value={title()}
        onInput={(e) => setTitle(e.target.value)}
      />

      <label class="modal-field-label">내용</label>
      <textarea
        class="modal-textarea"
        id="w-body"
        placeholder="공지사항 내용을 입력하세요."
        value={description()}
        onInput={(e) => setDescription(e.target.value)}
      ></textarea>

      <div class="modal-pin-row">
        <input
          type="checkbox"
          id="w-pin"
          checked={isPinTop()}
          onChange={(e) => setIsPinTop(e.currentTarget.checked)}
        />
        <label>📌 상단 고정 (중요 공지)</label>
      </div>

      <label for="attachments">첨부파일:</label>
      <input
        onInput={(e) => {
          if (e.target.files) {
            const newFile = e.target.files[0];
            setFile(newFile);
          } else {
            setFile(null);
          }
        }}
        type="file"
        id="attachments"
        name="attachments"
        multiple
      />

      <div class="modal-btn-row">
        <button class="modal-btn-cancel" onClick={() => props.onClose?.()}>
          취소
        </button>
        <button
          class="modal-btn-post"
          onClick={() => {
            if (
              (title().length === 0 && description().length === 0,
              kind().length === 0 && date().length === 0)
            ) {
              return;
            }
            props.onSubmit?.(
              title(),
              description(),
              date(),
              kind(),
              isPinTop(),
              file() || undefined,
            );
          }}
        >
          공지 등록 →
        </button>
      </div>
    </div>
  );
}

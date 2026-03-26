import { createSignal } from "solid-js";

export function PasswordModal(props: {
  onClose?: () => void;
  onVerify?: () => void;
}) {
  const [togglePwVisibility, setTogglePwVisibility] =
    createSignal<boolean>(false);

  const verifyPassword = () => {
    props.onVerify?.();
  };

  return (
    <div
      class="modal-overlay"
      id="pw-modal"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
      }}
    >
      <div class="modal-box">
        <button class="modal-close" onClick={() => props.onClose?.()}>
          ✕
        </button>
        <div class="modal-title">관리자 인증</div>
        <p class="modal-sub">
          공지사항을 등록하려면 관리자 비밀번호를 입력하세요.
        </p>
        <div class="pw-field-wrap">
          <input
            class="pw-field"
            type={togglePwVisibility() ? undefined : "password"}
            id="pw-input"
            placeholder="비밀번호 입력"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                verifyPassword();
              }
            }}
          />
          <button
            class="pw-toggle"
            onClick={() => setTogglePwVisibility((prev) => !prev)}
            title="비밀번호 표시"
          >
            <svg id="pw-eye-icon" viewBox="0 0 24 24">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
        <div class="pw-error-msg" id="pw-error">
          비밀번호가 올바르지 않습니다.
        </div>
        <button class="modal-submit-btn" onClick={() => verifyPassword()}>
          확인
        </button>
      </div>
    </div>
  );
}

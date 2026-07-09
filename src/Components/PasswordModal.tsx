import { IconEye, IconEyeOff } from '@tabler/icons-solidjs';
import { createSignal, Show } from 'solid-js';

export function PasswordModal(props: {
  onClose?: () => void;
  onVerify?: () => void;
}) {
  const [togglePwVisibility, setTogglePwVisibility] =
    createSignal<boolean>(false);
  const [password, setPassword] = createSignal<string>('');
  const [showErrorMessage, setShowErrorMessage] = createSignal<boolean>(false);

  const verifyPassword = (input: string) => {
    const password = 'pmf2026!';
    if (password !== input) {
      setShowErrorMessage(true);
    } else {
      props.onVerify?.();
    }
  };

  return (
    <div id="pw-modal">
      <div class="modal-title">관리자 인증</div>
      <p class="modal-sub">
        공지사항을 등록하려면 관리자 비밀번호를 입력하세요.
      </p>
      <div class="pw-field-wrap">
        <input
          class="pw-field"
          type={togglePwVisibility() ? undefined : 'password'}
          id="pw-input"
          value={password()}
          onInput={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 입력"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              verifyPassword(password());
            }
          }}
        />
        <button
          class="pw-toggle"
          onClick={() => setTogglePwVisibility((prev) => !prev)}
          title="비밀번호 표시"
        >
          <Show when={togglePwVisibility()} fallback={<IconEyeOff />}>
            <IconEye />
          </Show>
        </button>
      </div>
      <Show when={showErrorMessage()}>
        <div class="pw-error-msg" id="pw-error">
          비밀번호가 올바르지 않습니다.
        </div>
      </Show>

      <button
        class="modal-submit-btn"
        onClick={() => {
          verifyPassword(password());
        }}
      >
        확인
      </button>
    </div>
  );
}

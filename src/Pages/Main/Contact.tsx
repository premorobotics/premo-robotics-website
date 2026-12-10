import { createSignal, Show } from 'solid-js';
import emailjs from '@emailjs/browser';

const emailService: string = import.meta.env.VITE_EMAIL_SERVICE;
const templateService: string = import.meta.env.VITE_TEMPLATE_SERVICE;
const publicKey: string = import.meta.env.VITE_PUBLIC_KEY;
const receiveEmail: string = import.meta.env.VITE_RECEIVE_EMAIL;

export function Contact() {
  const [name, setName] = createSignal<string>('');
  const [email, setEmail] = createSignal<string>('');
  const [company, setCompany] = createSignal<string>('');
  const [description, setDescription] = createSignal<string>('');

  async function sendEmail(
    company: string,
    name: string,
    email: string,
    description: string
  ) {
    return await emailjs.send(
      emailService,
      templateService,
      {
        from_name: `회사 ${company} 문의 메일`,
        message: `담당자: ${name} \n 이메일: ${email} \n\n 문의사항 \n ${description}`,
        reply_to: receiveEmail,
      },
      publicKey
    );
  }

  function clearInputs() {
    setCompany('');
    setDescription('');
    setEmail('');
    setName('');
  }

  const [showErrorMessage, setShowErrorMessage] = createSignal<boolean>(false);
  const [completeMessage, setCompleteMessage] = createSignal<boolean>(false);

  const [sending, setSending] = createSignal<boolean>(false);

  return (
    <section id="contact">
      <div class="contact-layout">
        <div class="contact-intro">
          <span class="eyebrow">Contact</span>
          <h2 class="section-title">
            프로젝트를
            <br />
            시작하세요
          </h2>
          <p class="section-sub">
            프리모 로보틱스의 전문가가 최적의 이송 솔루션을 제안해드립니다.
          </p>

          <div class="contact-info-list">
            <div class="contact-info-item">
              <div class="contact-info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <div class="contact-info-label">이메일</div>
                <a class="contact-info-val" href="mailto:premo@premorobo.com">
                  premo@premorobo.com
                </a>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
                </svg>
              </div>
              <div>
                <div class="contact-info-label">전화</div>
                <a class="contact-info-val" href="tel:031-8067-6652">
                  +82 031-8067-6652
                </a>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div>
                <div class="contact-info-label">주소</div>
                <div class="contact-info-val">
                  경기도 의왕시 경수대로 257, 대영골든밸리 1006호, 16074
                  <br />
                  경기도 수원시 권선구 산업로 198, 제 832호
                  (델타원지식산업센터), 16648
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          class="contact-form"
          onSubmit={async (e) => {
            e.preventDefault();
            if (
              company().length === 0 ||
              name().length === 0 ||
              email().length === 0 ||
              description().length === 0
            ) {
              setCompleteMessage(false);
              setShowErrorMessage(true);
              return;
            }
            setSending(true);
            try {
              await sendEmail(company(), name(), email(), description());
              clearInputs();
              setCompleteMessage(true);
              setShowErrorMessage(false);
            } finally {
              setSending(false);
            }
          }}
        >
          <div class="form-row">
            <label class="form-field">
              <span class="form-label">성함</span>
              <input
                class="form-input"
                type="text"
                placeholder="홍길동"
                value={name()}
                onInput={(e) => setName(e.target.value)}
              />
            </label>
            <label class="form-field">
              <span class="form-label">회사명</span>
              <input
                class="form-input"
                type="text"
                placeholder="회사명을 입력해주세요"
                value={company()}
                onInput={(e) => setCompany(e.target.value)}
              />
            </label>
          </div>
          <label class="form-field">
            <span class="form-label">이메일</span>
            <input
              class="form-input"
              type="email"
              placeholder="name@company.com"
              value={email()}
              onInput={(e) => setEmail(e.target.value)}
            />
          </label>
          <label class="form-field">
            <span class="form-label">문의 내용</span>
            <textarea
              class="form-textarea"
              placeholder="도입 목적, 이송 거리·하중 등 공정 정보를 알려주시면 더 정확한 제안이 가능합니다."
              value={description()}
              onInput={(e) => {
                setDescription(e.target.value);
              }}
            ></textarea>
          </label>
          <Show when={showErrorMessage()}>
            <p class="form-msg form-msg--error">
              입력되지 않은 항목이 있습니다. 모든 필드를 확인해주세요.
            </p>
          </Show>
          <Show when={completeMessage()}>
            <p class="form-msg form-msg--success">
              문의가 정상적으로 전송되었습니다.
            </p>
          </Show>
          <button type="submit" class="form-submit" disabled={sending()}>
            {sending() ? '전송 중…' : '문의 보내기'}
          </button>
        </form>
      </div>
    </section>
  );
}

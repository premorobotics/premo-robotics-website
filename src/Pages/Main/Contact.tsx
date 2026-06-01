import { createSignal, Show } from "solid-js";
import emailjs from "@emailjs/browser";

const emailService: string = import.meta.env.VITE_EMAIL_SERVICE;
const templateService: string = import.meta.env.VITE_TEMPLATE_SERVICE;
const publicKey: string = import.meta.env.VITE_PUBLIC_KEY;
const receiveEmail: string = import.meta.env.VITE_RECEIVE_EMAIL;

export function Contact() {
  const [name, setName] = createSignal<string>("");
  const [email, setEmail] = createSignal<string>("");
  const [company, setCompany] = createSignal<string>("");
  const [description, setDescription] = createSignal<string>("");

  async function sendEmail(
    company: string,
    name: string,
    email: string,
    description: string,
  ) {
    return await emailjs.send(
      emailService,
      templateService,
      {
        from_name: `회사 ${company} 문의 메일`,
        message: `담당자: ${name} \n 이메일: ${email} \n\n 문의사항 \n ${description}`,
        reply_to: receiveEmail,
      },
      publicKey,
    );
  }

  function clearInputs() {
    setCompany("");
    setDescription("");
    setEmail("");
    setName("");
  }

  const [showErrorMessage, setShowErrorMessage] = createSignal<boolean>(false);
  const [completeMessage, setCompleteMessage] = createSignal<boolean>(false);

  return (
    <section id="contact">
      <p class="section-label">Contact</p>
      <h2 class="section-title">프로젝트를 시작하세요</h2>
      <div class="divider"></div>
      <p class="section-sub">
        프리모 로보틱스의 전문가가 최적의 이송 솔루션을 제안해드립니다.
      </p>

      <div class="contact-form">
        <div class="form-row">
          <input
            class="form-input"
            type="text"
            placeholder="성함"
            value={name()}
            onInput={(e) => setName(e.target.value)}
          />
          <input
            class="form-input"
            type="text"
            placeholder="회사명"
            value={company()}
            onInput={(e) => setCompany(e.target.value)}
          />
        </div>
        <input
          class="form-input"
          type="email"
          placeholder="이메일 주소"
          value={email()}
          onInput={(e) => setEmail(e.target.value)}
        />
        <textarea
          class="form-textarea"
          placeholder="문의 내용을 입력해주세요."
          value={description()}
          onInput={(e) => {
            setDescription(e.target.value);
          }}
        ></textarea>
        <Show when={showErrorMessage()}>
          <p class="section-sub">
            입력되지 않은 항목이 있습니다. 모든 필드를 확인해주세요.
          </p>
        </Show>
        <Show when={completeMessage()}>
          <p class="section-sub">문의가 정상적으로 전송되었습니다.</p>
        </Show>
        <button
          onClick={async () => {
            if (
              company().length === 0 ||
              name().length === 0 ||
              email().length === 0 ||
              description().length === 0
            ) {
              setShowErrorMessage(true);
              return;
            }
            await sendEmail(company(), name(), email(), description());
            clearInputs();
            setCompleteMessage(true);
            if (showErrorMessage()) {
              setShowErrorMessage(false);
            }
          }}
          class="form-submit"
        >
          Send Message →
        </button>
      </div>

      <div class="contact-info-row">
        <div class="contact-info-item">
          <div class="contact-info-label">Email</div>
          <div class="contact-info-val">premo@premorobo.com</div>
        </div>
        <div class="contact-info-item">
          <div class="contact-info-label">Phone</div>
          <div class="contact-info-val">+82 031-8067-6652</div>
        </div>
        <div class="contact-info-item">
          <div class="contact-info-label">Location</div>
          <div class="contact-info-val">
            경기도 의왕시 경수대로 257, 대영골든밸리 1006호, 16074 <br />
            경기도 수원시 권선구 산업로 198, 제 832호 (델타원지식산업센터),
            16648
          </div>
        </div>
      </div>
    </section>
  );
}

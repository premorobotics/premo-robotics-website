import { createSignal, Show } from 'solid-js';
import emailjs from '@emailjs/browser';
import { t } from '../../i18n';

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
          <span class="eyebrow">{t('contact.eyebrow')}</span>
          <h2 class="section-title">
            {t('contact.title1')}
            <br />
            {t('contact.title2')}
          </h2>
          <p class="section-sub">{t('contact.sub')}</p>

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
                <div class="contact-info-label">{t('contact.emailLabel')}</div>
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
                <div class="contact-info-label">{t('contact.phoneLabel')}</div>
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
                <div class="contact-info-label">
                  {t('contact.addressLabel')}
                </div>
                <div class="contact-info-val">
                  {t('contact.address1')}
                  <br />
                  {t('contact.address2')}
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
              <span class="form-label">{t('contact.name')}</span>
              <input
                class="form-input"
                type="text"
                placeholder={t('contact.namePlaceholder')}
                value={name()}
                onInput={(e) => setName(e.target.value)}
              />
            </label>
            <label class="form-field">
              <span class="form-label">{t('contact.company')}</span>
              <input
                class="form-input"
                type="text"
                placeholder={t('contact.companyPlaceholder')}
                value={company()}
                onInput={(e) => setCompany(e.target.value)}
              />
            </label>
          </div>
          <label class="form-field">
            <span class="form-label">{t('contact.email')}</span>
            <input
              class="form-input"
              type="email"
              placeholder={t('contact.emailPlaceholder')}
              value={email()}
              onInput={(e) => setEmail(e.target.value)}
            />
          </label>
          <label class="form-field">
            <span class="form-label">{t('contact.message')}</span>
            <textarea
              class="form-textarea"
              placeholder={t('contact.messagePlaceholder')}
              value={description()}
              onInput={(e) => {
                setDescription(e.target.value);
              }}
            ></textarea>
          </label>
          <Show when={showErrorMessage()}>
            <p class="form-msg form-msg--error">{t('contact.errorMissing')}</p>
          </Show>
          <Show when={completeMessage()}>
            <p class="form-msg form-msg--success">{t('contact.success')}</p>
          </Show>
          <button type="submit" class="form-submit" disabled={sending()}>
            {sending() ? t('contact.sending') : t('contact.submit')}
          </button>
        </form>
      </div>
    </section>
  );
}

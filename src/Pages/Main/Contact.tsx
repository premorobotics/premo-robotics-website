export function Contact() {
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
          <input class="form-input" type="text" placeholder="성함" />
          <input class="form-input" type="text" placeholder="회사명" />
        </div>
        <input class="form-input" type="email" placeholder="이메일 주소" />
        <textarea
          class="form-textarea"
          placeholder="문의 내용을 입력해주세요."
        ></textarea>
        <button class="form-submit">Send Message →</button>
      </div>

      <div class="contact-info-row">
        <div class="contact-info-item">
          <div class="contact-info-label">Email</div>
          <div class="contact-info-val">preomorobo@premorobo.com</div>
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

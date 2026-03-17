import "./App.css";
import "@fontsource/pretendard";

function App() {
  return (
    <>
      <nav id="navbar">
        <a className="nav-logo" href="#hero">
          PM<span>F</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#core-tech">Technology</a>
          </li>
          <li>
            <a href="#solutions">Solutions</a>
          </li>
          <li>
            <a href="#products">Products</a>
          </li>
          <li>
            <a href="#applications">Applications</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#notice">공지사항</a>
          </li>
        </ul>
        <a className="nav-cta" href="#contact">
          Contact Us
        </a>
      </nav>

      {/* 1. HERO */}
      <section id="hero">
        <div className="hero-bg"></div>
        <div className="hero-grid"></div>
        <div className="hero-track"></div>
        <div className="hero-module">
          <div className="hero-module-inner"></div>
        </div>

        <div className="hero-content">
          <p className="hero-label">주식회사 피엠에프 · Since 2015</p>
          <h1 className="hero-title">
            NEXT
            <br />
            <span className="accent">GENERATION</span>
            <br />
            LINEAR
            <br />
            TRANSPORT
          </h1>
          <p className="hero-desc">
            PMF는 PMMS·PMXT 기반의 정밀 이송 시스템과 스마트팩토리 솔루션으로
            제조 산업의 미래를 선도합니다.
          </p>
          <div className="hero-btns">
            <a className="btn-primary" href="#core-tech">
              기술 보기
            </a>
            <a className="btn-secondary" href="#contact">
              문의하기
            </a>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-num">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">200+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">99.9%</div>
            <div className="stat-label">System Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">0.01mm</div>
            <div className="stat-label">Precision Accuracy</div>
          </div>
        </div>
      </section>

      {/* 2. CORE TECHNOLOGY */}
      <section id="core-tech">
        <p className="section-label">02 · Core Technology</p>
        <h2 className="section-title">핵심 기술</h2>
        <div className="divider"></div>
        <p className="section-sub">
          PMF의 독자 기술로 구현된 고정밀 리니어 이송 솔루션입니다.
        </p>

        <div className="tech-grid">
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="8" width="20" height="8" rx="2" />
                <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                <circle cx="8" cy="12" r="1" fill="currentColor" />
                <circle cx="16" cy="12" r="1" fill="currentColor" />
              </svg>
            </div>
            <div className="tech-num">T-01</div>
            <div className="tech-name">PMMS</div>
            <div className="tech-desc">
              Permanent Magnet Motor System. 비접촉 자기 구동으로 무마찰·저소음
              정밀 이송을 실현합니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="tech-num">T-02</div>
            <div className="tech-name">PMXT</div>
            <div className="tech-desc">
              PMF eXtended Transport. 복합 경로와 분기 이송을 지원하는 확장형
              플랫폼입니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
              </svg>
            </div>
            <div className="tech-num">T-03</div>
            <div className="tech-name">Motion Control</div>
            <div className="tech-desc">
              고속 실시간 제어 알고리즘으로 μm 단위의 위치 정밀도를 달성합니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <div className="tech-num">T-04</div>
            <div className="tech-name">Precision Transport</div>
            <div className="tech-desc">
              반복 정밀도 ±0.01mm 이하의 초정밀 이송으로 고품질 생산 공정을
              지원합니다.
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS */}
      <section id="solutions">
        <p className="section-label ">03 · Solutions</p>
        <h2 className="section-title ">산업 솔루션</h2>
        <div className="divider "></div>
        <p className="section-sub ">
          다양한 산업군에 최적화된 PMF의 이송 솔루션을 경험하세요.
        </p>

        <div className="solutions-layout">
          <div className="solution-list ">
            <div
              className="solution-item active"
              //onclick="selectSolution(this, '🔋', 'Battery', '2차전지 극판·셀 조립 공정의 고속·정밀 이송 시스템으로 생산성을 극대화합니다.')"
            >
              <div className="solution-item-num">01</div>
              <div className="solution-item-info">
                <div className="solution-item-name">Battery</div>
                <div className="solution-item-desc">
                  2차전지 제조 공정 이송 솔루션
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '💻', 'Electronics', '반도체·디스플레이 제조의 클린룸 환경에 최적화된 정밀 이송 플랫폼입니다.')"
            >
              <div className="solution-item-num">02</div>
              <div className="solution-item-info">
                <div className="solution-item-name">Electronics</div>
                <div className="solution-item-desc">
                  반도체·디스플레이 공정 솔루션
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '🏭', 'Smart Factory', 'IoT 연동과 실시간 데이터 분석으로 스마트팩토리 구현을 지원합니다.')"
            >
              <div className="solution-item-num">03</div>
              <div className="solution-item-info">
                <div className="solution-item-name">Smart Factory</div>
                <div className="solution-item-desc">
                  지능형 스마트팩토리 통합 솔루션
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '⚙️', 'Automation', '자동화 라인 구축부터 유지보수까지 토탈 자동화 솔루션을 제공합니다.')"
            >
              <div className="solution-item-num">04</div>
              <div className="solution-item-info">
                <div className="solution-item-name">Automation</div>
                <div className="solution-item-desc">
                  공장 자동화 통합 구축 솔루션
                </div>
              </div>
            </div>
          </div>
          <div className="solution-visual " id="sol-visual">
            <div className="sol-vis-inner">
              <span className="sol-vis-icon" id="sol-icon">
                🔋
              </span>
              <div className="sol-vis-label" id="sol-name">
                BATTERY
              </div>
              <p
                id="sol-desc"
                style={{
                  fontSize: "13px",
                  color: "var(--gray-3)",
                  marginTop: "12px",
                  padding: "0 32px",
                  lineHeight: "1.7",
                  fontWeight: 300,
                }}
              >
                2차전지 극판·셀 조립 공정의 고속·정밀 이송 시스템으로 생산성을
                극대화합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS */}
      <section id="products">
        <p className="section-label ">04 · Products</p>
        <h2 className="section-title ">제품 라인업</h2>
        <div className="divider "></div>
        <p className="section-sub ">
          PMF의 핵심 제품군으로 최적의 이송 시스템을 구성하세요.
        </p>

        <div className="products-grid ">
          <div className="product-card">
            <span className="product-tag">P-01</span>
            <div className="product-name">Transport Modules</div>
            <div className="product-desc">
              PMMS 기반의 고정밀 이송 모듈. 독립 제어 가능한 다축 구성으로
              유연한 라인 설계를 지원합니다. 반복 정밀도 ±0.01mm 이하.
            </div>
            <div className="product-arrow">→</div>
          </div>
          <div className="product-card">
            <span className="product-tag">P-02</span>
            <div className="product-name">Controllers</div>
            <div className="product-desc">
              실시간 다축 모션 컨트롤러. 고속 EtherCAT 통신 기반으로 복잡한 이송
              시퀀스를 정확하고 안정적으로 제어합니다.
            </div>
            <div className="product-arrow">→</div>
          </div>
          <div className="product-card">
            <span className="product-tag">P-03</span>
            <div className="product-name">Software</div>
            <div className="product-desc">
              직관적인 이송 시스템 통합 소프트웨어. 실시간 모니터링, 파라미터
              튜닝, MES/ERP 연동을 단일 플랫폼에서 제공합니다.
            </div>
            <div className="product-arrow">→</div>
          </div>
        </div>
      </section>

      {/* 5. APPLICATIONS */}
      <section id="applications">
        <p className="section-label ">05 · Applications</p>
        <h2 className="section-title ">적용 분야</h2>
        <div className="divider "></div>
        <p className="section-sub ">
          PMF 이송 시스템이 적용되는 핵심 공정 분야를 확인하세요.
        </p>

        <div className="app-grid ">
          <div className="app-card">
            <div className="app-thumb">🏗️</div>
            <div className="app-body">
              <div className="app-cat">Application</div>
              <div className="app-name">Production Line</div>
              <div className="app-desc">
                고속 연속 생산 라인의 워크피스 이송. 사이클 타임 최소화와 라인
                밸런싱을 동시에 구현합니다.
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">🔩</div>
            <div className="app-body">
              <div className="app-cat">Application</div>
              <div className="app-name">Assembly</div>
              <div className="app-desc">
                정밀 조립 공정의 부품 이송 및 포지셔닝. 조립 정밀도를 높이고
                불량률을 대폭 절감합니다.
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">🔬</div>
            <div className="app-body">
              <div className="app-cat">Application</div>
              <div className="app-name">Inspection</div>
              <div className="app-desc">
                비전·레이저 검사 시스템과 연동된 정밀 이송. 진동 없는 정지
                정밀도로 검사 품질을 향상시킵니다.
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">📦</div>
            <div className="app-body">
              <div className="app-cat">Application</div>
              <div className="app-name">Logistics</div>
              <div className="app-desc">
                물류·패키징 자동화 라인의 효율적 이송. 유연한 경로 변경과 분기로
                다품종 소량 생산을 지원합니다.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT */}
      <section id="about">
        <div className="about-layout">
          <div className="about-card-grid ">
            <div className="about-card">
              <div className="about-card-title">VISION 2030</div>
              <div className="about-card-body">
                글로벌 리니어 이송 시스템 Top 3 기업으로의 도약. 독자 기술력으로
                제조 혁신을 이끕니다.
              </div>
            </div>
            <div className="about-card">
              <div
                className="about-card-title"
                style={{ color: "var(--black)" }}
              >
                설립
              </div>
              <div className="about-card-body">
                2015년 창립 이후 10년간 정밀 이송 기술의 최전선을
                개척해왔습니다.
              </div>
            </div>
            <div className="about-card">
              <div
                className="about-card-title"
                style={{ color: "var(--black)" }}
              >
                특허
              </div>
              <div className="about-card-body">
                국내외 30+ 특허 보유. PMF의 기술 경쟁력을 인정받고 있습니다.
              </div>
            </div>
            <div className="about-card">
              <div
                className="about-card-title"
                style={{ color: "var(--black)" }}
              >
                인증
              </div>
              <div className="about-card-body">
                ISO 9001·14001 인증 취득. 품질과 환경 경영 시스템을 갖추고
                있습니다.
              </div>
            </div>
          </div>

          <div className="about-text-content ">
            <p className="section-label">06 · About PMF</p>
            <h2 className="section-title">
              주식회사
              <br />
              피엠에프
            </h2>
            <div className="divider"></div>
            <p className="about-detail">
              PMF는 2015년 설립 이후 PMMS(영구자석 모터 시스템) 기반의 리니어
              이송 기술 전문기업으로 성장해왔습니다. 배터리, 반도체, 디스플레이
              등 첨단 제조 산업의 정밀 이송 자동화를 선도하며, 스마트팩토리
              시대의 핵심 파트너로 자리매김하고 있습니다.
            </p>
            <div className="team-row">
              <div className="team-card">
                <div className="team-avatar">👨‍💼</div>
                <div className="team-name">R&D Team</div>
                <div className="team-role">Engineering</div>
              </div>
              <div className="team-card">
                <div className="team-avatar">👩‍💻</div>
                <div className="team-name">SW Team</div>
                <div className="team-role">Software</div>
              </div>
              <div className="team-card">
                <div className="team-avatar">🤝</div>
                <div className="team-name">Sales Team</div>
                <div className="team-role">Business</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NOTICE BOARD */}
      <section id="notice">
        <div className="notice-header-row">
          <div className="notice-header-left">
            <p className="section-label ">08 · Notice Board</p>
            <h2 className="section-title ">주주총회 공지사항</h2>
            <div className="divider "></div>
            <p className="section-sub ">
              주식회사 피엠에프의 주주총회 관련 공식 공지사항입니다.
            </p>
          </div>
          <button
            className="admin-btn "
            //onclick="openPasswordModal()"
          >
            <svg viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            관리자 공지 등록
          </button>
        </div>

        <div className="notice-table-wrap ">
          <table className="notice-table">
            <thead>
              <tr>
                <th>번호</th>
                <th>분류</th>
                <th>제목</th>
                <th>작성일</th>
              </tr>
            </thead>
            <tbody id="notice-tbody">
              <tr>
                <td colSpan={4}>
                  <div className="notice-empty">
                    <span className="notice-empty-icon">📋</span>
                    등록된 공지사항이 없습니다.
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="notice-pagination" id="notice-pagination"></div>
      </section>

      {/* PASSWORD MODAL */}
      <div className="modal-overlay" id="pw-modal">
        <div className="modal-box">
          <button
            className="modal-close"
            //onclick="closePasswordModal()"
          >
            ✕
          </button>
          <div className="modal-title">관리자 인증</div>
          <p className="modal-sub">
            공지사항을 등록하려면 관리자 비밀번호를 입력하세요.
          </p>
          <div className="pw-field-wrap">
            <input
              className="pw-field"
              type="password"
              id="pw-input"
              placeholder="비밀번호 입력"
              // onkeydown="if(event.key==='Enter')verifyPassword()"
            />
            <button
              className="pw-toggle"
              //onclick="togglePwVisibility()"
              title="비밀번호 표시"
            >
              <svg id="pw-eye-icon" viewBox="0 0 24 24">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
          <div className="pw-error-msg" id="pw-error">
            비밀번호가 올바르지 않습니다.
          </div>
          <button
            className="modal-submit-btn"
            //onclick="verifyPassword()"
          >
            확인
          </button>
        </div>
      </div>

      {/* WRITE MODAL */}
      <div className="modal-overlay" id="write-modal">
        <div className="modal-box write-modal-box">
          <button
            className="modal-close"
            //onclick="closeWriteModal()"
          >
            ✕
          </button>
          <div className="modal-title">공지사항 등록</div>
          <p className="modal-sub">주주총회 관련 공식 공지를 작성합니다.</p>

          <div className="modal-row" style={{ marginBottom: "20px" }}>
            <div>
              <label className="modal-field-label">분류</label>
              <select className="modal-select" id="w-cat">
                <option value="주주총회">주주총회</option>
                <option value="임시주주총회">임시주주총회</option>
                <option value="배당공지">배당공지</option>
                <option value="공시">공시</option>
                <option value="기타">기타</option>
              </select>
            </div>
            <div>
              <label className="modal-field-label">공지 날짜</label>
              <input className="modal-input" type="date" id="w-date" />
            </div>
          </div>

          <label className="modal-field-label">제목</label>
          <input
            className="modal-input"
            type="text"
            id="w-title"
            placeholder="공지사항 제목을 입력하세요"
          />

          <label className="modal-field-label">내용</label>
          <textarea
            className="modal-textarea"
            id="w-body"
            placeholder="공지사항 내용을 입력하세요."
          ></textarea>

          <div className="modal-pin-row">
            <input type="checkbox" id="w-pin" />
            <label htmlFor="w-pin">📌 상단 고정 (중요 공지)</label>
          </div>

          <div className="modal-btn-row">
            <button
              className="modal-btn-cancel"
              //onclick="closeWriteModal()"
            >
              취소
            </button>
            <button
              className="modal-btn-post"
              //onclick="submitNotice()"
            >
              공지 등록 →
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODAL */}
      <div className="modal-overlay" id="view-modal">
        <div className="modal-box view-modal-box">
          <button
            className="modal-close"
            // onclick="closeViewModal()"
          >
            ✕
          </button>
          <div className="view-meta" id="view-meta"></div>
          <div
            className="modal-title"
            id="view-title"
            style={{
              marginBottom: "16px",
            }}
          ></div>
          <div className="view-body" id="view-body"></div>
          <div className="view-footer">
            <div className="view-date-info" id="view-date-info"></div>
            <button
              className="view-delete-btn"
              id="view-delete-btn"
              style={{ display: "none" }}
              //onclick="deleteNotice()"
            >
              🗑 삭제
            </button>
          </div>
        </div>
      </div>

      {/* TOAST */}
      <div className="toast" id="toast"></div>

      {/* 7. CONTACT */}

      <section id="contact">
        <p className="section-label">07 · Contact</p>
        <h2 className="section-title">프로젝트를 시작하세요</h2>
        <div className="divider"></div>
        <p className="section-sub">
          PMF의 전문가가 최적의 이송 솔루션을 제안해드립니다.
        </p>

        <div className="contact-form">
          <div className="form-row">
            <input className="form-input" type="text" placeholder="성함" />
            <input className="form-input" type="text" placeholder="회사명" />
          </div>
          <input
            className="form-input"
            type="email"
            placeholder="이메일 주소"
          />
          <textarea
            className="form-textarea"
            placeholder="문의 내용을 입력해주세요."
          ></textarea>
          <button className="form-submit">Send Message →</button>
        </div>

        <div className="contact-info-row">
          <div className="contact-info-item">
            <div className="contact-info-label">Email</div>
            <div className="contact-info-val">
              <a
                href="/cdn-cgi/l/email-protection"
                className="__cf_email__"
                data-cfemail="d3babdb5bc93a3beb5fdb0bcfdb8a1"
              >
                [email&#160;protected]
              </a>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="contact-info-label">Phone</div>
            <div className="contact-info-val">+82-31-000-0000</div>
          </div>
          <div className="contact-info-item">
            <div className="contact-info-label">Location</div>
            <div className="contact-info-val">경기도 성남시</div>
          </div>
        </div>
      </section>

      {/*  FOOTER */}
      <footer>
        <div className="footer-logo">PMF</div>
        <div className="footer-copy">
          © 2025 주식회사 피엠에프. All rights reserved.
        </div>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Sitemap</a>
        </div>
      </footer>
    </>
  );
}

export default App;

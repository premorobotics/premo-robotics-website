import "./App.css";
import "@fontsource/pretendard";
import logo from "./assets/logo.png";

function App() {
  return (
    <>
      <nav id="navbar">
        <a className="nav-logo" href="#hero">
          <img src={logo} style={{ width: "2.5rem" }} alt="logo" />
        </a>
        <ul className="nav-links">
          <li>
            <a href="#core-tech">핵심 기술</a>
          </li>
          <li>
            <a href="#solutions">산업 솔루션</a>
          </li>
          <li>
            <a href="#products">제품</a>
          </li>
          <li>
            <a href="#applications">적용 분야</a>
          </li>
          <li>
            <a href="#about">회사 소개</a>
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
          <p className="hero-label">주식회사 프리모 로보틱스 · Since 2023</p>
          <h1 className="hero-title">
            지능형
            <br />
            <span className="accent">이송시스템의</span>
            <br />
            새로운 주자
          </h1>
          <p className="hero-desc">
            프리모 로보틱스는 PMMS·PMXT 기반의 정밀 이송 시스템과
            <br /> 스마트팩토리 솔루션으로 제조 산업의 미래를 선도합니다.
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
            <div className="stat-num">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">4+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">99.9%</div>
            <div className="stat-label">System Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">0.1mm</div>
            <div className="stat-label">Precision Accuracy</div>
          </div>
        </div>
      </section>

      {/* 2. CORE TECHNOLOGY */}
      <section id="core-tech">
        <h2 className="section-title">핵심 기술</h2>
        <p className="section-sub">
          고객이 구현하고자 하는 것에만 집중할 수 있도록, IT 제품 기반의 모션과
          제어 시스템, 소프트웨어를 통합한 융합 기술을 개발하였습니다.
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
            <div className="tech-num">01</div>
            <div className="tech-name">제품의 노코딩 구현</div>
            <div className="tech-desc">
              IT 기반의 모션·제어 시스템과 소프트웨어를 통합한 융합 기술을 통해,
              별도의 복잡한 프로그램 없이도 효율적인 운영이 가능합니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="tech-num">02</div>
            <div className="tech-name">쉽고 빠른 셋업</div>
            <div className="tech-desc">
              어려운 셋업 없이 누구나 쉽게 사용할 수 있는 Control Network 기반의
              모듈형 선형 로봇 시스템 PMMS(PMF Moving Magnet Solution)를
              개발하였습니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
              </svg>
            </div>
            <div className="tech-num">03</div>
            <div className="tech-name">더욱 높은 운영 효율</div>
            <div className="tech-desc">
              고속 모션 제어를 기반으로 한 모듈형 로봇 시스템을 합리적인
              비용으로 제공하며, 전력 사용량 절감과 다중 채널 통신, 재사용
              가능한 모듈 구조를 통해 운영 효율을 극대화합니다.
            </div>
          </div>
          <div className="tech-card">
            <div className="tech-icon">
              <svg viewBox="0 0 24 24">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <div className="tech-num">04</div>
            <div className="tech-name">커스텀 솔루션</div>
            <div className="tech-desc">
              프리모 로보틱스에서 개발한 다축·다중 헤드 기반의 로봇 모션 제어
              기술은 조립과 확장이 가능한 구조로 설계되어, 다양한 산업 환경에
              유연하게 적용 가능합니다.
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS */}
      <section id="solutions">
        <h2 className="section-title ">산업 솔루션</h2>
        <p className="section-sub ">
          프리모 로보틱스의 PMMS(PMF Moving Magnet Solution) 와 PMXT 기술은 기존
          컨베이어 시스템을 대체하여 스마트 제조 환경에 최적화된 솔루션을
          제공합니다
        </p>

        <div className="solutions-layout">
          <div className="solution-list ">
            <div
              className="solution-item active"
              //onclick="selectSolution(this, '🔋', 'Battery', '2차전지 극판·셀 조립 공정의 고속·정밀 이송 시스템으로 생산성을 극대화합니다.')"
            >
              <div className="solution-item-num">01</div>
              <div className="solution-item-info">
                <div className="solution-item-name">고속 이송 기술</div>
                <div className="solution-item-desc">
                  고속 정밀 모션 제어 기술 기반의 이송 시스템
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '💻', 'Electronics', '반도체·디스플레이 제조의 클린룸 환경에 최적화된 정밀 이송 플랫폼입니다.')"
            >
              <div className="solution-item-num">02</div>
              <div className="solution-item-info">
                <div className="solution-item-name">초정밀 위치 제어</div>
                <div className="solution-item-desc">
                  μm 단위의 정밀 위치 제어
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '🏭', 'Smart Factory', 'IoT 연동과 실시간 데이터 분석으로 스마트팩토리 구현을 지원합니다.')"
            >
              <div className="solution-item-num">03</div>
              <div className="solution-item-info">
                <div className="solution-item-name">유연한 생산 라인</div>
                <div className="solution-item-desc">
                  생산 환경 변화에 맞춰 라인 확장 및 재구성
                </div>
              </div>
            </div>
            <div
              className="solution-item"
              //onclick="selectSolution(this, '⚙️', 'Automation', '자동화 라인 구축부터 유지보수까지 토탈 자동화 솔루션을 제공합니다.')"
            >
              <div className="solution-item-num">04</div>
              <div className="solution-item-info">
                <div className="solution-item-name">지능형 자동화 시스템</div>
                <div className="solution-item-desc">
                  PLC 기반 제어와 통합 모션 제어 기술을 통해 기존 생산 설비와
                  쉽게 연동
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
                이차전지 생산 공정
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
        <h2 className="section-title ">제품 라인업</h2>
        <p className="section-sub ">
          PMF의 핵심 제품군으로 최적의 이송 시스템을 구성하세요.
        </p>

        <div className="products-grid ">
          <div className="product-card">
            <span className="product-tag">01</span>
            <div className="product-name">PMMS</div>
            <div className="product-desc">
              PMMS는 PMF의 핵심 기술이 적용된 무빙 마그넷 기반 선형 이송
              시스템입니다. <br />
              기존 컨베이어 시스템을 대체하여 고속·정밀·유연한 생산 공정을
              구현합니다.
            </div>
          </div>
          <div className="product-card">
            <span className="product-tag">02</span>
            <div className="product-name">PMXT</div>
            <div className="product-desc">
              PMXT는 소형 제품 생산 공정을 위해 설계된 고속 정밀 이송
              시스템입니다.
              <br />
              초정밀 위치 제어와 빠른 캐리어 이동을 통해 생산 효율을
              향상시킵니다.
            </div>
          </div>
          <div className="product-card">
            <span className="product-tag">03</span>
            <div className="product-name">모션 제어 시스템</div>
            <div className="product-desc">
              PMF의 모션 제어 시스템은 선형 로봇과 이송 시스템을 통합 제어하여
              안정적인 자동화 공정 운영을 지원합니다.
            </div>
          </div>
          <div className="product-card">
            <span className="product-tag">04</span>
            <div className="product-name">모듈형 이송 시스템</div>
            <div className="product-desc">
              PMF의 모듈형 이송 시스템은 다양한 생산 환경에 맞게 확장 가능한
              자동화 라인 구축을 가능하게 합니다.
            </div>
          </div>
        </div>
      </section>

      {/* 5. APPLICATIONS */}
      <section id="applications">
        <h2 className="section-title ">적용 분야</h2>
        <p className="section-sub ">
          PMF는 고객의 공정 요구사항에 맞는 맞춤형 자동화 솔루션을 제공하며
          다양한 산업 환경에 적용 가능합니다.
        </p>

        <div className="app-grid ">
          <div className="app-card">
            <div className="app-thumb">🏗️</div>
            <div className="app-body">
              <div className="app-name">이차전지 생산 공정</div>
              <div className="app-desc">
                이차전지 제조 공정은 고속 생산과 정밀한 공정 제어가 요구됩니다.
                <br />
                PMF의 선형 이송 시스템은 배터리 생산라인에서 안정적인 공정
                이송과 고속 생산 환경을 지원합니다
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">🔩</div>
            <div className="app-body">
              <div className="app-name">전자부품 제조</div>
              <div className="app-desc">
                전자 및 정밀부품 생산 공정에서는 높은 정밀도와 빠른 공정 처리
                속도가 필요합니다.
                <br />
                프리모 로보틱스의 고정밀 이송 시스템은 전자 제품 생산라인에서
                안정적인 자동화를 구현합니다.
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">🔬</div>
            <div className="app-body">
              <div className="app-name">스마트팩토리</div>
              <div className="app-desc">
                프리모 로보틱스의 지능형 이송 시스템은 스마트팩토리 환경에서
                유연한 생산라인 구축을 가능하게 합니다.
                <br /> 모듈형 설계를 통해 다양한 생산 시나리오에 대응할 수
                있습니다.
              </div>
            </div>
          </div>
          <div className="app-card">
            <div className="app-thumb">📦</div>
            <div className="app-body">
              <div className="app-name">공정 물류 및 자동 이송</div>
              <div className="app-desc">
                프리모 로보틱스의 선형 이송 시스템은 공정 내 물류 자동화에도
                적용할 수 있습니다.
                <br /> 생산 라인 간 부품 이동 및 자동 물류 시스템 구축을
                지원합니다.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT */}
      <section id="about">
        <div className="about-layout">
          <div className="about-text-content ">
            <p className="section-label">ABOUT US</p>
            <h2 className="section-title">프리모 로보틱스</h2>
            <div className="divider"></div>
            <p className="about-detail">
              세계 최고 수준의 네트워크 병렬 컴퓨터 기술을 보유한 프리모
              로보틱스의 기술진은, 어려운 셋업이 필요없는, 사용이 쉽고, 유연한
              확장이 가능한, Control Network 기반의 모듈형의 선형 로봇 시스템
              PMMS (PMF Moving Magnet Solution) 를 개발하였습니다.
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
          <div className="about-card-grid ">
            <div className="about-card">
              <div className="about-card-title">VISION</div>
              <div className="about-card-body">
                피엠에프는 더 이상 고객이 모션 시스템에 대해 걱정하지 않고,
                간단하게 사용할 수 있는 선형 로봇을 개발하여, 고객들이 원하는
                모션을, 쉽고 빠르게 구현할 수 있도록, 최선을 다하겠습니다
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
                2023년 창립 이후 정밀 이송기술을 개척해왔습니다.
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
                이송 시스템 관련 특허 출원과 SW 지적 재산권 등록을 마쳤습니다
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
                23년 8월 30일자로, 피엠에프는 혁신 성장 유형의 벤처 기업으로
                확인 되었습니다.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NOTICE BOARD */}
      <section id="notice">
        <div className="notice-header-row">
          <div className="notice-header-left">
            <p className="section-label ">Notice Board</p>
            <h2 className="section-title ">주주총회 공지사항</h2>
            <div className="divider "></div>
            <p className="section-sub ">
              주식회사 프리모 로보틱스의 주주총회 관련 공식 공지사항입니다.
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
        <p className="section-label">Contact</p>
        <h2 className="section-title">프로젝트를 시작하세요</h2>
        <div className="divider"></div>
        <p className="section-sub">
          프리모 로보틱스의 전문가가 최적의 이송 솔루션을 제안해드립니다.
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
            <div className="contact-info-val">pmf@pmotionf.com</div>
          </div>
          <div className="contact-info-item">
            <div className="contact-info-label">Phone</div>
            <div className="contact-info-val">+82 031-8067-6652</div>
          </div>
          <div className="contact-info-item">
            <div className="contact-info-label">Location</div>
            <div className="contact-info-val">
              경기도 의왕시 경수대로 257, 대영골든밸리 1006호, 16074 <br />
              경기도 수원시 권선구 산업로 198, 제 832호 (델타원지식산업센터),
              16648
            </div>
          </div>
        </div>
      </section>

      {/*  FOOTER */}
      <footer>
        <div className="footer-logo">PREMO ROBOTICS</div>
        <div className="footer-copy">
          © 2025 주식회사 프리모 로보틱스. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;

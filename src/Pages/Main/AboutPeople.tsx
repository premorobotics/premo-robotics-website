import "./AboutPeople.css";

export function AboutPeople() {
  const peopleMeta: {}[] = [];
  return (
    <div id="AboutPeople">
      {/* */}
      <section>
        <div class="section-label">Mission & Vision</div>
        <h2 class="section-title">우리가 나아가는 방향</h2>
        <p class="section-sub">
          국내 유일 No Coding 기반 지능형 이송 시스템으로
          <br />
          한국 로봇 신산업에 공헌합니다.
        </p>

        <div class="mission-grid">
          <div class="mission-card dark">
            <div class="mc-eyebrow">Mission</div>
            <div class="mc-title">
              제어의 관점을 바꾸다
              <br />
              모터가 아닌 'Mover' 중심 제어
            </div>
            <div class="mc-body">
              프리모 로보틱스는 개별 모터를 제어하는 기존 방식에서 벗어납니다.{" "}
              <br />
              이송되는 제품, 'Mover'를 기준으로 모든 시스템이 유기적으로
              제어됩니다.
              <br />이 철학의 전환이 최고의 정밀도와 효율성을 확보하는
              핵심입니다.
            </div>
            <span class="mc-accent">Mover </span>
          </div>
          <div class="mission-card light">
            <div class="mc-eyebrow">Vision</div>
            <div class="mc-title">
              스마트 팩토리의 핵심
              <br />
              프리모 로보틱스
            </div>
            <div class="mc-body">
              프리모로보틱스는 단순한 부품회사가 아닌 4차 산업혁명을 완성할
              <br />
              스마트팩토리의 중추신경계입니다.
              <br />
              셰계 최고 수준의 분산제어 기존 시장의 패러다임을 전환하고
              있습니다.
            </div>
            <span class="mc-accent">국산화 · 글로벌 확장</span>
          </div>
        </div>
      </section>
      {/* */}
      <section>
        <div class="section-label">People</div>
        <h2 class="section-title">경영진</h2>
        <p class="section-sub">
          평균 15년 경력, 각분야 최고 전문가들로 구성된 어벤져스 팀
        </p>
        <div class="divider"></div>

        <div class="leaders-grid">
          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar alt">HS</div>
              <div class="leader-meta">
                <div class="leader-name">홍성진</div>
                <div class="leader-role">CEO · 대표이사</div>
                <div class="leader-tags">
                  <span class="tag">전 LG전자 단말기 개발 팀장</span>
                  <span class="tag">전 현대 엘레비터 물류제어팀</span>
                  <span class="tag">강원대학교 제어계측 석사</span>
                </div>
              </div>
            </div>
          </div>

          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar">NK</div>
              <div class="leader-meta">
                <div class="leader-name">남궁복</div>
                <div class="leader-role">연구소장</div>
                <div class="leader-tags">
                  <span class="tag">전 필옵틱스 연구소 소장</span>
                  <span class="tag">전 삼성 SDI 연구원</span>
                  <span class="tag">서울대학교 학사 카이스트 이학 석사</span>
                </div>
              </div>
            </div>
          </div>

          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar" style="background:#1D9E75;font-size:14px;">
                CFO
              </div>
              <div class="leader-meta">
                <div class="leader-name">김문섭</div>
                <div class="leader-role">CFO</div>
                <div class="leader-tags">
                  <span class="tag">전 한국투자증권 상무</span>
                  <span class="tag">전 NH 투자증권 부장</span>
                </div>
              </div>
            </div>
          </div>

          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar" style="background:#7F77DD;font-size:14px;">
                DS
              </div>
              <div class="leader-meta">
                <div class="leader-name">장도상</div>
                <div class="leader-role">전무 영업 마케팅</div>
                <div class="leader-tags">
                  <span class="tag">전 삼성전자 책임연구원리</span>
                  <span class="tag">전 PDT/3PSYSTEM 전무이사</span>
                </div>
              </div>
            </div>
          </div>

          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar" style="background:#1D9E75;font-size:14px;">
                JS
              </div>
              <div class="leader-meta">
                <div class="leader-name">김정수</div>
                <div class="leader-role">연구실장</div>
                <div class="leader-tags">
                  <span class="tag">전 필옵틱스 연구원</span>
                  <span class="tag">전 LG전자 연구원</span>
                </div>
              </div>
            </div>
          </div>

          <div class="leader-card">
            <div class="leader-top">
              <div class="avatar" style="background:#7F77DD;font-size:14px;">
                AB
              </div>
              <div class="leader-meta">
                <div class="leader-name">Abdul Aris Umar</div>
                <div class="leader-role">선임연구원</div>
                <div class="leader-tags">
                  <span class="tag">서울과학기술대 전자정보통신공학 박사</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

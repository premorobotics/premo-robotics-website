import { For, createSignal } from "solid-js";
import { Pages } from "./Pages";
import logo from "../assets/logo.png";

export function NavBar(props: {
  page: Pages;
  onNavigate: (page: Pages) => void;
}) {
  const [menuOpen, setMenuOpen] = createSignal(false);

  const pageMeta: { page: Pages; label: string }[] = [
    { page: "technology", label: "핵심 기술" },
    { page: "solution", label: "산업솔루션" },
    { page: "product", label: "제품" },
    { page: "applications", label: "적용분야" },
    { page: "aboutUs", label: "회사 소개" },
    { page: "noticeBoard", label: "공지사항" },
  ];

  const currentPage = () => props.page;

  const handleNavigate = (page: Pages) => {
    props?.onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <nav id="navbar">
      <a class="nav-logo" href="" onClick={() => handleNavigate("main")}>
        <img src={logo} style="width: 2.5rem;" alt="logo" />
      </a>

      {/* 데스크탑 메뉴 */}
      <ul class="nav-links">
        <For each={pageMeta}>
          {(meta) => (
            <li onClick={() => props?.onNavigate(meta.page)}>
              <a class={currentPage() === meta.page ? "active" : ""} href="">
                {meta.label}
              </a>
            </li>
          )}
        </For>
      </ul>

      <a onClick={() => props?.onNavigate("contact")} class="nav-cta" href="">
        Contact Us
      </a>

      {/* 햄버거 버튼 (모바일) */}
      <button
        class={`hamburger-btn${menuOpen() ? " open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="메뉴 열기"
      >
        <span />
        <span />
        <span />
      </button>

      {/* 모바일 드롭다운 메뉴 */}
      <div class={`mobile-menu${menuOpen() ? " open" : ""}`}>
        <ul>
          <For each={pageMeta}>
            {(meta) => (
              <li onClick={() => handleNavigate(meta.page)}>
                <a class={currentPage() === meta.page ? "active" : ""} href="">
                  {meta.label}
                </a>
              </li>
            )}
          </For>
        </ul>
        <a onClick={() => handleNavigate("contact")} class="mobile-cta" href="">
          Contact Us
        </a>
      </div>
    </nav>
  );
}

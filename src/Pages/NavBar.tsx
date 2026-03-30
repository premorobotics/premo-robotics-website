import { createEffect, For } from "solid-js";
import { Pages } from "./Pages";

export function NavBar(props: {
  page: Pages;
  onNavigate: (page: Pages) => void;
}) {
  const pageMeta: { page: Pages; label: string }[] = [
    { page: "technology", label: "핵심 기술" },
    { page: "solution", label: "산업솔루션" },
    { page: "product", label: "제품" },
    { page: "applications", label: "적용분야" },
    { page: "aboutUs", label: "회사 소개" },
    { page: "noticeBoard", label: "공지사항" },
  ];

  const currentPage = () => props.page;

  return (
    <nav id="navbar">
      <a class="nav-logo" href="" onClick={() => props?.onNavigate("main")}>
        <img src="./public/logo.png" style="width: 2.5rem;" alt="logo" />
      </a>
      <ul class={"nav-links"}>
        <For each={pageMeta}>
          {(meta) => {
            return (
              <li onClick={() => props?.onNavigate(meta.page)}>
                <a class={currentPage() === meta.page ? "active" : ""} href="">
                  {meta.label}
                </a>
              </li>
            );
          }}
        </For>
      </ul>

      <hr></hr>
      <a onClick={() => props?.onNavigate("contact")} class="nav-cta" href="">
        {`Contact Us`}
      </a>
    </nav>
  );
}

export function NavBar() {
  return (
    <nav id="navbar">
      <a class="nav-logo" href="#hero">
        <img src="./public/logo.png" style="width: 2.5rem;" alt="logo" />
      </a>
      <ul class="nav-links">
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
      <a class="nav-cta" href="#contact">
        Contact Us
      </a>
    </nav>
  );
}

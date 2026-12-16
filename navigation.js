const siteHeader = document.querySelector(".site-header");
const introduction = document.querySelector("#intro");

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

measureHeader();
new ResizeObserver(measureHeader).observe(siteHeader);

if (introduction) {
  siteHeader.classList.add("site-header--after-hero");
  siteHeader.classList.toggle("is-pinned", introduction.getBoundingClientRect().bottom <= 0);

  const observeHero = new IntersectionObserver(([entry]) => {
    siteHeader.classList.toggle("is-pinned", !entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
  });
  observeHero.observe(introduction);
}

const siteHeader = document.querySelector(".site-header");

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

measureHeader();
new ResizeObserver(measureHeader).observe(siteHeader);

const cover = document.querySelector("#intro");

if (cover) {
  const page = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let coverEnd;

  function updateEdgeColor() {
    const onCover = window.scrollY < coverEnd;
    if (page.classList.contains("cover-edge") === onCover) return;
    page.classList.toggle("cover-edge", onCover);
    themeColor.content = getComputedStyle(page).backgroundColor;
  }

  function measureCover() {
    coverEnd = cover.getBoundingClientRect().bottom + window.scrollY;
    updateEdgeColor();
  }

  measureCover();
  new ResizeObserver(measureCover).observe(cover);
  window.addEventListener("scroll", updateEdgeColor, { passive: true });
  window.addEventListener("pageshow", updateEdgeColor);
}

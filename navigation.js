const siteHeader = document.querySelector(".site-header");

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

measureHeader();
new ResizeObserver(measureHeader).observe(siteHeader);

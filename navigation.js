const siteHeader = document.querySelector(".site-header");

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

measureHeader();
new ResizeObserver(measureHeader).observe(siteHeader);

const cover = document.querySelector("#intro");
const portfolioBar = document.querySelector(".portfolio-bar");

if (cover && portfolioBar) {
  const page = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const fullPortfolio = portfolioBar.querySelector(".journey-heading a");
  let coverEnd;
  let navigationStart;

  function updateScroll() {
    const scrollTop = window.scrollY;
    const onCover = scrollTop < coverEnd;
    if (page.classList.contains("cover-edge") !== onCover) {
      page.classList.toggle("cover-edge", onCover);
      themeColor.content = getComputedStyle(page).backgroundColor;
    }

    const showNavigation = scrollTop >= navigationStart;
    if (portfolioBar.classList.contains("shows-navigation") === showNavigation) return;
    portfolioBar.classList.toggle("shows-navigation", showNavigation);
    siteHeader.inert = !showNavigation;
    fullPortfolio.inert = showNavigation;
  }

  function measureSections() {
    coverEnd = cover.getBoundingClientRect().bottom + window.scrollY;
    navigationStart = coverEnd + portfolioBar.offsetHeight / 2;
    updateScroll();
  }

  measureSections();
  const sectionObserver = new ResizeObserver(measureSections);
  sectionObserver.observe(cover);
  sectionObserver.observe(portfolioBar);
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("pageshow", measureSections);
}

const siteHeader = document.querySelector(".site-header");

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight}px`);
}

measureHeader();
new ResizeObserver(measureHeader).observe(siteHeader);

const cover = document.querySelector("#intro");
const worksIntro = document.querySelector(".journey-intro");

if (cover && worksIntro) {
  const page = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let coverEnd;
  let worksIntroEnd;
  let navOpacity = 0;

  function updateScroll() {
    const scrollTop = window.scrollY;
    const onCover = scrollTop < coverEnd;
    if (page.classList.contains("cover-edge") !== onCover) {
      page.classList.toggle("cover-edge", onCover);
      themeColor.content = getComputedStyle(page).backgroundColor;
    }

    const distancePastIntro = Math.max(0, scrollTop - worksIntroEnd);
    const opacity = reducedMotion.matches
      ? Number(distancePastIntro > 0)
      : Math.min(1, distancePastIntro / 56);
    if (opacity === navOpacity) return;
    navOpacity = opacity;
    siteHeader.style.setProperty("--nav-opacity", opacity);
    siteHeader.inert = opacity === 0;
  }

  function measureSections() {
    coverEnd = cover.getBoundingClientRect().bottom + window.scrollY;
    worksIntroEnd = worksIntro.getBoundingClientRect().bottom + window.scrollY;
    updateScroll();
  }

  measureSections();
  const sectionObserver = new ResizeObserver(measureSections);
  sectionObserver.observe(cover);
  sectionObserver.observe(worksIntro);
  reducedMotion.addEventListener("change", updateScroll);
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("pageshow", measureSections);
}

const cases = {
  "sienna-spiro": {
    name: "Sienna Spiro",
    palette: "amber",
    lines: ["Vulnerability", "is communal."],
    artAlt: "Sienna Spiro singing into a microphone under an amber spotlight",
    caption: "I helped shape Sienna’s artist identity as she reached",
    impact: "7.8M+ monthly Spotify listeners.",
    beats: [
      "I saw that fans were using Sienna’s songs to sing through heartbreak together.",
      "I built “Mod Meets Modern” into her positioning and carried it into decisions about production, fashion, and a vintage-cinema EP launch.",
      "While I worked on the project, Sienna grew to 7.8M+ monthly Spotify listeners and embraced the positioning.",
    ],
  },
  "le-sserafim": {
    name: "LE SSERAFIM",
    palette: "cobalt",
    lines: ["Five identities.", "New communities.", "One global brand."],
    artAlt: "Hannah’s diagram connects the interests of five group members to one shared identity",
    caption: "I brought US fan insights into a proposal for",
    impact: "2027 global brand planning.",
    beats: [
      "I saw at the LA show that fans connected with each member’s personality as much as with the group’s music.",
      "I proposed ways for each member to reach a different community while keeping the group’s identity of fearlessness at the center.",
      "I presented the proposal to senior Korean leadership to inform 2027 global planning.",
    ],
  },
  "54-ultra": {
    name: "54 Ultra",
    palette: "berry",
    lines: ["Romance knows", "no borders."],
    artAlt: "Handwritten strategy notes: acquire, convert, deepen",
    caption: "I built the audience strategy as 54 Ultra grew from",
    impact: "1.9M to 20M+ monthly Spotify listeners.",
    beats: [
      "I saw that an ANOTR collaboration could introduce 54 Ultra to dance listeners around the world.",
      "I advocated for Spotify artist credit on the collaboration and used later releases to lead those listeners into his bilingual catalog.",
      "While I led audience strategy, he grew from 1.9M to 20M+ monthly Spotify listeners in under nine months. My pitch helped earn a VEVO DSCVR selection.",
    ],
  },
  "devon-again": {
    name: "Devon Again",
    palette: "lilac",
    lines: ["Giving fans", "permission", "to be weird."],
    artAlt: "Devon Again with blue hair in front of a backdrop of silver stars",
    caption: "I shaped the positioning and pitched Devon for",
    impact: "VEVO DSCVR Artists to Watch.",
    beats: [
      "I saw how much Devon’s fans connected with her willingness to be strange, direct, and vulnerable.",
      "I coined “up gross & personal” to give her team and partners a creative direction they could use.",
      "My pitch helped earn a VEVO DSCVR Artists to Watch selection. Devon also supported 40 dates of Olivia Rodrigo’s US tour.",
    ],
  },
  "olivia-rodrigo": {
    name: "Olivia Rodrigo",
    palette: "pine",
    lines: ["Stopping the world", "for a campaign."],
    artAlt: "Olivia Rodrigo outdoors, surrounded by dancers in pale pink dresses",
    caption: "I co-managed the third-album launch that reached",
    impact: "No. 1 on the Billboard 200.",
    beats: [
      "I joined a third-album campaign that needed one plan across a global label.",
      "I co-managed the launch, coordinating teams and integrated marketing across the release.",
      "Our campaign reached No. 1 on the Billboard 200, with 4.22B+ global streams and 1.98M+ US album-equivalent units.",
    ],
  },
};

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function initializeStages(hero, articles, cv) {
  const stages = [hero, ...articles, cv];
  for (const stage of stages) stage.querySelector("h1, h2, h3").tabIndex = -1;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const frames = articles.map((article) => article.querySelector(".work-frame"));
  const clamp = (value) => Math.max(0, Math.min(1, value));
  let scheduled = false;

  function updateMotion() {
    scheduled = false;
    if (reducedMotion.matches) return;
    const height = window.innerHeight;
    const heroProgress = clamp(-hero.getBoundingClientRect().top / (height * 0.6));
    const chapters = frames.map((frame) => clamp((height * 0.96 - frame.getBoundingClientRect().top) / (height * 0.78)));
    hero.style.setProperty("--depart", heroProgress.toFixed(3));
    articles.forEach((article, index) => {
      article.style.setProperty("--enter", chapters[index].toFixed(3));
    });
  }

  function scheduleMotion() {
    if (scheduled || reducedMotion.matches) return;
    scheduled = true;
    window.requestAnimationFrame(updateMotion);
  }

  window.addEventListener("scroll", scheduleMotion, { passive: true });
  window.addEventListener("resize", scheduleMotion);
  window.addEventListener("pageshow", scheduleMotion);
  reducedMotion.addEventListener("change", scheduleMotion);
  updateMotion();

  let requestedStage = -1;
  let lastMove = 0;
  const clearRequestedStage = () => { requestedStage = -1; };
  window.addEventListener("wheel", clearRequestedStage, { passive: true });
  window.addEventListener("pointerdown", clearRequestedStage, { passive: true });
  window.addEventListener("hashchange", clearRequestedStage);

  window.addEventListener("keydown", (event) => {
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const back = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if ((!forward && !back) || event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (document.querySelector("dialog[open]") || event.target.closest?.("input, textarea, select, [contenteditable]")) return;

    const reference = Math.max(85, window.innerHeight * 0.27);
    let current = 0;
    stages.forEach((stage, index) => {
      if (stage.getBoundingClientRect().top <= reference) current = index;
    });
    if (current === stages.length - 1 && cv.getBoundingClientRect().top < -75) return;

    const now = performance.now();
    if (requestedStage >= 0 && now - lastMove < 700) current = requestedStage;
    const next = current + (forward ? 1 : -1);
    if (next < 0 || next >= stages.length) return;

    event.preventDefault();
    requestedStage = next;
    lastMove = now;
    stages[next].scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "instant" : "smooth" });
    stages[next].querySelector("h1, h2, h3").focus({ preventScroll: true });
  });
}

function initializeJourney(journey) {
  const section = journey.closest(".journey");
  const collection = journey.querySelector("#journey-chapters");
  const jumps = journey.querySelector("#journey-jumps");
  const jumpLinks = new Map();
  const articles = [];
  let activeId;

  function selectChapter(id) {
    if (id === activeId) return;
    jumpLinks.get(activeId)?.removeAttribute("aria-current");
    const jump = jumpLinks.get(id);
    jump.setAttribute("aria-current", "location");
    if (jump.offsetLeft < jumps.scrollLeft || jump.offsetLeft + jump.offsetWidth > jumps.scrollLeft + jumps.clientWidth) {
      jumps.scrollLeft = jump.offsetLeft;
    }
    section.dataset.palette = cases[id].palette;
    activeId = id;
  }

  const currentChapter = new IntersectionObserver((entries) => {
    const current = entries.find((entry) => entry.isIntersecting);
    if (current) selectChapter(current.target.id);
  }, { rootMargin: "-42% 0px -57% 0px" });

  for (const [id, item] of Object.entries(cases)) {
    const jump = makeElement("a", null, item.name);
    jump.href = `#${id}`;
    jumps.append(jump);
    jumpLinks.set(id, jump);

    const chapter = makeElement("article", "journey-chapter");
    chapter.id = id;
    const title = makeElement("h3", "work-artist", item.name);
    title.id = `${id}-heading`;
    chapter.setAttribute("aria-labelledby", title.id);

    const figure = makeElement("figure", "journey-figure");
    const frame = makeElement("div", "work-frame");
    const board = makeElement("div", "work-board");
    const headline = makeElement("p", "work-headline");
    item.lines.forEach((line, index) => {
      if (index) headline.append(" ");
      const text = makeElement("span", null, line);
      text.style.setProperty("--line", index);
      headline.append(text);
    });

    const visual = makeElement("div", "work-visual");
    const art = new Image();
    art.src = `assets/artwork/${id}.webp`;
    art.alt = item.artAlt;
    art.loading = "lazy";
    art.decoding = "async";
    visual.append(art);
    board.append(headline, visual);
    frame.append(board);

    const copy = makeElement("figcaption", "journey-caption");
    const description = makeElement("p", null, item.caption);
    description.append(" ", makeElement("strong", null, item.impact));
    const read = makeElement("a", "editorial-link", "How I approached it");
    read.href = `portfolio.html#${id}`;
    read.dataset.case = id;
    read.setAttribute("aria-label", `How I approached it: ${item.name}`);

    copy.append(description, read);
    figure.append(frame, copy);
    chapter.append(title, figure);
    collection.append(chapter);
    articles.push(chapter);
    currentChapter.observe(chapter);
  }

  const fragment = location.hash.slice(1);
  const linkedChapter = jumpLinks.has(fragment) ? fragment : null;
  journey.hidden = false;
  selectChapter(linkedChapter ?? Object.keys(cases)[0]);
  if (linkedChapter) {
    window.requestAnimationFrame(() => {
      document.getElementById(linkedChapter).scrollIntoView({ behavior: "instant" });
    });
  }
  initializeStages(document.querySelector("#intro"), articles, document.querySelector("#cv"));
}

function initializeStories(dialog) {
  const title = dialog.querySelector("#case-title");
  const thumbnail = dialog.querySelector("#case-thumbnail");
  const story = dialog.querySelector("#case-story");
  const portfolio = dialog.querySelector("#case-portfolio");
  let opener;

  function openStory(id, link) {
    const item = cases[id];
    opener = link;
    title.textContent = item.name;
    const image = new Image(520, 283);
    image.alt = "";
    image.src = `assets/cases/${id}.webp`;
    thumbnail.replaceChildren(image);
    story.replaceChildren(...item.beats.map((beat) => makeElement("li", null, beat)));
    portfolio.href = link.href;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.querySelectorAll("[data-case]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openStory(link.dataset.case, link);
    });
  });
  dialog.querySelector("#close-case").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));
}

const journey = document.querySelector("#journey-layout");
if (journey) initializeJourney(journey);

const storyDialog = document.querySelector("#case-dialog");
if (storyDialog) initializeStories(storyDialog);

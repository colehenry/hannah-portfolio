const slides = [
  ["My portfolio cover", "My selected work from 2020 to 2026."],
  ["About me", "I bring six years in US entertainment and a background in Cognitive Neuroscience and German Studies from Brown University. I’m based in Los Angeles and open to relocating."],
  ["My method", "I start with the emotional connection between an audience and a brand. I use what I learn to shape the messaging, visual direction, and work that brings a team together."],
  ["Sienna Spiro", "I helped build the brand with the breakthrough in mind."],
  ["From covers to original music", "I led foundational positioning, creative strategy, and cross-functional marketing as Sienna moved from TikTok covers into original music."],
  ["Vulnerability is communal", "I saw how young listeners connected through singing together and sharing lyrics. Emotional honesty and vocal power became the center of the brand."],
  ["Mod Meets Modern", "I gave the brand a shorthand that brought British individuality, dry humor, a timeless voice, and contemporary youth culture together across eight pillars."],
  ["Every touchpoint reinforces the identity", "I advocated for stripped-back production, supported “The Climb” for Gap, and conceived a vintage-cinema EP event with embroidered ties."],
  ["A foundation designed to endure", "I contributed foundational strategy and brand activations while Sienna grew to 7.8M+ monthly Spotify listeners and embraced the Mod Meets Modern aesthetic."],
  ["LE SSERAFIM", "I used local insight to inform global strategy."],
  ["Bringing US insights into global planning", "I saw a chance for the US team to contribute consumer insights before global concepts were set, and developed a proposal for 2027."],
  ["Personality transcends language", "At the LA show and in fan conversations, I saw how the members’ distinct personalities gave audiences more ways to connect."],
  ["Five identities, one global brand", "I connected each member’s positioning to the group’s identity of fearlessness, with entry points through fashion, wellness, gaming, beauty, and pop culture."],
  ["Turning a vision into a proposal", "I developed the concept, positioning, narrative, and visual direction for a 54-slide proposal and presented it to senior Korean leadership for 2027 planning."],
  ["54 Ultra", "I built audience strategy to bring an emerging artist to a global audience."],
  ["Soundtracking romance in English and Spanish", "I saw a way to deepen the brand through 54 Ultra’s bilingual songwriting and Puerto Rican and Dominican heritage."],
  ["Romance knows no borders", "I advocated for Spotify artist attribution on the ANOTR collaboration, then used “Tell Me” and “Honeymoon” to bring listeners further into the catalog."],
  ["Audience growth and platform recognition", "While I led audience strategy, 54 Ultra grew from 1.9M to 20M+ monthly Spotify listeners in under nine months. My pitch helped secure his VEVO DSCVR Artists to Watch 2027 selection."],
  ["Devon Again", "I worked on emotional positioning and community development."],
  ["Giving fans permission to be weird", "I coined “up gross & personal” around Devon’s unapologetic self-expression. The campaign included a VEVO DSCVR selection, 40 tour dates with Olivia Rodrigo, and a Vans holiday campaign feature."],
  ["Olivia Rodrigo", "I helped deliver an integrated campaign at global scale."],
  ["Stopping the world for a campaign", "I co-managed Olivia’s third-album campaign. It reached No. 1 on the Billboard 200, 4.221B+ global streams, and 1.98M+ US album-equivalent units."],
  ["Culture changes, emotions endure", "I want to help brands clarify who they are, connect with new audiences, and turn strategy into growth."],
  ["Thank you", "My handwritten sign-off."],
];

const cases = {
  "sienna-spiro": {
    name: "Sienna Spiro",
    first: 4,
    last: 9,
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
    first: 10,
    last: 14,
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
    first: 15,
    last: 18,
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
    first: 19,
    last: 20,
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
    first: 21,
    last: 22,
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

const chapters = [
  { id: "introduction", title: "Introduction", first: 1, last: 3 },
  ...Object.entries(cases).map(([id, { name, first, last }]) => ({ id, title: name, first, last })),
  { id: "closing", title: "Closing", first: 23, last: 24 },
];

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function slideNumber(number) {
  return String(number).padStart(2, "0");
}

function slidePath(number) {
  return `assets/slides/${slideNumber(number)}.webp`;
}

function slideArt(number, sizes) {
  const image = new Image(1920, 1080);
  image.alt = "";
  image.loading = number === 1 ? "eager" : "lazy";
  if (number === 1) image.fetchPriority = "high";
  image.decoding = "async";
  image.sizes = sizes;
  image.srcset = `assets/previews/${slideNumber(number)}.webp 480w, ${slidePath(number)} 1920w`;
  image.src = slidePath(number);
  return image;
}

function initializeCollage(collage) {
  const notes = {
    about: "I’m based in Los Angeles, studied Cognitive Neuroscience and German Studies at Brown, and have six years in brand and campaign work.",
    approach: "I start with what an audience already feels, then use that insight to shape positioning, creative direction, and campaigns.",
  };
  const panel = collage.querySelector("#hero-note");
  const copy = collage.querySelector("#hero-note-text");
  let opener;

  function closeNote(restoreFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    opener.setAttribute("aria-expanded", "false");
    if (restoreFocus) opener.focus();
  }

  collage.querySelectorAll("[data-note]").forEach((button) => {
    button.addEventListener("click", () => {
      const isOpen = !panel.hidden && opener === button;
      closeNote(false);
      if (isOpen) return;
      opener = button;
      opener.setAttribute("aria-expanded", "true");
      copy.textContent = notes[button.dataset.note];
      panel.hidden = false;
    });
  });
  collage.querySelector("#close-hero-note").addEventListener("click", () => closeNote(true));
  collage.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      closeNote(true);
    }
  });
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
    if (document.querySelector("dialog[open]") || event.target.closest?.("input, textarea, select, [contenteditable], .hero-note")) return;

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

function initializeReader(reader) {
  const rail = reader.querySelector(".chapter-nav");
  const chapterLinks = reader.querySelector("#chapter-links");
  const picker = reader.querySelector("#chapter-picker");
  const progress = reader.querySelector("#portfolio-progress");
  const count = reader.querySelector("#portfolio-count");
  const collection = reader.querySelector("#portfolio-chapters");
  const presentation = initializePresentation();
  let activeChapter;
  const linksById = new Map();

  function showPosition(number, chapterId) {
    if (activeChapter !== chapterId) {
      linksById.get(activeChapter)?.removeAttribute("aria-current");
      linksById.get(chapterId).setAttribute("aria-current", "location");
      picker.value = chapterId;
      activeChapter = chapterId;
    }
    progress.value = number;
    count.textContent = `${slideNumber(number)} / ${slides.length}`;
  }

  const readingPosition = new IntersectionObserver((entries) => {
    const current = entries.find((entry) => entry.isIntersecting);
    if (current) showPosition(Number(current.target.dataset.slide), current.target.dataset.chapter);
  }, { rootMargin: "-39% 0px -54% 0px" });

  for (const { id, title, first, last } of chapters) {
    const listItem = makeElement("li");
    const link = makeElement("a", null, title);
    link.href = `#${id}`;
    listItem.append(link);
    chapterLinks.append(listItem);
    linksById.set(id, link);
    picker.add(new Option(title, id));

    const chapter = makeElement("section", "portfolio-chapter");
    chapter.id = id;
    const heading = makeElement("h2", null, title);
    heading.id = `${id}-title`;
    chapter.setAttribute("aria-labelledby", heading.id);
    chapter.append(heading);

    for (let number = first; number <= last; number += 1) {
      const [slideTitle, note] = slides[number - 1];
      const figure = makeElement("figure", "folio-slide");
      figure.dataset.slide = number;
      figure.dataset.chapter = id;

      const imageButton = makeElement("button", "folio-art");
      imageButton.type = "button";
      imageButton.setAttribute("aria-label", `View in full screen: ${slideTitle}`);
      imageButton.setAttribute("aria-haspopup", "dialog");
      const expand = makeElement("span", "folio-expand");
      expand.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-expand"/></svg>';
      imageButton.append(slideArt(number, "(max-width: 850px) 92vw, 980px"), expand);
      imageButton.addEventListener("click", () => presentation.open(number, imageButton));

      const caption = makeElement("figcaption", "folio-caption");
      caption.append(makeElement("h3", null, slideTitle), makeElement("p", null, note));
      figure.append(imageButton, caption);
      chapter.append(figure);
      readingPosition.observe(figure);
    }
    collection.append(chapter);
  }

  rail.hidden = false;
  showPosition(1, chapters[0].id);
  picker.addEventListener("change", () => { location.hash = picker.value; });

  if (linksById.has(location.hash.slice(1))) {
    const id = location.hash.slice(1);
    window.requestAnimationFrame(() => {
      document.getElementById(id).scrollIntoView({ behavior: "instant" });
    });
  }
}

function initializePresentation() {
  const dialog = document.querySelector("#presentation");
  const image = dialog.querySelector("#presentation-image");
  const stage = dialog.querySelector("#presentation-stage");
  const zoom = dialog.querySelector("#zoom-slide");
  const previous = dialog.querySelector("#presentation-previous");
  const next = dialog.querySelector("#presentation-next");
  const count = dialog.querySelector("#presentation-count");
  let activeNumber;
  let opener;
  let swipe;

  function showSlide(number) {
    activeNumber = number;
    const [title] = slides[number - 1];
    image.src = slidePath(number);
    image.alt = title;
    count.textContent = `${slideNumber(number)} / ${slides.length}`;
    count.setAttribute("aria-label", `Slide ${number} of ${slides.length}. ${title}`);
    previous.disabled = number === 1;
    next.disabled = number === slides.length;
    stage.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  function step(amount) {
    const number = activeNumber + amount;
    if (number >= 1 && number <= slides.length) showSlide(number);
  }

  function setZoom(enabled) {
    zoom.setAttribute("aria-pressed", String(enabled));
    stage.classList.toggle("zoomed", enabled);
    stage.tabIndex = enabled ? 0 : -1;
    stage.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  dialog.querySelector("#close-presentation").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    setZoom(false);
    opener.focus({ preventScroll: true });
  });
  zoom.addEventListener("click", () => setZoom(zoom.getAttribute("aria-pressed") !== "true"));
  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));

  dialog.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target === stage) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary || stage.classList.contains("zoomed")) return;
    swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!swipe || swipe.id !== event.pointerId) return;
    const x = event.clientX - swipe.x;
    const y = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) step(x < 0 ? 1 : -1);
  });
  stage.addEventListener("pointercancel", () => { swipe = null; });

  return {
    open(number, button) {
      opener = button;
      showSlide(number);
      dialog.showModal();
    },
  };
}

const collage = document.querySelector("#hero-collage");
if (collage) initializeCollage(collage);

const journey = document.querySelector("#journey-layout");
if (journey) initializeJourney(journey);

const storyDialog = document.querySelector("#case-dialog");
if (storyDialog) initializeStories(storyDialog);

const portfolioReader = document.querySelector("#portfolio-reader");
if (portfolioReader) initializeReader(portfolioReader);

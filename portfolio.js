const slides = [
  ["Portfolio cover", "Hannah Kierszenbaum’s portfolio, 2020–2026. Building brands from the inside out."],
  ["About Hannah", "Six years in US entertainment, combining consumer insight, creative instinct, and operational discipline. Hannah studied Cognitive Neuroscience and German Studies at Brown University. She is based in Los Angeles and open to relocating."],
  ["Method", "Understand the cultural opportunity. Define the emotional connection between product and consumer. Develop messaging and visual direction around it, learn from audience response, and rally teams and partners around the vision."],
  ["Sienna Spiro", "Building the brand with the breakthrough in mind."],
  ["From covers to original music", "Sienna Spiro arrived at Capitol with an audience for her TikTok covers. Hannah led foundational positioning, creative strategy, and cross-functional marketing to turn a distinctive voice into an enduring brand."],
  ["Vulnerability is communal", "Young listeners connected through the shared release of singing together, sharing lyrics, and feeling understood. Hannah saw emotional honesty and vocal power as the center of the brand."],
  ["Mod Meets Modern", "Hannah developed a shorthand for the brand, combining British individuality and dry humor, a timeless voice, and contemporary youth relevance. The eight pillars span outstanding vocals, live performance, Mod Meets Modern, sustainability, fashion, dry and esoteric humor, honest communication, and jazz."],
  ["Every touchpoint reinforces the identity", "Hannah advocated for stripped-back, vocal-led production, supported “The Climb” as a brand-aligned choice for Gap, and conceived a UK EP fan event in a vintage cinema with embroidered ties."],
  ["A foundation designed to endure", "Sienna reached 7.8M+ monthly Spotify listeners during Hannah’s tenure and embraced the Mod Meets Modern aesthetic. Hannah contributed foundational strategy, internal advocacy, and brand activations."],
  ["LE SSERAFIM", "Using local insight to influence global strategy."],
  ["Bringing US insights into global planning", "Hannah identified an opportunity for the group’s US marketing team to contribute consumer insights before global concepts were finalized. She developed a strategic proposal for 2027."],
  ["Personality transcends language", "At a Los Angeles show and in fan conversations online, Hannah saw how the members’ distinct personalities created opportunities to connect through shared interests."],
  ["Five identities, one global brand", "The proposal connected distinct member positioning to the group’s established identity of fearlessness. Fashion, wellness, gaming, beauty, and popular culture offered points of entry for new audiences."],
  ["Turning a vision into a proposal", "Hannah initiated and developed a 54-slide proposal, originating the concept, positioning, narrative, and visual direction. She presented it to senior Korean management to inform 2027 global brand planning."],
  ["54 Ultra", "Bringing an emerging artist to a global audience."],
  ["Soundtracking romance in English and Spanish", "Hannah saw an opportunity to deepen 54 Ultra’s brand through his bilingual songwriting and Puerto Rican and Dominican heritage. Her role covered audience acquisition, positioning, and strategic platform partnerships."],
  ["Romance knows no borders", "Hannah advocated for Spotify artist attribution on “Talk To You” with ANOTR to reach a global dance audience. She built pathways into the artist’s catalog and reinforced his identity through “Tell Me” and the Clairo-penned “Honeymoon.”"],
  ["Audience growth and platform recognition", "54 Ultra grew from 1.9M to 20M monthly Spotify listeners in under nine months and generated 154M+ global streams. Hannah’s strategic pitch helped secure his selection for VEVO DSCVR Artists to Watch 2027."],
  ["Devon Again", "Emotional positioning and community development."],
  ["Giving fans permission to be weird", "Hannah coined “up gross & personal” to guide the creative strategy around Devon Again’s unapologetic self-expression. Outcomes included support on 40 dates of Olivia Rodrigo’s US headline tour, VEVO DSCVR Artists to Watch 2027, and a feature in Vans’ 2026 holiday campaign."],
  ["Olivia Rodrigo", "Delivering at scale."],
  ["Stopping the world for a campaign", "Hannah co-managed Olivia Rodrigo’s multimillion-dollar third-album campaign, coordinating teams and integrated marketing. The campaign reached No. 1 on the Billboard 200, 4.221B+ global streams, and 1.98M+ US album-equivalent units."],
  ["Culture changes, emotions endure", "Hannah wants to help businesses and brands clearly define their identity, connect with new audiences, and translate strategy into growth. The closing slide includes her hand-drawn portrait."],
  ["Thank you", "The final slide closes with a handwritten sign-off."],
];

const cases = {
  "sienna-spiro": {
    name: "Sienna Spiro",
    first: 4,
    last: 9,
    category: "Artist positioning",
    story: {
      title: "Find the emotion people share.",
      text: "Sienna’s listeners were already singing through heartbreak together. That shared release became the starting point for a brand built around her voice, her honesty, and an aesthetic her team could carry into every decision.",
      slide: 6,
    },
    summary: "Sienna arrived at Capitol with a voice people recognized from TikTok covers. The challenge was giving listeners a reason to follow her into original music.",
    beats: [
      {
        label: "The insight",
        title: "Vulnerability is communal.",
        text: "Young fans were finding release in singing together and sharing lyrics. That insight put emotional honesty and the power of Sienna’s voice at the center of her artist identity.",
        slide: 7,
      },
      {
        label: "The work",
        title: "Make every touchpoint feel like her.",
        text: "“Mod Meets Modern” gave the team a shared language. It carried through stripped-back production, fashion partnerships, and a UK EP launch in a vintage cinema, down to the embroidered ties for fans.",
        slide: 8,
      },
    ],
    outcomeLabel: "Outcome",
    result: "7.8M+ monthly listeners",
    outcome: "Sienna reached 7.8M+ monthly Spotify listeners during Hannah’s tenure. The “Mod Meets Modern” positioning gave her team a brand they could build on as her audience grew.",
  },
  "le-sserafim": {
    name: "LE SSERAFIM",
    first: 10,
    last: 14,
    category: "Global brand strategy",
    story: {
      title: "Find a way in for new audiences.",
      text: "The members’ personalities gave US fans reasons to connect beyond the music. Hannah turned those signals into a global strategy, with a different entry point for each member and one identity holding the group together.",
      slide: 13,
    },
    summary: "The US team usually adapted creative after it had been developed in Korea. Hannah saw an opening to bring what American fans cared about into global planning earlier.",
    beats: [
      {
        label: "The insight",
        title: "Personality transcends language.",
        text: "At the group’s Los Angeles show, the members’ distinct personalities came through in their exchanges between songs. Fan conversations pointed to shared interests that could bring new audiences into the group’s world.",
        slide: 12,
      },
      {
        label: "The proposal",
        title: "Five identities, one global brand.",
        text: "Each member had a way into a different community, from fashion and fitness to wellness, gaming, and pop culture. The group’s existing idea of fearlessness connected them.",
        slide: 14,
      },
    ],
    outcomeLabel: "What took shape",
    result: "A 54-slide strategy for 2027",
    outcome: "Hannah initiated the proposal, developed its positioning and visual direction, and presented it to senior Korean management to inform global brand planning.",
  },
  "54-ultra": {
    name: "54 Ultra",
    first: 15,
    last: 18,
    category: "Audience growth",
    story: {
      title: "Give new listeners somewhere to go.",
      text: "A dance collaboration could bring people in. The challenge was to give them a reason to stay, using a release sequence that put 54 Ultra’s bilingual songwriting and soulful catalog within reach.",
      slide: 17,
    },
    summary: "Viral TikTok sounds had already brought listeners to 54 Ultra. His bilingual songwriting and Puerto Rican and Dominican roots offered a deeper way into his music.",
    beats: [
      {
        label: "The insight",
        title: "Romance knows no borders.",
        text: "The music already felt easy to connect with. Hannah saw an opportunity to make the roots of that sound more visible through the artist’s English and Spanish songwriting.",
        slide: 16,
      },
      {
        label: "The work",
        title: "Give new listeners somewhere to go.",
        text: "Hannah advocated for Spotify attribution on the ANOTR collaboration “Talk To You,” then used releases like “Tell Me” and “Honeymoon” to bring new listeners deeper into the catalog.",
        slide: 18,
      },
    ],
    outcomeLabel: "Outcome",
    result: "1.9M to 20M+ monthly listeners",
    outcome: "54 Ultra reached 20M+ monthly Spotify listeners in under nine months and generated 154M+ global streams. Hannah’s pitch helped secure a VEVO DSCVR Artists to Watch 2027 selection.",
  },
  "devon-again": {
    name: "Devon Again",
    first: 19,
    last: 20,
    category: "Community development",
    story: {
      title: "Give the community a language of its own.",
      text: "“Up gross & personal” put words to the quality that Devon Again’s fans already recognized. It became a creative direction artists, teams, and partners could use without losing the honesty that drew the audience in.",
      slide: 20,
    },
    summary: "Devon Again’s music and online presence gave fans permission to be weird. Hannah turned that feeling into an idea the artist’s team and partners could use.",
    beats: [
      {
        label: "The positioning",
        title: "Up gross & personal.",
        text: "The phrase captured the visceral honesty in Devon’s work. It gave internal teams, external partners, and fan-facing initiatives a creative direction grounded in how Devon already showed up.",
      },
    ],
    outcomeLabel: "Outcome",
    result: "40 tour dates with Olivia Rodrigo",
    outcome: "Devon supported 40 dates of Olivia Rodrigo’s US tour, was selected for VEVO DSCVR Artists to Watch 2027 following Hannah’s pitch, and appeared in Vans’ 2026 holiday campaign.",
  },
  "olivia-rodrigo": {
    name: "Olivia Rodrigo",
    first: 21,
    last: 22,
    category: "Campaign leadership",
    story: {
      title: "Carry the idea through a global launch.",
      text: "For Olivia Rodrigo’s third album, the work was coordinating the people and decisions behind a global release so the campaign could land together across teams.",
      slide: 22,
    },
    summary: "For Olivia Rodrigo’s third album, Hannah co-managed a multimillion-dollar campaign with teams working across a global label.",
    beats: [
      {
        label: "The work",
        title: "Delivering at scale.",
        text: "Hannah coordinated cross-functional teams and integrated marketing execution across the campaign, bringing the moving parts of a global release together.",
      },
    ],
    outcomeLabel: "Outcome",
    result: "No. 1 on the Billboard 200",
    outcome: "The album campaign reached 4.22B+ global streams and 1.98M+ US album-equivalent units.",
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

function initializeJourney(journey) {
  const collection = journey.querySelector("#journey-chapters");
  const jumps = journey.querySelector("#journey-jumps");
  const stage = journey.querySelector("#journey-visual");
  const wide = window.matchMedia("(min-width: 53.01rem)");
  const jumpLinks = new Map();
  let activeId;

  function showArtwork(id) {
    if (!wide.matches || stage.dataset.chapter === id) return;
    const { slide } = cases[id].story;
    const image = slideArt(slide, "(max-width: 1120px) 60vw, 820px");
    image.loading = "eager";
    image.alt = slides[slide - 1][0];
    image.classList.add("journey-art-in");
    image.decode().catch(() => {}).then(() => {
      if (activeId === id && wide.matches) {
        stage.dataset.chapter = id;
        stage.replaceChildren(image);
      }
    });
  }

  function selectChapter(id) {
    if (id === activeId) return;
    jumpLinks.get(activeId)?.removeAttribute("aria-current");
    const jump = jumpLinks.get(id);
    jump.setAttribute("aria-current", "location");
    if (jump.offsetLeft < jumps.scrollLeft || jump.offsetLeft + jump.offsetWidth > jumps.scrollLeft + jumps.clientWidth) {
      jumps.scrollLeft = jump.offsetLeft;
    }
    activeId = id;
    showArtwork(id);
  }

  const currentChapter = new IntersectionObserver((entries) => {
    const current = entries.find((entry) => entry.isIntersecting);
    if (current) selectChapter(current.target.id);
  }, { rootMargin: "-34% 0px -48% 0px" });

  for (const [id, item] of Object.entries(cases)) {
    const jump = makeElement("a", null, item.name);
    jump.href = `#${id}`;
    jumps.append(jump);
    jumpLinks.set(id, jump);

    const chapter = makeElement("article", "journey-chapter");
    chapter.id = id;
    const title = makeElement("h3", null, item.story.title);
    title.id = `${id}-heading`;
    chapter.setAttribute("aria-labelledby", title.id);
    const art = slideArt(item.story.slide, "92vw");
    art.alt = slides[item.story.slide - 1][0];
    art.className = "journey-inline-art";
    const read = makeElement("a", "text-link journey-read", "Read case study");
    read.href = `portfolio.html#${id}`;
    read.dataset.case = id;
    read.setAttribute("aria-label", `Read case study: ${item.name}`);

    chapter.append(
      makeElement("p", "eyebrow", `${item.name} · ${item.category}`),
      title,
      makeElement("p", "journey-copy", item.story.text),
      art,
      makeElement("p", "journey-result", item.result),
      read,
    );
    collection.append(chapter);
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
  wide.addEventListener("change", () => showArtwork(activeId));
}

function initializeStories(dialog) {
  const category = dialog.querySelector("#case-category");
  const title = dialog.querySelector("#case-title");
  const summary = dialog.querySelector("#case-summary");
  const photo = dialog.querySelector("#case-photo");
  const beats = dialog.querySelector("#case-beats");
  const outcomeLabel = dialog.querySelector("#case-outcome-label");
  const result = dialog.querySelector("#case-result");
  const outcome = dialog.querySelector("#case-outcome");
  const outcomeSection = dialog.querySelector(".story-outcome");
  const portfolio = dialog.querySelector("#case-portfolio");
  const motion = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { root: dialog, threshold: 0.14 });
  let opener;

  function openStory(id, link) {
    const item = cases[id];
    opener = link;
    category.textContent = item.category;
    title.textContent = item.name;
    summary.textContent = item.summary;
    photo.src = `assets/cases/${id}.webp`;
    outcomeLabel.textContent = item.outcomeLabel;
    result.textContent = item.result;
    outcome.textContent = item.outcome;
    portfolio.href = link.href;

    const sections = item.beats.map((beat) => {
      const section = makeElement("section", "story-beat");
      const copy = makeElement("div", "story-beat-copy");
      copy.append(
        makeElement("p", "eyebrow", beat.label),
        makeElement("h3", null, beat.title),
        makeElement("p", "story-beat-text", beat.text),
      );
      section.append(copy);
      if (beat.slide) {
        const image = slideArt(beat.slide, "(max-width: 640px) 88vw, 530px");
        image.alt = slides[beat.slide - 1][0];
        section.append(image);
      }
      return section;
    });
    motion.disconnect();
    beats.replaceChildren(...sections);
    outcomeSection.classList.remove("is-visible");
    dialog.showModal();
    dialog.scrollTop = 0;
    sections.forEach((section) => motion.observe(section));
    motion.observe(outcomeSection);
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

const journey = document.querySelector("#journey-layout");
if (journey) initializeJourney(journey);

const storyDialog = document.querySelector("#case-dialog");
if (storyDialog) initializeStories(storyDialog);

const portfolioReader = document.querySelector("#portfolio-reader");
if (portfolioReader) initializeReader(portfolioReader);

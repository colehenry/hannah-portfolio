const slides = [
  ["Selected work", "Hannah Kierszenbaum’s portfolio, 2020–2026. Building brands from the inside out."],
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

const reader = document.querySelector("#reader");
const browse = document.querySelector("#browse");
const slidesMode = document.querySelector("#slides-mode");
const browseMode = document.querySelector("#browse-mode");
const slideImage = document.querySelector("#slide-image");
const slideFrame = document.querySelector("#slide-frame");
const slideNotes = document.querySelector("#slide-notes");
const notesButton = document.querySelector("#toggle-notes");
const fullScreenButton = document.querySelector("#full-screen");
const presentation = document.querySelector("#presentation");
const presentationImage = document.querySelector("#presentation-image");
const presentationStage = document.querySelector("#presentation-stage");
const zoomButton = document.querySelector("#zoom-slide");
const workTitle = document.querySelector("#work-title");

const views = [
  {
    image: slideImage,
    count: document.querySelector("#slide-count"),
    previous: document.querySelector("#previous"),
    next: document.querySelector("#next"),
  },
  {
    image: presentationImage,
    count: document.querySelector("#presentation-count"),
    previous: document.querySelector("#presentation-previous"),
    next: document.querySelector("#presentation-next"),
  },
];

let activeIndex = 0;
let swipeStart = null;
const thumbnails = [];

function slideNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function selectSlide(index) {
  activeIndex = index;
  const [title, note] = slides[index];
  const url = `assets/slides/${slideNumber(index)}.webp`;

  for (const view of views) {
    if (view.image === slideImage || presentation.open) {
      view.image.src = url;
      view.image.alt = title;
      view.count.textContent = `${slideNumber(index)} / ${slides.length}`;
      view.count.setAttribute("aria-label", `Slide ${index + 1} of ${slides.length}. ${title}`);
    }
    view.previous.disabled = index === 0;
    view.next.disabled = index === slides.length - 1;
  }

  const heading = document.createElement("h3");
  const paragraph = document.createElement("p");
  heading.textContent = title;
  paragraph.textContent = note;
  slideNotes.replaceChildren(heading, paragraph);
  presentationStage.scrollTo(0, 0);
}

function stepSlide(direction) {
  const index = activeIndex + direction;
  if (index >= 0 && index < slides.length) selectSlide(index);
}

function makeThumbnails() {
  for (const [index, [title]] of slides.entries()) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const image = document.createElement("img");
    const label = document.createElement("span");
    const number = document.createElement("span");

    button.className = "thumb";
    button.type = "button";
    image.src = `assets/previews/${slideNumber(index)}.webp`;
    image.alt = "";
    image.width = 480;
    image.height = 270;
    image.loading = "lazy";
    label.className = "thumb-label";
    number.className = "thumb-index";
    number.textContent = slideNumber(index);
    label.append(number, ` ${title}`);
    button.append(image, label);
    button.addEventListener("click", () => openSlide(index));
    item.append(button);
    browse.append(item);
    thumbnails.push(button);
  }
}

function setBrowseMode(enabled) {
  if (enabled && thumbnails.length === 0) makeThumbnails();
  if (enabled) {
    thumbnails.forEach((button, index) => {
      if (index === activeIndex) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }
  reader.hidden = enabled;
  browse.hidden = !enabled;
  slidesMode.setAttribute("aria-pressed", String(!enabled));
  browseMode.setAttribute("aria-pressed", String(enabled));
}

function openSlide(index) {
  selectSlide(index);
  setBrowseMode(false);
  workTitle.focus({ preventScroll: true });
  document.querySelector("#work").scrollIntoView({ block: "start" });
}

function toggleZoom(enabled) {
  zoomButton.setAttribute("aria-pressed", String(enabled));
  presentationStage.classList.toggle("zoomed", enabled);
  presentationStage.tabIndex = enabled ? 0 : -1;
  presentationStage.scrollTo(0, 0);
}

for (const { previous, next } of views) {
  previous.addEventListener("click", () => stepSlide(-1));
  next.addEventListener("click", () => stepSlide(1));
}

slidesMode.addEventListener("click", () => setBrowseMode(false));
browseMode.addEventListener("click", () => setBrowseMode(true));

document.querySelectorAll(".case").forEach((button) => {
  button.addEventListener("click", () => openSlide(Number(button.dataset.slide) - 1));
});

notesButton.addEventListener("click", () => {
  slideNotes.hidden = !slideNotes.hidden;
  notesButton.setAttribute("aria-expanded", String(!slideNotes.hidden));
});

fullScreenButton.addEventListener("click", () => {
  presentation.showModal();
  selectSlide(activeIndex);
});

document.querySelector("#close-presentation").addEventListener("click", () => presentation.close());
presentation.addEventListener("close", () => {
  toggleZoom(false);
  fullScreenButton.focus({ preventScroll: true });
});
zoomButton.addEventListener("click", () => toggleZoom(zoomButton.getAttribute("aria-pressed") !== "true"));

function handleArrowKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target === presentationStage) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    stepSlide(event.key === "ArrowLeft" ? -1 : 1);
  }
}

reader.addEventListener("keydown", handleArrowKeys);
presentation.addEventListener("keydown", handleArrowKeys);

function startSwipe(event) {
  if (event.pointerType !== "touch" || !event.isPrimary || event.currentTarget.classList.contains("zoomed")) return;
  swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
}

function endSwipe(event) {
  if (!swipeStart || swipeStart.id !== event.pointerId) return;
  const x = event.clientX - swipeStart.x;
  const y = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) stepSlide(x < 0 ? 1 : -1);
}

for (const surface of [slideFrame, presentationStage]) {
  surface.addEventListener("pointerdown", startSwipe);
  surface.addEventListener("pointerup", endSwipe);
  surface.addEventListener("pointercancel", () => { swipeStart = null; });
}

selectSlide(0);
document.querySelectorAll(".interactive").forEach((element) => { element.hidden = false; });

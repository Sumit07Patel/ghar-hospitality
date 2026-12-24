// Renders the home page and PG pages from data.js
document.documentElement.classList.add("js");

const ICONS = {
  phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/>',
  wa: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.85 4.85 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.25 3.75c1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29z"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
  back: '<path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/>',
  arrow: '<path d="M4 11h12.2l-5.6-5.6L12 4l8 8-8 8-1.4-1.4 5.6-5.6H4z"/>',
  star: '<path d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2 7.4 14l-1.6 7z"/>',
  info: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z"/>',
  route: '<path d="M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z"/>',
  wifi: '<path d="M12 18.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM2.1 8.6l1.5 1.5a12 12 0 0 1 16.8 0l1.5-1.5a14 14 0 0 0-19.8 0zm3.6 3.6 1.5 1.5a6.8 6.8 0 0 1 9.6 0l1.5-1.5a8.9 8.9 0 0 0-12.6 0zm3.6 3.6L12 18.5l2.7-2.7a3.8 3.8 0 0 0-5.4 0z"/>',
  sparkle: '<path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1zM19 15l1 2.8 2.8 1-2.8 1L19 22.6l-1-2.8-2.8-1 2.8-1z"/>',
  drop: '<path d="M12 2.7S5 10.3 5 15a7 7 0 0 0 14 0c0-4.7-7-12.3-7-12.3zm0 17.3a5 5 0 0 1-5-5h2a3 3 0 0 0 3 3z"/>',
  camera: '<path d="M18 10.5V7a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3.5l4 4v-11z"/>',
  finger: '<path d="M12 2a8 8 0 0 0-8 8v3h2v-3a6 6 0 0 1 12 0v4h2v-4a8 8 0 0 0-8-8zm0 4a4 4 0 0 0-4 4v5c0 2 .7 3.8 1.9 5.2l1.5-1.3A6 6 0 0 1 10 15v-5a2 2 0 0 1 4 0v6h2v-6a4 4 0 0 0-4-4zm-1 4v5a8 8 0 0 0 2.6 5.9l1.4-1.4A6 6 0 0 1 13 15v-5z"/>',
  washer: '<path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM8 4.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 20a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-10a4 4 0 0 0-4 4c1.5 0 2.5-1 4-1s2.5 1 4 1a4 4 0 0 0-4-4z"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5zm-1.3 14.3L7 12.6l1.4-1.4 2.3 2.3 4.9-4.9L17 10z"/>',
  home: '<path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/>',
  image: '<path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM5 18l3.5-4.5 2.5 3 3.5-4.5L19 18z"/>',
  users: '<path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 13c-3.3 0-7 1.6-7 4v3h14v-3c0-2.4-3.7-4-7-4zm8 0c-.5 0-1 0-1.6.1 1.6.9 2.6 2.2 2.6 3.9v3h5v-3c0-2.2-3.4-4-6-4z"/>',
};
const icon = (name) => `<svg class="svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[name] || ""}</svg>`;
const place = (pg) => pg.area && pg.area !== "Surat" ? `${pg.area}, Surat` : "Surat";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Contact links. Numbers not yet added show a clear placeholder.
function telHref(pg) { const n = (pg && pg.phone) || FIRM.phone; return n ? `tel:${n.replace(/\s/g, "")}` : "#contact-pending"; }
const pgRef = (pg) => pg ? `${pg.placeholder ? shortName(pg) : pg.name}, ${pg.area}` : "your PGs in Surat";
function waHref(pg, visit, custom) {
  const n = ((pg && pg.whatsapp) || FIRM.whatsapp).replace(/\D/g, "");
  const msg = custom || (pg
    ? (visit ? `Hi, I'd like to visit ${pgRef(pg)}. When can I come?` : `Hi, I'm interested in ${pgRef(pg)}. Please share room details.`)
    : `Hi ${FIRM.name}, I'm looking for a PG in Surat. Please share details.`);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(msg)}` : "#contact-pending";
}
const ext = (href) => href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
const callBtn = (pg, cls = "btn-outline", label = "Call now") => `<a class="btn ${cls}" href="${telHref(pg)}">${icon("phone")}<span>${label}</span></a>`;
// "Book a visit" goes to the visit form (emailed via formsubmit.co)
const visitBtn = (pg, cls = "btn-primary", label = "Book a visit") => `<a class="btn ${cls}" href="#enquire">${label}</a>`;
const waLink = (pg, cls, label) => { const h = waHref(pg); return `<a class="${cls}" href="${h}"${ext(h)}>${icon("wa")}<span>${label}</span></a>`; };

/* WhatsApp quick questions: each chip opens WhatsApp with the question typed */
function quickAsk(pg, cls = "") {
  const qs = [
    ["Room options & pricing", `Hi, please share room options and pricing for ${pgRef(pg)}.`],
    ["Visit timings", `Hi, when can I visit ${pgRef(pg)}?`],
    ["Location", `Hi, please share the exact location of ${pgRef(pg)}.`],
  ];
  return `<div class="ask ${cls}"><span class="ask-label">${icon("wa")}Ask on WhatsApp</span><div class="ask-chips">${qs.map(([t, m]) => { const h = waHref(pg, false, m); return `<a href="${h}"${ext(h)}>${t}</a>`; }).join("")}</div></div>`;
}
const shortName = (pg) => pg.name.replace(/ Girls PG$/, "").replace(/ \(name coming soon\)$/, "");
const realPGs = () => PGS.filter((p) => !p.placeholder);
// Clean, root-absolute URLs (served as /<id>/index.html; see tools/prerender.mjs)
const pgUrl = (pg) => `/${encodeURIComponent(pg.id)}/`;
const asset = (src) => /^(https?:)?\/\//.test(src) || src.startsWith("/") ? src : `/${src}`;

function media(src, label) {
  return src
    ? `<div class="media"><img src="${esc(asset(src))}" alt="${esc(label)}" loading="lazy"></div>`
    : `<div class="media ph" role="img" aria-label="${esc(label)}: photo coming soon"><span class="ph-label">${icon("image")}${esc(label)}</span></div>`;
}
const eyebrow = (t) => `<span class="eyebrow">${esc(t)}</span>`;
const head = (kicker, title, lead, cls = "") => `
  <div class="head ${lead ? "split" : ""} ${cls} reveal">
    <div style="display:grid;gap:18px">${eyebrow(kicker)}<h2>${title}</h2></div>
    ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
  </div>`;

/* A. Navbar */
function nav(pg) {
  const base = pg ? "/" : "";
  const links = [[`${base}#home`, "Home"], [`${base}#residences`, "Our PGs"], ["#amenities", "Amenities & safety"], ["#enquire", "Book a visit"]];
  return `
  <div class="nav-wrap"><div class="container">
    <header class="nav">
      <a class="brand" href="/" aria-label="${esc(FIRM.name)} home">
        ${FIRM.logo ? `<img src="${esc(asset(FIRM.logo))}" alt="">` : ""}<span class="wordmark">${esc(FIRM.name)}</span><span class="city">Surat</span>
      </a>
      <nav class="nav-links" aria-label="Sections">${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
      <div class="nav-right">${waLink(pg, "wa-link", "WhatsApp")}${visitBtn(pg, "btn-primary", "Book a visit")}</div>
    </header>
  </div></div>`;
}
const mobileBar = (pg) => `<nav class="mbar" aria-label="Contact">${callBtn(pg, "btn-outline", "Call")}${visitBtn(pg, "btn-primary", "Book a visit")}</nav>`;

/* Rating badge: shown only once there is a real Google link */
function rating(pg) {
  const href = (pg && pg.reviews) || FIRM.reviews;
  if (!href) return "";
  const title = FIRM.rating ? `${esc(FIRM.rating)} on Google` : "Reviewed on Google";
  const sub = FIRM.reviewCount ? `Rated by ${esc(FIRM.reviewCount)} residents` : "Read what residents say";
  const inner = `<span class="stars" aria-hidden="true">★</span><span><strong>${title}</strong><small>${sub}</small></span>`;
  return `<a class="rating" href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>`;
}

/* Google reviews link for a PG: its own listing link (pg.reviews) when added,
   otherwise a Google Maps search for the PG by name and area. */
const googleHref = (pg) => pg.reviews ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${pg.name}, ${(pg.locality || pg.area).replace(/,?\s*Surat$/i, "")}, Surat`)}`;

/* C. Equal-weight residence card */
function pgCard(pg, i) {
  const feats = [...pg.facilities.filter((k) => FACILITIES[k]).map((k) => FACILITIES[k].short || FACILITIES[k].label), ...(pg.highlights || [])];
  const spec = feats.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("");
  return `
  <article class="pg-card${pg.soon ? " soon" : ""} reveal" data-area="${esc(pg.placeholder ? "" : pg.area)}">
    <div class="pg-photo">${media(pg.photos[0], pg.name)}<span class="hood">${esc(pg.placeholder && !pg.soon ? "Surat" : pg.area)}</span>${pg.soon ? `<span class="tag soon-tag">Coming soon</span>` : pg.type ? `<span class="tag">${esc(pg.type)}</span>` : ""}</div>
    <div class="pg-body">
      <h3>${esc(pg.name)}</h3>
      <p class="pg-loc">${icon("pin")}<span>${esc(pg.locality || (pg.placeholder ? "Location details coming soon" : place(pg)))}</span></p>
      <ul class="spec">${spec || "<li>Amenities coming soon</li>"}</ul>
      <div class="pg-foot">
        <a class="tariff" href="${telHref(pg)}"><small>Room options</small><strong>Call for pricing</strong></a>
        <a class="btn btn-primary" href="${pgUrl(pg)}"><span>View PG</span>${icon("arrow")}</a>
      </div>
    </div>
  </article>`;
}

/* Hero row: every PG as a tappable pill */
const pgPills = () => `
  <nav class="pills" aria-label="Our PGs">
    <span class="pills-label">Our ${PGS.length} PGs</span>
    <div class="pills-row">${PGS.map((p) => `<a href="${pgUrl(p)}"><span>${esc(shortName(p))}</span>${p.type ? `<small>${esc(p.type)}</small>` : `<small>${esc(p.area)}</small>`}${icon("arrow")}</a>`).join("")}</div>
  </nav>`;

function residences(list, withFilter) {
  const real = list.filter((p) => !p.placeholder);
  const areas = [...new Set(real.map((p) => p.area))];
  const filter = withFilter && areas.length > 1 ? `
    <div class="filters">
      <div class="chips" role="group" aria-label="Filter by location">
        <button type="button" data-filter="" aria-pressed="true">All locations</button>
        ${areas.map((a) => `<button type="button" data-filter="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join("")}
      </div>
      <span class="count" id="pg-count" aria-live="polite">${list.length} PGs</span>
    </div>` : "";
  const swipe = list.length > 1 ? `<div class="swipe" aria-hidden="true"><span class="dots">${list.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</span><span>Swipe to see all ${list.length} PGs →</span></div>` : "";
  return `${filter}<div class="pg-grid" id="pg-grid">${list.map((p) => pgCard(p, PGS.indexOf(p))).join("")}</div>${swipe}`;
}

/* D. Amenities (tabs) + Safety (accordion) */
function hospitality(r) {
  const tabs = [
    ["privacy", "Privacy", "Vistara Living room", "Your own toilet and bathroom", "Every room at Vistara Living has a personal toilet and bathroom, with hot water 24×7."],
    ["study", "Study & work", "Room at Vistara Living", "Wi-Fi for study and work", "Wi-Fi for online classes and video calls, with 100 Mbps at Vardan Living."],
    ["comfort", "Comfort", "Apna Ghar PG room", "Peaceful, homely rooms", "Bright, comfortable rooms at Apna Ghar PG, with daily cleaning and self-laundry at Vardan Living."],
  ];
  const tabPhotos = [r && r.photos[2], r && r.photos[5], (PGS.find((p) => p.id === "apna-ghar") || {photos: []}).photos[0]];
  const girls = PGS.filter((p) => p.type && /girls/i.test(p.type));
  const safety = [
    ["finger", "Biometric lock", "Entry is by biometric lock, so there are no shared keys to lose or copy."],
    ["camera", "CCTV cameras", "CCTV cameras add a second layer of security at Vistara Living and Vardan Living."],
    girls.length && ["users", "Girls-only PG", `${girls.map((p) => shortName(p)).join(" and ")} ${girls.length === 1 ? "is a girls-only PG" : "are girls-only PGs"}.`],
    ["shield", "Run by a firm", "Managed by Ghar Hospitality since 2023, with a team you can call."],
    ["home", "Visit together", "Come with family, see the room and the area, and ask us anything before you decide."],
  ].filter(Boolean);
  return `
  <section class="section dark-sec" id="amenities">
    <div class="container">
      ${head("Amenities & safety", "Comfort, <em>taken care of</em>", "The everyday essentials are handled, so residents can focus on study, work and rest.")}
      <div class="bento">
        <div class="tile reveal">
          <div class="tabs" role="tablist" aria-label="Amenity highlights">
            ${tabs.map(([id, t], i) => `<button role="tab" id="t-${id}" aria-controls="p-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t}</button>`).join("")}
          </div>
          ${tabs.map(([id, , ph, h, p], i) => `<div class="tab-panel" role="tabpanel" id="p-${id}" aria-labelledby="t-${id}"${i ? " hidden" : ""}>${media(tabPhotos[i], ph)}<h3>${h}</h3><p>${p}</p></div>`).join("")}
          <p class="note">${icon("info")}<span>Amenities vary by PG. See each PG's page or ask us.</span></p>
        </div>
        <div class="tile reveal" id="safety">
          ${eyebrow("Safety")}
          <h3 class="tile-title">Why residents and families feel at ease</h3>
          <div class="acc">
            ${safety.map(([ic, t, p], i) => `<details${i === 0 ? " open" : ""}><summary><span class="ic">${icon(ic)}</span><span>${t}</span><span class="chev" aria-hidden="true"></span></summary><p>${p}</p></details>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

const whyUs = () => FIRM.why && FIRM.why.length ? `
  <section class="section" id="why">
    <div class="container">
      ${head(`Why ${FIRM.name}`, "Your comfort, <em>our priority</em>", FIRM.intro)}
      <div class="amen reveal">${FIRM.why.map(([ic, t, p]) => `<div><span class="ic">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
    </div>
  </section>` : "";

/* Resident reviews: one quote at a time. Swipe/scroll, arrows or dots; auto-advances. */
function reviews() {
  if (typeof REVIEWS === "undefined" || !REVIEWS.items.length) return "";
  if (REVIEWS.sample && LIVE_HOSTS.includes(location.hostname)) return "";
  const pgName = (id) => { const p = PGS.find((x) => x.id === id); return p ? shortName(p) : ""; };
  const items = REVIEWS.items, many = items.length > 1;
  return `
  <section class="section" id="reviews">
    <div class="container">
      ${head("Reviews", "Residents who <em>trust us</em>", "")}
      <div class="quotes reveal" role="region" aria-roledescription="carousel" aria-label="Resident reviews">
        <span class="q-mark" aria-hidden="true">&ldquo;</span>
        <div class="q-track" tabindex="0">${items.map((r, i) => `
          <figure class="q-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${items.length}">
            ${r.stars ? `<span class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span>` : ""}
            <blockquote>${esc(r.text)}</blockquote>
            <figcaption><strong>${esc(r.name)}</strong>${[r.role, pgName(r.pg)].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join("")}</figcaption>
          </figure>`).join("")}
        </div>
        ${many ? `<div class="q-ctrl">
          <button type="button" class="q-btn" data-dir="-1" aria-label="Previous review"><span aria-hidden="true">&larr;</span></button>
          <div class="q-dots">${items.map((_, i) => `<button type="button" aria-label="Review ${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("")}</div>
          <button type="button" class="q-btn" data-dir="1" aria-label="Next review"><span aria-hidden="true">&rarr;</span></button>
        </div>` : ""}
      </div>
    </div>
  </section>`;
}

function bindQuotes() {
  const box = document.querySelector(".quotes"), track = box && box.querySelector(".q-track");
  if (!track) return;
  const slides = [...track.children], dots = [...box.querySelectorAll(".q-dots button")];
  if (slides.length < 2) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0, timer = 0, hold = false, seen = false, auto = 0;
  const mark = () => dots.forEach((d, j) => d.toggleAttribute("aria-current", j === cur));
  const go = (i) => {
    cur = (i + slides.length) % slides.length; mark(); auto = Date.now();
    track.scrollTo({ left: slides[cur].offsetLeft, behavior: still ? "auto" : "smooth" });
  };
  const stop = () => { clearInterval(timer); timer = 0; };
  const start = () => { stop(); if (!hold && seen && !document.hidden) timer = setInterval(() => go(cur + 1), 7000); };
  // A swipe by the visitor: follow it and restart the timer. Ignore our own smooth scrolls.
  track.addEventListener("scroll", () => {
    if (Date.now() - auto < 900) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== cur) { cur = i; mark(); start(); }
  }, { passive: true });
  box.querySelectorAll(".q-btn").forEach((b) => b.addEventListener("click", () => { go(cur + Number(b.dataset.dir)); start(); }));
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));
  track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(cur + (e.key === "ArrowRight" ? 1 : -1)); } });
  const pause = () => { hold = true; stop(); }, resume = () => { hold = false; start(); };
  box.addEventListener("mouseenter", pause); box.addEventListener("mouseleave", resume);
  box.addEventListener("focusin", pause); box.addEventListener("focusout", resume);
  track.addEventListener("touchstart", stop, { passive: true }); track.addEventListener("touchend", start, { passive: true });
  document.addEventListener("visibilitychange", start);
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { seen = en.isIntersecting; start(); }, { threshold: .5 }).observe(box);
  else { seen = true; start(); }
}

const steps = () => `
  <section class="section" id="how">
    <div class="container">
      ${head("Plan a visit", "See it <em>in person</em>", "")}
      <ol class="timeline">
        <li class="reveal"><span class="n">i.</span><h3>Pick a PG</h3><p>Choose the one closest to your college or office.</p></li>
        <li class="reveal"><span class="n">ii.</span><h3>Call or WhatsApp</h3><p>We share room options and pricing personally.</p></li>
        <li class="reveal"><span class="n">iii.</span><h3>Visit with family</h3><p>See the room, the entrance and the area before you decide.</p></li>
      </ol>
    </div>
  </section>`;

/* E. Espresso concierge footer with viewing form */
function footer(pg) {
  const contact = [
    (FIRM.whatsapp || (pg && pg.whatsapp)) && `<li>${waLink(pg, "", "WhatsApp us")}</li>`,
    (FIRM.phone || (pg && pg.phone)) && `<li><a href="${telHref(pg)}">${icon("phone")}${esc((pg && pg.phone) || FIRM.phone)}</a></li>`,
    FIRM.email && `<li><a href="mailto:${esc(FIRM.email)}">${esc(FIRM.email)}</a></li>`,
    FIRM.instagram && `<li><a href="${esc(FIRM.instagram)}" target="_blank" rel="noopener">Instagram</a></li>`,
    FIRM.facebook && `<li><a href="${esc(FIRM.facebook)}" target="_blank" rel="noopener">Facebook</a></li>`,
  ].filter(Boolean);
  const options = PGS.map((p) => `<option value="${esc(p.id)}"${pg && p.id === pg.id ? " selected" : ""}>${esc(p.name)}${p.placeholder ? "" : ` · ${esc(p.area)}`}</option>`).join("");
  return `
  <footer class="footer" id="enquire">
    <div class="container footer-main">
      <div style="display:grid;gap:24px">
        ${eyebrow(FIRM.name)}
        <h2>Book a <em>visit</em></h2>
        <p style="max-width:44ch">Ghar Hospitality has run well-kept PGs in prime Surat locations since 2023. Room options and pricing are shared personally on call or WhatsApp.</p>
        ${quickAsk(pg, "on-dark")}
        <div class="f-cols">
          <div><h4>Our PGs</h4><ul class="f-links">${PGS.map((p) => `<li><a href="${pgUrl(p)}">${icon("pin")}${esc(shortName(p))}${p.placeholder ? "" : ` · ${esc(p.area)}`}</a></li>`).join("")}</ul></div>
          <div><h4>Contact</h4><ul class="f-links">${contact.length ? contact.join("") : `<li><span>Contact details coming soon</span></li>`}</ul></div>
        </div>
      </div>
      <form class="form" id="visit-form" novalidate>
        <h3>Request a visit</h3>
        <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required placeholder="Your name"><span class="err" id="e-name"></span></div>
        <div class="field"><label for="f-phone">Phone / WhatsApp</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10-digit mobile number"><span class="err" id="e-phone"></span></div>
        <div class="field"><label for="f-pg">Which PG?</label><select id="f-pg" name="pg">${pg ? "" : `<option value="">Not sure, suggest one</option>`}${options}</select></div>
        <div class="field"><label for="f-date">Expected move-in date (optional)</label><input id="f-date" name="movein" type="date"></div>
        <button class="btn btn-ivory" type="submit">Send visit request</button>
        <p class="form-note" id="form-status" aria-live="polite">We'll call you back to fix a visit time.</p>
      </form>
    </div>
    <div class="container footer-bottom"><span>© ${new Date().getFullYear()} ${esc(FIRM.name)}. All rights reserved.</span><span>Surat, Gujarat</span></div>
  </footer>`;
}

function homeHTML() {
  const r = realPGs()[0];
  return `
  ${nav()}
  <main>
    <section class="hero dark-sec" id="home">
      <div class="container hero-grid">
        <div class="hero-copy">
          ${eyebrow(`${FIRM.name} · Since 2023`)}
          <h1>Safe, comfortable <em>PGs</em> in Surat.</h1>
          <p class="lead">${PGS.length} well-kept PGs in prime Surat locations for students and working professionals. ${esc(FIRM.tagline)}.</p>
          <div class="btn-row">${visitBtn(null, "btn-primary", "Book a visit")}<a class="btn btn-outline" href="#residences">See our PGs</a></div>
          ${pgPills()}
          <ul class="trust"><li>Girls-only option</li><li>Prime locations</li><li>Since 2023</li></ul>
        </div>
        <div class="frame">${media(r && r.photos[0], r ? `${r.name} building` : "PG building")}${rating()}</div>
      </div>
    </section>

    <section class="section" id="residences">
      <div class="container">
        ${head("Our PGs", "Find your <em>home</em> in Surat", "Every PG is managed by Ghar Hospitality with the same care. Call or WhatsApp for room options and pricing.")}
        ${residences(PGS, true)}
      </div>
    </section>

    ${hospitality(r)}
    ${whyUs()}
    ${reviews()}
    ${steps()}
  </main>
  ${footer(null)}
  ${mobileBar()}`;
}

function pgHTML(pg) {
  const others = PGS.filter((p) => p.id !== pg.id);
  const fac = pg.facilities.filter((k) => FACILITIES[k]);
  const amen = [...fac.map((k) => [FACILITIES[k].icon, FACILITIES[k].label]), ...(pg.highlights || []).map((h) => ["star", h])];
  const trust = [...fac.map((k) => FACILITIES[k].short || FACILITIES[k].label), ...(pg.highlights || [])].slice(0, 3);
  const mapSrc = pg.mapQuery ? `https://maps.google.com/maps?q=${encodeURIComponent(pg.mapQuery)}&z=15&output=embed` : "";
  const dir = pg.mapQuery ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(pg.mapQuery)}` : "";
  const labels = ["Building front", "Room", "Room", "Bathroom", "Common area"];
  const gallery = pg.photos.length ? pg.photos.map((s, i) => media(s, `${pg.name} photo ${i + 1}`)) : labels.map((l) => media("", l));

  return `
  ${nav(pg)}
  <main>
    <section class="hero dark-sec">
  <div class="container subnav">
      <a class="btn btn-outline" href="/#residences">${icon("back")}All PGs</a>
      ${PGS.length > 1 ? `<nav class="seg" aria-label="Switch PG">${PGS.map((p) => `<a href="${pgUrl(p)}"${p.id === pg.id ? ' aria-current="page"' : ""}>${esc(shortName(p))}</a>`).join("")}</nav>` : ""}
    </div>
      <div class="container hero-grid" style="margin-top:clamp(28px,5vw,48px)">
        <div class="hero-copy">
          ${eyebrow(`${pg.type || "PG"} · ${place(pg)}`)}
          <h1>${esc(pg.name)}</h1>
          <p class="lead">${esc(pg.pitch)}</p>
          <div class="btn-row">${visitBtn(pg, "btn-primary", "Book a visit")}${callBtn(pg)}</div>
          <a class="g-rev" href="${esc(googleHref(pg))}" target="_blank" rel="noopener">${icon("star")}<span>${pg.reviews ? "Reviews on Google" : "Find us on Google"}</span>${icon("arrow")}</a>
          ${quickAsk(pg, "on-dark")}
          ${trust.length ? `<ul class="trust">${trust.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
        <div class="frame">${media(pg.photos[0], pg.name)}${rating(pg)}</div>
      </div>
    </section>

    <section class="section" id="location">
      <div class="container">
        ${head("Location", pg.address ? `In the heart of <em>${esc(pg.area)}</em>` : "Location <em>coming soon</em>", "")}
        <div class="loc reveal">
          <div class="loc-info">
            ${pg.address ? `<p class="addr">${icon("pin")}<span>${esc(pg.address)}</span></p>` : `<p class="muted">Call us for the exact address.</p>`}
            ${pg.nearby.length ? `<div style="display:grid;gap:12px">${eyebrow("Nearby")}<ul class="near">${pg.nearby.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}
            ${dir ? routeBox(pg) : ""}
          </div>
          ${mapSrc ? `<iframe class="map" src="${mapSrc}" loading="lazy" title="Map of ${esc(pg.name)}" referrerpolicy="no-referrer-when-downgrade"></iframe>` : `<div class="map media ph"><span class="ph-label">${icon("pin")}Map coming soon</span></div>`}
        </div>
      </div>
    </section>

    <section class="section dark-sec" id="gallery">
      <div class="container">
        ${head("Gallery", "A look <em>inside</em>", "")}
        <div class="gallery" tabindex="0" aria-label="Photo gallery">${gallery.join("")}</div>
        <p class="gallery-hint">Swipe to see more →</p>
      </div>
    </section>

    ${amen.length ? `<section class="section" id="amenities">
      <div class="container">
        ${head("Amenities", "What's <em>included</em>", "")}
        <div class="amen reveal">${amen.map(([ic, t]) => `<div><span class="ic">${icon(ic)}</span><h3>${esc(t)}</h3></div>`).join("")}</div>
      </div>
    </section>` : ""}

    <section class="section dark-sec">
      <div class="container">
        ${head(`More from ${FIRM.name}`, "Our other <em>PGs</em>", "")}
        ${residences(others, false)}
      </div>
    </section>

  </main>
  ${footer(pg)}
  ${mobileBar(pg)}`;
}

/* Route checker: opens Google Maps from the visitor's college, office or area */
const routeBox = (pg) => `
  <form class="route" id="route-form" data-dest="${esc(pg.mapQuery)}">
    <label for="r-from">How far is it from your college or office?</label>
    <div class="route-row">
      <input id="r-from" name="from" autocomplete="off" placeholder="e.g. your college or area">
      <button class="btn btn-primary" type="submit">${icon("route")}<span>Show route</span></button>
    </div>
    <div class="route-modes" role="group" aria-label="Travel by">
      ${[["transit", "Bus / BRTS"], ["two-wheeler", "Two-wheeler"], ["driving", "Car"], ["walking", "Walk"]].map(([m, t], i) => `<button type="button" data-mode="${m}" aria-pressed="${i === 0}">${t}</button>`).join("")}
    </div>
    <button type="button" class="route-me" data-here>${icon("pin")}Directions from where I am now</button>
  </form>`;

function bindRoute() {
  const f = document.getElementById("route-form");
  if (!f) return;
  const modes = [...f.querySelectorAll("[data-mode]")];
  modes.forEach((b) => b.addEventListener("click", () => modes.forEach((x) => x.setAttribute("aria-pressed", x === b))));
  const open = (from) => {
    const mode = (modes.find((b) => b.getAttribute("aria-pressed") === "true") || modes[0]).dataset.mode;
    const q = new URLSearchParams({ api: "1", destination: f.dataset.dest, travelmode: mode === "two-wheeler" ? "driving" : mode });
    if (from) q.set("origin", /surat/i.test(from) ? from : `${from}, Surat`);
    window.open(`https://www.google.com/maps/dir/?${q}`, "_blank", "noopener");
  };
  f.addEventListener("submit", (e) => { e.preventDefault(); const v = f.elements.from.value.trim(); if (!v) { f.elements.from.focus(); return; } open(v); });
  f.querySelector("[data-here]").addEventListener("click", () => open(""));
}

/* Mobile card row: keep the dots in step with the swipe */
function bindSwipe() {
  const grid = document.getElementById("pg-grid"), dots = document.querySelectorAll(".swipe .dots i");
  if (!grid || !dots.length) return;
  grid.addEventListener("scroll", () => {
    const cards = [...grid.children].filter((c) => !c.hidden);
    const left = grid.getBoundingClientRect().left;
    let best = 0, dist = Infinity;
    cards.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - left); if (d < dist) { dist = d; best = i; } });
    dots.forEach((d, i) => d.classList.toggle("on", i === best));
  }, { passive: true });
}

/* Interactions */
function bindFilter() {
  const chips = document.querySelectorAll("[data-filter]");
  chips.forEach((c) => c.addEventListener("click", () => {
    const f = c.dataset.filter;
    chips.forEach((x) => x.setAttribute("aria-pressed", x === c));
    let n = 0;
    document.querySelectorAll("#pg-grid .pg-card").forEach((card) => {
      const show = !f || card.dataset.area === f;
      card.hidden = !show; if (show) n++;
    });
    const out = document.getElementById("pg-count");
    if (out) out.textContent = `${n} PG${n === 1 ? "" : "s"}`;
  }));
}

function bindTabs() {
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (t) => tabs.forEach((x) => {
      const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length]; select(n); n.focus();
      });
    });
  });
}

function bindForm() {
  const f = document.getElementById("visit-form");
  if (!f) return;
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const el = f.elements, name = el["name"].value.trim(), phone = el["phone"].value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const pg = PGS.find((p) => p.id === el["pg"].value);
    document.getElementById("e-name").textContent = name ? "" : "Please enter your name.";
    document.getElementById("e-phone").textContent = /^\d{10}$/.test(phone) ? "" : "Please enter a 10-digit mobile number.";
    if (!name || !/^\d{10}$/.test(phone)) return;
    const status = document.getElementById("form-status"), btn = f.querySelector('button[type="submit"]');
    const pgName = pg ? pg.name : "Not sure, suggest one";
    const fallback = `<a href="${waHref(pg, true)}" target="_blank" rel="noopener">WhatsApp us</a>`;
    btn.disabled = true; status.textContent = "Sending…";
    // FormSubmit often takes 15–30 s to answer even when the mail goes through, so wait long and say so.
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
    const slow = setTimeout(() => { status.textContent = "Still sending, this can take up to a minute. Please keep this page open…"; }, 6000);
    fetch(`https://formsubmit.co/ajax/${encodeURIComponent(FIRM.visitEmail)}`, {
      method: "POST", signal: ctl.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `Visit request: ${pgName}`, _template: "table",
        Name: name, Phone: phone, PG: pgName, "Move-in date": el["movein"].value || "Not given",
        Page: location.href,
      }),
    })
      .then((res) => res.json().then((d) => { if (!res.ok || String(d.success) !== "true") throw new Error(d.message || "failed"); }))
      .then(() => { f.reset(); status.textContent = `Thanks, ${name}. We'll call you soon to fix a visit time.`; })
      .catch((err) => {
        status.innerHTML = err.name === "AbortError"
          ? `This is taking longer than usual. Your request may still reach us. If we don't call you today, please ${fallback} or call ${esc(FIRM.phone)}.`
          : `Couldn't send right now. Please ${fallback} or call ${esc(FIRM.phone)}.`;
      })
      .finally(() => { clearTimeout(timer); clearTimeout(slow); btn.disabled = false; });
  });
}

function revealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e, i) => { e.style.transitionDelay = `${(i % 3) * 90}ms`; io.observe(e); });
}

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href="#contact-pending"]');
  if (a) { e.preventDefault(); alert("Contact number will be added soon."); }
});

// Pages are prerendered to static HTML by tools/prerender.mjs (crawlable without JS).
// In the browser, a prerendered page only needs its behaviour bound; otherwise render it here.
(function init() {
  if (globalThis.__PRERENDER__) return;
  const b = document.body;
  if (!("prerendered" in b.dataset)) {
    const pg = b.dataset.page === "pg" && PGS.find((p) => p.id === b.dataset.pg);
    b.innerHTML = pg ? pgHTML(pg) : homeHTML();
  }
  bindFilter();
  bindTabs();
  bindForm();
  bindRoute();
  bindSwipe();
  bindQuotes();
  revealOnScroll();
})();

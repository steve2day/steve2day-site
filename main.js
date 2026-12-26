/* Steve 2day — site behavior
   - Header state and mobile menu
   - Active section in the menu and the 01–04 index
   - Fade-in on scroll
   - Explore slider: arrows, drag, progress bar
   - Optional video reel behind the hero (Media/5. Video/reel-1.mp4, reel-2.mp4 ...) */

/* Words in the language of the page (set by i18n/build.mjs); English when there is none */
const tr = (s) => (window.S2D_TEXT && window.S2D_TEXT[s]) || s;

(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  /* ---------- Header ---------- */
  const header = $(".site-header");
  const toggle = $(".menu-toggle");
  const menuLabel = $("[data-menu-label]");

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = tr(open ? "Close menu" : "Open menu");
    document.body.classList.toggle("is-locked", open);
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $("#site-nav").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  /* ---------- Language menu: closes on Escape or a click elsewhere ---------- */
  const langMenu = $("[data-lang]");
  if (langMenu) {
    document.addEventListener("click", (e) => { if (!langMenu.contains(e.target)) langMenu.open = false; });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && langMenu.open) { langMenu.open = false; $("summary", langMenu).focus(); }
    });
  }

  /* ---------- Active section ---------- */
  const navLinks = $$(".site-nav a, .section-index a");
  const sections = $$("main > section[id], .listen");
  let inListen = false, openTab = "#music";   // The sound lights up the menu link of its open tab
  const lightNav = (id) => navLinks.forEach((a) => {
    const href = a.getAttribute("href");
    const on = href === id || (inListen && href === "#listen");
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
  if (hasIO) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        inListen = entry.target.id === "listen";
        lightNav(inListen ? openTab : "#" + entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Section index: full in the hero, slim after, hidden at the footer ---------- */
  const index = $(".section-index");
  if (index && hasIO) {
    new IntersectionObserver(([e]) => index.classList.toggle("is-compact", !e.isIntersecting), { threshold: 0.35 })
      .observe($("#home"));
    new IntersectionObserver(([e]) => index.classList.toggle("is-hidden", e.isIntersecting))
      .observe($(".site-footer"));
  }

  /* ---------- Fade-in on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if (hasIO && !reduceMotion) {
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      el.style.setProperty("--i", Math.min(siblings.indexOf(el), 6));
    });
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealIO.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    reveals.forEach((el) => revealIO.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- The sound: Music, DJ sets and Live as one carousel with tabs ---------- */
  const listen = $("[data-listen]");
  if (listen) {
    const track = $("[data-listen-track]");
    const slides = [...track.children].filter((el) => el.id);
    const tabs = $$(".listen-tabs a");
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    // the section is as tall as the open tab, so short tabs leave no gap
    let current = 0;
    const fit = () => {
      track.style.height = Math.ceil(slides[current].firstElementChild.getBoundingClientRect().height) + "px";
    };
    const mark = (i) => { current = Math.max(0, Math.min(i, slides.length - 1)); fit(); openTab = "#" + slides[current].id; if (inListen) lightNav(openTab); tabs.forEach((t, n) => {
      t.classList.toggle("is-active", n === i);
      if (n === i) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    }); };
    mark(0);
    window.addEventListener("resize", () => { track.scrollTo({ left: current * step(), behavior: "instant" }); }, { passive: true });
    let jumping = 0;   // while a click slides past a tab, don't light that tab up
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(fit);   // players and fonts load later
      slides.forEach((el) => ro.observe(el.firstElementChild));
    }
    track.addEventListener("scroll", () => {
      if (Date.now() > jumping) mark(Math.round(track.scrollLeft / step()));
    }, { passive: true });
    const show = (i, smooth) => {
      const behavior = smooth && !reduceMotion ? "smooth" : "instant";
      jumping = Date.now() + 700;
      track.scrollTo({ left: i * step(), behavior });
      mark(i);
    };
    const toTop = (smooth) => {
      const y = $(".listen-head").getBoundingClientRect().top + window.scrollY - $(".site-header").offsetHeight - (window.innerWidth > 520 ? 40 : 12);
      window.scrollTo({ top: y, behavior: smooth && !reduceMotion ? "smooth" : "instant" });
    };
    // tabs swipe in place; menu, Listen and footer links also scroll to the carousel
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const i = slides.findIndex((el) => "#" + el.id === a.getAttribute("href"));
      if (i < 0) return;
      e.preventDefault();
      const isTab = a.closest(".listen-tabs");
      show(i, isTab);
      if (!isTab) toTop(true);
    });
    const start = slides.findIndex((el) => "#" + el.id === location.hash);
    if (start >= 0) window.addEventListener("load", () => { show(start); toTop(); });
  }

  /* ---------- DJ sets: video carousel ----------
     Swipe, or pick a set in the row below. The video plays in place, and stops when you move on. */
  const reel = $("[data-set-reel]");
  if (reel) {
    const track = $("[data-set-track]", reel);
    const row = $("[data-set-thumbs]", reel);
    $$("[data-from]", track).forEach((el) => { if (Date.now() >= Date.parse(el.dataset.from)) el.hidden = false; });
    const sets = $$(".latest-set", track).filter((el) => !el.hidden);
    const stepSize = () => sets[1].offsetLeft - sets[0].offsetLeft;
    const stop = (except) => sets.forEach((el) => {
      const frame = $("iframe", el);
      if (frame && el !== except) { frame.remove(); el.classList.remove("is-playing"); }
    });
    let current = 0;
    let jumping = 0;
    const thumbs = sets.map((el, i) => {
      const b = document.createElement("button");
      b.type = "button";
      const img = document.createElement("img");
      img.src = $("img", el).getAttribute("src");
      img.alt = ""; img.loading = "lazy"; img.width = 960; img.height = 540;
      const name = document.createElement("span");
      name.textContent = el.dataset.short;
      b.append(img, name);
      b.addEventListener("click", () => go(i));
      row.append(b);
      return b;
    });
    row.style.setProperty("--n", sets.length);
    const mark = (i) => {
      current = Math.max(0, Math.min(i, sets.length - 1));
      stop(sets[current]);
      thumbs.forEach((b, n) => {
        b.classList.toggle("is-active", n === current);
        if (n === current) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      sets.forEach((el, n) => { el.inert = n !== current; });
    };
    const go = (i) => {
      i = Math.max(0, Math.min(i, sets.length - 1));
      jumping = Date.now() + 700;
      track.scrollTo({ left: i * stepSize(), behavior: reduceMotion ? "instant" : "smooth" });
      mark(i);
    };
    // a set that just appeared pushes the others along: always open on the newest
    track.scrollTo({ left: 0, behavior: "instant" });
    mark(0);
    track.addEventListener("scroll", () => {
      if (Date.now() > jumping) { const i = Math.round(track.scrollLeft / stepSize()); if (i !== current) mark(i); }
    }, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.target !== track || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      e.preventDefault();
      go(current + (e.key === "ArrowRight" ? 1 : -1));
    });
    window.addEventListener("resize", () => track.scrollTo({ left: current * stepSize(), behavior: "instant" }), { passive: true });
    sets.forEach((el) => {
      const media = $(".latest-set-media", el);
      media.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // still opens YouTube in a new tab
        e.preventDefault();
        if ($("iframe", el)) return;
        const frame = document.createElement("iframe");
        frame.src = `https://www.youtube-nocookie.com/embed/${el.dataset.video}?autoplay=1&rel=0&playsinline=1`;
        frame.title = $(".latest-set-title", el).textContent;
        frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        frame.allowFullscreen = true;
        media.append(frame);
        el.classList.add("is-playing");
        document.dispatchEvent(new Event("s2d:player"));   // the site's own beat goes quiet
      });
    });
    // leaving the DJ sets tab or the section stops the video
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { if (!en.isIntersecting) stop(); }).observe(reel);
    }
  }

  /* ---------- Explore slider ---------- */
  const slider = $("[data-slider]");
  if (slider) {
    const track = $("[data-slider-track]", slider);
    const bar = $("[data-slider-bar]", slider);
    const prev = $("[data-slider-prev]", slider);
    const next = $("[data-slider-next]", slider);
    const cards = $$(".card", track);

    const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);

    function update() {
      const max = track.scrollWidth - track.clientWidth;
      const visible = track.clientWidth / track.scrollWidth;
      const pos = max > 0 ? track.scrollLeft / max : 0;
      bar.style.width = Math.max(visible * 100, 12) + "%";
      bar.style.transform = `translateX(${pos * (100 / Math.max(visible, 0.12) - 100)}%)`;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      slider.classList.toggle("is-static", max <= 2);
    }

    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    // Drag with the mouse on desktop (touch scrolls natively)
    let startX = 0, startScroll = 0, moved = false, down = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false;
      startX = e.clientX; startScroll = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
      track.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      track.classList.remove("is-dragging");
      // settle on the nearest card
      const s = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: "smooth" });
    });
    // a drag should not open the card's link
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  }

  /* ---------- Hero video reel (optional) ----------
     Clips named reel-1.mp4, reel-2.mp4 ... in "Media/5. Video" play one after
     another with a crossfade. Nothing happens if the folder is empty. */
  const REEL_DIR = "/Media/5. Video/";
  const REEL_MAX = 8;
  const CLIP_SECONDS = 7;
  const reelBox = $(".hero-reel");
  const saveData = !!(navigator.connection && navigator.connection.saveData);

  function probe(src) {
    return new Promise((resolve) => {
      const v = document.createElement("video");
      v.muted = true;
      v.preload = "metadata";
      v.onloadedmetadata = () => resolve(true);
      v.onerror = () => resolve(false);
      v.src = src;
    });
  }

  async function findClips() {
    const clips = [];
    for (let n = 1; n <= REEL_MAX; n++) {
      const src = encodeURI(`${REEL_DIR}reel-${n}.mp4`);
      if (!(await probe(src))) break;
      clips.push(src);
    }
    return clips;
  }

  function startReel(clips) {
    const layers = [0, 1].map(() => {
      const v = document.createElement("video");
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.className = "reel-clip";
      reelBox.appendChild(v);
      return v;
    });
    const play = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    let idx = 0, active = 0, visible = true;

    layers[0].src = clips[0];
    layers[0].classList.add("is-on");
    play(layers[0]);
    reelBox.classList.add("has-clips");

    if (clips.length > 1) {
      layers[1].src = clips[1];
      setInterval(() => {
        if (!visible || document.hidden) return;
        idx = (idx + 1) % clips.length;
        const old = layers[active];
        active = 1 - active;
        const v = layers[active];
        if (v.getAttribute("src") !== clips[idx]) v.src = clips[idx];
        v.currentTime = 0;
        play(v);
        v.classList.add("is-on");
        old.classList.remove("is-on");
        setTimeout(() => { old.pause(); old.src = clips[(idx + 1) % clips.length]; }, 1000);
      }, CLIP_SECONDS * 1000);
    }

    // pause when the hero is out of view, to save battery
    if (hasIO) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) play(layers[active]); else layers.forEach((v) => v.pause());
      }).observe($("#home"));
    }
  }

  if (reelBox && !reduceMotion && !saveData) {
    findClips().then((clips) => { if (clips.length) startReel(clips); });
  }

  /* ---------- Hero photo carousel ----------
     Each photo shows for 6 seconds, then crossfades to the next.
     Pauses when Home is out of view or the tab is hidden. */
  const slides = $$(".hero-slide");
  if (slides.length > 1 && !reduceMotion) {
    let current = 0, heroVisible = true;
    // start the first photo's camera move on load (it is marked "on" in the HTML)
    slides[0].classList.remove("is-on");
    void slides[0].offsetWidth;            // make the browser register the start position first
    requestAnimationFrame(() => slides[0].classList.add("is-on"));
    if (hasIO) new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($("#home"));
    setInterval(() => {
      if (!heroVisible || document.hidden) return;
      slides[current].classList.remove("is-on");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-on");
    }, 6000);
  }

  /* ---------- Text animations ----------
     Splits text into lines / letters so CSS can animate them.
     Screen readers still get the plain text through aria-label. */
  function splitLetters(el) {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    const wrap = document.createElement("span");
    wrap.className = "split";
    wrap.setAttribute("aria-hidden", "true");
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.className = ch === " " ? "ch ch-space" : "ch";
      s.textContent = ch === " " ? " " : ch;
      s.style.setProperty("--c", i);
      wrap.appendChild(s);
    });
    el.textContent = "";
    el.appendChild(wrap);
  }

  if (!reduceMotion) {
    // Home title: each line slides up from behind a mask
    $$(".hero-title > span").forEach((line, i) => {
      const inner = document.createElement("span");
      inner.className = "line-inner";
      inner.style.setProperty("--l", i);
      while (line.firstChild) inner.appendChild(line.firstChild);
      line.appendChild(inner);
    });
    // Slogan: letters appear one by one
    const tagline = $(".hero-tagline");
    if (tagline) {
      splitLetters(tagline);
      // number each letter by word and by place in its word, so words can land on the beat
      let w = 0, wc = 0;
      $$(".ch", tagline).forEach((ch) => {
        if (ch.classList.contains("ch-space")) { w++; wc = 0; return; }
        ch.style.setProperty("--w", w);
        ch.style.setProperty("--wc", wc++);
      });
      // when the intro has landed, start the slow groove wave
      setTimeout(() => tagline.classList.add("is-grooving"), 3200);
    }
    // Explore card titles: letters lift on hover
    $$(".card-title").forEach(splitLetters);

    requestAnimationFrame(() => document.documentElement.classList.add("intro"));
  }

  /* ---------- Signal cable: slogan line -> "discover the story" stripe ----------
     A thin line runs from the red line at the slogan to the scroll stripe.
     A red pulse travels along it; when it arrives, the stripe draws down. */
  const heroEl = $("#home");
  const taglineEl = $(".hero-tagline");
  const cueLine = $(".scroll-cue-line");
  if (heroEl && taglineEl && cueLine && !reduceMotion) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "hero-cable");
    svg.setAttribute("aria-hidden", "true");
    const track = document.createElementNS(NS, "path");
    track.setAttribute("class", "cable-track");
    const pulse = document.createElementNS(NS, "path");
    pulse.setAttribute("class", "cable-pulse");
    pulse.setAttribute("pathLength", "100");
    svg.append(track, pulse);

    function drawCable() {
      const h = heroEl.getBoundingClientRect();
      const t = taglineEl.getBoundingClientRect();
      const c = cueLine.getBoundingClientRect();
      const listen = $(".hero-listen");
      const lb = listen ? listen.getBoundingClientRect().bottom - h.top : 0;
      const dash = parseFloat(getComputedStyle(taglineEl, "::before").width) || 40;
      const stacked = getComputedStyle(taglineEl).flexDirection === "column";
      const centred = window.matchMedia("(max-width: 860px)").matches;

      // start: just under the slogan's red line
      const x0 = centred ? t.left + t.width / 2 - h.left : t.left - h.left + dash / 2;
      // (stacked: the red line floats between the slogan's text and the bottom of its box)
      const textH = parseFloat(getComputedStyle(taglineEl).lineHeight) || 20;
      const shift = parseFloat(getComputedStyle(taglineEl, "::before").top) || 0;
      const y0 = (stacked ? t.top + (t.height + textH) / 2 + shift + 1 : t.top + t.height / 2) - h.top + 3;
      // end: the top of the scroll stripe
      const xc = c.left + c.width / 2 - h.left;
      const yc = c.top - h.top;

      let d;
      if (Math.abs(xc - x0) < 4) {
        d = `M ${xc} ${y0} V ${yc}`;
      } else {
        const r = 18;
        const yRun = Math.min(Math.max(lb + 22, y0 + r * 2), yc - r);
        const dir = xc > x0 ? 1 : -1;
        d = `M ${x0} ${y0} V ${yRun - r} Q ${x0} ${yRun} ${x0 + r * dir} ${yRun} ` +
            `H ${xc - r * dir} Q ${xc} ${yRun} ${xc} ${yRun + r} V ${yc}`;
      }
      svg.setAttribute("viewBox", `0 0 ${h.width} ${h.height}`);
      track.setAttribute("d", d);
      pulse.setAttribute("d", d);
    }

    function startCable() {
      heroEl.insertBefore(svg, $(".hero-content", heroEl));
      drawCable();
      heroEl.classList.add("is-linked");   // starts pulse and stripe on the same clock
    }
    // join in just before the scroll cue fades in at the end of the intro
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(startCable, 1900));
    let rz;
    window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(drawCable, 100); }, { passive: true });
  }

  /* ---------- Story line: the "discover the story" stripe runs on through every section ----------
     A faint white line leaves the scroll cue, bends to the left margin and runs down past
     each section label. While you scroll, red fills it up to the middle of the screen, with a
     glowing tip; each section's node lights up when the red line reaches it. */
  const mainEl = $("#main");
  const cueEl = $(".scroll-cue");
  const labels = $$(".section .section-label, .listen-head .section-label");

  /* phones skip Explore (CSS), so number the sections that are really shown */
  const phoneMq = window.matchMedia("(max-width: 520px)");
  const shownLabels = () => labels.filter((l) => l.offsetHeight > 0);
  labels.forEach((l) => { const n = l.querySelector("span"); if (n) n.dataset.num = n.textContent; });
  const numberSections = () => {
    shownLabels().forEach((l, i) => {
      const n = l.querySelector("span");
      if (n) n.textContent = phoneMq.matches ? String(i + 2).padStart(2, "0") : n.dataset.num;
    });
  };
  numberSections();
  phoneMq.addEventListener("change", numberSections);

  if (mainEl && cueEl && labels.length) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "story-line");
    svg.setAttribute("aria-hidden", "true");
    const track = document.createElementNS(NS, "path");
    track.setAttribute("class", "story-line-track");
    const fill = document.createElementNS(NS, "path");
    fill.setAttribute("class", "story-line-fill");
    const nodeGroup = document.createElementNS(NS, "g");
    const head = document.createElementNS(NS, "circle");
    head.setAttribute("class", "story-line-head");
    head.setAttribute("r", "4");
    svg.append(track, fill, nodeGroup, head);
    mainEl.append(svg);

    let total = 0, lut = [], nodes = [];

    function drawLine() {
      const m = mainEl.getBoundingClientRect();
      // layout position, so titles still sliding in don't push their dot down
      const midY = (el) => {
        let y = el.offsetHeight / 2;
        for (let n = el; n && n !== mainEl; n = n.offsetParent) y += n.offsetTop;
        return y;
      };
      const c = cueEl.getBoundingClientRect();
      const hero = $("#home");
      const firstInner = $(".section .container");

      // the rail sits in the left margin, just before the section content
      const cs = getComputedStyle(firstInner);
      const contentLeft = firstInner.getBoundingClientRect().left - m.left + parseFloat(cs.paddingLeft);
      // phones: close to the edge, with clear space before the numbers
      const x = phoneMq.matches ? 12 : Math.round(Math.max(10, contentLeft - Math.min(40, contentLeft * 0.5)));

      const x0 = c.left + c.width / 2 - m.left;
      const y0 = c.bottom - m.top + 16;
      const heroBottom = hero ? hero.getBoundingClientRect().bottom - m.top : y0 + 40;
      const yBend = Math.max(y0 + 30, heroBottom + 10);
      const yEnd = midY(labels[labels.length - 1]);
      const r = 28;
      const dir = x < x0 ? -1 : 1;

      const d = `M ${x0} ${y0} V ${yBend} Q ${x0} ${yBend + r} ${x0 + r * dir} ${yBend + r} ` +
                `H ${x - r * dir} Q ${x} ${yBend + r} ${x} ${yBend + r * 2} V ${yEnd}`;

      svg.setAttribute("viewBox", `0 0 ${m.width} ${m.height}`);
      svg.style.height = m.height + "px";
      track.setAttribute("d", d);
      fill.setAttribute("d", d);
      total = fill.getTotalLength();
      fill.style.strokeDasharray = `${total} ${total}`;

      // length lookup by height, so the red can follow the scroll position.
      // The first stretch (drop, bend, the long horizontal run, second bend) has almost no
      // height, so following the height would fill it in a flash. Spread it evenly over the
      // scroll from the top of the page until the rail turns down; after that the red follows
      // the real height, so each section node still lights at the right moment.
      const yJoin = yBend + r * 2;
      const sJoin = Math.max(1, total - (yEnd - yJoin));
      const yTop = window.innerHeight * 0.55 - (m.top + window.scrollY);   // the follow point before any scroll
      const yStart = Math.min(y0, yTop);
      lut = [];
      for (let s = 0; s <= total; s += 8) {
        lut.push([s, s <= sJoin ? yStart + (yJoin - yStart) * (s / sJoin) : fill.getPointAtLength(s).y]);
      }
      lut.push([total, fill.getPointAtLength(total).y]);

      nodeGroup.textContent = "";
      nodes = shownLabels().map((label) => {
        const y = midY(label);
        const dot = document.createElementNS(NS, "circle");
        dot.setAttribute("class", "story-line-node");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        dot.setAttribute("r", "5");
        nodeGroup.append(dot);
        return { y, dot, label };
      });
      update();
    }

    function lengthAt(y) {
      if (!lut.length || y <= lut[0][1]) return 0;
      for (let i = 1; i < lut.length; i++) {
        if (lut[i][1] >= y) {
          const [s0, y0] = lut[i - 1], [s1, y1] = lut[i];
          return y1 === y0 ? s1 : s0 + (s1 - s0) * (y - y0) / (y1 - y0);
        }
      }
      return total;
    }

    let ticking = false;
    function update() {
      ticking = false;
      const m = mainEl.getBoundingClientRect();
      const y = window.innerHeight * 0.55 - m.top;   // the red follows a point just under mid-screen
      const len = lengthAt(y);
      fill.style.strokeDashoffset = total - len;
      const p = fill.getPointAtLength(len);
      head.setAttribute("cx", p.x);
      head.setAttribute("cy", p.y);
      svg.classList.toggle("is-running", len > 2 && len < total - 2);
      nodes.forEach((n) => {
        const on = y >= n.y - 1;
        n.dot.classList.toggle("is-lit", on);
        n.label.classList.toggle("is-lit", on);
      });
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });

    let rzLine;
    const redraw = () => { clearTimeout(rzLine); rzLine = setTimeout(drawLine, 120); };
    window.addEventListener("resize", redraw, { passive: true });
    window.addEventListener("load", redraw);
    if ("ResizeObserver" in window) new ResizeObserver(redraw).observe(mainEl);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(drawLine);
    setTimeout(drawLine, 3600);   // again once the intro animation has settled the scroll cue
  }

  /* ---------- Footer year ---------- */
  const year = $("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();

/* =========================================================
   Merged from the Vercel trial site (2026-12-16)
   ========================================================= */
(() => {
  "use strict";

  /* ---- Sound toggle: a small synthesized groove at 124 BPM, the same tempo the slogan moves to.
     Nothing plays until the visitor presses the button. ---- */
  const btn = document.querySelector("[data-sound]");
  const label = document.querySelector("[data-sound-label]");
  if (btn) {
    const BPM = 124;
    const sixteenth = 60 / BPM / 4;
    let ac = null, master = null, timer = null, nextT = 0, step = 0, noiseBuf = null, playing = false;

    const noise = () => {
      if (noiseBuf) return noiseBuf;
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return noiseBuf;
    };
    const kick = (t) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(160, t);
      o.frequency.exponentialRampToValueAtTime(48, t + 0.14);
      g.gain.setValueAtTime(0.9, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
    };
    const hat = (t, open) => {
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), len = open ? 0.18 : 0.04;
      s.buffer = noise(); f.type = "highpass"; f.frequency.value = 7500;
      g.gain.setValueAtTime(open ? 0.16 : 0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + len + 0.02);
    };
    const clap = (t) => {
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noise(); f.type = "bandpass"; f.frequency.value = 1600; f.Q.value = 1.2;
      g.gain.setValueAtTime(0.24, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.18);
    };
    const bass = (t, hz) => {
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = "sawtooth"; o.frequency.value = hz; f.type = "lowpass";
      f.frequency.setValueAtTime(700, t);
      f.frequency.exponentialRampToValueAtTime(120, t + 0.2);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + 0.24);
    };
    const hit = (s, t) => {
      if (s % 4 === 0) kick(t);
      if (s % 4 === 2) hat(t, true); else if (s % 2 === 1) hat(t, false);
      if (s === 4 || s === 12) clap(t);
      if (s === 3 || s === 6) bass(t, 55);
      if (s === 10) bass(t, 65.41);
      if (s === 15) bass(t, 49);
    };
    const tick = () => {
      while (nextT < ac.currentTime + 0.15) {
        hit(step, nextT + (step % 2 ? sixteenth * 0.1 : 0)); // a touch of swing
        nextT += sixteenth;
        step = (step + 1) % 16;
      }
    };
    const start = () => {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      master = ac.createGain();
      master.gain.value = 0;
      master.gain.setTargetAtTime(0.5, ac.currentTime, 0.05);
      master.connect(ac.destination);
      nextT = ac.currentTime + 0.06;
      step = 0;
      timer = setInterval(tick, 25);
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
      const m = master;
      if (m) {
        m.gain.setTargetAtTime(0, ac.currentTime, 0.04);
        setTimeout(() => { try { m.disconnect(); } catch (e) { /* already gone */ } }, 400);
      }
    };
    const set = (on) => {
      playing = on;
      document.body.classList.toggle("sound-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      label.textContent = tr(on ? "Sound on" : "Sound off");
    };
    btn.addEventListener("click", () => {
      try {
        if (playing) { stop(); set(false); } else { start(); set(true); }
      } catch (e) { set(false); }
    });
    // stop the loop when a real player starts, so two sounds never clash
    document.addEventListener("s2d:player", () => { if (playing) { stop(); set(false); } });
  }

  /* ---- Players: the SoundCloud/Spotify iframe loads when it scrolls near, or on click ---- */
  function loadPlayer(b, byClick) {
    const box = b.parentElement;
    if (!box || box.classList.contains("is-loaded")) return;
    if (b.hasAttribute("data-sc")) { buildScPlayer(b, box, byClick); return; }
    const f = document.createElement("iframe");
    // only start playing by itself when the visitor clicked
    f.src = byClick ? b.dataset.embed : b.dataset.embed.replace("auto_play=true", "auto_play=false");
    f.title = b.dataset.embedTitle || "Player";
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    const h = Number(b.dataset.embedHeight) || 450;
    // phones get the shorter Spotify layout, so the page doesn't run on
    f.style.height = (window.matchMedia("(max-width: 520px)").matches ? Math.min(h, 352) : h) + "px";
    box.classList.add("is-loaded");
    box.replaceChildren(f);
    if (byClick) {
      f.focus();
      document.dispatchEvent(new Event("s2d:player"));
    }
  }
  /* SoundCloud: a dark player of our own, driven by SoundCloud's widget API (the iframe stays hidden) */
  function loadScApi() {
    if (window.SC && window.SC.Widget) return Promise.resolve();
    if (loadScApi.p) return loadScApi.p;
    loadScApi.p = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://w.soundcloud.com/player/api.js";
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    return loadScApi.p;
  }
  const fmt = (ms) => { const t = Math.floor((ms || 0) / 1000); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';

  function buildScPlayer(b, box, byClick) {
    box.classList.add("is-loaded", "sc");
    box.innerHTML = `
      <div class="sc-now">
        <span class="sc-art"></span>
        <div class="sc-main">
          <p class="sc-kicker">${tr("Now playing")}</p>
          <p class="sc-title">${tr("Loading the sets…")}</p>
          <div class="sc-row">
            <button class="sc-btn" type="button" data-sc-prev aria-label="${tr("Previous set")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM19 5v14L9 12z"/></svg></button>
            <button class="sc-btn sc-play" type="button" data-sc-play aria-label="${tr("Play")}">${ICON_PLAY}</button>
            <button class="sc-btn" type="button" data-sc-next aria-label="${tr("Next set")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM5 5v14l10-7z"/></svg></button>
            <span class="sc-time"><span data-sc-pos>0:00</span> / <span data-sc-dur>0:00</span></span>
          </div>
          <div class="sc-bar" data-sc-bar role="slider" aria-label="${tr("Position")}" tabindex="0"><span></span></div>
        </div>
      </div>
      <ol class="sc-list" data-sc-list></ol>`;
    const f = document.createElement("iframe");
    f.className = "sc-frame";
    f.title = b.dataset.embedTitle || "SoundCloud";
    f.allow = "autoplay; encrypted-media";
    f.setAttribute("aria-hidden", "true");
    f.tabIndex = -1;
    f.src = b.dataset.embed.replace("auto_play=true", "auto_play=false").replace("visual=true", "visual=false");
    box.appendChild(f);

    const $q = (sel) => box.querySelector(sel);
    const art = $q(".sc-art"), title = $q(".sc-title"), playBtn = $q("[data-sc-play]");
    const posEl = $q("[data-sc-pos]"), durEl = $q("[data-sc-dur]"), bar = $q("[data-sc-bar]"), fill = $q("[data-sc-bar] span");
    const list = $q("[data-sc-list]");
    let sounds = [], current = 0, duration = 0, playing = false;

    loadScApi().then(() => {
      const w = window.SC.Widget(f);
      const setPlaying = (p) => {
        playing = p;
        playBtn.innerHTML = p ? ICON_PAUSE : ICON_PLAY;
        playBtn.setAttribute("aria-label", tr(p ? "Pause" : "Play"));
        box.classList.toggle("is-playing", p);
      };
      const showCurrent = () => {
        w.getCurrentSound((s) => {
          if (!s) return;
          title.textContent = s.title || "";
          const a = (s.artwork_url || (s.user && s.user.avatar_url) || "").replace("-large", "-t500x500");
          art.style.backgroundImage = a ? `url("${a}")` : "";
          duration = s.duration || 0;
          durEl.textContent = fmt(duration);
        });
        w.getCurrentSoundIndex((i) => {
          current = i;
          list.querySelectorAll("li").forEach((li, n) => li.classList.toggle("is-current", n === i));
        });
      };
      const renderList = () => {
        list.innerHTML = "";
        sounds.forEach((s, i) => {
          const li = document.createElement("li");
          li.innerHTML = `<button type="button"><span class="sc-n">${String(i + 1).padStart(2, "0")}</span><span class="sc-t"></span><span class="sc-d">${s.duration ? fmt(s.duration) : ""}</span></button>`;
          li.querySelector(".sc-t").textContent = s.title || "Set " + (i + 1);
          li.querySelector("button").addEventListener("click", () => {
            w.skip(i);
            document.dispatchEvent(new Event("s2d:player"));
          });
          list.appendChild(li);
        });
      };
      w.bind(window.SC.Widget.Events.READY, () => {
        w.getSounds((s) => { sounds = s || []; renderList(); showCurrent(); });
        // titles of later sets arrive a little later
        setTimeout(() => w.getSounds((s) => { sounds = s || sounds; renderList(); showCurrent(); }), 2500);
        if (byClick) w.play();
      });
      w.bind(window.SC.Widget.Events.PLAY, () => { setPlaying(true); showCurrent(); document.dispatchEvent(new Event("s2d:player")); });
      w.bind(window.SC.Widget.Events.PAUSE, () => setPlaying(false));
      w.bind(window.SC.Widget.Events.FINISH, () => setPlaying(false));
      w.bind(window.SC.Widget.Events.PLAY_PROGRESS, (e) => {
        posEl.textContent = fmt(e.currentPosition);
        fill.style.transform = `scaleX(${e.relativePosition || 0})`;
      });
      playBtn.addEventListener("click", () => w.toggle());
      $q("[data-sc-prev]").addEventListener("click", () => w.prev());
      $q("[data-sc-next]").addEventListener("click", () => w.next());
      bar.addEventListener("click", (e) => {
        const r = bar.getBoundingClientRect();
        if (duration) w.seekTo(((e.clientX - r.left) / r.width) * duration);
      });
      bar.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        w.getPosition((p) => w.seekTo(Math.max(0, p + (e.key === "ArrowRight" ? 10000 : -10000))));
      });
    }).catch(() => {
      title.textContent = tr("The player did not load. Listen on SoundCloud instead.");
    });
  }

  /* Original music: the catalogue list plays each track through a hidden SoundCloud widget */
  const cat = document.querySelector("[data-catalogue]");
  if (cat) {
    const rows = Array.from(cat.querySelectorAll(".cat-list li"));
    const img = cat.querySelector("[data-cat-img]"), toggle = cat.querySelector("[data-cat-toggle]");
    const btnOf = (i) => rows[i].querySelector("button");
    const nameOf = (i) => rows[i].querySelector(".cat-title").textContent;
    const labelOf = (i) => nameOf(i) + ", " + rows[i].querySelector(".cat-sub").textContent;
    const src = (i) => "https://w.soundcloud.com/player/?url=" + encodeURIComponent(btnOf(i).dataset.track) + "&auto_play=false&visual=false";
    let current = 0, playing = false, widget = null, ready = false, wanted = false, booting = null;

    const paint = () => {
      rows.forEach((li, i) => {
        const on = playing && i === current;
        li.classList.toggle("is-current", i === current);
        li.querySelector(".cat-icon").innerHTML = on ? ICON_PAUSE : ICON_PLAY;
        btnOf(i).setAttribute("aria-label", tr(on ? "Pause " : "Play ") + labelOf(i));
        if (i !== current) li.querySelector(".cat-bar span").style.transform = "";
      });
      cat.querySelector(".cat-play").innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      toggle.setAttribute("aria-label", tr(playing ? "Pause " : "Play ") + labelOf(current));
    };
    const boot = () => {
      if (booting) return booting;
      const f = document.createElement("iframe");
      f.className = "sc-frame";
      f.title = "Steve 2day on SoundCloud";
      f.allow = "autoplay; encrypted-media";
      f.setAttribute("aria-hidden", "true");
      f.tabIndex = -1;
      f.src = src(current);
      cat.appendChild(f);
      let loaded = current;
      booting = loadScApi().then(() => {
        const E = window.SC.Widget.Events;
        widget = window.SC.Widget(f);
        widget.bind(E.READY, () => {
          ready = true;
          if (loaded !== current) { loaded = current; widget.load(btnOf(current).dataset.track, { auto_play: wanted }); }
          else if (wanted) widget.play();
        });
        widget.bind(E.PLAY, () => { playing = true; paint(); document.dispatchEvent(new Event("s2d:player")); });
        widget.bind(E.PAUSE, () => { playing = false; paint(); });
        widget.bind(E.FINISH, () => { if (current < rows.length - 1) select(current + 1, true); else { playing = false; paint(); } });
        widget.bind(E.PLAY_PROGRESS, (e) => {
          rows[current].querySelector(".cat-bar span").style.transform = `scaleX(${e.relativePosition || 0})`;
        });
      }).catch(() => { booting = null; f.remove(); if (wanted) window.open(btnOf(current).dataset.track, "_blank", "noopener"); });
      return booting;
    };
    const select = (i, play) => {
      const changed = i !== current;
      wanted = play;
      if (changed) {
        current = i;
        playing = false;
        const b = btnOf(i);
        img.classList.add("is-swapping");
        img.onload = img.onerror = () => img.classList.remove("is-swapping");
        img.src = b.dataset.cover;
        img.alt = tr("Cover of ") + nameOf(i);
        cat.querySelector("[data-cat-spotify]").href = b.dataset.spotify;
        cat.querySelector("[data-cat-soundcloud]").href = b.dataset.track;
        paint();
      }
      if (!ready) { boot(); return; }
      if (changed) widget.load(btnOf(i).dataset.track, { auto_play: play });
      else widget.toggle();
    };
    rows.forEach((li, i) => btnOf(i).addEventListener("click", () => select(i, true)));
    toggle.addEventListener("click", () => select(current, true));
    paint();
    // get the player ready when the list comes near, so the first click plays right away
    if ("IntersectionObserver" in window) {
      const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { near.disconnect(); boot(); } }, { rootMargin: "400px 0px" });
      near.observe(cat);
    }
  }

  const playerButtons = document.querySelectorAll(".player-load[data-embed]");
  playerButtons.forEach((b) => b.addEventListener("click", () => loadPlayer(b, true)));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { io.unobserve(e.target); loadPlayer(e.target, false); }
      });
    }, { rootMargin: "400px 0px" });
    playerButtons.forEach((b) => io.observe(b));
  }

  /* ---- Signup: not connected to a mailing service yet ---- */
  const form = document.querySelector("[data-signup]");
  if (form) {
    const status = form.querySelector("[data-signup-status]");
    const input = form.querySelector("input[type=email]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input.checkValidity()) {
        status.textContent = tr("Please enter a valid email address.");
        input.focus();
        return;
      }
      status.textContent = tr("Thanks! The list opens soon. Until then, follow along on Instagram.");
      input.value = "";
    });
  }
})();

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  /* =========================================================
     ELEMENT REFERENCES
     ========================================================= */
  const header = document.getElementById("site-header");
  const progressFill = document.getElementById("scroll-progress-fill");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const heroSection = document.getElementById("hero");
  const heroLineTop = document.getElementById("hero-line-top");
  const heroLineBot = document.getElementById("hero-line-bot");
  const heroPortraitWrap = document.getElementById("hero-portrait-wrap");
  const heroLayerBack = document.getElementById("hero-layer-back");
  const heroLayerFront = document.getElementById("hero-layer-front");

  const manifestoSection = document.getElementById("tentang");
  const manifestoText = document.getElementById("manifesto-text");
  const manifestoPills = Array.from(document.querySelectorAll(".m-pill"));

  const ribbonsWrap = document.getElementById("dual-ribbons");
  const ribbonTop = document.getElementById("ribbon-top");
  const ribbonBot = document.getElementById("ribbon-bot");

  const journeySection = document.getElementById("perjalanan");
  const journeySticky = document.getElementById("journey-sticky");
  const journeyRail = document.getElementById("journey-rail");
  const journeyCards = Array.from(document.querySelectorAll(".j-card"));
  const journeyMeterFill = document.getElementById("journey-meter-fill");
  const journeyTracePath = document.getElementById("journey-trace-path");
  const journeyTraceNode = document.getElementById("journey-trace-node");

  const footerSection = document.getElementById("kontak");
  const callingCard = document.getElementById("calling-card");
  const callingCardSeal = document.getElementById("calling-card-seal");
  const footerWordmarkSvg = document.getElementById("footer-wordmark-svg");

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const stampFeedback = document.getElementById("stamp-feedback");
  const revealCards = Array.from(document.querySelectorAll(".reveal-card"));

  /* =========================================================
     WORD-BY-WORD SCRUB INITIALIZATION
     ========================================================= */
  const scrubWords = [];
  if (manifestoText) {
    const rawWords = manifestoText.textContent.trim().split(/\s+/);
    manifestoText.textContent = "";
    rawWords.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "scrub-word";
      span.textContent = word;
      manifestoText.appendChild(span);
      scrubWords.push(span);
      if (index < rawWords.length - 1) {
        manifestoText.appendChild(document.createTextNode(" "));
      }
    });
  }

  /* =========================================================
     SVG PATH TRACER SETUP
     ========================================================= */
  let journeyPathLen = 0;
  if (journeyTracePath && typeof journeyTracePath.getTotalLength === "function") {
    journeyPathLen = journeyTracePath.getTotalLength();
    journeyTracePath.style.strokeDasharray = `${journeyPathLen}`;
    journeyTracePath.style.strokeDashoffset = `${journeyPathLen}`;
  }

  /* =========================================================
     CACHED LAYOUT METRICS (ZERO READS INSIDE rAF)
     ========================================================= */
  const layout = {
    vh: window.innerHeight,
    vw: window.innerWidth,
    docScrollable: 1,
    hero: null,
    manifesto: null,
    ribbons: null,
    journey: null,
    journeyMaxShift: 0,
    footer: null,
  };

  function getBox(el) {
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + (window.scrollY || window.pageYOffset),
      height: rect.height,
    };
  }

  function measureLayout() {
    layout.vh = window.innerHeight;
    layout.vw = window.innerWidth;
    layout.docScrollable = Math.max(1, document.documentElement.scrollHeight - layout.vh);
    layout.hero = getBox(heroSection);
    layout.manifesto = getBox(manifestoSection);
    layout.ribbons = getBox(ribbonsWrap);
    layout.journey = getBox(journeySection);
    layout.footer = getBox(footerSection);

    if (journeyRail && journeySticky) {
      layout.journeyMaxShift = Math.max(0, journeyRail.scrollWidth - journeySticky.clientWidth + 64);
    } else {
      layout.journeyMaxShift = 0;
    }
  }

  /* =========================================================
     UNIFIED LERP SCROLL ENGINE
     ========================================================= */
  let targetScroll = window.scrollY || window.pageYOffset;
  let smoothScroll = targetScroll;
  let rafId = null;

  function renderFrame() {
    const diff = targetScroll - smoothScroll;
    smoothScroll += reducedMotion ? diff : diff * 0.095;
    const velocity = Math.max(-70, Math.min(70, diff));
    const vh = layout.vh;
    const desktopPinned = !reducedMotion && layout.vw >= 768 && vh > 610;

    // 1. Global Scroll Progress & Header State
    const pageP = clamp01(smoothScroll / layout.docScrollable);
    if (progressFill) {
      progressFill.style.transform = `scaleX(${pageP.toFixed(4)})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", smoothScroll > 24);
    }

    // 2. Hero Split & Dual-Layer SVG Parallax
    if (!reducedMotion && layout.hero) {
      const heroP = clamp01(smoothScroll / Math.max(1, layout.hero.height * 0.85));
      if (heroLineTop) {
        heroLineTop.style.transform = `translate3d(${(-heroP * 3.5).toFixed(2)}vw, 0, 0)`;
      }
      if (heroLineBot) {
        heroLineBot.style.transform = `translate3d(${(heroP * 3.5).toFixed(2)}vw, 0, 0)`;
      }
      if (heroPortraitWrap) {
        heroPortraitWrap.style.transform = `translate3d(0, ${(heroP * -28).toFixed(1)}px, 0)`;
      }
      if (heroLayerBack) {
        heroLayerBack.setAttribute("transform", `translate(0, ${(heroP * 36).toFixed(1)})`);
      }
      if (heroLayerFront) {
        heroLayerFront.setAttribute("transform", `translate(${(heroP * -28).toFixed(1)}, ${(heroP * -20).toFixed(1)})`);
      }
    }

    // 3. Manifesto Word-by-Word Scrub
    if (desktopPinned && layout.manifesto && scrubWords.length > 0) {
      const scrollable = Math.max(1, layout.manifesto.height - vh);
      const p = clamp01(-(layout.manifesto.top - smoothScroll) / scrollable);
      const total = scrubWords.length;
      for (let i = 0; i < total; i++) {
        const local = clamp01((p - i / total) * total * 1.15);
        scrubWords[i].style.opacity = (0.16 + local * 0.84).toFixed(3);
        scrubWords[i].style.transform = `translate3d(0, ${((1 - local) * 6).toFixed(1)}px, 0)`;
      }
      manifestoPills.forEach((pill) => {
        const threshold = Number(pill.dataset.at || 0.5);
        pill.classList.toggle("is-lit", p >= threshold);
      });
    }

    // 4. Dual Opposing Kinetic Horizontal Ribbons
    if (!reducedMotion && layout.ribbons && ribbonTop && ribbonBot) {
      const topInView = layout.ribbons.top - smoothScroll;
      if (topInView <= vh + 120 && topInView >= -layout.ribbons.height - 120) {
        const rp = clamp01((vh - topInView) / (vh + layout.ribbons.height));
        ribbonTop.style.transform = `translate3d(${(-rp * 18).toFixed(2)}%, 0, 0)`;
        ribbonBot.style.transform = `translate3d(${((rp - 1) * 18).toFixed(2)}%, 0, 0)`;
      }
    }

    // 5. Journey Pinned Horizontal Track + Velocity Skew + SVG Path Tracer
    if (desktopPinned && layout.journey && layout.journeyMaxShift > 0 && journeyRail) {
      const topInView = layout.journey.top - smoothScroll;
      const scrollable = Math.max(1, layout.journey.height - vh);
      const jp = clamp01(-topInView / scrollable);
      const shiftX = -jp * layout.journeyMaxShift;
      const skew = Math.max(-3, Math.min(3, velocity * -0.05));

      journeyRail.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

      if (journeyMeterFill) {
        journeyMeterFill.style.transform = `scaleX(${Math.max(0.08, jp).toFixed(4)})`;
      }

      if (journeyPathLen > 0 && journeyTracePath) {
        journeyTracePath.style.strokeDashoffset = `${(journeyPathLen * (1 - jp)).toFixed(1)}`;
        if (journeyTraceNode && typeof journeyTracePath.getPointAtLength === "function") {
          const pt = journeyTracePath.getPointAtLength(journeyPathLen * jp);
          journeyTraceNode.setAttribute("cx", pt.x.toFixed(1));
          journeyTraceNode.setAttribute("cy", pt.y.toFixed(1));
        }
      }

      const count = journeyCards.length;
      journeyCards.forEach((card, i) => {
        const cardP = count > 1 ? i / (count - 1) : 0.5;
        const dist = Math.abs(jp - cardP);
        const lift = Math.max(0, 1 - dist * 2.4);
        card.style.transform = `translate3d(0, ${(-lift * 8).toFixed(1)}px, 0) scale(${(0.96 + lift * 0.04).toFixed(4)})`;
        card.style.opacity = (0.58 + lift * 0.42).toFixed(3);
      });
    }

    // 6. Footer Finale (Bottom-Completion Guarantee)
    if (!reducedMotion && layout.footer) {
      const entryP = clamp01((vh - (layout.footer.top - smoothScroll)) / Math.max(240, vh * 0.85));
      const endP = clamp01(1 - Math.max(0, layout.docScrollable - smoothScroll) / Math.max(240, vh * 0.6));
      const finaleP = Math.max(entryP, endP);
      const ease = easeOutCubic(finaleP);

      if (callingCardSeal) {
        callingCardSeal.style.transform = `rotate(${(finaleP * 135).toFixed(1)}deg)`;
      }
      if (footerWordmarkSvg) {
        footerWordmarkSvg.style.transform = `translate3d(0, ${((1 - ease) * 32).toFixed(1)}%, 0)`;
        footerWordmarkSvg.style.opacity = (0.2 + ease * 0.8).toFixed(3);
      }
    }

    if (Math.abs(diff) > 0.35) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      smoothScroll = targetScroll;
      rafId = null;
    }
  }

  function onScroll() {
    targetScroll = window.scrollY || window.pageYOffset;
    if (!rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      measureLayout();
      onScroll();
    },
    { passive: true }
  );
  window.addEventListener("load", () => {
    measureLayout();
    renderFrame();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureLayout();
      renderFrame();
    });
  }

  /* =========================================================
     INTERACTIVE HANDLERS (MENU, REVEAL, 3D CARD, COPY EMAIL)
     ========================================================= */
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  if (revealCards.length > 0) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealCards.forEach((c) => c.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16 }
      );
      revealCards.forEach((card) => observer.observe(card));
    }
  }

  if (callingCard && !reducedMotion) {
    callingCard.addEventListener("pointermove", (e) => {
      if (layout.vw < 860) return;
      const rect = callingCard.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      callingCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    callingCard.addEventListener("pointerleave", () => {
      callingCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  if (copyEmailBtn && stampFeedback) {
    let stampTimer = null;
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "femicitralestari.13@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        stampFeedback.textContent = "Email tersalin";
        stampFeedback.classList.add("is-shown");
        clearTimeout(stampTimer);
        stampTimer = setTimeout(() => {
          stampFeedback.classList.remove("is-shown");
        }, 2600);
      } catch (_err) {
        stampFeedback.textContent = email;
        stampFeedback.classList.add("is-shown");
      }
    });
  }

  measureLayout();
  renderFrame();
})();


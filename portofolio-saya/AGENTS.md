# Project Rules: Original Scrollytelling Portfolio (Workshop Edition)

## 1. Tech Stack & Output Folder Constraints (STRICT)
- Build a **100% static website** using ONLY **HTML5**, **Vanilla CSS** (no CSS frameworks), and **Vanilla JavaScript** (plus custom **Inline SVG**).
- **DO NOT** use Tailwind CSS, Bootstrap, GSAP, Lenis, Three.js, or any external CSS/JS libraries or CDNs. (Google Fonts via CDN is allowed, always paired with clean system font fallbacks.)
- **DO NOT** initialize or use Node.js, npm, React, Next.js, Vite, TypeScript, or any build tooling.
- **Separated Files Inside `./my-portofolio/` (Self-Contained Output):** Never bundle everything into a single giant HTML file. Create a dedicated **`./my-portofolio/`** folder containing cleanly separated files:
  - `my-portofolio/index.html` — semantic HTML5 + custom inline SVGs, linking `<link rel="stylesheet" href="./styles.css">` and classic `<script defer src="./script.js"></script>` (**never** `type="module"`, so opening `index.html` directly via `file://` works with zero CORS errors).
  - `my-portofolio/styles.css` — CSS custom properties, typography scale, layout, animations, short-viewport sticky safety, and `prefers-reduced-motion` fallbacks.
  - `my-portofolio/script.js` — Unified LERP Scroll Engine, observers, and interactive handlers wrapped in an IIFE.
  - `my-portofolio/assets/` & `my-portofolio/cv.pdf` — copy used local images from root `./assets/` (and `./cv.pdf` if present in root) into `my-portofolio/` so the `my-portofolio/` folder opens standalone in any browser and deploys cleanly to Vercel (e.g., setting Root Directory to `my-portofolio`) with zero build steps.

## 2. Originality & Anti-Replication Mandate (CRITICAL FOR WORKSHOP)
This workspace is used in a workshop where every participant creates a genuinely unique personal portfolio. **Never treat any single skill pattern, layout, or footer as a fixed template.**
- **Invent From Scratch Per Participant:** Read `data-diri.txt` first (field, role, bio, projects, visual style, personality), then derive a **fresh Visual World Metaphor, custom color system, bespoke typography pairing, original inline SVG artwork, directional scroll choreography (mixing vertical & horizontal/multi-axis scroll), and a tailored Footer Architecture** belonging unmistakably to that person.
- **The Identity Swap Test:** If you swapped the participant's name and photos with someone from a completely different field and the layout, scroll mechanics, or footer still felt identical, redesign the concept until it is unmistakably theirs.
- **Never Default to One Footer or One Scroll Pattern:** Specifically vary your choices across the **8 Footer Architectures** (`footer-finale-cookbook.md`) and the **Vertical + Horizontal Scrolling Mechanics** (`scroll-choreography-cookbook.md`). A dark expanding portal with marquee is only ONE option among eight—never treat it as mandatory!

## 3. Skill Precedence & Creative Synergy
Always load and synthesize the skills inside `.agent/skills/` with this division of roles:
1. **`editorial-scrollytelling`** (`SKILL.md`) — **Concept & Art Direction authority:** guides Concept Genesis, bespoke Visual World Metaphors, dynamic palette & typography derivation, macro-layout diversity, inline SVG art direction, and anti-cliché visual hygiene.
2. **`vanilla-scrollytelling`** (`SKILL.md` + 6 modular cookbooks in `references/`) — **Motion Engineering & Animation Arsenal:**
   - `references/scroll-choreography-cookbook.md` — Vertical (`V1–V8`), Horizontal (`H1–H6`), Multi-Axis, and Scroll-Velocity Momentum mechanics.
   - `references/hero-manifesto-cookbook.md` — 6 Hero Openings (`A1–A6`) and 6 Manifesto Typographic Scrubs (`B1–B6`).
   - `references/section-components-cookbook.md` — Vanilla CSS/SVG component variants for Headers (`N1–N5`), Media Frames (`M1–M5`), Showcase Cards (`P1–P6`), and Capabilities (`C1–C6`).
   - `references/micro-interactions-cookbook.md` — 10 modular pointer & scroll micro-interactions (`MI-1` to `MI-10`).
   - `references/svg-motion-cookbook.md` — Unified LERP Scroll Engine, SVG path tracers, Bezier morphs, isometric/orbital/blueprint/shutter vector math.
   - `references/footer-finale-cookbook.md` — 8 completely distinct Footer & Contact Finale architectures (`F1–F8`).
3. **`antislop-design`** (`SKILL.md`) — **Quality & Accessibility Guardrail:** enforces WCAG contrast (`4.5:1` body, `3:1` large/UI), keyboard focus states, semantic HTML, real proof (zero fabricated facts/metrics), `prefers-reduced-motion`, and bans generic AI slop (purple-on-black SaaS gradients, emoji icons, generic 3-card grids).
   - **Explicit Override for Expressive Scrollytelling:** Do **NOT** apply `antislop-design/references/animation.md` SaaS-dashboard motion caps (`<=30%` animated elements, `150–200ms` reveals, banning parallax/ambient motion). This project is an **expressive scrollytelling showcase** where continuous vertical/horizontal scroll choreography, rich inline SVG motion, pinned stages, and tactile micro-interactions are core to the craft.

## 4. Universal Craft & Anti-Cliché Rules
- **Maximize Bespoke Inline SVGs:** Craft original vector visuals embodying the participant's Visual World Metaphor (drafting instruments, camera viewfinders, stage lighting beams, topographic contours, editorial ribbons, isometric diagrams, orbital radars, ink stamps, architectural title blocks, custom micro-icons). **Never use emojis as UI icons.**
- **Directional Scroll Contrast:** Combine **both vertical scroll choreography** (pinned reveals, stacking decks, counter-scroll masonry, curtain unveils) **and at least one horizontal or multi-axis scroll moment** (vertical-to-horizontal pinned track, opposing kinetic ribbons, diagonal glide, or horizontal closing reel) so scrolling feels dynamic and surprising.
- **Native, Reversible, 60fps Scrolling:** Never hijack wheel/trackpad scrolling. Run all continuous scroll effects through one **LERP-damped `requestAnimationFrame` engine** with **cached layout metrics** (zero `getBoundingClientRect()` reads inside rAF) that auto-sleeps when idle and reverses cleanly when scrolling upward.
- **Clean Editorial Hygiene:**
  - **NO blinking "live / online / available" pulsing dots** anywhere on the page.
  - **NO repetitive numbered chapter eyebrows** above headings (e.g., avoid `01 · Intro`, `03 · ...`, `05 · Bab Selanjutnya`) unless the user explicitly requests numbered chapters.
  - **NO clipped oversized footer names:** Whether using a horizontal marquee, fluid `clamp()` scale-fit, responsive multi-line editorial lockup, or architectural colophon, the owner's full name MUST remain completely legible and unclipped across all viewports.
  - **Clean semantic HTML:** Never put decorative separator lines inside dummy `<li>` elements of an `<ol>`/`<ul>`.

## 5. Content, Asset & Workflow Rules
- Read all personal details strictly from root `data-diri.txt` (and root `cv.pdf` if present). Never invent fake achievements, projects, metrics, or contact links.
- Use **ONLY** local images present inside root `./assets/`. Inspect exact filenames (case-sensitive), copy the used images into `my-portofolio/assets/`, and reference them from `my-portofolio/index.html` using relative paths starting with `./assets/`. Never use external placeholder URLs.
- If `cv.pdf` exists in the root directory, copy it to `my-portofolio/cv.pdf` and include working **"Unduh CV"** links pointing to `./cv.pdf` with the `download` attribute.
- Use **Bahasa Indonesia** for all UI labels and visible copy unless specified otherwise in `data-diri.txt`.
- Fully responsive (**mobile-first**), with working Vanilla JS mobile menu toggle, adaptive header readability across light/dark transitions, short-viewport sticky safety (`@media (max-height: 610px)`), and a complete `@media (prefers-reduced-motion: reduce)` fallback.
- **Workflow Discipline:**
  - Always inspect workspace files (`data-diri.txt`, `./assets/`, `cv.pdf`) before planning or coding.
  - **External References (Images or Website URLs):** Participants may provide reference images/screenshots or a reference website URL (`https://...`) for scrollytelling flow and visual inspiration. Follow `.agent/skills/editorial-scrollytelling/references/reference-replication-protocol.md`: inspect live URLs via the `browser` subagent across scroll checkpoints (stop and ask for screenshots if gated/blocked—never bypass CAPTCHAs), reverse-engineer the choreography into **100% Vanilla HTML/CSS/SVG/JS** (zero GSAP/Lenis/Tailwind/Three.js copies), and replace 100% of content, logos, SVGs, and photos with the participant's own `data-diri.txt` and `./assets/`.
  - In **Planning Mode**, present a concise **Original Concept Brief** before coding: (1) Visual World Metaphor, (2) Custom Palette & Font Pairing, (3) Macro-Layout + Vertical & Horizontal Scroll Mechanics per Beat, (4) Chosen Footer Architecture (from the 8 options or a custom invention), (5) Bespoke SVG Plan, and (6) Exact `./assets/` File Mapping.
  - In **Fast Mode** (iterative edits), modify only the requested section without breaking the unified scroll engine or unrelated sections.

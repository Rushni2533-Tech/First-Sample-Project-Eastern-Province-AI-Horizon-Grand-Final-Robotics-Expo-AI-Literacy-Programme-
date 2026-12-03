# AI Horizon 2026 – A Grand Tribute of Gratitude
**Advanced HND in Information Technology Academic Project Documentation**
**Author:** HND in Information Technology Student, ATI Trincomalee, Eastern Province, Sri Lanka
**Project Date:** December 2026
**Project Type:** Personal Student Digital Appreciation Web Application (Non-Institutional)

---

## 1. Project Introduction
The **AI Horizon 2026 – A Grand Tribute of Gratitude** website is a client-side interactive web application created using semantic HTML5, modern CSS3, and modular ES6+ vanilla JavaScript. Designed as a personal appreciation tribute by an HND in Information Technology student at ATI Trincomalee, it celebrates the organizers, lecturers, coordinators, judges, mentors, robotics experts, volunteers, technical teams, participants, sponsors, and guests who contributed to AI Horizon 2026 across the Eastern Province of Sri Lanka.

## 2. Project Background
AI Horizon 2026 encompassed four major educational and technological milestones:
1. **AI Horizon Grand Final 2026**
2. **Robotics Expo 2026**
3. **AI Literacy Programme 2026**
4. **Appreciation Awarding Ceremony – December 2026**

Following such collaborative community and academic events, students often lack a unified, lasting digital medium to express structured gratitude without relying on fleeting social media posts. This project addresses that gap by combining authentic event tribute content with interactive client-side engineering.

## 3. Problem Statement
Conventional thank-you messages are fragmented across chats and temporary posts, offering no centralized, customizable, or interactive way for students to browse role-specific appreciation tributes, compose formatted personal letters, export digital appreciation cards, or archive authentic event media locally.

## 4. Project Aim
To design and engineer a responsive, accessible, interactive, and visually refined appreciation web application using pure HTML5, CSS3, and vanilla JavaScript that honors everyone behind AI Horizon 2026 while demonstrating advanced frontend software engineering principles.

## 5. Project Objectives
- Implement a clean 8-page single-document architecture using semantic HTML5 landmarks and hash-based routing (`#home` through `#feedback`).
- Craft a futuristic midnight-navy and metallic-gold CSS3 design system supporting three persistent themes (`Midnight Navy`, `Deep Obsidian`, `Archival Light`).
- Build real-time search, category filtering, and persistent favourites across 12 contributor categories.
- Engineer a Personal Thank You Message Creator with live letter formatting, field validation, clipboard copy, and `localStorage` archiving.
- Develop a Digital Appreciation Card Studio capable of live previewing and rendering high-resolution `1600×1000` PNG downloads via HTML5 `<canvas>`.
- Implement an authentic Event Memories & Gallery module using browser `IndexedDB` so students can upload and view real event photos/videos in an accessible lightbox without inventing fabricated photography.
- Provide a validated Contact & Feedback page backed by `localStorage` with JSON export.

## 6. Project Scope
- **In Scope:** Pure client-side HTML5, CSS3, ES6+ JavaScript modules, responsive desktop/tablet/mobile layouts, browser persistence (`localStorage` + `IndexedDB`), HTML5 Canvas rendering, and WCAG AA accessibility.
- **Out of Scope:** Server-side databases, automated email delivery, authentication backends, or official ATI / AI Horizon institutional governance.

## 7. Functional & Non-Functional Requirements

### Functional Requirements
| ID | Requirement | Implementation Module |
|---|---|---|
| FR-01 | 8-page hash navigation + continuous view toggle + mobile drawer | `src/js/router.js` |
| FR-02 | Editable local acknowledgements directory & 7 core values | `src/js/features/about.js` |
| FR-03 | Filterable showcase for the 4 AI Horizon 2026 events | `src/js/features/events.js` |
| FR-04 | Search, 12-category filter, favourites toggle & clipboard copy | `src/js/features/messages.js` |
| FR-05 | Personal thank-you letter generator with validation & local save | `src/js/features/creator.js` |
| FR-06 | Live digital card customizer & 1600×1000 PNG Canvas download | `src/js/features/cards.js` |
| FR-07 | Authentic photo/video gallery upload (IndexedDB) & lightbox modal | `src/js/features/gallery.js` |
| FR-08 | Validated feedback form with `localStorage` history & JSON export | `src/js/features/feedback.js` |
| FR-09 | Theme customization persisted across browser sessions | `src/js/app.js`, `src/js/storage.js` |

### Non-Functional Requirements
- **Usability & Accessibility:** Semantic landmarks, keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`, `Tab`), `aria-live` announcements, `>=44px` mobile touch targets, and `prefers-reduced-motion` compliance.
- **Responsiveness:** Fluid CSS Grid and Flexbox layouts tested for `1440px` desktop, `1024px` tablet, and `375px` mobile viewports.
- **Security & Privacy:** All user-entered strings pass through `escapeHTML()` before DOM insertion to prevent XSS; no external telemetry or hidden transmissions occur.
- **Truthfulness:** Zero fabricated staff names, winners, sponsors, or fake event photographs.

## 8. System Design & Navigation Structure

```text
[Header: Brand Wordmark | 5 Primary Links | Write Tribute CTA]
   └── [Page Toolbar: 01. Home -> 08. Feedback | View Mode Toggle | Theme Switcher]
          ├── Page 01: Home (#home) — Hero, Heartfelt Tribute, 4 Pillars, Closing Letter
          ├── Page 02: About (#about) — Mission, Vision, 7 Core Values, Editable Directory
          ├── Page 03: Events (#events) — Filterable 4-Event Showcase
          ├── Page 04: Messages (#messages) — Search, 12 Categories, Favourites, Copy
          ├── Page 05: Creator (#creator) — Form Validation, Live Letter Preview, Local Save
          ├── Page 06: Cards (#cards) — 6 Presets, 4 Themes, Canvas PNG Download
          ├── Page 07: Gallery (#gallery) — 7 Categories, IndexedDB Upload, Video & Lightbox
          └── Page 08: Feedback (#feedback) — Validated Form, Local History, JSON Export
```

## 9. Folder Structure
```text
/
├── index.html                          # Semantic HTML5 document & all 8 page sections
├── metadata.json                       # Application metadata
├── ACADEMIC_PROJECT_DOCUMENTATION.md   # HND IT academic documentation
└── src/
    ├── assets/images/                  # Generated futuristic summit illustrations
    ├── css/
    │   └── styles.css                  # CSS3 variables, themes, Grid/Flexbox, animations
    └── js/
        ├── app.js                      # Application entry point & theme manager
        ├── data.js                     # Structured authentic text & presets
        ├── storage.js                  # localStorage & IndexedDB persistence layer
        ├── ui.js                       # escapeHTML, toast alerts, clipboard, scroll reveal
        ├── particles.js                # Reduced-motion-aware Canvas neural constellation
        ├── router.js                   # Hash router, mobile drawer, sequential pager
        └── features/
            ├── about.js                # Core values & editable acknowledgements
            ├── events.js               # 4-event filterable showcase
            ├── messages.js             # Search, filter, favourites & clipboard copy
            ├── creator.js              # Interactive letter generator & validation
            ├── cards.js                # Digital card preview & Canvas PNG export
            ├── gallery.js              # IndexedDB media upload, video & lightbox
            └── feedback.js             # Feedback validation, history & JSON export
```

## 10. Key Technical Explanations (For Student Presentation)
- **DOM Manipulation & XSS Prevention:** Dynamic HTML templates escape all user inputs via `escapeHTML()` (`ui.js`) before assigning `innerHTML`, while live text previews use `textContent` directly. Event delegation on parent containers (`gridEl.addEventListener("click", ...)`) keeps listener counts constant regardless of item count.
- **`localStorage` vs. `IndexedDB` (`storage.js`):** Lightweight JSON state (theme, favourite IDs, saved tributes, acknowledgements, feedback history, card draft) is persisted synchronously in `localStorage` with `try/catch` guards. Binary image/video files uploaded on Page 7 are stored asynchronously in `IndexedDB` (`aiHorizon2026_mediaDB`) so large media files do not exhaust `localStorage` quotas.
- **Form Validation (`creator.js`, `feedback.js`):** Inputs validate on blur and submit, toggling `aria-invalid` and populating dedicated `role="alert"` inline error spans alongside email regex verification (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
- **Canvas PNG Export (`cards.js`):** `downloadCardAsPNG()` instantiates an offscreen `1600×1000` `<canvas>`, draws the active gradient, subtle technical grid, metallic gold border, word-wrapped recipient/heading/dedication strings, and exports a downloadable `.png` file via `canvas.toDataURL("image/png")`.

## 11. Testing Documentation
| Test Case | Action | Expected Result | Status |
|---|---|---|---|
| TC-01 Navigation | Click all 8 page tabs and Next/Prev buttons | Active section updates, URL hash changes, `aria-current="page"` updates | Pass |
| TC-02 Theme Switch | Switch between Midnight Navy, Deep Obsidian, Archival Light | CSS variables update immediately and persist across reload | Pass |
| TC-03 Message Filter | Type keyword, pick category, toggle Favourites | Filtered cards count updates dynamically; favourites persist | Pass |
| TC-04 Creator Validation | Submit empty form; then fill valid inputs & click Save | Inline error messages appear on invalid fields; valid letter saves locally | Pass |
| TC-05 Card PNG Export | Customize card text & style, click Download Card PNG | `1600×1000` PNG file downloads cleanly | Pass |
| TC-06 Gallery Upload | Upload an image, reload page, click thumbnail | Photo persists in IndexedDB and opens in keyboard-navigable lightbox | Pass |
| TC-07 Feedback Form | Enter invalid email; then submit valid entry & Export JSON | Email error triggers; valid entry saves to history and exports JSON | Pass |

## 12. Screenshots Checklist (For Academic Submission)
- [ ] Home Page hero & heartfelt tribute section (Desktop 1440px & Mobile 375px)
- [ ] About Page showing Mission, Vision, 7 Core Values, and Editable Directory
- [ ] Events Page showcasing all four AI Horizon 2026 events
- [ ] Special Appreciation Messages Page with search & category filter active
- [ ] Personal Thank You Message Creator with live preview populated
- [ ] Digital Appreciation Cards Studio with customized card preview
- [ ] Event Memories & Gallery with uploaded authentic photo open in Lightbox
- [ ] Contact & Feedback Page displaying validated form & `localStorage` history
- [ ] Archival Light theme demonstration

## 13. Installation & Running Locally
1. Install dependencies once using Node.js (`npm install`).
2. Start the local development server (`npm run dev`) and open `http://localhost:3000`.
3. To create an optimized static production bundle, run `npm run build` (outputs to `dist/`).

## 14. User Guide
- Use the top navigation bar or numbered page ribbon (`01. Home` – `08. Feedback`) to jump to any page, or click **View All Pages** to read the entire website as one continuous scroll.
- Switch themes anytime using the **Theme Selector** (`Midnight Navy`, `Deep Obsidian`, `Archival Light`).
- On **About**, add verified names of lecturers, coordinators, or teammates to your personal local directory.
- On **Messages**, search, filter across 12 categories, star favourites, or copy tributes.
- On **Creator**, fill in your details to generate, copy, or save personalized thank-you letters.
- On **Cards**, customize a tribute card and click **Download Card PNG** to save an image copy.
- On **Gallery**, upload authentic photos or authorized videos from your device and click any photo to inspect it in the lightbox.
- On **Feedback**, submit reflections stored locally in your browser and export them as JSON anytime.

## 15. Limitations & Future Improvements
- **Limitations:** Data saved in `localStorage` and `IndexedDB` remains local to the user's browser and device; feedback submissions are not emailed to organizers automatically.
- **Future Improvements:** Optional backend API / email relay integration for feedback delivery, shareable URL encoding for digital appreciation cards, and progressive web app (PWA) offline caching.

## 16. Conclusion
**AI Horizon 2026 – A Grand Tribute of Gratitude** fulfills both its technical goals as an advanced HND in Information Technology vanilla web engineering project and its human purpose: expressing sincere appreciation from ATI Trincomalee and the Eastern Province to everyone who inspired innovation throughout AI Horizon 2026.

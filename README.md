# AI Horizon 2026 – A Grand Tribute of Gratitude

A personal digital appreciation and thank-you web application built by an **HND in Information Technology** student at **ATI Trincomalee**, representing the **Eastern Province of Sri Lanka**.

This project expresses heartfelt gratitude to everyone who contributed to **AI Horizon 2026**—including organizers, lecturers, academic staff, coordinators, judges, mentors, robotics experts, technical support teams, volunteers, participants, sponsors, and special guests—while demonstrating practical frontend engineering with **HTML5, CSS3, and ES6+ Vanilla JavaScript**.

> **Disclaimer:** This is a personal student appreciation project and **not** an official institutional website of ATI Trincomalee or AI Horizon. No fictional event results, award winners, staff names, sponsors, or photographs are presented as fact.

---

## Events Honored

1. **AI Horizon Grand Final 2026** — Artificial Intelligence innovation and student projects
2. **Robotics Expo 2026** — Student-developed robotics and practical engineering demonstrations
3. **AI Literacy Programme 2026** — Accessible Artificial Intelligence awareness and digital literacy
4. **Appreciation Awarding Ceremony – December 2026** — Recognizing dedication, teamwork, and achievement

---

## Key Features

- **8 Interactive Pages (`#home` to `#feedback`)**: Seamless hash-based navigation, mobile navigation drawer, sequential page stepper, and a toggle between focused single-page view and continuous scroll.
- **3 Persistent Visual Themes**: Switch between *Midnight Navy*, *Deep Obsidian*, and *Archival Light* themes saved in `localStorage`.
- **Editable Acknowledgements Directory**: Add and manage verified local tributes for lecturers, coordinators, or teammates in `localStorage`.
- **Special Appreciation Archive**: Search and filter gratitude messages across 12 contributor categories, save favourites, and copy tributes to the clipboard.
- **Personal Thank You Message Creator**: Real-time validated form with live letter preview, clipboard copy, and local tribute archiving.
- **Digital Appreciation Card Studio**: Customize futuristic navy-and-gold tribute cards with 6 presets and 4 visual styles, and export them as high-resolution `1600 × 1000 px` PNG images via HTML5 `<canvas>`.
- **Authentic Event Memories & Gallery**: Upload real student/organizer photographs and authorized video clips across 7 categories using browser `IndexedDB`, complete with an accessible keyboard-navigable lightbox.
- **Contact & Feedback**: Validated feedback form with local submission history (`localStorage`) and JSON export.

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries, Keyframe Animations)
- **Logic:** Modular ES6+ Vanilla JavaScript (`localStorage`, `IndexedDB`, HTML5 Canvas API, Clipboard API, IntersectionObserver)
- **Build / Dev Server:** Vite

---

## Project Structure

```text
├── index.html                        # Semantic HTML5 layout for all 8 pages
├── metadata.json                     # App metadata
├── ACADEMIC_PROJECT_DOCUMENTATION.md # Full HND IT academic documentation
└── src/
    ├── assets/images/                # Futuristic summit illustrations
    ├── css/styles.css                # CSS3 design system and themes
    └── js/
        ├── app.js                    # Entry point & theme manager
        ├── data.js                   # Authentic tribute copy & presets
        ├── storage.js                # localStorage & IndexedDB persistence
        ├── ui.js                     # Toast alerts, clipboard & DOM helpers
        ├── particles.js              # Neural constellation canvas background
        ├── router.js                 # Hash router & mobile drawer
        └── features/                 # Modular controllers for Pages 2–8

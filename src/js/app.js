/**
 * @file app.js
 * Main entry point for the AI Horizon 2026 Appreciation & Thank You Website.
 * Initializes theme customization, neural canvas particles, routing, and all 8 page modules.
 */

import { Storage } from "./storage.js";
import { initParticles } from "./particles.js";
import { initRouter } from "./router.js";
import { initScrollReveal, showToast } from "./ui.js";
import { initAboutPage } from "./features/about.js";
import { initEventsPage } from "./features/events.js";
import { initMessagesPage } from "./features/messages.js";
import { initCreatorPage } from "./features/creator.js";
import { initCardsPage } from "./features/cards.js";
import { initGalleryPage } from "./features/gallery.js";
import { initFeedbackPage } from "./features/feedback.js";

function initThemeManager() {
  const selects = Array.from(document.querySelectorAll(".theme-select-sync"));
  const savedTheme = Storage.getTheme();

  function applyTheme(themeName, notify = false) {
    const validThemes = ["midnight", "obsidian", "archival"];
    const nextTheme = validThemes.includes(themeName) ? themeName : "midnight";
    document.documentElement.setAttribute("data-theme", nextTheme);
    Storage.setTheme(nextTheme);
    selects.forEach((select) => {
      select.value = nextTheme;
    });
    if (notify) {
      showToast(`Visual theme switched to ${nextTheme.charAt(0).toUpperCase() + nextTheme.slice(1)}.`);
    }
  }

  applyTheme(savedTheme, false);

  selects.forEach((select) => {
    select.addEventListener("change", (e) => {
      applyTheme(e.target.value, true);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeManager();
  initParticles();
  initScrollReveal();

  initAboutPage();
  initEventsPage();
  initMessagesPage();
  initCreatorPage();
  initCardsPage();
  initGalleryPage();
  initFeedbackPage();

  initRouter();
});

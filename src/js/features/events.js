/**
 * @file events.js
 * Renders the 4 main AI Horizon 2026 events and handles interactive event filtering.
 */

import { EVENTS_DATA } from "../data.js";
import { escapeHTML } from "../ui.js";

export function initEventsPage() {
  const listEl = document.getElementById("events-showcase-list");
  const filterBtns = Array.from(document.querySelectorAll("[data-event-filter]"));
  let activeFilter = "all";

  function renderEvents() {
    if (!listEl) return;
    const filtered =
      activeFilter === "all"
        ? EVENTS_DATA
        : EVENTS_DATA.filter((ev) => ev.id === activeFilter);

    listEl.innerHTML = filtered
      .map(
        (ev) => `
      <article class="event-showcase-card" id="event-card-${escapeHTML(ev.id)}">
        <div class="event-media-box">
          <img
            src="${escapeHTML(ev.image)}"
            alt="${escapeHTML(ev.imageAlt)}"
            referrerpolicy="no-referrer"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="media-fallback" style="display: none;">
            <span>${escapeHTML(ev.title)}</span>
          </div>
        </div>
        <div class="event-content">
          <div>
            <span class="section-index mono-num">${escapeHTML(ev.number)} · ${escapeHTML(ev.subtitle)}</span>
            <h2 class="section-heading">${escapeHTML(ev.title)}</h2>
          </div>
          <ul class="event-highlights" aria-label="Key Event Highlights">
            ${ev.highlights.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
          </ul>
          <blockquote class="event-tribute-quote">
            “${escapeHTML(ev.appreciationMessage)}”
          </blockquote>
        </div>
      </article>
    `
      )
      .join("");
  }

  function setFilter(eventId) {
    activeFilter = eventId;
    filterBtns.forEach((btn) => {
      const isMatch = btn.getAttribute("data-event-filter") === eventId;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderEvents();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-event-filter") || "all";
      setFilter(target);
    });
  });

  window.addEventListener("aihorizon:focus-event", (event) => {
    const targetId = event.detail?.eventId || "all";
    setFilter(targetId);
  });

  renderEvents();
}

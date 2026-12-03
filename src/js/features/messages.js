/**
 * @file messages.js
 * Page 4: Special Appreciation & Thank You Messages across 12 categories.
 * Supports real-time search, category filtering, favourites in localStorage, and copy-to-clipboard.
 */

import { APPRECIATION_CATEGORIES, APPRECIATION_MESSAGES } from "../data.js";
import { Storage } from "../storage.js";
import { copyTextToClipboard, escapeHTML, showToast } from "../ui.js";

export function initMessagesPage() {
  const searchInput = document.getElementById("msg-search");
  const categorySelect = document.getElementById("msg-category");
  const favToggleBtn = document.getElementById("toggle-favourites-btn");
  const favCountEl = document.getElementById("fav-count");
  const statusTextEl = document.getElementById("messages-status-text");
  const resetBtn = document.getElementById("reset-msg-filters");
  const gridEl = document.getElementById("messages-grid");

  let showFavouritesOnly = false;
  let favouriteIds = new Set(Storage.getFavourites());

  if (categorySelect) {
    APPRECIATION_CATEGORIES.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categorySelect.appendChild(option);
    });
  }

  function updateFavCounter() {
    if (favCountEl) favCountEl.textContent = String(favouriteIds.size);
  }

  function getFilteredMessages() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = categorySelect?.value || "all";

    return APPRECIATION_MESSAGES.filter((item) => {
      if (showFavouritesOnly && !favouriteIds.has(item.id)) return false;
      if (category !== "all" && item.category !== category) return false;
      if (!query) return true;
      return (
        item.category.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.eventScope.toLowerCase().includes(query)
      );
    });
  }

  function renderMessages() {
    if (!gridEl) return;
    updateFavCounter();

    const filtered = getFilteredMessages();
    const hasFilters =
      Boolean((searchInput?.value || "").trim()) ||
      (categorySelect?.value || "all") !== "all" ||
      showFavouritesOnly;

    if (resetBtn) resetBtn.hidden = !hasFilters;
    if (statusTextEl) {
      statusTextEl.textContent = `Showing ${filtered.length} of ${APPRECIATION_MESSAGES.length} appreciation tributes`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="glass-card" style="grid-column: 1 / -1;">
          <h3 class="card-title">No matching appreciation messages</h3>
          <p class="card-text">Try clearing your search term, changing category, or turning off the favourites filter.</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map((item) => {
        const isFav = favouriteIds.has(item.id);
        return `
        <article class="glass-card message-card">
          <div class="message-card-head">
            <div>
              <span class="card-kicker mono-num">${escapeHTML(item.category)}</span>
              <h2 class="card-title">${escapeHTML(item.title)}</h2>
              <span class="meta-text">${escapeHTML(item.eventScope)}</span>
            </div>
            <button
              type="button"
              class="icon-btn"
              data-fav-id="${escapeHTML(item.id)}"
              aria-pressed="${isFav}"
              aria-label="${isFav ? "Remove from favourites" : "Add to favourites"}"
              title="${isFav ? "Remove from favourites" : "Add to favourites"}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? "#D4AF37" : "none"}" stroke="${isFav ? "#D4AF37" : "currentColor"}" stroke-width="2" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>
          <p class="message-card-body">“${escapeHTML(item.message)}”</p>
          <div class="message-card-actions">
            <span class="meta-text">ATI Trincomalee · Eastern Province</span>
            <button type="button" class="btn btn-outline-gold btn-sm" data-copy-id="${escapeHTML(item.id)}">
              Copy Message
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  if (searchInput) searchInput.addEventListener("input", renderMessages);
  if (categorySelect) categorySelect.addEventListener("change", renderMessages);

  if (favToggleBtn) {
    favToggleBtn.addEventListener("click", () => {
      showFavouritesOnly = !showFavouritesOnly;
      favToggleBtn.setAttribute("aria-pressed", String(showFavouritesOnly));
      renderMessages();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "all";
      showFavouritesOnly = false;
      if (favToggleBtn) favToggleBtn.setAttribute("aria-pressed", "false");
      renderMessages();
    });
  }

  if (gridEl) {
    gridEl.addEventListener("click", async (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        const id = favBtn.getAttribute("data-fav-id");
        if (favouriteIds.has(id)) {
          favouriteIds.delete(id);
          showToast("Removed message from favourites.");
        } else {
          favouriteIds.add(id);
          showToast("Saved message to favourites.", "success");
        }
        Storage.setFavourites(Array.from(favouriteIds));
        renderMessages();
        return;
      }

      const copyBtn = e.target.closest("[data-copy-id]");
      if (copyBtn) {
        const id = copyBtn.getAttribute("data-copy-id");
        const found = APPRECIATION_MESSAGES.find((m) => m.id === id);
        if (!found) return;
        const formatted = `${found.category} — ${found.title}\n\n${found.message}\n\nWith gratitude, An HND IT Student, ATI Trincomalee, Eastern Province.`;
        const ok = await copyTextToClipboard(formatted);
        showToast(ok ? "Appreciation message copied to clipboard." : "Could not copy message.", ok ? "success" : "error");
      }
    });
  }

  renderMessages();
}

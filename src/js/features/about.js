/**
 * @file about.js
 * Renders the 7 Core Values and manages the editable local Acknowledgements Directory.
 */

import { CORE_VALUES } from "../data.js";
import { Storage } from "../storage.js";
import { escapeHTML, showToast } from "../ui.js";

export function initAboutPage() {
  const valuesGrid = document.getElementById("core-values-grid");
  const ackForm = document.getElementById("acknowledgement-form");
  const ackList = document.getElementById("acknowledgements-list");
  const clearBtn = document.getElementById("clear-acks-btn");

  if (valuesGrid) {
    valuesGrid.innerHTML = CORE_VALUES.map(
      (val) => `
      <article class="value-card">
        <span class="card-kicker mono-num">${escapeHTML(val.index)} / Core Value</span>
        <h3 class="value-title">${escapeHTML(val.title)}</h3>
        <p class="card-text">${escapeHTML(val.description)}</p>
      </article>
    `
    ).join("");
  }

  function renderAcknowledgements() {
    if (!ackList) return;
    const entries = Storage.getAcknowledgements();
    if (!entries.length) {
      ackList.innerHTML = `
        <p class="meta-text">
          No personal entries added yet. Add verified names of lecturers, coordinators, mentors, or teammates above to personalize your local tribute.
        </p>
      `;
      return;
    }

    ackList.innerHTML = entries
      .map(
        (entry) => `
      <article class="ack-item">
        <div class="ack-item-head">
          <span class="card-kicker mono-num">${escapeHTML(entry.role)}</span>
          <button type="button" class="text-link-btn" data-remove-ack="${escapeHTML(entry.id)}" aria-label="Remove entry for ${escapeHTML(entry.name)}">Remove</button>
        </div>
        <strong>${escapeHTML(entry.name)}</strong>
        <p class="meta-text">${escapeHTML(entry.note)}</p>
      </article>
    `
      )
      .join("");
  }

  if (ackForm) {
    ackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const roleInput = document.getElementById("ack-role");
      const nameInput = document.getElementById("ack-name");
      const noteInput = document.getElementById("ack-note");

      const role = roleInput?.value.trim() || "";
      const name = nameInput?.value.trim() || "";
      const note = noteInput?.value.trim() || "";

      if (role.length < 2 || name.length < 2 || note.length < 3) {
        showToast("Please enter a valid role, name, and short gratitude note.", "error");
        return;
      }

      const entries = Storage.getAcknowledgements();
      entries.unshift({
        id: `ack-${Date.now()}`,
        role,
        name,
        note
      });
      Storage.setAcknowledgements(entries);
      ackForm.reset();
      renderAcknowledgements();
      showToast("Added to your local acknowledgements directory.", "success");
    });
  }

  if (ackList) {
    ackList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-ack]");
      if (!btn) return;
      const targetId = btn.getAttribute("data-remove-ack");
      const updated = Storage.getAcknowledgements().filter((item) => item.id !== targetId);
      Storage.setAcknowledgements(updated);
      renderAcknowledgements();
      showToast("Entry removed from local directory.");
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      Storage.setAcknowledgements([]);
      renderAcknowledgements();
      showToast("Cleared custom local acknowledgements.");
    });
  }

  renderAcknowledgements();
}

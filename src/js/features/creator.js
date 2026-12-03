/**
 * @file creator.js
 * Page 5: Interactive Personal Thank You Message Creator with validation, live letter preview,
 * clipboard copy, and localStorage persistence.
 */

import { APPRECIATION_CATEGORIES } from "../data.js";
import { Storage } from "../storage.js";
import { copyTextToClipboard, escapeHTML, showToast } from "../ui.js";

export function initCreatorPage() {
  const form = document.getElementById("creator-form");
  const studentInput = document.getElementById("creator-student-name");
  const recipientInput = document.getElementById("creator-recipient-name");
  const categorySelect = document.getElementById("creator-category");
  const eventSelect = document.getElementById("creator-event");
  const customNoteInput = document.getElementById("creator-custom-note");
  const charCountEl = document.getElementById("creator-char-count");
  const previewEl = document.getElementById("creator-live-preview");

  const copyBtn = document.getElementById("creator-copy-btn");
  const saveBtn = document.getElementById("creator-save-btn");
  const resetBtn = document.getElementById("creator-reset-btn");
  const savedListEl = document.getElementById("saved-messages-list");
  const savedCountEl = document.getElementById("saved-msg-count");

  if (categorySelect) {
    APPRECIATION_CATEGORIES.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categorySelect.appendChild(option);
    });
  }

  function setError(input, errId, message) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = message;
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateFields() {
    let valid = true;
    const studentVal = (studentInput?.value || "").trim();
    const recipientVal = (recipientInput?.value || "").trim();
    const categoryVal = categorySelect?.value || "";

    if (studentVal.length < 2) {
      setError(studentInput, "err-student-name", "Please enter your name (at least 2 characters).");
      valid = false;
    } else {
      setError(studentInput, "err-student-name", "");
    }

    if (recipientVal.length < 2) {
      setError(recipientInput, "err-recipient-name", "Please enter the recipient's name or title.");
      valid = false;
    } else {
      setError(recipientInput, "err-recipient-name", "");
    }

    if (!categoryVal) {
      setError(categorySelect, "err-creator-category", "Please select a recipient category.");
      valid = false;
    } else {
      setError(categorySelect, "err-creator-category", "");
    }

    return valid;
  }

  function buildMessageText() {
    const studentName = (studentInput?.value || "").trim() || "[Student Name]";
    const recipientName = (recipientInput?.value || "").trim() || "[Recipient Name]";
    const category = categorySelect?.value || "Valued Contributor";
    const selectedEvent = eventSelect?.value || "all";
    const customNote = (customNoteInput?.value || "").trim();

    const eventClause =
      selectedEvent === "all"
        ? "the AI Horizon Grand Final, Robotics Expo, AI Literacy Programme, and Appreciation Awarding Ceremony"
        : selectedEvent;

    const lines = [
      `Dear ${recipientName},`,
      "",
      `As an HND IT student from ATI Trincomalee, representing the Eastern Province, I would like to express my heartfelt gratitude for your valuable contribution as part of our ${category} to AI Horizon 2026.`,
      "",
      `Your dedication, guidance, encouragement, and support throughout ${eventClause} have made a meaningful difference.`
    ];

    if (customNote) {
      lines.push("", customNote);
    }

    lines.push(
      "",
      "Thank you for inspiring students, promoting innovation, and creating opportunities to explore the world of Artificial Intelligence and Robotics.",
      "",
      "With sincere appreciation,",
      "",
      studentName,
      "HND in Information Technology",
      "ATI Trincomalee",
      "Eastern Province, Sri Lanka"
    );

    return lines.join("\n");
  }

  function updatePreview() {
    if (previewEl) {
      previewEl.textContent = buildMessageText();
    }
    if (charCountEl && customNoteInput) {
      charCountEl.textContent = `${customNoteInput.value.length} / 600`;
    }
  }

  function renderSavedList() {
    const saved = Storage.getSavedMessages();
    if (savedCountEl) savedCountEl.textContent = String(saved.length);
    if (!savedListEl) return;

    if (!saved.length) {
      savedListEl.innerHTML = `<p class="meta-text">No personal tributes saved locally yet.</p>`;
      return;
    }

    savedListEl.innerHTML = saved
      .map(
        (item) => `
      <article class="saved-item">
        <div class="saved-item-head">
          <div>
            <strong>To: ${escapeHTML(item.recipientName)}</strong>
            <span class="meta-text"> · ${escapeHTML(item.category)}</span>
          </div>
          <div class="history-actions">
            <button type="button" class="text-link-btn" data-copy-saved="${escapeHTML(item.id)}">Copy</button>
            <button type="button" class="text-link-btn" data-delete-saved="${escapeHTML(item.id)}">Delete</button>
          </div>
        </div>
        <p class="meta-text">${escapeHTML(item.eventLabel)} · Saved ${escapeHTML(item.savedAt)}</p>
      </article>
    `
      )
      .join("");
  }

  [studentInput, recipientInput, categorySelect, eventSelect, customNoteInput].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", updatePreview);
    el.addEventListener("change", updatePreview);
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateFields()) {
        showToast("Please complete the required fields to generate your message.", "error");
        return;
      }
      updatePreview();
      showToast("Personal thank-you letter generated.", "success");
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(buildMessageText());
      showToast(ok ? "Personal tribute copied to clipboard." : "Unable to copy message.", ok ? "success" : "error");
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!validateFields()) {
        showToast("Please fill in your name, recipient name, and category before saving.", "error");
        return;
      }
      const saved = Storage.getSavedMessages();
      saved.unshift({
        id: `tribute-${Date.now()}`,
        studentName: studentInput.value.trim(),
        recipientName: recipientInput.value.trim(),
        category: categorySelect.value,
        eventLabel: eventSelect.value === "all" ? "All AI Horizon 2026 Events" : eventSelect.value,
        body: buildMessageText(),
        savedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      });
      Storage.setSavedMessages(saved);
      renderSavedList();
      showToast("Tribute saved locally in your browser.", "success");
    });
  }

  if (resetBtn && form) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      setError(studentInput, "err-student-name", "");
      setError(recipientInput, "err-recipient-name", "");
      setError(categorySelect, "err-creator-category", "");
      updatePreview();
      showToast("Message creator form reset.");
    });
  }

  if (savedListEl) {
    savedListEl.addEventListener("click", async (e) => {
      const copyTarget = e.target.closest("[data-copy-saved]");
      if (copyTarget) {
        const id = copyTarget.getAttribute("data-copy-saved");
        const found = Storage.getSavedMessages().find((item) => item.id === id);
        if (found) {
          const ok = await copyTextToClipboard(found.body);
          showToast(ok ? "Saved tribute copied." : "Copy failed.", ok ? "success" : "error");
        }
        return;
      }

      const deleteTarget = e.target.closest("[data-delete-saved]");
      if (deleteTarget) {
        const id = deleteTarget.getAttribute("data-delete-saved");
        const updated = Storage.getSavedMessages().filter((item) => item.id !== id);
        Storage.setSavedMessages(updated);
        renderSavedList();
        showToast("Saved tribute removed.");
      }
    });
  }

  updatePreview();
  renderSavedList();
}

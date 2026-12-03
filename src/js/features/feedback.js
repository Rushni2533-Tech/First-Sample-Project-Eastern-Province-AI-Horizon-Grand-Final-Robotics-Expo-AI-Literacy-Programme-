/**
 * @file feedback.js
 * Page 8: Contact & Appreciation Feedback form with real-time validation,
 * localStorage submission history, and JSON export.
 */

import { Storage } from "../storage.js";
import { escapeHTML, showToast } from "../ui.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initFeedbackPage() {
  const form = document.getElementById("feedback-form");
  const nameInput = document.getElementById("fb-name");
  const emailInput = document.getElementById("fb-email");
  const eventSelect = document.getElementById("fb-event");
  const subjectInput = document.getElementById("fb-subject");
  const messageInput = document.getElementById("fb-message");

  const historyList = document.getElementById("feedback-history-list");
  const historyCount = document.getElementById("fb-history-count");
  const exportBtn = document.getElementById("export-fb-btn");
  const clearBtn = document.getElementById("clear-fb-btn");

  function setFieldError(inputEl, errId, message) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = message;
    if (inputEl) inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(inputEl) {
    if (!inputEl) return true;
    const val = inputEl.value.trim();

    if (inputEl === nameInput) {
      const ok = val.length >= 2;
      setFieldError(nameInput, "err-fb-name", ok ? "" : "Please enter your name (at least 2 characters).");
      return ok;
    }

    if (inputEl === emailInput) {
      const ok = EMAIL_PATTERN.test(val);
      setFieldError(emailInput, "err-fb-email", ok ? "" : "Please enter a valid email address.");
      return ok;
    }

    if (inputEl === eventSelect) {
      const ok = val.length > 0;
      setFieldError(eventSelect, "err-fb-event", ok ? "" : "Please select a related event or topic.");
      return ok;
    }

    if (inputEl === subjectInput) {
      const ok = val.length >= 3;
      setFieldError(subjectInput, "err-fb-subject", ok ? "" : "Please enter a subject (at least 3 characters).");
      return ok;
    }

    if (inputEl === messageInput) {
      const ok = val.length >= 10;
      setFieldError(messageInput, "err-fb-message", ok ? "" : "Please enter at least 10 characters.");
      return ok;
    }

    return true;
  }

  function renderHistory() {
    const entries = Storage.getFeedbackHistory();
    if (historyCount) historyCount.textContent = String(entries.length);
    if (!historyList) return;

    if (!entries.length) {
      historyList.innerHTML = `
        <p class="meta-text">
          No local feedback entries recorded yet. Submissions are saved only in this browser's <code>localStorage</code>.
        </p>
      `;
      return;
    }

    historyList.innerHTML = entries
      .map(
        (item) => `
      <article class="feedback-item">
        <div class="feedback-item-head">
          <div>
            <strong>${escapeHTML(item.subject)}</strong>
            <div class="meta-text">${escapeHTML(item.name)} · ${escapeHTML(item.email)}</div>
          </div>
          <button type="button" class="text-link-btn" data-remove-fb="${escapeHTML(item.id)}">Delete</button>
        </div>
        <span class="card-kicker mono-num">${escapeHTML(item.event)} · ${escapeHTML(item.submittedAt)}</span>
        <p class="card-text">${escapeHTML(item.message)}</p>
      </article>
    `
      )
      .join("");
  }

  [nameInput, emailInput, eventSelect, subjectInput, messageInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validateField(input);
      }
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = [nameInput, emailInput, eventSelect, subjectInput, messageInput].map(validateField);
      if (results.includes(false)) {
        showToast("Please correct the highlighted fields before saving.", "error");
        return;
      }

      const entries = Storage.getFeedbackHistory();
      entries.unshift({
        id: `fb-${Date.now()}`,
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        event: eventSelect.value,
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
        submittedAt: new Date().toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        })
      });

      Storage.setFeedbackHistory(entries);
      form.reset();
      [nameInput, emailInput, eventSelect, subjectInput, messageInput].forEach((el) => {
        if (el) el.setAttribute("aria-invalid", "false");
      });
      renderHistory();
      showToast("Feedback saved locally in browser storage.", "success");
    });

    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        setFieldError(nameInput, "err-fb-name", "");
        setFieldError(emailInput, "err-fb-email", "");
        setFieldError(eventSelect, "err-fb-event", "");
        setFieldError(subjectInput, "err-fb-subject", "");
        setFieldError(messageInput, "err-fb-message", "");
      }, 0);
    });
  }

  if (historyList) {
    historyList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-fb]");
      if (!btn) return;
      const targetId = btn.getAttribute("data-remove-fb");
      const updated = Storage.getFeedbackHistory().filter((item) => item.id !== targetId);
      Storage.setFeedbackHistory(updated);
      renderHistory();
      showToast("Feedback entry deleted.");
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const entries = Storage.getFeedbackHistory();
      if (!entries.length) {
        showToast("No feedback entries to export yet.", "error");
        return;
      }
      const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "ai_horizon_2026_feedback_history.json";
      link.click();
      URL.revokeObjectURL(url);
      showToast("Exported local feedback history as JSON.", "success");
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      Storage.setFeedbackHistory([]);
      renderHistory();
      showToast("Cleared local feedback history.");
    });
  }

  renderHistory();
}

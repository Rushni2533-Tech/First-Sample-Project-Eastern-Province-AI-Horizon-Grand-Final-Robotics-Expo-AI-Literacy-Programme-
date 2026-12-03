/**
 * @file cards.js
 * Page 6: Interactive Digital Appreciation Cards studio with 6 presets, 4 visual styles,
 * persistent local draft, and high-resolution HTML5 Canvas PNG export.
 */

import { CARD_HEADING_PRESETS, CARD_VISUAL_STYLES } from "../data.js";
import { Storage } from "../storage.js";
import { escapeHTML, showToast } from "../ui.js";

const DEFAULT_CARD = {
  heading: CARD_HEADING_PRESETS[0],
  recipient: "Everyone Behind AI Horizon 2026",
  student: "An HND IT Student · ATI Trincomalee",
  event: "AI Horizon – Grand Final & Associated Events",
  dedication:
    "Thank you for inspiring minds, fostering innovation, and empowering students across ATI Trincomalee and the Eastern Province.",
  style: "style-midnight-gold"
};

export function initCardsPage() {
  const headingSelect = document.getElementById("card-heading-select");
  const customHeadingInput = document.getElementById("card-custom-heading");
  const recipientInput = document.getElementById("card-recipient-input");
  const studentInput = document.getElementById("card-student-input");
  const eventInput = document.getElementById("card-event-input");
  const dedicationInput = document.getElementById("card-dedication-input");
  const styleSelector = document.getElementById("card-style-selector");

  const cardPreviewEl = document.getElementById("digital-card-preview");
  const previewRecipient = document.getElementById("preview-card-recipient");
  const previewHeading = document.getElementById("preview-card-heading");
  const previewDedication = document.getElementById("preview-card-dedication");
  const previewEvent = document.getElementById("preview-card-event");
  const previewStudent = document.getElementById("preview-card-student");

  const downloadBtn = document.getElementById("download-card-btn");
  const resetBtn = document.getElementById("reset-card-btn");

  const savedDraft = Storage.getCardDraft();
  let state = savedDraft ? { ...DEFAULT_CARD, ...savedDraft } : { ...DEFAULT_CARD };

  if (headingSelect) {
    CARD_HEADING_PRESETS.forEach((preset) => {
      const opt = document.createElement("option");
      opt.value = preset;
      opt.textContent = preset;
      headingSelect.appendChild(opt);
    });
  }

  function renderStyleButtons() {
    if (!styleSelector) return;
    styleSelector.innerHTML = CARD_VISUAL_STYLES.map(
      (s) => `
      <button
        type="button"
        class="style-option-btn ${state.style === s.id ? "is-active" : ""}"
        data-card-style="${escapeHTML(s.id)}"
        role="radio"
        aria-checked="${state.style === s.id}"
      >
        ${escapeHTML(s.label)}
      </button>
    `
    ).join("");
  }

  function syncInputs() {
    if (headingSelect) {
      headingSelect.value = CARD_HEADING_PRESETS.includes(state.heading)
        ? state.heading
        : CARD_HEADING_PRESETS[0];
    }
    if (customHeadingInput) customHeadingInput.value = state.heading;
    if (recipientInput) recipientInput.value = state.recipient;
    if (studentInput) studentInput.value = state.student;
    if (eventInput) eventInput.value = state.event;
    if (dedicationInput) dedicationInput.value = state.dedication;
  }

  function renderCardPreview() {
    if (cardPreviewEl) {
      CARD_VISUAL_STYLES.forEach((s) => cardPreviewEl.classList.remove(s.id));
      cardPreviewEl.classList.add(state.style);
    }
    if (previewRecipient) previewRecipient.textContent = state.recipient || DEFAULT_CARD.recipient;
    if (previewHeading) previewHeading.textContent = state.heading || DEFAULT_CARD.heading;
    if (previewDedication) previewDedication.textContent = state.dedication || DEFAULT_CARD.dedication;
    if (previewEvent) previewEvent.textContent = state.event || DEFAULT_CARD.event;
    if (previewStudent) previewStudent.textContent = state.student || DEFAULT_CARD.student;

    Storage.setCardDraft(state);
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let currentY = y;

    for (let i = 0; i < words.length; i += 1) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
    }
    return currentY;
  }

  function downloadCardAsPNG() {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        showToast("Canvas export is not supported in this browser.", "error");
        return;
      }

      // Background gradients per selected style
      const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1000);
      if (state.style === "style-cyan-neural") {
        bgGrad.addColorStop(0, "#041C32");
        bgGrad.addColorStop(1, "#020817");
      } else if (state.style === "style-obsidian-prism") {
        bgGrad.addColorStop(0, "#0D1321");
        bgGrad.addColorStop(1, "#03050A");
      } else if (state.style === "style-eastern-horizon") {
        bgGrad.addColorStop(0, "#0B2242");
        bgGrad.addColorStop(1, "#040D1D");
      } else {
        bgGrad.addColorStop(0, "#071426");
        bgGrad.addColorStop(1, "#020817");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1600, 1000);

      // Ambient radial accent glow
      const glow = ctx.createRadialGradient(1320, 180, 30, 1320, 180, 620);
      glow.addColorStop(0, state.style === "style-cyan-neural" ? "rgba(0, 217, 255, 0.22)" : "rgba(22, 119, 255, 0.26)");
      glow.addColorStop(1, "rgba(2, 8, 23, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1600, 1000);

      // Subtle circuit grid lines
      ctx.strokeStyle = "rgba(0, 217, 255, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 48; gx < 1552; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 48);
        ctx.lineTo(gx, 952);
        ctx.stroke();
      }
      for (let gy = 48; gy < 952; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(48, gy);
        ctx.lineTo(1552, gy);
        ctx.stroke();
      }

      // Outer & inner metallic gold border
      ctx.strokeStyle = state.style === "style-cyan-neural" ? "#00D9FF" : "#D4AF37";
      ctx.lineWidth = 4;
      ctx.strokeRect(36, 36, 1528, 928);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(56, 56, 1488, 888);

      // Top bar metadata
      ctx.fillStyle = "#00D9FF";
      ctx.font = "500 22px 'JetBrains Mono', monospace";
      ctx.fillText("AI HORIZON 2026  ·  EASTERN PROVINCE, SRI LANKA", 104, 126);

      ctx.textAlign = "right";
      ctx.fillText("DECEMBER 2026", 1496, 126);
      ctx.textAlign = "left";

      // Center tribute block
      ctx.fillStyle = "#B8BCC5";
      ctx.font = "500 28px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Presented with Gratitude To", 104, 270);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 54px 'Outfit', sans-serif";
      const recY = wrapCanvasText(ctx, state.recipient || DEFAULT_CARD.recipient, 104, 345, 1380, 64);

      const goldGrad = ctx.createLinearGradient(104, recY + 50, 1100, recY + 120);
      goldGrad.addColorStop(0, "#F5D77A");
      goldGrad.addColorStop(0.55, "#D4AF37");
      goldGrad.addColorStop(1, "#F5D77A");
      ctx.fillStyle = goldGrad;
      ctx.font = "700 62px 'Outfit', sans-serif";
      const headY = wrapCanvasText(ctx, state.heading || DEFAULT_CARD.heading, 104, recY + 95, 1380, 74);

      ctx.fillStyle = "#D6DAE2";
      ctx.font = "400 30px 'Plus Jakarta Sans', sans-serif";
      wrapCanvasText(ctx, state.dedication || DEFAULT_CARD.dedication, 104, headY + 75, 1320, 46);

      // Footer divider
      ctx.strokeStyle = "rgba(184, 188, 197, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(104, 800);
      ctx.lineTo(1496, 800);
      ctx.stroke();

      ctx.fillStyle = "#8B95A7";
      ctx.font = "500 20px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Honoring Contribution To", 104, 848);
      ctx.textAlign = "right";
      ctx.fillText("With Sincere Appreciation", 1496, 848);

      ctx.textAlign = "left";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(state.event || DEFAULT_CARD.event, 104, 890);

      ctx.textAlign = "right";
      ctx.fillText(state.student || DEFAULT_CARD.student, 1496, 890);
      ctx.textAlign = "left";

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      const safeName = (state.recipient || "ai_horizon_2026")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "");
      link.download = `tribute_${safeName || "card"}.png`;
      link.href = dataUrl;
      link.click();
      showToast("Digital appreciation card downloaded as PNG.", "success");
    } catch (err) {
      console.error("Card download error:", err);
      showToast("Could not generate card PNG in this browser.", "error");
    }
  }

  if (headingSelect) {
    headingSelect.addEventListener("change", () => {
      state.heading = headingSelect.value;
      if (customHeadingInput) customHeadingInput.value = state.heading;
      renderCardPreview();
    });
  }

  if (customHeadingInput) {
    customHeadingInput.addEventListener("input", () => {
      state.heading = customHeadingInput.value;
      renderCardPreview();
    });
  }

  if (recipientInput) {
    recipientInput.addEventListener("input", () => {
      state.recipient = recipientInput.value;
      renderCardPreview();
    });
  }

  if (studentInput) {
    studentInput.addEventListener("input", () => {
      state.student = studentInput.value;
      renderCardPreview();
    });
  }

  if (eventInput) {
    eventInput.addEventListener("input", () => {
      state.event = eventInput.value;
      renderCardPreview();
    });
  }

  if (dedicationInput) {
    dedicationInput.addEventListener("input", () => {
      state.dedication = dedicationInput.value;
      renderCardPreview();
    });
  }

  if (styleSelector) {
    styleSelector.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-card-style]");
      if (!btn) return;
      state.style = btn.getAttribute("data-card-style") || DEFAULT_CARD.style;
      renderStyleButtons();
      renderCardPreview();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadCardAsPNG);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state = { ...DEFAULT_CARD };
      syncInputs();
      renderStyleButtons();
      renderCardPreview();
      showToast("Digital appreciation card reset to default.");
    });
  }

  syncInputs();
  renderStyleButtons();
  renderCardPreview();
}

/**
 * @file gallery.js
 * Page 7: Authentic Event Memories & Gallery.
 * Strictly avoids fabricating event photos; supports authentic photo & video uploads
 * stored in browser IndexedDB, category filtering, video showcase, and accessible lightbox.
 */

import { DEFAULT_GALLERY_SLOTS, GALLERY_CATEGORIES } from "../data.js";
import { MediaDB } from "../storage.js";
import { escapeHTML, showToast } from "../ui.js";

export function initGalleryPage() {
  const toggleUploadBtn = document.getElementById("toggle-upload-panel");
  const cancelUploadBtn = document.getElementById("cancel-upload-btn");
  const uploadForm = document.getElementById("gallery-upload-form");
  const fileInput = document.getElementById("gallery-file-input");
  const categoryInput = document.getElementById("gallery-category-input");
  const titleInput = document.getElementById("gallery-title-input");
  const creditInput = document.getElementById("gallery-credit-input");
  const captionInput = document.getElementById("gallery-caption-input");

  const tabsContainer = document.getElementById("gallery-category-tabs");
  const galleryGrid = document.getElementById("gallery-grid");
  const videoGrid = document.getElementById("video-showcase-grid");

  // Lightbox elements
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxMedia = document.getElementById("lightbox-media-container");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activeCategory = "all";
  let uploadedItems = [];
  let activeObjectUrls = [];
  let currentLightboxPhotos = [];
  let lightboxList = [];
  let lightboxIndex = 0;

  if (categoryInput) {
    GALLERY_CATEGORIES.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categoryInput.appendChild(option);
    });
  }

  function revokeObjectUrls() {
    activeObjectUrls.forEach((url) => URL.revokeObjectURL(url));
    activeObjectUrls = [];
  }

  function getMediaUrl(item) {
    if (item.blob instanceof Blob) {
      const url = URL.createObjectURL(item.blob);
      activeObjectUrls.push(url);
      return url;
    }
    return item.dataUrl || "";
  }

  function renderTabs() {
    if (!tabsContainer) return;
    const allTabs = ["all", ...GALLERY_CATEGORIES];
    tabsContainer.innerHTML = allTabs
      .map((cat) => {
        const label = cat === "all" ? "All Categories" : cat;
        const isActive = activeCategory === cat;
        return `
        <button
          type="button"
          class="seg-btn ${isActive ? "is-active" : ""}"
          data-gallery-cat="${escapeHTML(cat)}"
          role="tab"
          aria-selected="${isActive}"
        >
          ${escapeHTML(label)}
        </button>
      `;
      })
      .join("");
  }

  function openUploadForCategory(category) {
    if (!uploadForm || !toggleUploadBtn) return;
    uploadForm.hidden = false;
    toggleUploadBtn.setAttribute("aria-expanded", "true");
    if (category && category !== "all" && categoryInput) {
      categoryInput.value = category;
    }
    uploadForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function openLightbox(items, startIndex) {
    if (!lightbox || !items.length) return;
    lightboxList = items;
    lightboxIndex = startIndex;
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxMedia) lightboxMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderLightboxSlide() {
    const item = lightboxList[lightboxIndex];
    if (!item || !lightboxMedia) return;

    if (lightboxCategory) lightboxCategory.textContent = `${item.category} · ${item.credit || "Student Archive"}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption || "Authentic event memory from AI Horizon 2026.";

    if (item.mediaType === "video") {
      lightboxMedia.innerHTML = `<video src="${escapeHTML(item.resolvedUrl)}" controls autoplay playsinline></video>`;
    } else {
      lightboxMedia.innerHTML = `<img src="${escapeHTML(item.resolvedUrl)}" alt="${escapeHTML(item.title)}" referrerpolicy="no-referrer" />`;
    }

    if (lightboxPrev) lightboxPrev.disabled = lightboxList.length <= 1;
    if (lightboxNext) lightboxNext.disabled = lightboxList.length <= 1;
  }

  async function refreshGallery() {
    revokeObjectUrls();
    uploadedItems = await MediaDB.getAll();

    const preparedMedia = uploadedItems.map((item) => ({
      ...item,
      resolvedUrl: getMediaUrl(item)
    }));

    const photoItems = preparedMedia.filter((item) => item.mediaType !== "video");
    const videoItems = preparedMedia.filter((item) => item.mediaType === "video");

    const filteredPhotos =
      activeCategory === "all"
        ? photoItems
        : photoItems.filter((item) => item.category === activeCategory);

    // Show editable placeholder slots for categories that do not yet have uploaded photos
    const populatedCategories = new Set(photoItems.map((item) => item.category));
    const visibleSlots = DEFAULT_GALLERY_SLOTS.filter((slot) => {
      if (activeCategory !== "all" && slot.category !== activeCategory) return false;
      return !populatedCategories.has(slot.category);
    });

    if (galleryGrid) {
      const photoCardsHTML = filteredPhotos
        .map(
          (item, idx) => `
        <article class="glass-card gallery-card">
          <button
            type="button"
            class="gallery-thumb-btn"
            data-lightbox-index="${idx}"
            aria-label="Open ${escapeHTML(item.title)} in lightbox"
          >
            <img src="${escapeHTML(item.resolvedUrl)}" alt="${escapeHTML(item.title)}" referrerpolicy="no-referrer" />
          </button>
          <div class="gallery-card-body">
            <span class="card-kicker mono-num">${escapeHTML(item.category)}</span>
            <h3 class="card-title">${escapeHTML(item.title)}</h3>
            <p class="card-text">${escapeHTML(item.caption || "Authentic event photograph.")}</p>
            <div class="gallery-card-foot">
              <span class="meta-text">${escapeHTML(item.credit || "Authorized Media")}</span>
              <button type="button" class="text-link-btn" data-delete-media="${escapeHTML(item.id)}">Remove</button>
            </div>
          </div>
        </article>
      `
        )
        .join("");

      const slotCardsHTML = visibleSlots
        .map(
          (slot) => `
        <article class="glass-card gallery-card">
          <button
            type="button"
            class="gallery-thumb-btn"
            data-slot-upload="${escapeHTML(slot.category)}"
            aria-label="Upload authentic photo for ${escapeHTML(slot.category)}"
          >
            <div class="gallery-slot-placeholder">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="M21 15l-5-5L5 19" />
              </svg>
              <strong>${escapeHTML(slot.category)}</strong>
              <span class="meta-text">Click to add authentic photo</span>
            </div>
          </button>
          <div class="gallery-card-body">
            <span class="card-kicker mono-num">${escapeHTML(slot.category)}</span>
            <h3 class="card-title">${escapeHTML(slot.title)}</h3>
            <p class="card-text">${escapeHTML(slot.caption)}</p>
            <div class="gallery-card-foot">
              <span class="meta-text">${escapeHTML(slot.credit)}</span>
              <button type="button" class="text-link-btn" data-slot-upload="${escapeHTML(slot.category)}">Upload Media</button>
            </div>
          </div>
        </article>
      `
        )
        .join("");

      galleryGrid.innerHTML = photoCardsHTML + slotCardsHTML;
      galleryGrid.dataset.currentCount = String(filteredPhotos.length);
      currentLightboxPhotos = filteredPhotos;
    }

    if (videoGrid) {
      const filteredVideos =
        activeCategory === "all"
          ? videoItems
          : videoItems.filter((v) => v.category === activeCategory);

      if (!filteredVideos.length) {
        videoGrid.innerHTML = `
          <article class="glass-card">
            <h3 class="card-title">No Authorized Event Videos Added Yet</h3>
            <p class="card-text">
              When event organizers or student media teams supply authorized MP4 or WebM clips from AI Horizon 2026, upload them using the Add Media Item button above to showcase them here.
            </p>
          </article>
        `;
      } else {
        videoGrid.innerHTML = filteredVideos
          .map(
            (vid) => `
          <article class="glass-card video-card">
            <video src="${escapeHTML(vid.resolvedUrl)}" controls playsinline preload="metadata"></video>
            <div class="gallery-card-body" style="padding: 14px 0 0;">
              <span class="card-kicker mono-num">${escapeHTML(vid.category)}</span>
              <h3 class="card-title">${escapeHTML(vid.title)}</h3>
              <p class="card-text">${escapeHTML(vid.caption || "Authorized event video clip.")}</p>
              <div class="gallery-card-foot">
                <span class="meta-text">${escapeHTML(vid.credit || "Authorized Media")}</span>
                <button type="button" class="text-link-btn" data-delete-media="${escapeHTML(vid.id)}">Remove</button>
              </div>
            </div>
          </article>
        `
          )
          .join("");
      }
    }
  }

  if (toggleUploadBtn && uploadForm) {
    toggleUploadBtn.addEventListener("click", () => {
      const willOpen = uploadForm.hidden;
      uploadForm.hidden = !willOpen;
      toggleUploadBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  if (cancelUploadBtn && uploadForm && toggleUploadBtn) {
    cancelUploadBtn.addEventListener("click", () => {
      uploadForm.hidden = true;
      toggleUploadBtn.setAttribute("aria-expanded", "false");
      uploadForm.reset();
    });
  }

  if (uploadForm) {
    uploadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const file = fileInput?.files?.[0];
      const title = (titleInput?.value || "").trim();
      const category = categoryInput?.value || GALLERY_CATEGORIES[0];
      const credit = (creditInput?.value || "").trim() || "Student / Organizer Media";
      const caption = (captionInput?.value || "").trim();

      const errFileEl = document.getElementById("err-gallery-file");
      const errTitleEl = document.getElementById("err-gallery-title");
      if (errFileEl) errFileEl.textContent = "";
      if (errTitleEl) errTitleEl.textContent = "";

      if (!file) {
        if (errFileEl) errFileEl.textContent = "Please choose an authentic image or video file.";
        showToast("Please select a photo or video file.", "error");
        return;
      }

      if (title.length < 2) {
        if (errTitleEl) errTitleEl.textContent = "Please enter a short memory title.";
        showToast("Please enter a title for this memory.", "error");
        return;
      }

      const isVideo = file.type.startsWith("video/");
      const item = {
        id: `media-${Date.now()}`,
        mediaType: isVideo ? "video" : "image",
        category,
        title,
        credit,
        caption,
        blob: file,
        createdAt: Date.now()
      };

      try {
        await MediaDB.add(item);
        uploadForm.reset();
        uploadForm.hidden = true;
        if (toggleUploadBtn) toggleUploadBtn.setAttribute("aria-expanded", "false");
        await refreshGallery();
        showToast("Authentic event media saved to gallery.", "success");
      } catch (err) {
        console.error("Media upload error:", err);
        showToast("Could not save media to browser IndexedDB.", "error");
      }
    });
  }

  if (tabsContainer) {
    tabsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-cat]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-gallery-cat") || "all";
      renderTabs();
      refreshGallery();
    });
  }

  if (galleryGrid) {
    galleryGrid.addEventListener("click", async (e) => {
      const slotBtn = e.target.closest("[data-slot-upload]");
      if (slotBtn) {
        openUploadForCategory(slotBtn.getAttribute("data-slot-upload"));
        return;
      }

      const lbBtn = e.target.closest("[data-lightbox-index]");
      if (lbBtn) {
        const idx = Number(lbBtn.getAttribute("data-lightbox-index")) || 0;
        openLightbox(currentLightboxPhotos, idx);
        return;
      }

      const delBtn = e.target.closest("[data-delete-media]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-delete-media");
        await MediaDB.remove(id);
        await refreshGallery();
        showToast("Media item removed from gallery.");
      }
    });
  }

  if (videoGrid) {
    videoGrid.addEventListener("click", async (e) => {
      const delBtn = e.target.closest("[data-delete-media]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-delete-media");
        await MediaDB.remove(id);
        await refreshGallery();
        showToast("Video clip removed from showcase.");
      }
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      if (!lightboxList.length) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
      renderLightboxSlide();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      if (!lightboxList.length) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
      renderLightboxSlide();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxList.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
      renderLightboxSlide();
    }
    if (e.key === "ArrowRight" && lightboxList.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
      renderLightboxSlide();
    }
  });

  renderTabs();
  refreshGallery();
}

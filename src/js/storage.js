/**
 * @file storage.js
 * Handles localStorage persistence for preferences, favourites, feedback, and drafts,
 * plus IndexedDB storage for authentic student-uploaded photos and video clips.
 */

const KEYS = {
  THEME: "aiHorizon2026_theme",
  FAVOURITES: "aiHorizon2026_favourites",
  SAVED_MESSAGES: "aiHorizon2026_savedMessages",
  ACKNOWLEDGEMENTS: "aiHorizon2026_acknowledgements",
  FEEDBACK: "aiHorizon2026_feedbackHistory",
  CARD_DRAFT: "aiHorizon2026_cardDraft"
};

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Failed reading localStorage key "${key}":`, err);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Failed writing localStorage key "${key}":`, err);
    return false;
  }
}

export const Storage = {
  getTheme() {
    try {
      return window.localStorage.getItem(KEYS.THEME) || "midnight";
    } catch {
      return "midnight";
    }
  },
  setTheme(theme) {
    try {
      window.localStorage.setItem(KEYS.THEME, theme);
    } catch {
      // Ignore storage quota / private mode issues
    }
  },

  getFavourites() {
    return readJSON(KEYS.FAVOURITES, []);
  },
  setFavourites(ids) {
    return writeJSON(KEYS.FAVOURITES, ids);
  },

  getSavedMessages() {
    return readJSON(KEYS.SAVED_MESSAGES, []);
  },
  setSavedMessages(items) {
    return writeJSON(KEYS.SAVED_MESSAGES, items);
  },

  getAcknowledgements() {
    return readJSON(KEYS.ACKNOWLEDGEMENTS, []);
  },
  setAcknowledgements(items) {
    return writeJSON(KEYS.ACKNOWLEDGEMENTS, items);
  },

  getFeedbackHistory() {
    return readJSON(KEYS.FEEDBACK, []);
  },
  setFeedbackHistory(items) {
    return writeJSON(KEYS.FEEDBACK, items);
  },

  getCardDraft() {
    return readJSON(KEYS.CARD_DRAFT, null);
  },
  setCardDraft(draft) {
    return writeJSON(KEYS.CARD_DRAFT, draft);
  }
};

/* IndexedDB Helper for Authentic Gallery Photos & Videos */
const DB_NAME = "aiHorizon2026_mediaDB";
const STORE_NAME = "mediaItems";
const DB_VERSION = 1;

function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is not supported in this browser."));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export const MediaDB = {
  async getAll() {
    try {
      const db = await openMediaDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = Array.isArray(req.result) ? req.result : [];
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    } catch (err) {
      console.warn("MediaDB getAll fallback:", err);
      return [];
    }
  },

  async add(item) {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(item);
      req.onsuccess = () => resolve(item);
      req.onerror = () => reject(req.error);
    });
  },

  async remove(id) {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
};

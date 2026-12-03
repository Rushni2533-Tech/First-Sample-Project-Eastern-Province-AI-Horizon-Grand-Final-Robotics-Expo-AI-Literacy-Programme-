/**
 * @file router.js
 * Manages multi-page hash navigation, continuous scroll mode toggle, mobile drawer,
 * and sequential Previous/Next page navigation.
 */

import { PAGES } from "./data.js";

export function initRouter({ onRouteChange } = {}) {
  let currentRoute = "home";
  let allPagesMode = false;

  const sections = Array.from(document.querySelectorAll(".page-section"));
  const routeLinks = Array.from(document.querySelectorAll("[data-route]"));
  const viewModeBtn = document.getElementById("view-mode-toggle");
  const prevBtn = document.getElementById("prev-page-btn");
  const nextBtn = document.getElementById("next-page-btn");
  const pagerLabel = document.getElementById("page-pager-label");

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileDrawerClose = document.getElementById("mobile-drawer-close");
  const mobileDrawerBackdrop = document.getElementById("mobile-drawer-backdrop");

  function openMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.hidden = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function updateUI(routeId) {
    const validIndex = PAGES.findIndex((p) => p.id === routeId);
    const index = validIndex >= 0 ? validIndex : 0;
    currentRoute = PAGES[index].id;

    sections.forEach((section) => {
      const isMatch = section.getAttribute("data-page") === currentRoute;
      if (allPagesMode) {
        section.hidden = false;
        section.classList.add("is-active");
      } else {
        section.hidden = !isMatch;
        section.classList.toggle("is-active", isMatch);
      }
    });

    routeLinks.forEach((link) => {
      const isTarget = link.getAttribute("data-route") === currentRoute;
      link.classList.toggle("is-active", isTarget);
      if (link.classList.contains("nav-link") || link.classList.contains("page-tab")) {
        if (isTarget) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    if (pagerLabel) {
      pagerLabel.textContent = `Page 0${index + 1} of 0${PAGES.length}`;
    }
    if (prevBtn) {
      prevBtn.disabled = index === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = index === PAGES.length - 1;
    }

    if (typeof onRouteChange === "function") {
      onRouteChange(currentRoute);
    }
  }

  function navigateTo(routeId, scrollTargetTop = true) {
    const exists = PAGES.some((p) => p.id === routeId);
    const nextRoute = exists ? routeId : "home";

    if (window.location.hash !== `#${nextRoute}`) {
      history.pushState(null, "", `#${nextRoute}`);
    }

    updateUI(nextRoute);
    closeMobileDrawer();

    if (allPagesMode) {
      const targetEl = document.getElementById(`page-${nextRoute}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (scrollTargetTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  routeLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetRoute = link.getAttribute("data-route");
      const eventFocus = link.getAttribute("data-event-focus");
      navigateTo(targetRoute);
      if (eventFocus) {
        window.dispatchEvent(new CustomEvent("aihorizon:focus-event", { detail: { eventId: eventFocus } }));
      }
    });
  });

  if (viewModeBtn) {
    viewModeBtn.addEventListener("click", () => {
      allPagesMode = !allPagesMode;
      document.body.classList.toggle("all-pages-mode", allPagesMode);
      viewModeBtn.textContent = allPagesMode ? "Single Page Focus" : "View All Pages";
      updateUI(currentRoute);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const idx = PAGES.findIndex((p) => p.id === currentRoute);
      if (idx > 0) navigateTo(PAGES[idx - 1].id);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const idx = PAGES.findIndex((p) => p.id === currentRoute);
      if (idx < PAGES.length - 1) navigateTo(PAGES[idx + 1].id);
    });
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileDrawer);
  if (mobileDrawerClose) mobileDrawerClose.addEventListener("click", closeMobileDrawer);
  if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener("click", closeMobileDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer && !mobileDrawer.hidden) {
      closeMobileDrawer();
    }
  });

  window.addEventListener("hashchange", () => {
    const hashRoute = window.location.hash.replace("#", "").trim() || "home";
    updateUI(hashRoute);
  });

  const initialHash = window.location.hash.replace("#", "").trim() || "home";
  updateUI(initialHash);

  return { navigateTo };
}

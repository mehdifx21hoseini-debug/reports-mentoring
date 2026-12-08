"use strict";

const guideVideo = document.querySelector("#post-3666 video");
let requestedTime = null;

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-guide-jump]");
  if (!button || !guideVideo) return;
  requestedTime = Number(button.dataset.guideJump);
  if (guideVideo.readyState >= HTMLMediaElement.HAVE_METADATA) {
    guideVideo.currentTime = requestedTime;
    requestedTime = null;
  }
  guideVideo.scrollIntoView({ block: "center" });
  guideVideo.play().catch(() => {
    guideVideo.focus({ preventScroll: true });
  });
});

guideVideo?.addEventListener("loadedmetadata", () => {
  if (requestedTime === null) return;
  guideVideo.currentTime = requestedTime;
  requestedTime = null;
});

const lessonNav = document.querySelector(".lesson-nav");
const lesson = document.querySelector(".academy-guide");
const themeHeader = document.querySelector(".whb-header");

if (lessonNav && lesson) {
  const links = [...lessonNav.querySelectorAll("a[href^='#']")];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  const rail = lessonNav.querySelector(".lesson-nav-links");
  let scheduled = false;
  let lastActive = -1;

  function updateSectionNav() {
    scheduled = false;
    const visibleHeader = themeHeader?.querySelector(".whb-sticky-row");
    const headerBox = visibleHeader?.getBoundingClientRect();
    const headerPosition = visibleHeader && getComputedStyle(visibleHeader.closest(".whb-main-header")).position;
    const offset = headerPosition === "fixed" && headerBox?.top <= 1
      ? Math.max(0, Math.round(headerBox.bottom))
      : 0;
    lesson.style.setProperty("--lesson-guide-top", offset + "px");
    const threshold = offset + lessonNav.offsetHeight + 64;
    const active = targets.findLastIndex(section => section?.getBoundingClientRect().top <= threshold);
    if (active === lastActive) return;
    lastActive = active;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (active >= 0 && rail) {
      const current = links[active].getBoundingClientRect();
      const bounds = rail.getBoundingClientRect();
      if (current.left < bounds.left) rail.scrollBy({ left: current.left - bounds.left });
      else if (current.right > bounds.right) rail.scrollBy({ left: current.right - bounds.right });
    }
  }

  function scheduleSectionNav() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateSectionNav);
  }

  window.addEventListener("scroll", scheduleSectionNav, { passive: true });
  window.addEventListener("resize", scheduleSectionNav);
  window.addEventListener("hashchange", scheduleSectionNav);
  if ("ResizeObserver" in window) {
    const sectionResize = new ResizeObserver(scheduleSectionNav);
    sectionResize.observe(lesson);
  }
  scheduleSectionNav();
}

const gallery = document.querySelector(".guide-gallery");
if (gallery?.showModal) {
  const galleryImage = gallery.querySelector(".gallery-image");
  const galleryCaption = gallery.querySelector("#gallery-caption");
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-guide-frame]");
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const thumbnail = link.closest(".frame")?.querySelector("img");
    if (!thumbnail) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    galleryImage.src = link.href;
    galleryImage.alt = thumbnail.alt;
    galleryCaption.textContent = thumbnail.alt;
    gallery.showModal();
  }, true);
  gallery.addEventListener("click", event => {
    if (event.target === gallery) gallery.close();
  });
}

const videoChapters = [...document.querySelectorAll(".chapter[data-guide-jump]")];
if (guideVideo && videoChapters.length) {
  const starts = [...new Set(videoChapters.map(button => Number(button.dataset.guideJump)))].sort((a, b) => a - b);
  let currentStart = null;
  const showCurrentChapter = () => {
    const activeStart = starts.findLast(start => start <= guideVideo.currentTime);
    if (activeStart === currentStart) return;
    currentStart = activeStart;
    for (const chapter of videoChapters) {
      if (Number(chapter.dataset.guideJump) === activeStart) chapter.setAttribute("aria-current", "true");
      else chapter.removeAttribute("aria-current");
    }
  };
  guideVideo.addEventListener("timeupdate", showCurrentChapter);
  guideVideo.addEventListener("seeked", showCurrentChapter);
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("motion-enter");
      entrance.unobserve(entry.target);
    }
  }, { threshold: 0.3 });
  document.querySelectorAll("[data-guide-motion]").forEach(element => entrance.observe(element));
}

const transferStages = [...document.querySelectorAll("[data-transfer-stage]")];
if (transferStages.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  function playTransfer(stage) {
    if (!stage) return;
    stage.classList.remove("is-transferring");
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add("is-transferring")));
  }

  if ("IntersectionObserver" in window) {
    const stageVisibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        playTransfer(entry.target);
        stageVisibility.unobserve(entry.target);
      }
    }, { threshold: 0.4 });
    transferStages.forEach(stage => stageVisibility.observe(stage));
  }

  document.querySelectorAll("[data-transfer-replay]").forEach(button => {
    button.addEventListener("click", () => playTransfer(button.closest(".transfer-demo")?.querySelector("[data-transfer-stage]")));
  });
}

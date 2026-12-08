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

"use strict";

const academy = "https://sobhansamadi.com/";
const article = new URL("broker-deposit-withdrawal/", academy);

// Keep the preview read-only. Actions requiring a WordPress session open on the academy.
document.addEventListener("submit", (event) => {
  if (event.target.id !== "commentform") return;
  event.preventDefault();
  const replyTo = event.target.querySelector("#comment_parent")?.value;
  const destination = new URL(article);
  if (replyTo && replyTo !== "0") destination.searchParams.set("replytocom", replyTo);
  destination.hash = "respond";
  location.assign(destination);
});
document.addEventListener("click", (event) => {
  const account = event.target.closest(".wd-header-my-account a, .menu-item a[href$='/dashboard/']");
  if (!account) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign(new URL("dashboard/", academy));
}, true);

const mobileMenu = document.querySelector(".mobile-nav");
const menuButton = document.querySelector(".wd-header-mobile-nav a");
const backdrop = document.querySelector(".wd-close-side");

if (mobileMenu && menuButton && backdrop) {
  function setMenuOpen(open) {
    mobileMenu.classList.toggle("wd-opened", open);
    backdrop.classList.toggle("wd-close-side-opened", open);
    menuButton.setAttribute("aria-expanded", String(open));
  }

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".wd-header-mobile-nav a")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setMenuOpen(!mobileMenu.classList.contains("wd-opened"));
  }, true);
  backdrop.addEventListener("click", () => {
    if (mobileMenu.classList.contains("wd-opened")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("wd-opened")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  mobileMenu.querySelectorAll(".wd-nav-opener").forEach((opener) => {
    opener.addEventListener("click", (event) => {
      event.stopPropagation();
      opener.classList.toggle("wd-active");
      const submenu = opener.parentElement.querySelector(":scope > ul");
      if (submenu) submenu.hidden = !opener.classList.contains("wd-active");
      if (submenu) submenu.style.display = submenu.hidden ? "none" : "block";
    });
  });
}

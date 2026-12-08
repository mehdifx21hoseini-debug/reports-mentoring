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

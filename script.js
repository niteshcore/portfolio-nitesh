const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const mobile = window.matchMedia("(max-width: 800px)");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => {
  setMenu(menu.getAttribute("aria-expanded") === "false");
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    setMenu(false);
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-inner")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

mobile.addEventListener("change", () => {
  if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
  setMenu(false);
});
document.documentElement.classList.add("js");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
let lightboxTrigger;

if (typeof lightbox.showModal === "function") {
  document.querySelectorAll("[data-lightbox]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      lightboxTrigger = link;
      lightboxImage.alt = link.querySelector("img").alt;
      lightboxImage.src = link.href;
      link.focus({ preventScroll: true });
      lightbox.showModal();
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("close", () => {
    if (lightbox.open) return;

    lightboxImage.removeAttribute("src");
    if (document.activeElement === document.body) lightboxTrigger?.focus();
    lightboxTrigger = null;
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

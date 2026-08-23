const menuButton = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");

function closeMenu() {
  if (!menuButton || !siteMenu) return;
  menuButton.setAttribute("aria-expanded", "false");
  siteMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuButton?.addEventListener("click", () => {
  const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(willOpen));
  siteMenu?.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
});

siteMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const progressBar = document.querySelector(".scroll-progress span");
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = distance > 0 ? (window.scrollY / distance) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const copyButton = document.querySelector("[data-copy-email]");
copyButton?.addEventListener("click", async () => {
  const email = copyButton.getAttribute("data-copy-email");
  if (!email) return;
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "COPIED";
    window.setTimeout(() => { copyButton.textContent = "COPY EMAIL"; }, 1600);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

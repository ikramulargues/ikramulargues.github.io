const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Accessible mobile navigation drawer */
function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  if (!toggle || !nav) return;

  const mobileQuery = window.matchMedia("(max-width: 640px)");

  const syncForViewport = () => {
    if (mobileQuery.matches) {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      nav.hidden = !expanded;
    } else {
      nav.hidden = false;
      toggle.setAttribute("aria-expanded", "false");
    }
  };

  const closeNav = (returnFocus = false) => {
    if (!mobileQuery.matches) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.hidden = true;
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const next = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(next));
    nav.hidden = !next;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeNav(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      mobileQuery.matches &&
      toggle.getAttribute("aria-expanded") === "true" &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeNav(false);
    }
  });

  mobileQuery.addEventListener("change", syncForViewport);
  syncForViewport();
}

/* Copy-to-clipboard buttons for fenced code blocks */
function initCodeCopyButtons() {
  const blocks = document.querySelectorAll(".prose .highlight, .prose > pre");
  if (!blocks.length) return;

  let announcer = document.getElementById("copy-announcer");
  if (!announcer) {
    announcer = document.createElement("div");
    announcer.id = "copy-announcer";
    announcer.className = "visually-hidden";
    announcer.setAttribute("aria-live", "polite");
    document.body.appendChild(announcer);
  }

  blocks.forEach((block) => {
    const code = block.querySelector("code");
    if (!code) return;

    const wrapper = document.createElement("div");
    wrapper.className = "code-block-wrap";
    block.parentNode.insertBefore(wrapper, block);
    wrapper.appendChild(block);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy-btn";
    button.setAttribute("aria-label", "Copy code");
    button.textContent = "Copy";

    let timer;
    button.addEventListener("click", async () => {
      const text = code.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
        button.setAttribute("data-copied", "true");
        announcer.textContent = "Code copied to clipboard.";
      } catch {
        button.textContent = "Failed";
        announcer.textContent = "Could not copy code automatically.";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copy";
        button.removeAttribute("data-copied");
        announcer.textContent = "";
      }, 1800);
    });

    wrapper.appendChild(button);
  });
}

/* Scroll-to-top button */
function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");
  if (!button) return;

  const updateVisibility = () => {
    button.classList.toggle("is-visible", window.scrollY > 360);
  };

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
}

initMobileNav();
initCodeCopyButtons();
initBackToTop();

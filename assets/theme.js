(() => {
  const key = "ethan-portfolio-theme";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Some browsers restrict local storage when a page is opened as a file.
  }
  if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    const preference = matchMedia("(prefers-color-scheme: dark)");
    const isDark = () => document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === "dark"
      : preference.matches;
    const update = () => {
      toggle.classList.add("theme-toggle");
      toggle.setAttribute("aria-pressed", String(isDark()));
      toggle.setAttribute("aria-label", "Dark theme");
    };

    toggle.hidden = false;
    update();
    preference.addEventListener("change", update);
    toggle.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(key, next);
      } catch {
        // The current page still keeps the chosen theme.
      }
      update();
    });
  });
})();

(() => {
  const key = "agent365-guide-theme";
  const modes = ["system", "light", "dark"];
  let mode = "system";
  try {
    const saved = localStorage.getItem(key);
    if (modes.includes(saved)) mode = saved;
  } catch {}

  function apply(value) {
    if (value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
  }
  apply(mode);

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector(".theme-control");
    if (!control) return;

    const buttons = control.querySelectorAll("[data-theme-choice]");
    function showSelection(value) {
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.themeChoice === value));
      }
    }

    showSelection(mode);
    control.hidden = false;
    for (const button of buttons) {
      button.addEventListener("click", () => {
        mode = button.dataset.themeChoice;
        apply(mode);
        showSelection(mode);
        try { localStorage.setItem(key, mode); } catch {}
      });
    }
  });
})();

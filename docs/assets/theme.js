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
    const select = document.getElementById("theme");
    select.value = mode;
    select.closest("label").hidden = false;
    select.addEventListener("change", () => {
      apply(select.value);
      try { localStorage.setItem(key, select.value); } catch {}
    });

    const index = document.getElementById("step-index");
    if (!index) return;
    const list = index.querySelector("ol");
    for (const heading of document.querySelectorAll("article h2[id]")) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + encodeURIComponent(heading.id);
      link.textContent = heading.textContent;
      item.append(link);
      list.append(item);
    }
    if (list.childElementCount > 1) index.hidden = false;
  });
})();

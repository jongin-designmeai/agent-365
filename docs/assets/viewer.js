document.querySelectorAll("[data-copy-button]").forEach((button) => {
  const targetId = button.dataset.copyTarget;
  const target = targetId
    ? document.getElementById(targetId)
    : button.closest(".agent-instructions")?.querySelector("pre code");
  if (!target) return;

  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(target.textContent.trimEnd());
      button.textContent = button.dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = button.dataset.copyFallback;
    }
  });
});

const viewer = document.querySelector("#viewer");

if (viewer && typeof viewer.showModal === "function") {
  const closeButton = viewer.querySelector("button");
  const title = viewer.querySelector("#viewer-title");
  const imageArea = viewer.querySelector(".viewer-image");
  const original = viewer.querySelector(".original");

  document.querySelectorAll("a[data-zoom]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      imageArea.replaceChildren(image);
      title.textContent = image.alt;
      original.href = link.href;
      viewer.showModal();
    });
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) {
      viewer.close();
    }
  });
}

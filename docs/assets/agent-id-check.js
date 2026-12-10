(() => {
  const registryId = document.getElementById("registry-agent-id");
  const entraId = document.getElementById("entra-object-id");
  const result = document.getElementById("agent-id-result");
  const guid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

  function updateResult() {
    const first = registryId.value.trim().toLowerCase();
    const second = entraId.value.trim().toLowerCase();
    let message = "두 ID를 입력하면 일치 여부가 표시됩니다.";

    if (first && second) {
      const matches = first === second && guid.test(first);
      message = matches ? "✅ 일치합니다" : "❌ 일치하지 않습니다";
    }

    if (result.textContent !== message) result.textContent = message;
  }

  registryId.addEventListener("input", updateResult);
  entraId.addEventListener("input", updateResult);
  window.addEventListener("pageshow", updateResult);
  updateResult();
})();

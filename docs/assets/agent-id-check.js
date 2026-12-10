(() => {
  const registryId = document.getElementById("registry-agent-id");
  const entraId = document.getElementById("entra-object-id");
  const result = document.getElementById("agent-id-result");
  const guid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

  function updateResult() {
    const first = registryId.value.trim();
    const second = entraId.value.trim();
    let message = "두 ID를 입력하면 일치 여부가 표시됩니다.";

    if (first && second) {
      if (!guid.test(first) || !guid.test(second)) {
        message = "GUID 형식을 확인하세요. 화면에서 잘리지 않은 전체 ID를 복사하세요.";
      } else if (first.toLowerCase() === second.toLowerCase()) {
        message = "일치합니다. 두 화면에서 같은 에이전트 신원을 확인했습니다.";
      } else {
        message = "일치하지 않습니다. 레지스트리의 Entra 에이전트 ID와 Entra의 Object ID를 다시 확인하세요.";
      }
    }

    if (result.textContent !== message) result.textContent = message;
  }

  registryId.addEventListener("input", updateResult);
  entraId.addEventListener("input", updateResult);
  window.addEventListener("pageshow", updateResult);
  updateResult();
})();

(() => {
  const registryId = document.getElementById("registry-agent-id");
  const entraId = document.getElementById("entra-object-id");
  const result = document.getElementById("agent-id-result");
  const hint = document.getElementById("agent-id-hint");
  const copy = document.getElementById("agent-id-copy");
  const guid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

  function updateResult() {
    const first = registryId.value.trim().toLowerCase();
    const second = entraId.value.trim().toLowerCase();
    const valid = guid.test(first) && first !== "00000000-0000-0000-0000-000000000000";
    const matches = valid && first === second;
    let message = "두 ID를 입력하면 일치 여부가 표시됩니다.";

    if (hint && copy) {
      registryId.setAttribute("aria-invalid", String(!!first && !valid));
      hint.textContent = first && !valid
        ? "실습 2-1의 개체 ID를 하이픈이 포함된 GUID 형식으로 입력하세요."
        : "개요의 Object ID와 대조하세요.";
      copy.hidden = !valid;
      const code = copy.querySelector("code");
      if (code.textContent !== first) copy.querySelector("button").textContent = "ID 복사";
      code.textContent = valid ? first : "";
      if (!first || !second) {
        message = "Step 2의 에이전트 ID와 로그인 로그의 리소스 서비스 주체 ID를 모두 입력하세요.";
      } else {
        message = matches
          ? "두 ID가 일치합니다. 요청 IP와 두 에이전트의 정책 결과도 확인하세요."
          : "대상 ID를 확인할 수 없습니다. Step 5에서 Live 정책을 끄고 에이전트 ID를 다시 확인하세요.";
      }
    } else if (first && second) {
      message = matches ? "✅ 일치합니다" : "❌ 일치하지 않습니다";
    }

    if (result.textContent !== message) result.textContent = message;
  }

  registryId.addEventListener("input", updateResult);
  entraId.addEventListener("input", updateResult);
  window.addEventListener("pageshow", updateResult);
  updateResult();
})();

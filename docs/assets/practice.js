for (const form of document.querySelectorAll(".practice-form")) {
  const stages = Array.from(form.querySelectorAll("fieldset"));
  const result = form.querySelector(".practice-result");
  const apply = form.querySelector('[type="submit"]');
  let current = 0;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (current >= stages.length) return;
    const stage = stages[current];
    const choice = stage.querySelector("input:checked");
    if (!choice) {
      result.textContent = "적용할 항목을 선택하세요.";
      stage.querySelector("input").focus();
      return;
    }
    result.textContent = choice.dataset.feedback;
    if (choice.value !== "true") return;

    stage.hidden = true;
    current += 1;
    if (current === stages.length) {
      apply.hidden = true;
      form.querySelector('[type="reset"]').focus();
    } else {
      stages[current].hidden = false;
      stages[current].querySelector("input").focus();
    }
  });

  form.addEventListener("reset", () => {
    current = 0;
    stages.forEach((stage, i) => { stage.hidden = i !== 0; });
    result.textContent = "";
    apply.hidden = false;
    stages[0].querySelector("input").focus();
  });
  form.hidden = false;
}

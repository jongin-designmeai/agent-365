const studentNumberKey = "agent365.studentNumber";
const validStudentNumber = /^[0-9]+$/;
const numberForm = document.querySelector("#student-number-form");
const numberInput = document.querySelector("#student-number");
const numberStatus = document.querySelector("#student-number-status");
const personalizedNodes = [];
const walker = document.createTreeWalker(document.querySelector("#main"), NodeFilter.SHOW_TEXT);

while (walker.nextNode()) {
  const node = walker.currentNode;
  if (/student번호@ikss\.kr|Finance Insights-수강생번호/.test(node.nodeValue)) {
    personalizedNodes.push({ node, original: node.nodeValue });
  }
}

function showStudentNumber(value) {
  const number = value && validStudentNumber.test(value) ? value : "";
  for (const { node, original } of personalizedNodes) {
    node.nodeValue = number ? original
      .replaceAll("student번호@ikss.kr", "student" + number + "@ikss.kr")
      .replaceAll("Finance Insights-수강생번호", "Finance Insights-" + number) : original;
  }
  if (numberInput) numberInput.value = number;
}

try {
  showStudentNumber(localStorage.getItem(studentNumberKey));
} catch {
  // Storage can be unavailable in private or restricted browser contexts.
}

window.addEventListener("storage", (event) => {
  if (event.key === studentNumberKey || event.key === null) showStudentNumber(event.newValue);
});

if (numberForm) {
  numberForm.hidden = false;
  numberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const number = numberInput.value;
    if (!validStudentNumber.test(number)) return;

    showStudentNumber(number);
    try {
      localStorage.setItem(studentNumberKey, number);
      numberStatus.textContent = number + "번을 적용했습니다.";
    } catch {
      numberStatus.textContent = "이 페이지에 적용했습니다. 브라우저가 번호 저장을 허용하지 않습니다.";
    }
  });
}

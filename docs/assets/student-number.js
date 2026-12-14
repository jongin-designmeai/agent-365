const studentNumberKey = "agent365.studentNumber";
const validStudentNumber = /^[0-9]+$/;
const personalizedStudentLabel = /((?:Finance Insights|Zava Supplier Lab|재검토 필요|Finance-Access|Financial-Insights-Demo-Block|Agent Access Catalog(?: Package)?|Agent 365 Security Group)-|Classification|신용카드 감지_)수강생번호/g;
const numberForms = Array.from(document.querySelectorAll(".student-number-form"), (form) => ({
  form,
  input: form.elements.namedItem("student-number"),
  status: form.querySelector(".student-number-status"),
}));
const personalizedNodes = [];
const walker = document.createTreeWalker(document.querySelector("#main"), NodeFilter.SHOW_TEXT);

while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.nodeValue.includes("student번호@ikss.kr") || node.nodeValue.search(personalizedStudentLabel) !== -1) {
    personalizedNodes.push({ node, original: node.nodeValue });
  }
}

function showStudentNumber(value) {
  const number = value && validStudentNumber.test(value) ? value : "";
  for (const { node, original } of personalizedNodes) {
    node.nodeValue = number ? original
      .replaceAll("student번호@ikss.kr", "student" + number + "@ikss.kr")
      .replaceAll(personalizedStudentLabel, (_, prefix) => prefix + number) : original;
  }
  for (const { input, status } of numberForms) {
    input.value = number;
    status.textContent = "";
  }
}

try {
  showStudentNumber(localStorage.getItem(studentNumberKey));
} catch {
  // Storage can be unavailable in private or restricted browser contexts.
}

window.addEventListener("storage", (event) => {
  if (event.key === studentNumberKey || event.key === null) showStudentNumber(event.newValue);
});

for (const { form, input, status } of numberForms) {
  form.hidden = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const number = input.value;
    if (!validStudentNumber.test(number)) return;

    showStudentNumber(number);
    try {
      localStorage.setItem(studentNumberKey, number);
      status.textContent = number + "번을 적용했습니다.";
    } catch {
      status.textContent = "이 페이지에 적용했습니다. 브라우저가 번호 저장을 허용하지 않습니다.";
    }
  });
}

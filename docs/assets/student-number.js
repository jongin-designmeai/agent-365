const studentNumberKey = "agent365.studentNumber";
const validStudentNumber = /^[0-9]+$/;
const personalizedStudentLabel = /((?:Finance Insights|Zava Supplier Lab|재검토 필요|Finance-Access|Financial-Insights-Demo-Block|Agent Access Catalog(?: Package)?|Agent 365 Security Group|Agent 365 Location)-|Classification|신용카드 감지_)수강생번호/g;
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

const networkFields = document.querySelectorAll("[data-network-field]");

function showLabNetwork(number) {
  if (!networkFields.length) return;

  // The two account digits form the end of a valid IPv4 octet, including 00 and 07.
  const octet = 100 + Number(number.slice(-2));
  const inside = "203.0.113." + octet;
  const values = {
    location: "Agent 365 Location-" + number,
    range: inside + "/32",
    inside,
    outside: "198.51.100." + octet,
  };

  for (const field of networkFields) {
    field.querySelector("code").textContent = number
      ? values[field.dataset.networkField]
      : "상단에서 수강생 번호를 적용하세요";
    field.querySelector("span").hidden = !number;
    field.querySelector("button").textContent = field.querySelector("strong").textContent + " 복사";
  }
}

function showStudentNumber(value) {
  const number = value && validStudentNumber.test(value) ? value : "";
  showLabNetwork(number);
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

const studentNumberKey = "agent365.studentNumber";
const validStudentNumber = /^[0-9]+$/;
const personalizedStudentLabel = /((?:Finance Insights|Zava Supplier Lab|재검토 필요|Finance-Access|Financial-Insights-(?:Demo|Live)-Block|Agent Access Catalog(?: Package)?|Agent 365 Security Group|Agent 365 (?:Live )?Location)-|Classification|신용카드 감지_)수강생번호/g;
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

function showNetworkValue(key, value, prompt) {
  const field = document.querySelector('[data-network-field="' + key + '"]');
  if (!field) return;
  field.querySelector("code").textContent = value || prompt;
  field.querySelector("span").hidden = !value;
  field.querySelector("button").textContent = field.querySelector("strong").textContent + " 복사";
}

function showLabNetwork(number) {
  const prompt = "상단에서 수강생 번호를 적용하세요";
  // Lab 2-4 uses two documentation networks. The last two digits also work for 00 and 07.
  const octet = 100 + Number(number.slice(-2));
  const inside = number && "203.0.113." + octet;
  showNetworkValue("location", number && "Agent 365 Location-" + number, prompt);
  showNetworkValue("range", number && inside + "/32", prompt);
  showNetworkValue("inside", inside, prompt);
  showNetworkValue("outside", number && "198.51.100." + octet, prompt);

  // Keep the real location and policy distinct from the simulation.
  showNetworkValue("live-location", number && "Agent 365 Live Location-" + number, prompt);
  showNetworkValue("live-policy", number && "Financial-Insights-Live-Block-" + number, prompt);
  showNetworkValue("defender-runtime-rule", number && "Agent365-Guide-Demo-Runtime-Block-" + number, prompt);
  showNetworkValue("open-meteo-block-policy", number && "Agent365-Open-Meteo-Block-" + number, prompt);
}

function isPublicIPv4(ip) {
  const parts = ip.split(".");
  if (parts.length !== 4 || parts.some(part => !/^(0|[1-9]\d{0,2})$/.test(part) || Number(part) > 255)) return false;

  // Exclude private, shared, local, documentation, benchmarking and reserved ranges.
  const [a, b, c] = parts.map(Number);
  return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113));
}

const publicIP = document.getElementById("lab-public-ip");
if (publicIP) {
  const status = document.getElementById("lab-ip-status");
  function updatePublicIP() {
    const ip = publicIP.value.trim();
    const valid = isPublicIPv4(ip);
    const invalid = ip !== "" && !valid;
    publicIP.setAttribute("aria-invalid", String(invalid));
    status.textContent = invalid
      ? "ip.pe.kr에서 확인한 공인 IPv4 주소만 입력하세요. /32는 빼세요."
      : valid ? "입력한 주소를 IP 범위와 Step 2에 반영했습니다."
        : "주소를 입력하면 IP 범위에 /32가 자동으로 붙습니다.";
    showNetworkValue("live-range", valid && ip + "/32", "공인 IPv4 주소를 입력하세요");
    for (const reference of document.querySelectorAll("[data-lab-ip]")) {
      reference.textContent = valid ? ip : "Step 1의 공인 IP";
    }
  }
  publicIP.addEventListener("input", updatePublicIP);
  window.addEventListener("pageshow", updatePublicIP);
  updatePublicIP();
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
  window.dispatchEvent(new CustomEvent("workshop-student-number", { detail: number }));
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

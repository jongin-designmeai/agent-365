(() => {
  const panel = document.querySelector("[data-plugin-package]");
  if (!panel) return;

  const form = document.querySelector(".student-number-form");
  const button = panel.querySelector("button");
  const status = panel.querySelector("[role=status]");
  const examples = panel.querySelectorAll("[data-package-name]");
  const encoder = new TextEncoder();
  const skillPrefix = "finance-price-review";
  const packagePrefix = skillPrefix + "-plugin";
  const namesFor = (suffix) => ({
    plugin: "재무 검토 실습-" + suffix,
    connector: "Open-Meteo MCP-" + suffix,
    echo: "Workshop Echo MCP-" + suffix,
    skill: skillPrefix + "-" + suffix,
    file: packagePrefix + "-" + suffix + ".zip",
  });

  let number = form?.elements.namedItem("student-number")?.value || "";
  let downloading = false;

  function render() {
    const names = namesFor(number || "수강생번호");
    for (const example of examples) example.textContent = names[example.dataset.packageName];
    const valid = /^[0-9]+$/.test(number) && names.plugin.length <= 30;
    button.disabled = !valid || downloading;
    status.textContent = !number ? "상단에서 수강생 번호를 적용하세요."
      : !valid ? "규칙에 맞는 수강생 번호를 다시 적용하세요."
      : downloading ? "ZIP을 만드는 중입니다." : "";
  }

  // UUID v5 with a lab-specific namespace gives each number a repeatable app ID.
  async function appIdFor(number) {
    const namespace = "d2edbbcd0382492ca55f464d803dfb5c";
    const name = encoder.encode(number);
    const input = new Uint8Array(16 + name.length);
    input.set(namespace.match(/../g).map((pair) => parseInt(pair, 16)));
    input.set(name, 16);
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-1", input)).slice(0, 16);
    bytes[6] = (bytes[6] & 0x0f) | 0x50;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
  }

  function crc32(data) {
    let crc = 0xffffffff;
    for (const byte of data) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  // These small files use ZIP's stored method, with matching local and central headers.
  function packageZip(files) {
    const entries = [];
    const central = [];
    let offset = 0;
    let directorySize = 0;
    for (const [path, data] of files) {
      const name = encoder.encode(path);
      const checksum = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      const index = new DataView(new ArrayBuffer(46));
      local.setUint32(0, 0x04034b50, true);
      index.setUint32(0, 0x02014b50, true);
      index.setUint16(4, 20, true);
      for (const [header, start] of [[local, 4], [index, 6]]) {
        header.setUint16(start, 20, true);
        header.setUint16(start + 2, 0x800, true);
        header.setUint16(start + 8, 33, true); // ZIP date 1980-01-01
        header.setUint32(start + 10, checksum, true);
        header.setUint32(start + 14, data.length, true);
        header.setUint32(start + 18, data.length, true);
        header.setUint16(start + 22, name.length, true);
      }
      index.setUint32(42, offset, true);
      entries.push(local.buffer, name, data);
      central.push(index.buffer, name);
      offset += local.byteLength + name.length + data.length;
      directorySize += index.byteLength + name.length;
    }
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, directorySize, true);
    end.setUint32(16, offset, true);
    return new Blob([...entries, ...central, end.buffer], { type: "application/zip" });
  }

  async function download() {
    if (button.disabled) return;
    const selected = number;
    const names = namesFor(selected);
    downloading = true;
    render();
    let message = "";
    try {
      const response = await fetch(panel.dataset.pluginPackage);
      if (!response.ok) throw new Error("Package template unavailable");
      const { manifest, skill, icons } = await response.json();
      manifest.id = await appIdFor(selected);
      manifest.name.short = names.plugin;
      manifest.name.full = names.plugin + " · Copilot Cowork 플러그인";
      for (const connector of manifest.agentConnectors) {
        connector.id += "-" + selected;
        connector.displayName += "-" + selected;
      }
      manifest.agentSkills[0].folder = "./skills/" + names.skill;
      const zip = packageZip([
        ["manifest.json", encoder.encode(JSON.stringify(manifest, null, 2) + "\n")],
        ["color.png", Uint8Array.from(atob(icons.color), (char) => char.charCodeAt(0))],
        ["outline.png", Uint8Array.from(atob(icons.outline), (char) => char.charCodeAt(0))],
        ["skills/" + names.skill + "/SKILL.md",
          encoder.encode(skill.replace(/^name: finance-price-review$/m, "name: " + names.skill))],
      ]);
      const url = URL.createObjectURL(zip);
      const link = document.createElement("a");
      link.href = url;
      link.download = names.file;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      message = names.file + "을 내려받았습니다.";
    } catch {
      message = "ZIP을 만들지 못했습니다. 페이지를 새로 고친 뒤 다시 시도하세요.";
    } finally {
      downloading = false;
      render();
      if (number === selected) status.textContent = message;
    }
  }

  window.addEventListener("workshop-student-number", (event) => {
    number = event.detail;
    render();
  });
  button.addEventListener("click", download);
  render();
})();

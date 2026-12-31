/* Kafyer: language switch, mobile navigation and RFQ mailto helper. */
(function () {
  var dict = window.KAFYER_I18N || { zh: {}, en: {} };
  var titles = {
    zh: {
      "index.html": "Kafyer | PCB · PCBA 一站式采购代理",
      "capabilities.html": "制程能力 | Kafyer PCB · PCBA 采购代理",
      "applications.html": "应用场景 | Kafyer PCB · PCBA 采购代理",
      "knowledge.html": "PCB / PCBA 技术科普 | Kafyer",
      "rfq.html": "获取报价 | Kafyer PCB · PCBA 采购代理"
    },
    en: {
      "index.html": "Kafyer | Independent PCB & PCBA Sourcing Partner",
      "capabilities.html": "Capabilities | Kafyer PCB · PCBA",
      "applications.html": "Applications | Kafyer PCB · PCBA",
      "knowledge.html": "PCB / PCBA Technical Knowledge | Kafyer",
      "rfq.html": "Request a Quote | Kafyer PCB · PCBA"
    }
  };

  function currentPage() {
    var name = location.pathname.split("/").pop();
    return name && titles.zh[name] ? name : "index.html";
  }

  function applyLang(lang) {
    if (!dict[lang]) lang = "zh";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = (titles[lang] || titles.zh)[currentPage()];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = dict[lang][key];
      if (val === undefined) val = dict.zh[key];
      if (val === undefined) continue;
      if (val.indexOf("<") >= 0) nodes[i].innerHTML = val;
      else nodes[i].textContent = val;
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", lang === "en"
        ? "Kafyer is an independent sourcing agent for PCB, PCBA and copper-clad laminates: multilayer, HDI, aluminum PCB, RF/high-frequency boards, turnkey assembly and CCL brands."
        : "Kafyer 是独立的 PCB / PCBA / 覆铜板采购代理，提供多层板、HDI、铝基板、射频高频板、PCBA 一站式与 CCL 品牌供应。");
    }
    var btns = document.querySelectorAll(".lang-switch button");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-lang") === lang);
    }
    try { localStorage.setItem("kafyer_lang", lang); } catch (e) {}
  }

  var initial = "zh";
  try { initial = localStorage.getItem("kafyer_lang") || "zh"; } catch (e) {}
  var params = new URLSearchParams(location.search);
  if (params.get("lang") === "en" || params.get("lang") === "zh") initial = params.get("lang");
  applyLang(initial);

  var langBtns = document.querySelectorAll(".lang-switch button");
  for (var k = 0; k < langBtns.length; k++) {
    langBtns[k].addEventListener("click", function () {
      applyLang(this.getAttribute("data-lang"));
    });
  }

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    var links = nav.querySelectorAll("a");
    for (var m = 0; m < links.length; m++) {
      links[m].addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  var form = document.getElementById("rfq-form");
  var fileInput = document.getElementById("rfq-files");
  var fileList = document.getElementById("rfq-file-list");
  function selectedNames() {
    return fileInput && fileInput.files ? Array.prototype.map.call(fileInput.files, function (f) { return f.name; }) : [];
  }
  function renderFiles() {
    if (!fileList) return;
    fileList.textContent = selectedNames().join(" · ");
  }
  if (fileInput) fileInput.addEventListener("change", renderFiles);
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!fileInput || !fileInput.files.length) {
        fileInput.setCustomValidity(document.documentElement.lang === "en" ? "Please select engineering files first." : "请先选择工程文件。");
        fileInput.reportValidity();
        return;
      }
      fileInput.setCustomValidity("");
      var f = new FormData(form);
      var en = document.documentElement.lang === "en";
      var lines = en ? [
        "Kafyer RFQ - PCB / PCBA", "",
        "Name / Company: " + (f.get("name") || ""),
        "Reply email: " + (f.get("email") || ""),
        "Files to attach: " + selectedNames().join(", "),
        "Notes: " + (f.get("notes") || ""), "",
        "Engineering files are attached separately."
      ] : [
        "Kafyer 询价 - PCB / PCBA", "",
        "姓名 / 公司：" + (f.get("name") || ""),
        "回复邮箱：" + (f.get("email") || ""),
        "待附加文件：" + selectedNames().join("、"),
        "补充说明：" + (f.get("notes") || ""), "",
        "工程文件将另行附加发送。"
      ];
      var subject = en ? "Kafyer RFQ - PCB / PCBA - " + (f.get("name") || "New inquiry")
                       : "Kafyer 询价 - PCB / PCBA - " + (f.get("name") || "新询盘");
      window.location.href = "mailto:vanceningkou@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
    var waButton = document.getElementById("rfq-whatsapp");
    if (waButton) waButton.addEventListener("click", function () {
      if (!fileInput || !fileInput.files.length) {
        fileInput.setCustomValidity(document.documentElement.lang === "en" ? "Please select engineering files first." : "请先选择工程文件。");
        fileInput.reportValidity();
        return;
      }
      fileInput.setCustomValidity("");
      var f = new FormData(form);
      var en = document.documentElement.lang === "en";
      var text = en
        ? "Hello Kafyer, I would like a PCB / PCBA quote.\nName / Company: " + (f.get("name") || "") + "\nEmail: " + (f.get("email") || "") + "\nFiles to attach: " + selectedNames().join(", ") + "\nNotes: " + (f.get("notes") || "")
        : "你好，我想咨询 PCB / PCBA 报价。\n姓名 / 公司：" + (f.get("name") || "") + "\n邮箱：" + (f.get("email") || "") + "\n待附加文件：" + selectedNames().join("、") + "\n补充说明：" + (f.get("notes") || "");
      window.open("https://wa.me/8618208976693?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }
})();

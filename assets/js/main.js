/* Kafyer: language switch, mobile navigation and RFQ mailto helper. */
(function () {
  var dict = window.KAFYER_I18N || { zh: {}, en: {} };
  var titles = {
    zh: {
      "index.html": "Kafyer | PCB · PCBA · 覆铜板一站式采购代理",
      "capabilities.html": "业务与制程能力 | Kafyer PCB · PCBA · 覆铜板采购代理",
      "applications.html": "应用场景 | Kafyer PCB · PCBA · 覆铜板采购代理",
      "knowledge.html": "PCB / PCBA / 覆铜板技术科普 | Kafyer",
      "rfq.html": "获取报价 | Kafyer PCB · PCBA · 覆铜板采购代理"
    },
    en: {
      "index.html": "Kafyer | Independent PCB, PCBA & Laminate Sourcing Agent",
      "capabilities.html": "Business & Capabilities | Kafyer PCB · PCBA · CCL",
      "applications.html": "Applications | Kafyer PCB · PCBA · CCL",
      "knowledge.html": "PCB / PCBA / CCL Technical Knowledge | Kafyer",
      "rfq.html": "Request a Quote | Kafyer PCB · PCBA · CCL"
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

  var typeInput = document.getElementById("rfq-type");
  var typeTabs = document.querySelectorAll(".type-tabs button");
  for (var t = 0; t < typeTabs.length; t++) {
    typeTabs[t].addEventListener("click", function () {
      if (typeInput) typeInput.value = this.getAttribute("data-type");
      for (var i = 0; i < typeTabs.length; i++) typeTabs[i].classList.remove("active");
      this.classList.add("active");
    });
  }

  var form = document.getElementById("rfq-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var en = document.documentElement.lang === "en";
      var type = f.get("type") || "PCB";
      var lines = en ? [
        "Kafyer RFQ - " + type, "",
        "Name / Company: " + (f.get("name") || ""),
        "Reply email: " + (f.get("email") || ""),
        "Business line: " + type,
        "Layer count / specification: " + (f.get("layers") || ""),
        "Quantity / area: " + (f.get("qty") || ""),
        "Material brand / grade: " + (f.get("material") || ""),
        "Surface finish / copper: " + (f.get("finish") || ""),
        "Impedance / frequency: " + (f.get("impedance") || ""),
        "Target date: " + (f.get("date") || ""),
        "Project notes: " + (f.get("notes") || ""),
        "", "Gerber / BOM / laminate specification files will be sent separately."
      ] : [
        "Kafyer 询价 - " + type, "",
        "姓名 / 公司：" + (f.get("name") || ""),
        "回复邮箱：" + (f.get("email") || ""),
        "业务类型：" + type,
        "层数 / 规格：" + (f.get("layers") || ""),
        "数量 / 面积：" + (f.get("qty") || ""),
        "材料品牌 / 型号：" + (f.get("material") || ""),
        "表面处理 / 铜厚：" + (f.get("finish") || ""),
        "阻抗 / 频段：" + (f.get("impedance") || ""),
        "目标交期：" + (f.get("date") || ""),
        "项目说明：" + (f.get("notes") || ""),
        "", "Gerber / BOM / 覆铜板规格文件将另行发送。"
      ];
      var subject = en ? "Kafyer RFQ - " + type + " - " + (f.get("name") || "New inquiry")
                       : "Kafyer 询价 - " + type + " - " + (f.get("name") || "新询盘");
      window.location.href = "mailto:vanceningkou@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }
})();

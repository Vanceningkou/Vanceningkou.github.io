/* Kafyer PCB — language switch, mobile nav and RFQ mailto helper */
(function () {
  var dict = window.KAFYER_I18N || { zh: {}, en: {} };
  var titles = {
    zh: {
      "index.html": "Kafyer PCB | 高频 PCB 制造 · 工业设备 / 交通雷达 / 汽车电子",
      "capabilities.html": "制程范围详解 | Kafyer PCB 高频制造",
      "applications.html": "应用场景：工业设备 / 交通雷达 / 汽车电子 | Kafyer PCB",
      "knowledge.html": "高频 PCB 技术科普 | Kafyer PCB",
      "rfq.html": "获取报价 | Kafyer PCB"
    },
    en: {
      "index.html": "Kafyer PCB | High-Frequency PCB for Industrial, Radar & Automotive",
      "capabilities.html": "Manufacturing Capabilities | Kafyer PCB",
      "applications.html": "Applications: Industrial, Traffic Radar, Automotive | Kafyer PCB",
      "knowledge.html": "High-Frequency PCB Knowledge Base | Kafyer PCB",
      "rfq.html": "Request a Quote | Kafyer PCB"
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
        ? "High-frequency PCB manufacturing: 1–32 layers, ±7% impedance, 3/3 mil trace, 0.089 mm laser blind via, HDI and TDR inspection for industrial equipment, traffic radar and automotive electronics."
        : "高频 PCB 制造：1–32 层、±7% 阻抗、3/3 mil 线宽、0.089 mm 激光盲孔与 HDI，服务工业设备、交通雷达与汽车电子。");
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
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var en = document.documentElement.lang === "en";
      var lines = en ? [
        "PCB RFQ Request", "",
        "Name / Company: " + (f.get("name") || ""),
        "Reply email: " + (f.get("email") || ""),
        "Layer count: " + (f.get("layers") || ""),
        "Quantity (pcs): " + (f.get("qty") || ""),
        "Surface finish: " + (f.get("finish") || ""),
        "Impedance: " + (f.get("impedance") || ""),
        "Board size / frequency / material / notes: " + (f.get("notes") || ""),
        "", "Gerber and drill files will be attached."
      ] : [
        "高频 PCB 询价", "",
        "姓名 / 公司：" + (f.get("name") || ""),
        "回复邮箱：" + (f.get("email") || ""),
        "层数：" + (f.get("layers") || ""),
        "数量（pcs）：" + (f.get("qty") || ""),
        "表面处理：" + (f.get("finish") || ""),
        "阻抗要求：" + (f.get("impedance") || ""),
        "板尺寸 / 频段 / 材料 / 其他要求：" + (f.get("notes") || ""),
        "", "Gerber 与钻孔文件将随邮件附上。"
      ];
      var subject = en ? "PCB RFQ - " + (f.get("name") || "New inquiry")
                       : "高频 PCB 询价 - " + (f.get("name") || "新询盘");
      window.location.href = "mailto:vanceningkou@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }
})();

/* ============================================================================
 * 43PDF 外掛工具組（Adobe Acrobat Pro DC 專版）
 * 支援版本：Adobe Acrobat Pro DC（含 2019 Classic UI 與後續版本）
 * 語法規範：嚴格 ES5（相容 Acrobat SpiderMonkey 引擎）
 * 說明：本檔為 UTF-8 原始碼，請用 node build_acrobat_plugin.js 轉成純 ASCII
 *       (\uXXXX) 的 43pdf_acrobat.js 再安裝至 Acrobat JavaScripts 資料夾，
 *       可確保 Windows 繁體中文介面 100% 零亂碼。
 * ============================================================================ */

var P43 = (function () {
  if (typeof P43 !== "undefined" && P43 && P43._loaded) {
    return P43;
  }

  var PLUGIN_VER = "1.1.0";
  var MENU_ROOT = "P43_Root";

  /* -------------------- 預設配色表與工具狀態 -------------------- */
  var COLORS = [
    { key: "black",   label: "黑色",     rgb: ["RGB", 0, 0, 0] },
    { key: "red",     label: "紅色",     rgb: ["RGB", 0.886, 0.094, 0.094] },
    { key: "blue",    label: "藍色",     rgb: ["RGB", 0.114, 0.306, 0.847] },
    { key: "green",   label: "綠色",     rgb: ["RGB", 0.086, 0.639, 0.290] },
    { key: "orange",  label: "橘色",     rgb: ["RGB", 0.976, 0.451, 0.086] },
    { key: "yellow",  label: "黃色",     rgb: ["RGB", 1.0, 0.922, 0.231] },
    { key: "purple",  label: "紫色",     rgb: ["RGB", 0.576, 0.200, 0.918] },
    { key: "sky",     label: "淺藍",     rgb: ["RGB", 0.376, 0.647, 0.980] },
    { key: "pink",    label: "粉紅",     rgb: ["RGB", 0.957, 0.447, 0.714] },
    { key: "white",   label: "白色",     rgb: ["RGB", 1, 1, 1] },
    { key: "gray",    label: "深灰",     rgb: ["RGB", 0.35, 0.35, 0.35] },
    { key: "camorg",  label: "相機橘黃", rgb: ["RGB", 1.0, 0.682, 0.0] }
  ];

  var ALIGN_ITEMS = [
    { key: "left",   label: "靠左對齊" },
    { key: "center", label: "置中對齊" },
    { key: "right",  label: "靠右對齊" }
  ];

  var SHAPE_ITEMS = [
    { key: "rect",      label: "方形（矩形）" },
    { key: "circle",    label: "橢圓／圓形" },
    { key: "cloud",     label: "雲型線（修訂雲）" },
    { key: "arrow",     label: "箭頭線" },
    { key: "line",      label: "直線" },
    { key: "indexmark", label: "索引符號（圓形編號）" }
  ];

  var DATE_FMT_ITEMS = [
    { key: "ad_slash",  label: "西元 YYYY/MM/DD（相機日期章）" },
    { key: "roc_slash", label: "民國 YYY/MM/DD" },
    { key: "roc_dot",   label: "民國 YYY.MM.DD" },
    { key: "ad_dash",   label: "西元 YYYY-MM-DD" },
    { key: "roc_zh",    label: "民國 YYY年MM月DD日" }
  ];

  var PN_POS_ITEMS = [
    { key: "bottom-center", label: "下方置中" },
    { key: "bottom-right",  label: "右下角" },
    { key: "bottom-left",   label: "左下角" },
    { key: "top-center",    label: "上方置中" },
    { key: "top-right",     label: "右上角" },
    { key: "top-left",      label: "左上角" }
  ];

  var state = {
    text: {
      content: "請輸入文字",
      fontSize: 16,
      color: "black",
      bold: false,
      align: "left",
      bgEnabled: false,
      bgColor: "yellow",
      borderEnabled: false,
      borderColor: "black",
      borderWidth: 1.5
    },
    shape: {
      kind: "rect",
      strokeColor: "blue",
      strokeWidth: 2,
      fillEnabled: false,
      fillColor: "sky",
      opacity: 100,
      labelText: "",
      textColor: "black",
      fontSize: 14,
      widthPt: 160,
      heightPt: 90
    },
    pen: {
      color: "blue",
      width: 2.5,
      opacity: 100
    },
    highlight: {
      color: "yellow",
      width: 16,
      opacity: 40
    },
    image: {
      targetW: 180,
      targetH: 135,
      borderEnabled: true,
      borderColor: "black",
      borderWidth: 2,
      addDateStamp: false,
      dateFormat: "ad_slash"
    },
    dateStamp: {
      mode: "camera_selected", // camera_selected | standalone
      format: "ad_slash",
      customDate: "",
      fontSize: 12,
      textColor: "camorg",
      bgEnabled: true,
      bgColor: "black",
      borderEnabled: false,
      borderColor: "red"
    },
    pagenum: {
      format: "{n} / {total}",
      startAt: 1,
      skipFirst: false,
      position: "bottom-center",
      fontSize: 11,
      color: "black",
      bgEnabled: false,
      bgColor: "yellow"
    },
    lastImageFieldName: null,
    lastImagePage: -1
  };

  /* -------------------- 基礎工具函式（嚴格 ES5） -------------------- */
  function findColorRgb(key) {
    for (var i = 0; i < COLORS.length; i++) {
      if (COLORS[i].key === key) {
        return COLORS[i].rgb.slice(0);
      }
    }
    return ["RGB", 0, 0, 0];
  }

  function makePopupData(items, selectedKey) {
    var obj = {};
    for (var i = 0; i < items.length; i++) {
      var code = i + 1;
      obj[items[i].label] = (items[i].key === selectedKey) ? code : -code;
    }
    return obj;
  }

  function readPopupKey(resultObj, items, fallbackKey) {
    if (!resultObj) return fallbackKey;
    for (var k in resultObj) {
      if (resultObj.hasOwnProperty(k) && resultObj[k] > 0) {
        var idx = resultObj[k] - 1;
        if (idx >= 0 && idx < items.length) {
          return items[idx].key;
        }
        for (var i = 0; i < items.length; i++) {
          if (items[i].label === k) return items[i].key;
        }
      }
    }
    return fallbackKey;
  }

  function parseNumber(val, fallback, minVal, maxVal) {
    var n = parseFloat(String(val));
    if (isNaN(n)) n = fallback;
    if (typeof minVal === "number" && n < minVal) n = minVal;
    if (typeof maxVal === "number" && n > maxVal) n = maxVal;
    return n;
  }

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function formatDateString(fmtKey, customInput) {
    var d = new Date();
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();

    if (customInput) {
      var trimmed = String(customInput).replace(/^\s+|\s+$/g, "");
      if (trimmed.length > 0) {
        var parts = trimmed.match(/^(\d{2,4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
        if (parts) {
          var py = parseInt(parts[1], 10);
          var pm = parseInt(parts[2], 10);
          var pd = parseInt(parts[3], 10);
          if (py < 1900) py = py + 1911;
          y = py;
          m = pm;
          day = pd;
        } else {
          return trimmed;
        }
      }
    }

    var roc = y - 1911;
    if (fmtKey === "roc_slash") return roc + "/" + pad2(m) + "/" + pad2(day);
    if (fmtKey === "roc_dot") return roc + "." + pad2(m) + "." + pad2(day);
    if (fmtKey === "ad_dash") return y + "-" + pad2(m) + "-" + pad2(day);
    if (fmtKey === "roc_zh") return roc + "年" + pad2(m) + "月" + pad2(day) + "日";
    return y + "/" + pad2(m) + "/" + pad2(day);
  }

  function getActiveDoc(docArg) {
    if (docArg && typeof docArg.numPages === "number") return docArg;
    var docs = app.activeDocs;
    if (!docs || docs.length === 0) {
      app.alert("請先在 Acrobat 開啟一份 PDF 檔案。", 1, 0, "43PDF 工具");
      return null;
    }
    return docs[0];
  }

  function normalizeRect(r) {
    return [
      Math.min(r[0], r[2]),
      Math.min(r[1], r[3]),
      Math.max(r[0], r[2]),
      Math.max(r[1], r[3])
    ];
  }

  function getPageCenterRect(doc, pageNum, w, h) {
    var box = doc.getPageBox("Crop", pageNum); // [left, top, right, bottom]
    var cx = (box[0] + box[2]) / 2;
    var cy = (box[1] + box[3]) / 2;
    var rot = doc.getPageRotation(pageNum) % 360;
    // 在 90/270 度旋轉頁面上交換框高寬，讓使用者看到的視覺比例符合設定
    var rw = (rot === 90 || rot === 270) ? h : w;
    var rh = (rot === 90 || rot === 270) ? w : h;
    return [cx - rw / 2, cy - rh / 2, cx + rw / 2, cy + rh / 2];
  }

  function estimateTextBoxSize(text, fontSize) {
    var lines = String(text || "").split(/\r?\n/);
    var maxUnits = 4;
    for (var i = 0; i < lines.length; i++) {
      var units = 0;
      for (var j = 0; j < lines[i].length; j++) {
        units += (lines[i].charCodeAt(j) > 255) ? 1.05 : 0.6;
      }
      if (units > maxUnits) maxUnits = units;
    }
    var w = Math.max(60, Math.min(480, Math.ceil(maxUnits * fontSize + 24)));
    var h = Math.max(fontSize * 1.7 + 12, Math.ceil(lines.length * fontSize * 1.45 + 16));
    return { w: w, h: h };
  }

  function buildRichSpans(text, fontSize, rgbColor, bold, alignKey) {
    var lines = String(text || "").split(/\r?\n/);
    var spans = [];
    for (var i = 0; i < lines.length; i++) {
      spans.push({
        text: (i < lines.length - 1) ? (lines[i] + "\r") : lines[i],
        textColor: rgbColor,
        textSize: fontSize,
        fontFamily: ["Microsoft JhengHei", "MingLiU", "PMingLiU", "sans-serif"],
        fontWeight: bold ? 700 : 400,
        alignment: alignKey || "left"
      });
    }
    return spans;
  }

  function safeExecMenuItem(candidates, fallbackHint) {
    for (var i = 0; i < candidates.length; i++) {
      try {
        app.execMenuItem(candidates[i]);
        return true;
      } catch (e) {}
    }
    if (fallbackHint) {
      app.alert(fallbackHint, 3, 0, "43PDF 工具");
    }
    return false;
  }

  function makeUniqueId(prefix) {
    return prefix + "_" + (new Date().getTime()) + "_" + Math.floor(Math.random() * 10000);
  }

  function joinAcroPath(dirPath, fileName) {
    if (!dirPath) return fileName;
    return (dirPath.charAt(dirPath.length - 1) === "/") ? (dirPath + fileName) : (dirPath + "/" + fileName);
  }

  /* 取得註解群組的根節點名稱（讓外框、日期章、圖案文字永遠綁定同一個母物件一起移動縮放） */
  function getGroupRootName(doc, annot) {
    var cur = annot;
    var guard = 0;
    while (cur && cur.inReplyTo && guard < 10) {
      var p = null;
      try { p = doc.getAnnot(cur.page, cur.inReplyTo); } catch (e) {}
      if (!p) break;
      cur = p;
      guard++;
    }
    return cur ? cur.name : annot.name;
  }

  function getGroupRootAnnot(doc, annot) {
    var cur = annot;
    var guard = 0;
    while (cur && cur.inReplyTo && guard < 10) {
      var p = null;
      try { p = doc.getAnnot(cur.page, cur.inReplyTo); } catch (e) {}
      if (!p) break;
      cur = p;
      guard++;
    }
    return cur || annot;
  }

  function bindToGroup(annot, parentName) {
    if (!annot || !parentName || annot.name === parentName) return;
    try {
      annot.inReplyTo = parentName;
      annot.replyType = "Group";
    } catch (e) {}
  }

  function findGroupChildByPrefix(doc, pageNum, rootName, prefix) {
    var annots = doc.getAnnots({ nPage: pageNum });
    if (!annots) return null;
    for (var i = 0; i < annots.length; i++) {
      var a = annots[i];
      if (a.inReplyTo === rootName && a.name && a.name.indexOf(prefix) === 0) {
        return a;
      }
    }
    return null;
  }

  function parseImgFieldMeta(field) {
    if (!field || !field.userName) return null;
    var m = String(field.userName).match(/^43PDF_IMG\|id=([^|]+)\|w=([^|]+)\|h=([^|]+)/);
    if (!m) return null;
    return { id: m[1], w: parseFloat(m[2]) || 180, h: parseFloat(m[3]) || 135 };
  }

  /* ============================================================================
   * 1. 文字功能（新增文字、文字加框、文字底色、修改選取文字樣式）
   * ============================================================================ */
  function createFreeTextAnnot(doc, pageNum, rect, opts) {
    var rot = doc.getPageRotation(pageNum) % 360;
    var textRgb = findColorRgb(opts.color);
    var annotProps = {
      page: pageNum,
      type: "FreeText",
      name: makeUniqueId("43PDF_TXT"),
      author: "43PDF",
      rect: rect,
      rotate: rot,
      strokeColor: opts.borderEnabled ? findColorRgb(opts.borderColor) : color.transparent,
      width: opts.borderEnabled ? opts.borderWidth : 0,
      fillColor: opts.bgEnabled ? findColorRgb(opts.bgColor) : color.transparent,
      opacity: (typeof opts.opacity === "number") ? opts.opacity : 1.0,
      alignment: (opts.align === "center") ? 1 : ((opts.align === "right") ? 2 : 0),
      richContents: buildRichSpans(opts.content, opts.fontSize, textRgb, opts.bold, opts.align)
    };
    return doc.addAnnot(annotProps);
  }

  function cmdAddText() {
    var doc = getActiveDoc();
    if (!doc) return;

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "txtC": state.text.content,
          "txtS": String(state.text.fontSize),
          "txtK": makePopupData(COLORS, state.text.color),
          "txtB": state.text.bold,
          "txtA": makePopupData(ALIGN_ITEMS, state.text.align),
          "bgEn": state.text.bgEnabled,
          "bgCl": makePopupData(COLORS, state.text.bgColor),
          "bdEn": state.text.borderEnabled,
          "bdCl": makePopupData(COLORS, state.text.borderColor),
          "bdWd": String(state.text.borderWidth)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.text.content = r["txtC"] || "文字";
        state.text.fontSize = parseNumber(r["txtS"], 16, 6, 120);
        state.text.color = readPopupKey(r["txtK"], COLORS, "black");
        state.text.bold = !!r["txtB"];
        state.text.align = readPopupKey(r["txtA"], ALIGN_ITEMS, "left");
        state.text.bgEnabled = !!r["bgEn"];
        state.text.bgColor = readPopupKey(r["bgCl"], COLORS, "yellow");
        state.text.borderEnabled = !!r["bdEn"];
        state.text.borderColor = readPopupKey(r["bdCl"], COLORS, "black");
        state.text.borderWidth = parseNumber(r["bdWd"], 1.5, 0.5, 12);
      },
      description: {
        name: "43PDF 新增文字（支援加框與底色）",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "文字內容與字型",
            align_children: "align_fill",
            elements: [
              { type: "static_text", name: "文字內容（可換行）：" },
              { type: "edit_text", item_id: "txtC", multiline: true, width: 320, height: 64 },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "字級(pt)：" },
                  { type: "edit_text", item_id: "txtS", width: 46 },
                  { type: "static_text", name: "文字色：" },
                  { type: "popup", item_id: "txtK", width: 88 },
                  { type: "check_box", item_id: "txtB", name: "粗體" }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "對齊方式：" },
                  { type: "popup", item_id: "txtA", width: 110 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "文字底色與文字加框",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "啟用文字底色" },
                  { type: "static_text", name: "底色：" },
                  { type: "popup", item_id: "bgCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "啟用文字外框" },
                  { type: "static_text", name: "框色：" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "粗細：" },
                  { type: "edit_text", item_id: "bdWd", width: 40 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "新增到目前頁面", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var sz = estimateTextBoxSize(state.text.content, state.text.fontSize);
    var rect = getPageCenterRect(doc, doc.pageNum, sz.w, sz.h);
    createFreeTextAnnot(doc, doc.pageNum, rect, state.text);
  }

  function cmdStyleSelectedText() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    var targets = [];
    if (sel && sel.length > 0) {
      for (var i = 0; i < sel.length; i++) {
        if (sel[i].type === "FreeText") targets.push(sel[i]);
      }
    }
    if (targets.length === 0) {
      app.alert("請先在頁面上點選至少一個「文字註解（FreeText）」，再執行此功能。", 1, 0, "43PDF 工具");
      return;
    }

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "chgF": false,
          "txtS": String(state.text.fontSize),
          "txtK": makePopupData(COLORS, state.text.color),
          "txtB": state.text.bold,
          "bgEn": state.text.bgEnabled,
          "bgCl": makePopupData(COLORS, state.text.bgColor),
          "bdEn": state.text.borderEnabled,
          "bdCl": makePopupData(COLORS, state.text.borderColor),
          "bdWd": String(state.text.borderWidth)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        this.applyFont = !!r["chgF"];
        state.text.fontSize = parseNumber(r["txtS"], 16, 6, 120);
        state.text.color = readPopupKey(r["txtK"], COLORS, "black");
        state.text.bold = !!r["txtB"];
        state.text.bgEnabled = !!r["bgEn"];
        state.text.bgColor = readPopupKey(r["bgCl"], COLORS, "yellow");
        state.text.borderEnabled = !!r["bdEn"];
        state.text.borderColor = readPopupKey(r["bdCl"], COLORS, "black");
        state.text.borderWidth = parseNumber(r["bdWd"], 1.5, 0.5, 12);
      },
      description: {
        name: "43PDF 修改選取文字樣式（共 " + targets.length + " 個）",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "文字底色與外框（會直接套用到選取物件）",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "開啟文字底色" },
                  { type: "static_text", name: "底色：" },
                  { type: "popup", item_id: "bgCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "開啟文字外框" },
                  { type: "static_text", name: "框色：" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "粗細：" },
                  { type: "edit_text", item_id: "bdWd", width: 40 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "字型樣式（勾選後一併修改）",
            align_children: "align_fill",
            elements: [
              { type: "check_box", item_id: "chgF", name: "同時修改字級／文字顏色／粗體" },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "字級(pt)：" },
                  { type: "edit_text", item_id: "txtS", width: 46 },
                  { type: "static_text", name: "文字色：" },
                  { type: "popup", item_id: "txtK", width: 88 },
                  { type: "check_box", item_id: "txtB", name: "粗體" }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "套用到選取文字", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    for (var j = 0; j < targets.length; j++) {
      var a = targets[j];
      a.fillColor = state.text.bgEnabled ? findColorRgb(state.text.bgColor) : color.transparent;
      a.strokeColor = state.text.borderEnabled ? findColorRgb(state.text.borderColor) : color.transparent;
      a.width = state.text.borderEnabled ? state.text.borderWidth : 0;
      if (dlg.applyFont) {
        var existingText = a.contents || "";
        var alignStr = (a.alignment === 1) ? "center" : ((a.alignment === 2) ? "right" : "left");
        a.richContents = buildRichSpans(existingText, state.text.fontSize, findColorRgb(state.text.color), state.text.bold, alignStr);
      }
    }
  }

  /* ============================================================================
   * 2. 圖案功能、圖案底色、圖案打字
   * ============================================================================ */
  function addCenteredLabelOnRect(doc, pageNum, rect, text, fontSize, colorKey, bold) {
    var nr = normalizeRect(rect);
    var cx = (nr[0] + nr[2]) / 2;
    var cy = (nr[1] + nr[3]) / 2;
    var sz = estimateTextBoxSize(text, fontSize);
    var rot = doc.getPageRotation(pageNum) % 360;
    var rw = (rot === 90 || rot === 270) ? sz.h : Math.min(sz.w, Math.max(40, (nr[2] - nr[0]) - 6));
    var rh = (rot === 90 || rot === 270) ? Math.min(sz.w, Math.max(40, (nr[3] - nr[1]) - 6)) : sz.h;
    var textRect = [cx - rw / 2, cy - rh / 2, cx + rw / 2, cy + rh / 2];
    return createFreeTextAnnot(doc, pageNum, textRect, {
      content: text,
      fontSize: fontSize,
      color: colorKey,
      bold: !!bold,
      align: "center",
      bgEnabled: false,
      bgColor: "white",
      borderEnabled: false,
      borderColor: "black",
      borderWidth: 0
    });
  }

  function cmdAddShape() {
    var doc = getActiveDoc();
    if (!doc) return;

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "shKd": makePopupData(SHAPE_ITEMS, state.shape.kind),
          "stCl": makePopupData(COLORS, state.shape.strokeColor),
          "stWd": String(state.shape.strokeWidth),
          "flEn": state.shape.fillEnabled,
          "flCl": makePopupData(COLORS, state.shape.fillColor),
          "opac": String(state.shape.opacity),
          "shW":  String(state.shape.widthPt),
          "shH":  String(state.shape.heightPt),
          "lbTx": state.shape.labelText,
          "lbCl": makePopupData(COLORS, state.shape.textColor),
          "lbSz": String(state.shape.fontSize)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.shape.kind = readPopupKey(r["shKd"], SHAPE_ITEMS, "rect");
        state.shape.strokeColor = readPopupKey(r["stCl"], COLORS, "blue");
        state.shape.strokeWidth = parseNumber(r["stWd"], 2, 0.5, 20);
        state.shape.fillEnabled = !!r["flEn"];
        state.shape.fillColor = readPopupKey(r["flCl"], COLORS, "sky");
        state.shape.opacity = parseNumber(r["opac"], 100, 10, 100);
        state.shape.widthPt = parseNumber(r["shW"], 160, 20, 800);
        state.shape.heightPt = parseNumber(r["shH"], 90, 20, 800);
        state.shape.labelText = r["lbTx"] || "";
        state.shape.textColor = readPopupKey(r["lbCl"], COLORS, "black");
        state.shape.fontSize = parseNumber(r["lbSz"], 14, 6, 96);
      },
      description: {
        name: "43PDF 新增圖案（支援圖案底色與圖案打字）",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "圖案類型與框線",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "圖案：" },
                  { type: "popup", item_id: "shKd", width: 170 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "框線色：" },
                  { type: "popup", item_id: "stCl", width: 88 },
                  { type: "static_text", name: "粗細(pt)：" },
                  { type: "edit_text", item_id: "stWd", width: 42 },
                  { type: "static_text", name: "透明度(%)：" },
                  { type: "edit_text", item_id: "opac", width: 42 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "flEn", name: "啟用圖案底色" },
                  { type: "static_text", name: "底色：" },
                  { type: "popup", item_id: "flCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "預設寬(pt)：" },
                  { type: "edit_text", item_id: "shW", width: 52 },
                  { type: "static_text", name: "高(pt)：" },
                  { type: "edit_text", item_id: "shH", width: 52 },
                  { type: "static_text", name: "（建立後可自由拖曳縮放）" }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "圖案打字（選填，留白則只畫圖案）",
            align_children: "align_fill",
            elements: [
              { type: "edit_text", item_id: "lbTx", multiline: true, width: 320, height: 42 },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "文字色：" },
                  { type: "popup", item_id: "lbCl", width: 88 },
                  { type: "static_text", name: "字級(pt)：" },
                  { type: "edit_text", item_id: "lbSz", width: 46 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "新增到目前頁面", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var pageNum = doc.pageNum;
    var kind = state.shape.kind;
    var strokeRgb = findColorRgb(state.shape.strokeColor);
    var fillRgb = state.shape.fillEnabled ? findColorRgb(state.shape.fillColor) : color.transparent;
    var opacity = state.shape.opacity / 100.0;
    var labelTrim = String(state.shape.labelText || "").replace(/^\s+|\s+$/g, "");

    if (kind === "indexmark") {
      var dia = Math.max(40, Math.min(state.shape.widthPt, state.shape.heightPt));
      var rectIdx = getPageCenterRect(doc, pageNum, dia, dia);
      var nrIdx = normalizeRect(rectIdx);
      var idxCircle = doc.addAnnot({
        page: pageNum,
        type: "Circle",
        name: makeUniqueId("43PDF_IDX"),
        author: "43PDF",
        rect: nrIdx,
        strokeColor: strokeRgb,
        fillColor: fillRgb,
        width: state.shape.strokeWidth,
        opacity: opacity
      });
      // 中線（對齊工程圖索引符號風格）並自動群組綁定至圓形
      var midY = (nrIdx[1] + nrIdx[3]) / 2;
      var idxLine = doc.addAnnot({
        page: pageNum,
        type: "Line",
        name: makeUniqueId("43PDF_IDXL"),
        author: "43PDF",
        points: [[nrIdx[0] + 2, midY], [nrIdx[2] - 2, midY]],
        strokeColor: strokeRgb,
        width: Math.max(1, state.shape.strokeWidth * 0.8),
        opacity: opacity
      });
      bindToGroup(idxLine, idxCircle.name);
      if (labelTrim.length > 0) {
        var idxTxt = addCenteredLabelOnRect(doc, pageNum, nrIdx, state.shape.labelText, state.shape.fontSize, state.shape.textColor, true);
        bindToGroup(idxTxt, idxCircle.name);
      }
      return;
    }

    var rect = getPageCenterRect(doc, pageNum, state.shape.widthPt, state.shape.heightPt);
    var nr = normalizeRect(rect);

    if (kind === "line" || kind === "arrow") {
      var midLineY = (nr[1] + nr[3]) / 2;
      var lineAnnot = doc.addAnnot({
        page: pageNum,
        type: "Line",
        name: makeUniqueId("43PDF_LINE"),
        author: "43PDF",
        points: [[nr[0], midLineY], [nr[2], midLineY]],
        strokeColor: strokeRgb,
        width: state.shape.strokeWidth,
        opacity: opacity,
        arrowBegin: "None",
        arrowEnd: (kind === "arrow") ? "OpenArrow" : "None"
      });
      if (labelTrim.length > 0) {
        var lineTxt = addCenteredLabelOnRect(doc, pageNum, [nr[0], midLineY + 4, nr[2], midLineY + 34], state.shape.labelText, state.shape.fontSize, state.shape.textColor, false);
        bindToGroup(lineTxt, lineAnnot.name);
      }
      return;
    }

    // 方形 + 有打字 + 100% 不透明：直接用單一原生 FreeText（圖案與文字合為一體，拖曳最方便！）
    if (kind === "rect" && labelTrim.length > 0 && state.shape.opacity === 100) {
      createFreeTextAnnot(doc, pageNum, nr, {
        content: state.shape.labelText,
        fontSize: state.shape.fontSize,
        color: state.shape.textColor,
        bold: false,
        align: "center",
        bgEnabled: state.shape.fillEnabled,
        bgColor: state.shape.fillColor,
        borderEnabled: true,
        borderColor: state.shape.strokeColor,
        borderWidth: state.shape.strokeWidth,
        opacity: opacity
      });
      return;
    }

    var annotType = (kind === "circle") ? "Circle" : "Square";
    var props = {
      page: pageNum,
      type: annotType,
      name: makeUniqueId("43PDF_SHP"),
      author: "43PDF",
      rect: nr,
      strokeColor: strokeRgb,
      fillColor: fillRgb,
      width: state.shape.strokeWidth,
      opacity: opacity
    };
    if (kind === "cloud") {
      props.borderEffectStyle = "C";
      props.borderEffectIntensity = 2;
    }
    var shpAnnot = doc.addAnnot(props);

    if (labelTrim.length > 0) {
      var shpTxt = addCenteredLabelOnRect(doc, pageNum, nr, state.shape.labelText, state.shape.fontSize, state.shape.textColor, false);
      bindToGroup(shpTxt, shpAnnot.name);
    }
  }

  function cmdTypeInSelectedShape() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    if (!sel || sel.length === 0) {
      app.alert("請先在頁面上點選一個圖案（矩形、圓形、雲型線等），再執行「圖案內打字」。", 1, 0, "43PDF 工具");
      return;
    }
    var root = getGroupRootAnnot(doc, sel[0]);
    var txt = app.response({
      cQuestion: "請輸入要置中放進選取圖案內的文字（會自動與圖案群組綁定，拖曳時一起移動）：",
      cTitle: "43PDF 圖案打字",
      cDefault: state.shape.labelText || ""
    });
    if (txt === null || txt === "") return;
    state.shape.labelText = txt;
    var txtAnnot = addCenteredLabelOnRect(doc, root.page, root.rect, txt, state.shape.fontSize, state.shape.textColor, false);
    bindToGroup(txtAnnot, root.name);
  }

  function cmdStyleSelectedShape() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    if (!sel || sel.length === 0) {
      app.alert("請先點選至少一個圖案或線條註解，再執行樣式修改。", 1, 0, "43PDF 工具");
      return;
    }

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "stCl": makePopupData(COLORS, state.shape.strokeColor),
          "stWd": String(state.shape.strokeWidth),
          "flEn": state.shape.fillEnabled,
          "flCl": makePopupData(COLORS, state.shape.fillColor),
          "opac": String(state.shape.opacity)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.shape.strokeColor = readPopupKey(r["stCl"], COLORS, "blue");
        state.shape.strokeWidth = parseNumber(r["stWd"], 2, 0.5, 20);
        state.shape.fillEnabled = !!r["flEn"];
        state.shape.fillColor = readPopupKey(r["flCl"], COLORS, "sky");
        state.shape.opacity = parseNumber(r["opac"], 100, 10, 100);
      },
      description: {
        name: "43PDF 修改選取圖案底色／框線（共 " + sel.length + " 個）",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "框線色：" },
              { type: "popup", item_id: "stCl", width: 88 },
              { type: "static_text", name: "粗細(pt)：" },
              { type: "edit_text", item_id: "stWd", width: 42 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "flEn", name: "啟用圖案底色" },
              { type: "static_text", name: "底色：" },
              { type: "popup", item_id: "flCl", width: 96 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "透明度(%)：" },
              { type: "edit_text", item_id: "opac", width: 52 }
            ]
          },
          { type: "ok_cancel", ok_name: "套用到選取圖案", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var strokeRgb = findColorRgb(state.shape.strokeColor);
    var fillRgb = state.shape.fillEnabled ? findColorRgb(state.shape.fillColor) : color.transparent;
    var op = state.shape.opacity / 100.0;
    for (var i = 0; i < sel.length; i++) {
      try {
        sel[i].strokeColor = strokeRgb;
        sel[i].width = state.shape.strokeWidth;
        sel[i].opacity = op;
        if (sel[i].type === "Square" || sel[i].type === "Circle" || sel[i].type === "Polygon" || sel[i].type === "FreeText") {
          sel[i].fillColor = fillRgb;
        }
      } catch (e) {}
    }
  }

  /* ============================================================================
   * 3. 畫筆功能與螢光筆功能
   * ============================================================================ */
  function cmdPenTool() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    var hasSel = (sel && sel.length > 0);

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "pCol": makePopupData(COLORS, state.pen.color),
          "pWid": String(state.pen.width),
          "pOpa": String(state.pen.opacity),
          "pApp": hasSel
        });
        dialog.enable({ "pApp": hasSel });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.pen.color = readPopupKey(r["pCol"], COLORS, "blue");
        state.pen.width = parseNumber(r["pWid"], 2.5, 0.5, 30);
        state.pen.opacity = parseNumber(r["pOpa"], 100, 10, 100);
        this.applyToSel = !!r["pApp"];
      },
      description: {
        name: "43PDF 畫筆工具設定",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "畫筆顏色：" },
              { type: "popup", item_id: "pCol", width: 96 },
              { type: "static_text", name: "粗細(pt)：" },
              { type: "edit_text", item_id: "pWid", width: 46 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "不透明度(%)：" },
              { type: "edit_text", item_id: "pOpa", width: 46 }
            ]
          },
          {
            type: "check_box",
            item_id: "pApp",
            name: hasSel ? ("將此畫筆樣式套用到目前選取的 " + sel.length + " 個筆畫／線條") : "（若先選取筆畫，可在此直接批次改色／改粗細）"
          },
          { type: "static_text", name: "提示：按下確定後會自動切換成 Acrobat 原生自由畫筆（鉛筆）工具。" },
          { type: "ok_cancel", ok_name: "確定並啟動畫筆", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    if (dlg.applyToSel && hasSel) {
      var rgb = findColorRgb(state.pen.color);
      var op = state.pen.opacity / 100.0;
      for (var i = 0; i < sel.length; i++) {
        try {
          sel[i].strokeColor = rgb;
          sel[i].width = state.pen.width;
          sel[i].opacity = op;
        } catch (e) {}
      }
      return;
    }
    safeExecMenuItem(
      ["Annots:Tool:InkMenuItem", "Annots:Tool:PencilMenuItem"],
      "請點選 Acrobat 上方「註解 → 繪圖工具（鉛筆）」即可直接手繪，畫完後選取筆畫再執行本功能即可一鍵套用 43PDF 顏色與粗細。"
    );
  }

  function cmdHighlighterTool() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    var hasSel = (sel && sel.length > 0);
    var modes = [
      { key: "text_hl",   label: "啟動 Acrobat 原生文字螢光筆工具" },
      { key: "free_band", label: "在頁面新增一條半透明「自由螢光色帶」（適合掃描／CAD圖面）" },
      { key: "apply_sel", label: "將目前選取的筆畫／矩形轉成半透明螢光標記" }
    ];
    var defaultMode = hasSel ? "apply_sel" : "free_band";

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "hMod": makePopupData(modes, defaultMode),
          "hCol": makePopupData(COLORS, state.highlight.color),
          "hWid": String(state.highlight.width),
          "hOpa": String(state.highlight.opacity)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        this.mode = readPopupKey(r["hMod"], modes, defaultMode);
        state.highlight.color = readPopupKey(r["hCol"], COLORS, "yellow");
        state.highlight.width = parseNumber(r["hWid"], 16, 4, 80);
        state.highlight.opacity = parseNumber(r["hOpa"], 40, 10, 90);
      },
      description: {
        name: "43PDF 螢光筆工具（支援掃描圖／工程圖）",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "動作模式：" },
          { type: "popup", item_id: "hMod", width: 340 },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "螢光色：" },
              { type: "popup", item_id: "hCol", width: 96 },
              { type: "static_text", name: "寬度(pt)：" },
              { type: "edit_text", item_id: "hWid", width: 46 },
              { type: "static_text", name: "透明度(%)：" },
              { type: "edit_text", item_id: "hOpa", width: 46 }
            ]
          },
          { type: "ok_cancel", ok_name: "執行", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var rgb = findColorRgb(state.highlight.color);
    var op = state.highlight.opacity / 100.0;

    if (dlg.mode === "text_hl") {
      safeExecMenuItem(
        ["Annots:Tool:HighlightMenuItem", "Annots:Tool:HighLightMenuItem"],
        "請點選 Acrobat 上方「註解 → 醒目提示文字（螢光筆）」。"
      );
      return;
    }

    if (dlg.mode === "apply_sel") {
      if (!hasSel) {
        app.alert("目前沒有選取任何筆畫或圖案註解。", 1, 0, "43PDF 工具");
        return;
      }
      for (var i = 0; i < sel.length; i++) {
        try {
          sel[i].strokeColor = rgb;
          sel[i].opacity = op;
          if (sel[i].type === "Ink" || sel[i].type === "Line") {
            sel[i].width = state.highlight.width;
          } else if (sel[i].type === "Square" || sel[i].type === "Circle") {
            sel[i].fillColor = rgb;
            sel[i].strokeColor = color.transparent;
            sel[i].width = 0;
          }
        } catch (e) {}
      }
      return;
    }

    // 自由螢光色帶：無框半透明矩形，CAD／掃描檔沒文字層也能完美拖曳標重點！
    var rect = getPageCenterRect(doc, doc.pageNum, 180, state.highlight.width);
    doc.addAnnot({
      page: doc.pageNum,
      type: "Square",
      name: makeUniqueId("43PDF_HL"),
      author: "43PDF",
      rect: normalizeRect(rect),
      strokeColor: color.transparent,
      fillColor: rgb,
      width: 0,
      opacity: op
    });
  }

  /* ============================================================================
   * 4. 匯入圖片、圖片加外框、修改圖片外框、圖片裁切整合
   *    - 匯入圖片時將「照片 + (選配)左下角相機日期章」直接合體進同一張圖片物件，
   *      外框則直接掛在圖片物件本身，移動／縮放時外框與日期 100% 跟著圖片走！
   *    - 對既有的 Acrobat 圖章／註解加外框與日期時，自動設為 Acrobat 原生群組
   *      （inReplyTo + replyType:"Group"），拖曳縮放刪除全部一起動作！
   * ============================================================================ */
  var trustedImportImage = app.trustedFunction(function (doc, opts, dateStr) {
    app.beginPriv();
    var tmpDoc = null;
    try {
      var imgId = String(new Date().getTime()) + "_" + Math.floor(Math.random() * 1000);
      var pageNum = doc.pageNum;
      var rot = doc.getPageRotation(pageNum) % 360;
      var w = opts.targetW;
      var h = opts.targetH;
      var iconName = makeUniqueId("P43Icon");
      var fusedDate = false;
      var savedClean = false;

      // 優先透過暫存 1 頁 PDF 合成：保留乾淨原圖檔供日後切換／改日期，並把日期直接融合進圖片內！
      try {
        var userRoot = app.getPath("user", "root");
        var cleanPath = joinAcroPath(userRoot, "_43pdf_img_" + imgId + ".pdf");
        var stampedPath = joinAcroPath(userRoot, "_43pdf_img_" + imgId + "_d.pdf");

        tmpDoc = app.newDoc(w, h);
        var rc = tmpDoc.importIcon("src");
        if (rc !== 0) {
          tmpDoc.closeDoc(true);
          tmpDoc = null;
          return { ok: false, canceled: (rc === -1), code: rc };
        }
        var tf = tmpDoc.addField("bg", "button", 0, [0, 0, w, h]);
        tf.buttonPosition = position.iconOnly;
        tf.buttonSetIcon(tmpDoc.getIcon("src"));
        tf.buttonScaleWhen = scaleWhen.always;
        tf.buttonScaleHow = scaleHow.proportional;
        tf.fillColor = color.transparent;
        tf.strokeColor = color.transparent;
        tf.lineWidth = 0;
        tmpDoc.flattenPages();
        tmpDoc.saveAs(cleanPath);
        savedClean = true;

        var importPath = cleanPath;
        if (dateStr) {
          addCameraDateStampOnRect(tmpDoc, 0, [0, 0, w, h], dateStr, "camorg", true, "black");
          tmpDoc.flattenPages();
          tmpDoc.saveAs(stampedPath);
          importPath = stampedPath;
          fusedDate = true;
        }
        tmpDoc.closeDoc(true);
        tmpDoc = null;

        var rcImp = doc.importIcon(iconName, importPath, 0);
        if (rcImp !== 0) {
          throw new Error("importIcon composite failed: " + rcImp);
        }
      } catch (compErr) {
        if (tmpDoc) {
          try { tmpDoc.closeDoc(true); } catch (eClose) {}
          tmpDoc = null;
        }
        try { console.println("43PDF composite fallback: " + compErr); } catch (eLog) {}
        var rcFallback = doc.importIcon(iconName);
        if (rcFallback !== 0) {
          return { ok: false, canceled: (rcFallback === -1), code: rcFallback };
        }
      }

      var iconObj = doc.getIcon(iconName);
      var rect = getPageCenterRect(doc, pageNum, w, h);
      var fieldName = makeUniqueId("43PDF_IMG");
      var f = doc.addField(fieldName, "button", pageNum, rect);
      f.buttonPosition = position.iconOnly;
      f.buttonSetIcon(iconObj);
      f.buttonScaleWhen = scaleWhen.always;
      f.buttonScaleHow = scaleHow.proportional;
      f.rotation = rot;
      f.fillColor = color.transparent;
      f.strokeColor = opts.borderEnabled ? findColorRgb(opts.borderColor) : color.transparent;
      f.lineWidth = opts.borderEnabled ? opts.borderWidth : 0;
      f.borderStyle = border.s;
      f.highlight = highlight.n;
      f.display = display.visible;
      f.userName = savedClean ? ("43PDF_IMG|id=" + imgId + "|w=" + w + "|h=" + h) : "43PDF 匯入圖片";
      state.lastImageFieldName = fieldName;
      state.lastImagePage = pageNum;
      return { ok: true, fieldName: fieldName, pageNum: pageNum, rect: f.rect, fusedDate: fusedDate };
    } finally {
      if (tmpDoc) {
        try { tmpDoc.closeDoc(true); } catch (eFin) {}
      }
      app.endPriv();
    }
  });

  // 事後對已匯入的 43PDF 圖片「加上／更新／移除」內嵌日期章（直接替換圖片圖示，日期永遠跟著圖片走！）
  var trustedUpdateFieldDateStamp = app.trustedFunction(function (doc, field, dateStr, textColorKey, bgEnabled, bgColorKey) {
    app.beginPriv();
    var tmpDoc = null;
    try {
      var meta = parseImgFieldMeta(field);
      if (!meta) return false;
      var userRoot = app.getPath("user", "root");
      var cleanPath = joinAcroPath(userRoot, "_43pdf_img_" + meta.id + ".pdf");
      var targetPath = cleanPath;

      if (dateStr) {
        var stampedPath = joinAcroPath(userRoot, "_43pdf_img_" + meta.id + "_d.pdf");
        tmpDoc = app.openDoc({ cPath: cleanPath, bHidden: true });
        var box = tmpDoc.getPageBox("Crop", 0);
        addCameraDateStampOnRect(tmpDoc, 0, [box[0], box[3], box[2], box[1]], dateStr, textColorKey, bgEnabled, bgColorKey);
        tmpDoc.flattenPages();
        tmpDoc.saveAs(stampedPath);
        tmpDoc.closeDoc(true);
        tmpDoc = null;
        targetPath = stampedPath;
      }

      var iconName = makeUniqueId("P43IconUpd");
      var rc = doc.importIcon(iconName, targetPath, 0);
      if (rc !== 0) return false;
      field.buttonSetIcon(doc.getIcon(iconName));
      return true;
    } catch (err) {
      try { console.println("43PDF updateFieldDateStamp err: " + err); } catch (e2) {}
      return false;
    } finally {
      if (tmpDoc) {
        try { tmpDoc.closeDoc(true); } catch (eFin) {}
      }
      app.endPriv();
    }
  });

  function get43PdfImageFieldsOnPage(doc, pageNum) {
    var list = [];
    for (var i = 0; i < doc.numFields; i++) {
      var fn = doc.getNthFieldName(i);
      if (fn.indexOf("43PDF_IMG_") === 0) {
        var f = doc.getField(fn);
        if (f && f.page === pageNum) {
          list.push(f);
        }
      }
    }
    return list;
  }

  function addCameraDateStampOnRect(doc, pageNum, targetRect, dateStr, textColorKey, bgEnabled, bgColorKey, parentRootName) {
    var nr = normalizeRect(targetRect);
    var h = nr[3] - nr[1];
    var w = nr[2] - nr[0];
    var rot = doc.getPageRotation(pageNum) % 360;
    var visualH = (rot === 90 || rot === 270) ? w : h;
    var fontPt = Math.max(9, Math.min(28, Math.round(visualH * 0.065)));
    var pad = Math.max(4, Math.round(fontPt * 0.45));
    var boxW = Math.max(70, Math.round(dateStr.length * fontPt * 0.68 + 14));
    var boxH = Math.round(fontPt * 1.45 + 6);

    var dRect;
    if (rot === 90) {
      dRect = [nr[2] - pad - boxH, nr[1] + pad, nr[2] - pad, nr[1] + pad + boxW];
    } else if (rot === 180) {
      dRect = [nr[2] - pad - boxW, nr[3] - pad - boxH, nr[2] - pad, nr[3] - pad];
    } else if (rot === 270) {
      dRect = [nr[0] + pad, nr[3] - pad - boxW, nr[0] + pad + boxH, nr[3] - pad];
    } else {
      dRect = [nr[0] + pad, nr[1] + pad, nr[0] + pad + boxW, nr[1] + pad + boxH];
    }

    // 若所屬群組裡已經有舊的 43PDF 日期章，直接原地更新不重複疊加
    if (parentRootName) {
      var oldDate = findGroupChildByPrefix(doc, pageNum, parentRootName, "43PDF_DATE_");
      if (oldDate) {
        try { oldDate.destroy(); } catch (eDel) {}
      }
    }

    var props = {
      page: pageNum,
      type: "FreeText",
      name: makeUniqueId("43PDF_DATE"),
      author: "43PDF",
      rect: normalizeRect(dRect),
      rotate: rot,
      strokeColor: color.transparent,
      width: 0,
      fillColor: bgEnabled ? findColorRgb(bgColorKey) : color.transparent,
      opacity: bgEnabled ? 0.72 : 1.0,
      alignment: 0,
      richContents: [{
        text: dateStr,
        textColor: findColorRgb(textColorKey),
        textSize: fontPt,
        fontFamily: ["Consolas", "Courier New", "Microsoft JhengHei", "monospace"],
        fontWeight: 700,
        alignment: "left"
      }]
    };
    if (parentRootName) {
      props.inReplyTo = parentRootName;
      props.replyType = "Group";
    }
    var created = doc.addAnnot(props);
    if (parentRootName) {
      bindToGroup(created, parentRootName);
    }
    return created;
  }

  function cmdImportImage() {
    var doc = getActiveDoc();
    if (!doc) return;

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "imW":  String(state.image.targetW),
          "imH":  String(state.image.targetH),
          "bdEn": state.image.borderEnabled,
          "bdCl": makePopupData(COLORS, state.image.borderColor),
          "bdWd": String(state.image.borderWidth),
          "dtEn": state.image.addDateStamp,
          "dtFm": makePopupData(DATE_FMT_ITEMS, state.image.dateFormat)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.image.targetW = parseNumber(r["imW"], 180, 24, 1000);
        state.image.targetH = parseNumber(r["imH"], 135, 24, 1000);
        state.image.borderEnabled = !!r["bdEn"];
        state.image.borderColor = readPopupKey(r["bdCl"], COLORS, "black");
        state.image.borderWidth = parseNumber(r["bdWd"], 2, 1, 10);
        state.image.addDateStamp = !!r["dtEn"];
        state.image.dateFormat = readPopupKey(r["dtFm"], DATE_FMT_ITEMS, "ad_slash");
      },
      description: {
        name: "43PDF 匯入圖片（外框與日期自動融合跟著圖片走）",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "圖片尺寸（等比例自動縮放，匯入後可調整位置大小）",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "框寬(pt)：" },
                  { type: "edit_text", item_id: "imW", width: 56 },
                  { type: "static_text", name: "框高(pt)：" },
                  { type: "edit_text", item_id: "imH", width: 56 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "圖片加外框（外框內建於圖片本身，拖曳縮放自動同步）",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "自動加上外框" },
                  { type: "static_text", name: "框色：" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "粗細(pt)：" },
                  { type: "edit_text", item_id: "bdWd", width: 42 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "相機日期章（融合於照片左下角，跟著照片一起移動縮放）",
            align_children: "align_fill",
            elements: [
              { type: "check_box", item_id: "dtEn", name: "匯入時直接把今天日期融進照片左下角" },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "日期格式：" },
                  { type: "popup", item_id: "dtFm", width: 220 }
                ]
              }
            ]
          },
          { type: "static_text", name: "提示：若匯入前想自由裁切照片或貼上截圖，可先開「43pdf_image_cropper.html」裁好再選檔。" },
          { type: "ok_cancel", ok_name: "選擇圖片檔並匯入...", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var dStr = state.image.addDateStamp ? formatDateString(state.image.dateFormat, "") : "";
    var res = trustedImportImage(doc, state.image, dStr);
    if (!res || !res.ok) {
      if (res && !res.canceled) {
        app.alert("匯入圖片失敗（代碼：" + res.code + "）。請確認圖片格式為 JPG / PNG / PDF。", 0, 0, "43PDF 工具");
      }
      return;
    }
    if (dStr && !res.fusedDate) {
      addCameraDateStampOnRect(doc, res.pageNum, res.rect, dStr, "camorg", true, "black");
    }
    // 自動嘗試切換為物件選取工具，讓使用者可直接拖曳縮放圖片
    safeExecMenuItem(["SelectObjectTool", "Forms:Tool:SelectObject"], null);
    app.alert(
      "圖片已匯入本頁！（外框與日期已與圖片合為一體，移動縮放會自動同步）\n\n" +
      "小技巧：\n• 直接用「選取物件工具」或右側「準備表單」即可拖曳與縮放圖片。\n• 事後隨時可用「43PDF 工具 → 修改外框 / 標日期」調整或移除外框與日期。",
      3, 0, "43PDF 工具"
    );
  }

  function cmdImageBorderStyle() {
    var doc = getActiveDoc();
    if (!doc) return;
    var pageNum = doc.pageNum;
    var imgs = get43PdfImageFieldsOnPage(doc, pageNum);
    var sel = doc.selectedAnnots;
    var hasSelAnnot = (sel && sel.length > 0);

    if (imgs.length === 0 && !hasSelAnnot) {
      app.alert("本頁找不到 43PDF 匯入圖片，也未選取任何圖章／註解物件。", 1, 0, "43PDF 工具");
      return;
    }

    var scopeItems = [];
    if (hasSelAnnot) scopeItems.push({ key: "sel_annot", label: "目前選取的註解／圖章（" + sel.length + " 個，自動群組跟隨）" });
    if (imgs.length > 0) scopeItems.push({ key: "page_imgs", label: "本頁全部 43PDF 匯入圖片（" + imgs.length + " 張）" });
    if (state.lastImageFieldName && doc.getField(state.lastImageFieldName)) {
      scopeItems.push({ key: "last_img", label: "剛剛匯入的最後一張圖片" });
    }

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "scp":  makePopupData(scopeItems, scopeItems[0].key),
          "bdEn": state.image.borderEnabled,
          "bdCl": makePopupData(COLORS, state.image.borderColor),
          "bdWd": String(state.image.borderWidth)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        this.scope = readPopupKey(r["scp"], scopeItems, scopeItems[0].key);
        state.image.borderEnabled = !!r["bdEn"];
        state.image.borderColor = readPopupKey(r["bdCl"], COLORS, "black");
        state.image.borderWidth = parseNumber(r["bdWd"], 2, 1, 10);
      },
      description: {
        name: "43PDF 圖片／圖章加外框（自動綁定跟隨移動）",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "套用對象：" },
          { type: "popup", item_id: "scp", width: 320 },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "bdEn", name: "顯示外框（取消勾選＝移除外框）" },
              { type: "static_text", name: "框色：" },
              { type: "popup", item_id: "bdCl", width: 88 },
              { type: "static_text", name: "粗細(pt)：" },
              { type: "edit_text", item_id: "bdWd", width: 42 }
            ]
          },
          { type: "ok_cancel", ok_name: "套用外框", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var rgb = state.image.borderEnabled ? findColorRgb(state.image.borderColor) : color.transparent;
    var wd = state.image.borderEnabled ? state.image.borderWidth : 0;

    if (dlg.scope === "page_imgs") {
      for (var i = 0; i < imgs.length; i++) {
        imgs[i].strokeColor = rgb;
        imgs[i].lineWidth = wd;
        imgs[i].borderStyle = border.s;
      }
    } else if (dlg.scope === "last_img") {
      var lf = doc.getField(state.lastImageFieldName);
      if (lf) {
        lf.strokeColor = rgb;
        lf.lineWidth = wd;
        lf.borderStyle = border.s;
      }
    } else if (dlg.scope === "sel_annot" && hasSelAnnot) {
      // 對圖章等註解：建立精準外框矩形並自動「群組」綁定至圖章本體，移動縮放刪除永遠一起動作！
      var handledRoots = {};
      for (var j = 0; j < sel.length; j++) {
        var root = getGroupRootAnnot(doc, sel[j]);
        if (handledRoots[root.name]) continue;
        handledRoots[root.name] = true;

        if (root.type === "Stamp") {
          var existingFrm = findGroupChildByPrefix(doc, root.page, root.name, "43PDF_FRM_");
          if (!state.image.borderEnabled) {
            if (existingFrm) {
              try { existingFrm.destroy(); } catch (eDel) {}
            }
          } else if (existingFrm) {
            existingFrm.rect = normalizeRect(root.rect);
            existingFrm.strokeColor = rgb;
            existingFrm.width = wd;
            bindToGroup(existingFrm, root.name);
          } else {
            var frmAnnot = doc.addAnnot({
              page: root.page,
              type: "Square",
              name: makeUniqueId("43PDF_FRM"),
              author: "43PDF",
              rect: normalizeRect(root.rect),
              strokeColor: rgb,
              fillColor: color.transparent,
              width: wd,
              inReplyTo: root.name,
              replyType: "Group"
            });
            bindToGroup(frmAnnot, root.name);
          }
        } else {
          try {
            root.strokeColor = rgb;
            root.width = wd;
          } catch (e) {}
        }
      }
    }
  }

  function cmdCropImageGuide() {
    var doc = getActiveDoc();
    if (!doc) return;
    var opened = safeExecMenuItem(["Editing:EditTool", "TouchUp:ObjectTool"], null);
    app.alert(
      "43PDF 圖片裁切方式（兩種最順手的方法）：\n\n" +
      "【方法 1：Acrobat 原生裁切已內嵌圖片】\n" +
      "1. 點右側工具列「編輯 PDF」" + (opened ? "（已為您嘗試切換）" : "") + "。\n" +
      "2. 點一下頁面上的圖片 → 右側物件欄點「✂ 裁切影像」，直接拉邊框裁切即可。\n\n" +
      "【方法 2：匯入前自由裁切／貼上截圖】\n" +
      "直接雙擊開啟 43PDF 外掛資料夾裡的「43pdf_image_cropper.html」（免安裝、離線可用）：\n" +
      "支援 Ctrl+V 直接貼截圖、滑鼠拉框裁切、預覽外框與相機日期章，存出 PNG 後再點「43PDF 匯入圖片」即可！",
      3, 0, "43PDF 圖片裁切說明"
    );
  }

  /* ============================================================================
   * 5. 標日期功能（照片左下角相機日期章自動跟隨 ＋ 報價單獨立日期章）
   * ============================================================================ */
  function cmdDateStamp() {
    var doc = getActiveDoc();
    if (!doc) return;
    var pageNum = doc.pageNum;
    var sel = doc.selectedAnnots;
    var imgs = get43PdfImageFieldsOnPage(doc, pageNum);

    var modeItems = [
      { key: "standalone",      label: "在目前頁面新增「獨立日期章」" },
      { key: "camera_selected", label: "在「選取的圖章／註解」左下角標相機日期（自動群組跟隨）" + (sel && sel.length ? ("〔已選 " + sel.length + " 個〕") : "") },
      { key: "camera_page_img", label: "在「本頁 43PDF 匯入圖片」左下角融合相機日期（跟隨縮放）〔" + imgs.length + " 張〕" },
      { key: "remove_date",     label: "移除「選取圖章群組」或「本頁 43PDF 圖片」的相機日期章" }
    ];
    var initMode = (sel && sel.length > 0) ? "camera_selected" : (imgs.length > 0 ? "camera_page_img" : "standalone");

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "dMod": makePopupData(modeItems, initMode),
          "dFmt": makePopupData(DATE_FMT_ITEMS, state.dateStamp.format),
          "dCus": state.dateStamp.customDate,
          "dSiz": String(state.dateStamp.fontSize),
          "dCol": makePopupData(COLORS, state.dateStamp.textColor),
          "bgEn": state.dateStamp.bgEnabled,
          "bgCl": makePopupData(COLORS, state.dateStamp.bgColor),
          "bdEn": state.dateStamp.borderEnabled,
          "bdCl": makePopupData(COLORS, state.dateStamp.borderColor)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.dateStamp.mode = readPopupKey(r["dMod"], modeItems, initMode);
        state.dateStamp.format = readPopupKey(r["dFmt"], DATE_FMT_ITEMS, "ad_slash");
        state.dateStamp.customDate = r["dCus"] || "";
        state.dateStamp.fontSize = parseNumber(r["dSiz"], 12, 6, 72);
        state.dateStamp.textColor = readPopupKey(r["dCol"], COLORS, "camorg");
        state.dateStamp.bgEnabled = !!r["bgEn"];
        state.dateStamp.bgColor = readPopupKey(r["bgCl"], COLORS, "black");
        state.dateStamp.borderEnabled = !!r["bdEn"];
        state.dateStamp.borderColor = readPopupKey(r["bdCl"], COLORS, "red");
      },
      description: {
        name: "43PDF 標日期功能（日期自動跟隨圖片／圖章）",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "標註模式：" },
          { type: "popup", item_id: "dMod", width: 390 },
          {
            type: "cluster",
            name: "日期內容與格式",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "格式：" },
                  { type: "popup", item_id: "dFmt", width: 220 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "指定日期（留白＝今天）：" },
                  { type: "edit_text", item_id: "dCus", width: 120 },
                  { type: "static_text", name: "例：2026/12/03 或 115/12/03" }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "外觀樣式（獨立日期章可調整全部項目）",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "字級(pt)：" },
                  { type: "edit_text", item_id: "dSiz", width: 42 },
                  { type: "static_text", name: "文字色：" },
                  { type: "popup", item_id: "dCol", width: 92 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "深色／底色襯托" },
                  { type: "popup", item_id: "bgCl", width: 88 },
                  { type: "check_box", item_id: "bdEn", name: "外框" },
                  { type: "popup", item_id: "bdCl", width: 88 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "套用日期章", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var dateStr = formatDateString(state.dateStamp.format, state.dateStamp.customDate);

    if (state.dateStamp.mode === "remove_date") {
      var removedCnt = 0;
      if (sel && sel.length > 0) {
        var seenRm = {};
        for (var r1 = 0; r1 < sel.length; r1++) {
          var rt = getGroupRootAnnot(doc, sel[r1]);
          if (seenRm[rt.name]) continue;
          seenRm[rt.name] = true;
          var oldD = findGroupChildByPrefix(doc, rt.page, rt.name, "43PDF_DATE_");
          if (oldD) {
            try { oldD.destroy(); removedCnt++; } catch (eR) {}
          }
        }
      }
      if (imgs.length > 0 && removedCnt === 0) {
        for (var r2 = 0; r2 < imgs.length; r2++) {
          if (trustedUpdateFieldDateStamp(doc, imgs[r2], "", "camorg", true, "black")) {
            removedCnt++;
          }
        }
      }
      app.alert(removedCnt > 0 ? ("已移除 " + removedCnt + " 個相機日期章。") : "找不到可移除的 43PDF 相機日期章。", 3, 0, "43PDF 工具");
      return;
    }

    if (state.dateStamp.mode === "camera_selected") {
      if (!sel || sel.length === 0) {
        app.alert("目前沒有選取任何註解或圖章，請先點選圖片／圖章再執行。", 1, 0, "43PDF 工具");
        return;
      }
      var seenDates = {};
      for (var i = 0; i < sel.length; i++) {
        var rootA = getGroupRootAnnot(doc, sel[i]);
        if (seenDates[rootA.name]) continue;
        seenDates[rootA.name] = true;
        addCameraDateStampOnRect(
          doc, rootA.page, rootA.rect, dateStr,
          state.dateStamp.textColor, state.dateStamp.bgEnabled, state.dateStamp.bgColor,
          rootA.name
        );
      }
      return;
    }

    if (state.dateStamp.mode === "camera_page_img") {
      if (imgs.length === 0) {
        app.alert("本頁找不到 43PDF 匯入的圖片。您也可以改用「獨立日期章」模式。", 1, 0, "43PDF 工具");
        return;
      }
      for (var j = 0; j < imgs.length; j++) {
        var fusedOk = trustedUpdateFieldDateStamp(
          doc, imgs[j], dateStr,
          state.dateStamp.textColor, state.dateStamp.bgEnabled, state.dateStamp.bgColor
        );
        if (!fusedOk) {
          addCameraDateStampOnRect(doc, pageNum, imgs[j].rect, dateStr, state.dateStamp.textColor, state.dateStamp.bgEnabled, state.dateStamp.bgColor);
        }
      }
      return;
    }

    // 獨立日期章
    var sz = estimateTextBoxSize(dateStr, state.dateStamp.fontSize);
    var rect = getPageCenterRect(doc, pageNum, sz.w + 8, sz.h);
    createFreeTextAnnot(doc, pageNum, rect, {
      content: dateStr,
      fontSize: state.dateStamp.fontSize,
      color: state.dateStamp.textColor,
      bold: true,
      align: "center",
      bgEnabled: state.dateStamp.bgEnabled,
      bgColor: state.dateStamp.bgColor,
      borderEnabled: state.dateStamp.borderEnabled,
      borderColor: state.dateStamp.borderColor,
      borderWidth: 1.5,
      opacity: state.dateStamp.bgEnabled ? 0.85 : 1.0
    });
  }

  /* ============================================================================
   * 6. 對齊與等距分布功能（靠左／水平置中／靠右／靠上／垂直置中／靠下／
   *    水平等距／垂直等距／同寬／同高／鎖定／解鎖）
   * ============================================================================ */
  function shiftAnnotOrField(item, isField, dx, dy) {
    if (dx === 0 && dy === 0) return;
    if (!isField && item.type === "Ink" && item.gestures) {
      var gs = item.gestures;
      var newGs = [];
      for (var g = 0; g < gs.length; g++) {
        var pts = [];
        for (var p = 0; p < gs[g].length; p++) {
          pts.push([gs[g][p][0] + dx, gs[g][p][1] + dy]);
        }
        newGs.push(pts);
      }
      item.gestures = newGs;
      return;
    }
    if (!isField && item.type === "Line" && item.points) {
      var lp = item.points;
      item.points = [[lp[0][0] + dx, lp[0][1] + dy], [lp[1][0] + dx, lp[1][1] + dy]];
      return;
    }
    var r = item.rect;
    item.rect = [r[0] + dx, r[1] + dy, r[2] + dx, r[3] + dy];
  }

  function resizeAnnotOrField(item, isField, newW, newH) {
    var nr = normalizeRect(item.rect);
    // 維持左上角錨點（PDF y 軸向上，所以保持 nr[3] 頂部不動）
    var x0 = nr[0];
    var yTop = nr[3];
    item.rect = [x0, yTop - newH, x0 + newW, yTop];
  }

  function runAlign(mode, usePageImages) {
    var doc = getActiveDoc();
    if (!doc) return;
    var items = [];
    var isField = !!usePageImages;

    if (isField) {
      items = get43PdfImageFieldsOnPage(doc, doc.pageNum);
    } else {
      var sel = doc.selectedAnnots;
      if (sel && sel.length > 0) {
        for (var i = 0; i < sel.length; i++) {
          if (!sel[i].lock) items.push(sel[i]);
        }
      }
    }

    if (mode === "lock" || mode === "unlock") {
      var allSel = doc.selectedAnnots;
      if (!allSel || allSel.length === 0) {
        app.alert("請先選取要鎖定或解鎖的註解物件。", 1, 0, "43PDF 對齊工具");
        return;
      }
      for (var k = 0; k < allSel.length; k++) {
        allSel[k].lock = (mode === "lock");
      }
      return;
    }

    var minCount = (mode === "distH" || mode === "distV") ? 3 : 2;
    if (items.length < minCount) {
      app.alert(
        (isField ? "本頁 43PDF 匯入圖片" : "未鎖定的選取註解") +
        "數量不足（至少需要 " + minCount + " 個物件，請按住 Ctrl 多選或拖曳框選）。",
        1, 0, "43PDF 對齊工具"
      );
      return;
    }

    var boxes = [];
    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    for (var b = 0; b < items.length; b++) {
      var nr = normalizeRect(items[b].rect);
      var bw = nr[2] - nr[0];
      var bh = nr[3] - nr[1];
      boxes.push({ item: items[b], x0: nr[0], y0: nr[1], x1: nr[2], y1: nr[3], w: bw, h: bh });
      if (nr[0] < minX) minX = nr[0];
      if (nr[2] > maxX) maxX = nr[2];
      if (nr[1] < minY) minY = nr[1];
      if (nr[3] > maxY) maxY = nr[3];
    }
    var midX = (minX + maxX) / 2;
    var midY = (minY + maxY) / 2;

    if (mode === "left") {
      for (var i1 = 0; i1 < boxes.length; i1++) shiftAnnotOrField(boxes[i1].item, isField, minX - boxes[i1].x0, 0);
    } else if (mode === "centerX") {
      for (var i2 = 0; i2 < boxes.length; i2++) shiftAnnotOrField(boxes[i2].item, isField, midX - (boxes[i2].x0 + boxes[i2].w / 2), 0);
    } else if (mode === "right") {
      for (var i3 = 0; i3 < boxes.length; i3++) shiftAnnotOrField(boxes[i3].item, isField, maxX - boxes[i3].x1, 0);
    } else if (mode === "top") {
      // PDF y 軸向上，靠上對齊＝對齊最大 y1
      for (var i4 = 0; i4 < boxes.length; i4++) shiftAnnotOrField(boxes[i4].item, isField, 0, maxY - boxes[i4].y1);
    } else if (mode === "centerY") {
      for (var i5 = 0; i5 < boxes.length; i5++) shiftAnnotOrField(boxes[i5].item, isField, 0, midY - (boxes[i5].y0 + boxes[i5].h / 2));
    } else if (mode === "bottom") {
      for (var i6 = 0; i6 < boxes.length; i6++) shiftAnnotOrField(boxes[i6].item, isField, 0, minY - boxes[i6].y0);
    } else if (mode === "sameW" || mode === "sameH") {
      var refW = boxes[0].w;
      var refH = boxes[0].h;
      for (var i7 = 1; i7 < boxes.length; i7++) {
        var bx = boxes[i7];
        if (isField) {
          var ratio = bx.h / Math.max(1, bx.w);
          if (mode === "sameW") resizeAnnotOrField(bx.item, true, refW, refW * ratio);
          else resizeAnnotOrField(bx.item, true, refH / Math.max(0.01, ratio), refH);
        } else {
          if (mode === "sameW") resizeAnnotOrField(bx.item, false, refW, bx.h);
          else resizeAnnotOrField(bx.item, false, bx.w, refH);
        }
      }
    } else if (mode === "distH") {
      boxes.sort(function (a, c) { return a.x0 - c.x0; });
      var totalW = 0;
      for (var h1 = 0; h1 < boxes.length; h1++) totalW += boxes[h1].w;
      var spanH = boxes[boxes.length - 1].x1 - boxes[0].x0;
      var gapH = (spanH - totalW) / (boxes.length - 1);
      var curX = boxes[0].x1 + gapH;
      for (var h2 = 1; h2 < boxes.length - 1; h2++) {
        shiftAnnotOrField(boxes[h2].item, isField, curX - boxes[h2].x0, 0);
        curX += boxes[h2].w + gapH;
      }
    } else if (mode === "distV") {
      // 由上往下排序（PDF y 軸大到小）
      boxes.sort(function (a, c) { return c.y1 - a.y1; });
      var totalH = 0;
      for (var v1 = 0; v1 < boxes.length; v1++) totalH += boxes[v1].h;
      var spanV = boxes[0].y1 - boxes[boxes.length - 1].y0;
      var gapV = (spanV - totalH) / (boxes.length - 1);
      var curTop = boxes[0].y0 - gapV;
      for (var v2 = 1; v2 < boxes.length - 1; v2++) {
        shiftAnnotOrField(boxes[v2].item, isField, 0, curTop - boxes[v2].y1);
        curTop -= (boxes[v2].h + gapV);
      }
    }
  }

  function cmdAlignPanel() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    var selCount = sel ? sel.length : 0;
    var imgCount = get43PdfImageFieldsOnPage(doc, doc.pageNum).length;

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "useI": (selCount < 2 && imgCount >= 2)
        });
      },
      useImgFlag: function (dialog) {
        var r = dialog.store();
        return !!r["useI"];
      },
      bLft: function (d) { runAlign("left", this.useImgFlag(d)); },
      bCx:  function (d) { runAlign("centerX", this.useImgFlag(d)); },
      bRgt: function (d) { runAlign("right", this.useImgFlag(d)); },
      bTop: function (d) { runAlign("top", this.useImgFlag(d)); },
      bCy:  function (d) { runAlign("centerY", this.useImgFlag(d)); },
      bBot: function (d) { runAlign("bottom", this.useImgFlag(d)); },
      bDh:  function (d) { runAlign("distH", this.useImgFlag(d)); },
      bDv:  function (d) { runAlign("distV", this.useImgFlag(d)); },
      bSw:  function (d) { runAlign("sameW", this.useImgFlag(d)); },
      bSh:  function (d) { runAlign("sameH", this.useImgFlag(d)); },
      bLck: function ()  { runAlign("lock", false); },
      bUlk: function ()  { runAlign("unlock", false); },
      description: {
        name: "43PDF 對齊與分布面板（已選註解：" + selCount + "｜本頁圖片：" + imgCount + "）",
        align_children: "align_fill",
        elements: [
          { type: "check_box", item_id: "useI", name: "改為對齊本頁所有 43PDF 匯入圖片（不勾則對齊目前多選的註解）" },
          {
            type: "cluster",
            name: "水平與垂直對齊（需 ≥ 2 個物件）",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bLft", name: "靠左對齊", width: 96 },
                  { type: "button", item_id: "bCx",  name: "水平置中", width: 96 },
                  { type: "button", item_id: "bRgt", name: "靠右對齊", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bTop", name: "靠上對齊", width: 96 },
                  { type: "button", item_id: "bCy",  name: "垂直置中", width: 96 },
                  { type: "button", item_id: "bBot", name: "靠下對齊", width: 96 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "等距分布（≥ 3 個）與尺寸統一",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bDh", name: "水平等距分布", width: 146 },
                  { type: "button", item_id: "bDv", name: "垂直等距分布", width: 146 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bSw", name: "統一相同寬度", width: 146 },
                  { type: "button", item_id: "bSh", name: "統一相同高度", width: 146 }
                ]
              }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "button", item_id: "bLck", name: "鎖定選取註解", width: 110 },
              { type: "button", item_id: "bUlk", name: "解鎖選取註解", width: 110 },
              { type: "ok", ok_name: "關閉" }
            ]
          }
        ]
      }
    };

    app.execDialog(dlg);
  }

  /* ============================================================================
   * 7. 批次頁碼、旋轉、新增空白頁、一鍵平面化（防篡改交付客戶）
   * ============================================================================ */
  function cmdBatchPageNumbers() {
    var doc = getActiveDoc();
    if (!doc) return;

    var dlg = {
      initialize: function (dialog) {
        dialog.load({
          "pnFm": state.pagenum.format,
          "pnSt": String(state.pagenum.startAt),
          "pnSk": state.pagenum.skipFirst,
          "pnPs": makePopupData(PN_POS_ITEMS, state.pagenum.position),
          "pnSz": String(state.pagenum.fontSize),
          "pnCl": makePopupData(COLORS, state.pagenum.color),
          "bgEn": state.pagenum.bgEnabled,
          "bgCl": makePopupData(COLORS, state.pagenum.bgColor)
        });
      },
      commit: function (dialog) {
        var r = dialog.store();
        state.pagenum.format = r["pnFm"] || "{n} / {total}";
        state.pagenum.startAt = parseInt(parseNumber(r["pnSt"], 1, 0, 9999), 10);
        state.pagenum.skipFirst = !!r["pnSk"];
        state.pagenum.position = readPopupKey(r["pnPs"], PN_POS_ITEMS, "bottom-center");
        state.pagenum.fontSize = parseNumber(r["pnSz"], 11, 6, 48);
        state.pagenum.color = readPopupKey(r["pnCl"], COLORS, "black");
        state.pagenum.bgEnabled = !!r["bgEn"];
        state.pagenum.bgColor = readPopupKey(r["bgCl"], COLORS, "yellow");
      },
      bClr: function (dialog) {
        var removed = 0;
        for (var p = 0; p < doc.numPages; p++) {
          var annots = doc.getAnnots({ nPage: p });
          if (!annots) continue;
          for (var i = annots.length - 1; i >= 0; i--) {
            if (annots[i].name && annots[i].name.indexOf("43PDF_PNUM_") === 0) {
              annots[i].destroy();
              removed++;
            }
          }
        }
        app.alert("已清除 " + removed + " 個 43PDF 頁碼。", 3, 0, "43PDF 頁碼");
      },
      description: {
        name: "43PDF 批次加入頁碼",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "格式（{n} 頁碼、{total} 總頁數）：" },
              { type: "edit_text", item_id: "pnFm", width: 130 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "起始頁碼：" },
              { type: "edit_text", item_id: "pnSt", width: 46 },
              { type: "check_box", item_id: "pnSk", name: "第一頁不編號（封面）" }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "位置：" },
              { type: "popup", item_id: "pnPs", width: 110 },
              { type: "static_text", name: "字級：" },
              { type: "edit_text", item_id: "pnSz", width: 42 },
              { type: "static_text", name: "顏色：" },
              { type: "popup", item_id: "pnCl", width: 80 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "bgEn", name: "底色襯托" },
              { type: "popup", item_id: "bgCl", width: 92 },
              { type: "button", item_id: "bClr", name: "清除舊 43PDF 頁碼" }
            ]
          },
          { type: "ok_cancel", ok_name: "套用到全部頁面", cancel_name: "取消" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    // 先清掉舊的 43PDF 頁碼避免重疊
    for (var p0 = 0; p0 < doc.numPages; p0++) {
      var oldA = doc.getAnnots({ nPage: p0 });
      if (!oldA) continue;
      for (var k = oldA.length - 1; k >= 0; k--) {
        if (oldA[k].name && oldA[k].name.indexOf("43PDF_PNUM_") === 0) oldA[k].destroy();
      }
    }

    var total = state.pagenum.skipFirst ? Math.max(0, doc.numPages - 1) : doc.numPages;
    var margin = 20;
    var bw = 110;
    var bh = Math.max(22, Math.round(state.pagenum.fontSize * 1.6 + 6));
    var pos = state.pagenum.position;

    for (var p = 0; p < doc.numPages; p++) {
      if (state.pagenum.skipFirst && p === 0) continue;
      var num = state.pagenum.startAt + (state.pagenum.skipFirst ? (p - 1) : p);
      var txt = state.pagenum.format.replace(/\{n\}/g, String(num)).replace(/\{total\}/g, String(total));
      var box = doc.getPageBox("Crop", p); // [left, top, right, bottom]
      var x0 = box[0], yTop = box[1], x1 = box[2], yBot = box[3];
      var rx0, ry0;
      var align = "center";
      if (pos.indexOf("left") >= 0) { rx0 = x0 + margin; align = "left"; }
      else if (pos.indexOf("right") >= 0) { rx0 = x1 - margin - bw; align = "right"; }
      else { rx0 = (x0 + x1) / 2 - bw / 2; align = "center"; }

      if (pos.indexOf("top") === 0) ry0 = yTop - margin - bh;
      else ry0 = yBot + margin;

      var an = createFreeTextAnnot(doc, p, [rx0, ry0, rx0 + bw, ry0 + bh], {
        content: txt,
        fontSize: state.pagenum.fontSize,
        color: state.pagenum.color,
        bold: false,
        align: align,
        bgEnabled: state.pagenum.bgEnabled,
        bgColor: state.pagenum.bgColor,
        borderEnabled: false,
        borderColor: "black",
        borderWidth: 0
      });
      if (an) an.name = "43PDF_PNUM_" + p;
    }
  }

  function cmdRotateCurrentPage(deltaDeg) {
    var doc = getActiveDoc();
    if (!doc) return;
    var p = doc.pageNum;
    var cur = doc.getPageRotation(p);
    var next = ((cur + deltaDeg) % 360 + 360) % 360;
    doc.setPageRotations(p, p, next);
  }

  function cmdInsertBlankPage() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sizes = [
      { key: "A4P", label: "A4 直向（210 × 297 mm）", w: 595.28, h: 841.89 },
      { key: "A4L", label: "A4 橫向（297 × 210 mm）", w: 841.89, h: 595.28 },
      { key: "A3P", label: "A3 直向（297 × 420 mm）", w: 841.89, h: 1190.55 },
      { key: "A3L", label: "A3 橫向（420 × 297 mm）", w: 1190.55, h: 841.89 }
    ];
    var dlg = {
      initialize: function (dialog) {
        dialog.load({ "szP": makePopupData(sizes, "A4P") });
      },
      commit: function (dialog) {
        var r = dialog.store();
        this.sizeKey = readPopupKey(r["szP"], sizes, "A4P");
      },
      description: {
        name: "43PDF 插入空白頁（接在目前頁後方）",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "紙張尺寸：" },
          { type: "popup", item_id: "szP", width: 240 },
          { type: "ok_cancel", ok_name: "插入空白頁", cancel_name: "取消" }
        ]
      }
    };
    if (app.execDialog(dlg) !== "ok") return;
    var chosen = sizes[0];
    for (var i = 0; i < sizes.length; i++) {
      if (sizes[i].key === dlg.sizeKey) chosen = sizes[i];
    }
    doc.newPage(doc.pageNum + 1, chosen.w, chosen.h);
    doc.pageNum = doc.pageNum + 1;
  }

  function cmdFlattenAll() {
    var doc = getActiveDoc();
    if (!doc) return;
    var ans = app.alert(
      "確定要將整份 PDF 的所有註解、文字框、日期章與 43PDF 匯入圖片「平面化」燒錄進頁面嗎？\n\n" +
      "（注意：平面化後物件會變成固定圖層、不能再拖曳修改，建議先另存備份檔！）",
      2, 2, "43PDF 平面化確認"
    );
    if (ans !== 4) return; // 4 = Yes
    doc.flattenPages();
    app.alert("已完成平面化！請記得按 Ctrl+S 或另存新檔。", 3, 0, "43PDF 工具");
  }

  /* ============================================================================
   * 8. 主控工具箱面板（單一入口，方便在增效工具置頂一鍵叫出所有功能）
   * ============================================================================ */
  function cmdToolboxHub() {
    var doc = getActiveDoc();
    if (!doc) return;
    var action = null;
    var dlg = {
      bTxt: function (d) { action = "addText"; d.end("ok"); },
      bTst: function (d) { action = "styleText"; d.end("ok"); },
      bShp: function (d) { action = "addShape"; d.end("ok"); },
      bSst: function (d) { action = "styleShape"; d.end("ok"); },
      bStp: function (d) { action = "typeInShape"; d.end("ok"); },
      bPen: function (d) { action = "pen"; d.end("ok"); },
      bHl:  function (d) { action = "hl"; d.end("ok"); },
      bDt:  function (d) { action = "date"; d.end("ok"); },
      bImg: function (d) { action = "img"; d.end("ok"); },
      bIbd: function (d) { action = "imgBorder"; d.end("ok"); },
      bIcr: function (d) { action = "imgCrop"; d.end("ok"); },
      bAln: function (d) { action = "align"; d.end("ok"); },
      bPn:  function (d) { action = "pagenum"; d.end("ok"); },
      bBl:  function (d) { action = "blank"; d.end("ok"); },
      bFl:  function (d) { action = "flatten"; d.end("ok"); },
      description: {
        name: "43PDF 整合工具箱 v" + PLUGIN_VER,
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "文字與圖案",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bTxt", name: "新增文字（加框／底色）", width: 155 },
                  { type: "button", item_id: "bTst", name: "修改選取文字樣式", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bShp", name: "新增圖案（底色／打字）", width: 155 },
                  { type: "button", item_id: "bSst", name: "修改選取圖案底色／框", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bStp", name: "在選取圖案內打字", width: 155 },
                  { type: "button", item_id: "bAln", name: "多選對齊與等距分布", width: 155 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "畫筆、螢光筆、日期章與圖片",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bPen", name: "畫筆設定／改色", width: 155 },
                  { type: "button", item_id: "bHl",  name: "螢光筆／自由色帶", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bDt",  name: "標日期（相機／獨立）", width: 155 },
                  { type: "button", item_id: "bImg", name: "匯入圖片（加框／日期）", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bIbd", name: "修改圖片／圖章外框", width: 155 },
                  { type: "button", item_id: "bIcr", name: "圖片裁切工具／說明", width: 155 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "頁面與輸出工具",
            align_children: "align_row",
            elements: [
              { type: "button", item_id: "bPn", name: "批次頁碼", width: 100 },
              { type: "button", item_id: "bBl", name: "插入空白頁", width: 100 },
              { type: "button", item_id: "bFl", name: "平面化固定", width: 100 }
            ]
          },
          { type: "ok", ok_name: "關閉" }
        ]
      }
    };

    app.execDialog(dlg);
    if (action === "addText") cmdAddText();
    else if (action === "styleText") cmdStyleSelectedText();
    else if (action === "addShape") cmdAddShape();
    else if (action === "styleShape") cmdStyleSelectedShape();
    else if (action === "typeInShape") cmdTypeInSelectedShape();
    else if (action === "pen") cmdPenTool();
    else if (action === "hl") cmdHighlighterTool();
    else if (action === "date") cmdDateStamp();
    else if (action === "img") cmdImportImage();
    else if (action === "imgBorder") cmdImageBorderStyle();
    else if (action === "imgCrop") cmdCropImageGuide();
    else if (action === "align") cmdAlignPanel();
    else if (action === "pagenum") cmdBatchPageNumbers();
    else if (action === "blank") cmdInsertBlankPage();
    else if (action === "flatten") cmdFlattenAll();
  }

  /* ============================================================================
   * 9. 註冊至頂層 P43 命名空間、Acrobat 上方選單（編輯 → 43PDF 工具）與增效工具列
   * ============================================================================ */
  var _curDoc = null;
  function withDoc(docArg, fn) {
    _curDoc = getActiveDoc(docArg);
    if (!_curDoc) return;
    try {
      fn(_curDoc);
    } finally {
      _curDoc = null;
    }
  }

  var api = {
    _loaded: true,
    version: PLUGIN_VER,
    Hub:         function (d) { withDoc(d, function () { cmdToolboxHub(); }); },
    AddText:     function (d) { withDoc(d, function () { cmdAddText(); }); },
    StyleText:   function (d) { withDoc(d, function () { cmdStyleSelectedText(); }); },
    AddShape:    function (d) { withDoc(d, function () { cmdAddShape(); }); },
    StyleShape:  function (d) { withDoc(d, function () { cmdStyleSelectedShape(); }); },
    TypeInShape: function (d) { withDoc(d, function () { cmdTypeInSelectedShape(); }); },
    Pen:         function (d) { withDoc(d, function () { cmdPenTool(); }); },
    Highlight:   function (d) { withDoc(d, function () { cmdHighlighterTool(); }); },
    DateStamp:   function (d) { withDoc(d, function () { cmdDateStamp(); }); },
    ImportImage: function (d) { withDoc(d, function () { cmdImportImage(); }); },
    ImageBorder: function (d) { withDoc(d, function () { cmdImageBorderStyle(); }); },
    ImageCrop:   function (d) { withDoc(d, function () { cmdCropImageGuide(); }); },
    AlignPanel:  function (d) { withDoc(d, function () { cmdAlignPanel(); }); },
    Align:       function (d, mode) { withDoc(d, function () { runAlign(mode, false); }); },
    PageNumbers: function (d) { withDoc(d, function () { cmdBatchPageNumbers(); }); },
    RotateL:     function (d) { withDoc(d, function () { cmdRotateCurrentPage(-90); }); },
    RotateR:     function (d) { withDoc(d, function () { cmdRotateCurrentPage(90); }); },
    BlankPage:   function (d) { withDoc(d, function () { cmdInsertBlankPage(); }); },
    Flatten:     function (d) { withDoc(d, function () { cmdFlattenAll(); }); }
  };

  // 讓內部 getActiveDoc() 優先取得目前視窗焦點分頁（event.target）
  var _origGetActiveDoc = getActiveDoc;
  getActiveDoc = function (docArg) {
    if (_curDoc && typeof _curDoc.numPages === "number") return _curDoc;
    return _origGetActiveDoc(docArg);
  };

  try {
    app.addSubMenu({ cName: MENU_ROOT, cUser: "43PDF 工具", cParent: "Edit", nPos: 0 });
    var menuItems = [
      { cName: "P43_M_Hub",   cUser: "★ 開啟 43PDF 整合工具箱...",       cExec: "P43.Hub(event.target);" },
      { sep: true },
      { cName: "P43_M_Txt",   cUser: "文字：新增文字（加框／底色）...",    cExec: "P43.AddText(event.target);" },
      { cName: "P43_M_Tst",   cUser: "文字：修改選取文字加框／底色...",    cExec: "P43.StyleText(event.target);" },
      { cName: "P43_M_Shp",   cUser: "圖案：新增圖案（底色／圖案打字）...", cExec: "P43.AddShape(event.target);" },
      { cName: "P43_M_Sst",   cUser: "圖案：修改選取圖案底色／框線...",    cExec: "P43.StyleShape(event.target);" },
      { cName: "P43_M_Stp",   cUser: "圖案：在選取圖案內打字...",          cExec: "P43.TypeInShape(event.target);" },
      { sep: true },
      { cName: "P43_M_Pen",   cUser: "畫筆：設定預設／套用到選取筆畫...",  cExec: "P43.Pen(event.target);" },
      { cName: "P43_M_Hl",    cUser: "螢光筆：文字螢光／自由螢光色帶...",  cExec: "P43.Highlight(event.target);" },
      { sep: true },
      { cName: "P43_M_Date",  cUser: "標日期：相機日期章／獨立日期章...",  cExec: "P43.DateStamp(event.target);" },
      { cName: "P43_M_Img",   cUser: "圖片：匯入圖片（自動加框／日期）...", cExec: "P43.ImportImage(event.target);" },
      { cName: "P43_M_ImgB",  cUser: "圖片：修改圖片／圖章外框...",        cExec: "P43.ImageBorder(event.target);" },
      { cName: "P43_M_ImgC",  cUser: "圖片：裁切圖片（原生／離線裁切器）", cExec: "P43.ImageCrop(event.target);" },
      { sep: true },
      { cName: "P43_M_Aln",   cUser: "對齊：開啟多選對齊與等距面板...",    cExec: "P43.AlignPanel(event.target);" },
      { sep: true },
      { cName: "P43_M_Pn",    cUser: "頁面：批次加入頁碼...",              cExec: "P43.PageNumbers(event.target);" },
      { cName: "P43_M_RotL",  cUser: "頁面：本頁左轉 90°",                 cExec: "P43.RotateL(event.target);" },
      { cName: "P43_M_RotR",  cUser: "頁面：本頁右轉 90°",                 cExec: "P43.RotateR(event.target);" },
      { cName: "P43_M_Blank", cUser: "頁面：插入空白頁...",                cExec: "P43.BlankPage(event.target);" },
      { cName: "P43_M_Flat",  cUser: "輸出：平面化固定所有註解與圖片...",  cExec: "P43.Flatten(event.target);" }
    ];
    for (var m = 0; m < menuItems.length; m++) {
      var mi = menuItems[m];
      if (mi.sep) {
        app.addMenuItem({ cName: "-", cParent: MENU_ROOT, cExec: " " });
      } else {
        app.addMenuItem({
          cName: mi.cName,
          cUser: mi.cUser,
          cParent: MENU_ROOT,
          cExec: mi.cExec,
          cEnable: "event.rc = (event.target != null);"
        });
      }
    }
  } catch (e) {
    try { console.println("43PDF Menu Error: " + e); } catch (e2) {}
  }

  // 同時在 Acrobat「增效工具（Add-on Tools）」註冊常用快捷按鈕（可釘選到最上方快速工具列！）
  var toolButtons = [
    { cName: "P43_TB_Hub",  cLabel: "43PDF 工具箱", cTooltext: "開啟 43PDF 整合工具箱",                   cExec: "P43.Hub(event.target);" },
    { cName: "P43_TB_Txt",  cLabel: "43文字",       cTooltext: "43PDF 新增文字（支援加框與底色）",         cExec: "P43.AddText(event.target);" },
    { cName: "P43_TB_Shp",  cLabel: "43圖案",       cTooltext: "43PDF 新增圖案（支援底色與圖案打字）",     cExec: "P43.AddShape(event.target);" },
    { cName: "P43_TB_Hl",   cLabel: "43螢光",       cTooltext: "43PDF 螢光筆／自由螢光色帶",               cExec: "P43.Highlight(event.target);" },
    { cName: "P43_TB_Date", cLabel: "43日期",       cTooltext: "43PDF 標日期（相機日期章／獨立日期章）",   cExec: "P43.DateStamp(event.target);" },
    { cName: "P43_TB_Img",  cLabel: "43圖片",       cTooltext: "43PDF 匯入圖片（自動加外框與日期章）",     cExec: "P43.ImportImage(event.target);" },
    { cName: "P43_TB_Aln",  cLabel: "43對齊",       cTooltext: "43PDF 多選物件對齊與等距分布面板",         cExec: "P43.AlignPanel(event.target);" }
  ];
  for (var t = 0; t < toolButtons.length; t++) {
    try {
      app.addToolButton({
        cName: toolButtons[t].cName,
        cLabel: toolButtons[t].cLabel,
        cTooltext: toolButtons[t].cTooltext,
        cExec: toolButtons[t].cExec,
        cEnable: "event.rc = (event.target != null);"
      });
    } catch (e) {
      try { console.println("43PDF ToolButton Error: " + e); } catch (e2) {}
    }
  }

  try { console.println("43PDF Plugin v" + PLUGIN_VER + " loaded."); } catch (e3) {}
  return api;
})();

/* 43PDF Acrobat Pro DC Plugin v1.0.0 (Auto-generated ASCII-safe ES5 build) */
var P43 = (function () {
  if (typeof P43 !== "undefined" && P43 && P43._loaded) {
    return P43;
  }

  var PLUGIN_VER = "1.1.0";
  var MENU_ROOT = "P43_Root";

  
  var COLORS = [
    { key: "black",   label: "\u9ed1\u8272",     rgb: ["RGB", 0, 0, 0] },
    { key: "red",     label: "\u7d05\u8272",     rgb: ["RGB", 0.886, 0.094, 0.094] },
    { key: "blue",    label: "\u85cd\u8272",     rgb: ["RGB", 0.114, 0.306, 0.847] },
    { key: "green",   label: "\u7da0\u8272",     rgb: ["RGB", 0.086, 0.639, 0.290] },
    { key: "orange",  label: "\u6a58\u8272",     rgb: ["RGB", 0.976, 0.451, 0.086] },
    { key: "yellow",  label: "\u9ec3\u8272",     rgb: ["RGB", 1.0, 0.922, 0.231] },
    { key: "purple",  label: "\u7d2b\u8272",     rgb: ["RGB", 0.576, 0.200, 0.918] },
    { key: "sky",     label: "\u6dfa\u85cd",     rgb: ["RGB", 0.376, 0.647, 0.980] },
    { key: "pink",    label: "\u7c89\u7d05",     rgb: ["RGB", 0.957, 0.447, 0.714] },
    { key: "white",   label: "\u767d\u8272",     rgb: ["RGB", 1, 1, 1] },
    { key: "gray",    label: "\u6df1\u7070",     rgb: ["RGB", 0.35, 0.35, 0.35] },
    { key: "camorg",  label: "\u76f8\u6a5f\u6a58\u9ec3", rgb: ["RGB", 1.0, 0.682, 0.0] }
  ];

  var ALIGN_ITEMS = [
    { key: "left",   label: "\u9760\u5de6\u5c0d\u9f4a" },
    { key: "center", label: "\u7f6e\u4e2d\u5c0d\u9f4a" },
    { key: "right",  label: "\u9760\u53f3\u5c0d\u9f4a" }
  ];

  var SHAPE_ITEMS = [
    { key: "rect",      label: "\u65b9\u5f62\uff08\u77e9\u5f62\uff09" },
    { key: "circle",    label: "\u6a62\u5713\uff0f\u5713\u5f62" },
    { key: "cloud",     label: "\u96f2\u578b\u7dda\uff08\u4fee\u8a02\u96f2\uff09" },
    { key: "arrow",     label: "\u7bad\u982d\u7dda" },
    { key: "line",      label: "\u76f4\u7dda" },
    { key: "indexmark", label: "\u7d22\u5f15\u7b26\u865f\uff08\u5713\u5f62\u7de8\u865f\uff09" }
  ];

  var DATE_FMT_ITEMS = [
    { key: "ad_slash",  label: "\u897f\u5143 YYYY/MM/DD\uff08\u76f8\u6a5f\u65e5\u671f\u7ae0\uff09" },
    { key: "roc_slash", label: "\u6c11\u570b YYY/MM/DD" },
    { key: "roc_dot",   label: "\u6c11\u570b YYY.MM.DD" },
    { key: "ad_dash",   label: "\u897f\u5143 YYYY-MM-DD" },
    { key: "roc_zh",    label: "\u6c11\u570b YYY\u5e74MM\u6708DD\u65e5" }
  ];

  var PN_POS_ITEMS = [
    { key: "bottom-center", label: "\u4e0b\u65b9\u7f6e\u4e2d" },
    { key: "bottom-right",  label: "\u53f3\u4e0b\u89d2" },
    { key: "bottom-left",   label: "\u5de6\u4e0b\u89d2" },
    { key: "top-center",    label: "\u4e0a\u65b9\u7f6e\u4e2d" },
    { key: "top-right",     label: "\u53f3\u4e0a\u89d2" },
    { key: "top-left",      label: "\u5de6\u4e0a\u89d2" }
  ];

  var state = {
    text: {
      content: "\u8acb\u8f38\u5165\u6587\u5b57",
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
      mode: "camera_selected", 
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
    if (fmtKey === "roc_zh") return roc + "\u5e74" + pad2(m) + "\u6708" + pad2(day) + "\u65e5";
    return y + "/" + pad2(m) + "/" + pad2(day);
  }

  function getActiveDoc(docArg) {
    if (docArg && typeof docArg.numPages === "number") return docArg;
    var docs = app.activeDocs;
    if (!docs || docs.length === 0) {
      app.alert("\u8acb\u5148\u5728 Acrobat \u958b\u555f\u4e00\u4efd PDF \u6a94\u6848\u3002", 1, 0, "43PDF \u5de5\u5177");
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
    var box = doc.getPageBox("Crop", pageNum); 
    var cx = (box[0] + box[2]) / 2;
    var cy = (box[1] + box[3]) / 2;
    var rot = doc.getPageRotation(pageNum) % 360;
    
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
      app.alert(fallbackHint, 3, 0, "43PDF \u5de5\u5177");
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
        state.text.content = r["txtC"] || "\u6587\u5b57";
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
        name: "43PDF \u65b0\u589e\u6587\u5b57\uff08\u652f\u63f4\u52a0\u6846\u8207\u5e95\u8272\uff09",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "\u6587\u5b57\u5167\u5bb9\u8207\u5b57\u578b",
            align_children: "align_fill",
            elements: [
              { type: "static_text", name: "\u6587\u5b57\u5167\u5bb9\uff08\u53ef\u63db\u884c\uff09\uff1a" },
              { type: "edit_text", item_id: "txtC", multiline: true, width: 320, height: 64 },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u5b57\u7d1a(pt)\uff1a" },
                  { type: "edit_text", item_id: "txtS", width: 46 },
                  { type: "static_text", name: "\u6587\u5b57\u8272\uff1a" },
                  { type: "popup", item_id: "txtK", width: 88 },
                  { type: "check_box", item_id: "txtB", name: "\u7c97\u9ad4" }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u5c0d\u9f4a\u65b9\u5f0f\uff1a" },
                  { type: "popup", item_id: "txtA", width: 110 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u6587\u5b57\u5e95\u8272\u8207\u6587\u5b57\u52a0\u6846",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "\u555f\u7528\u6587\u5b57\u5e95\u8272" },
                  { type: "static_text", name: "\u5e95\u8272\uff1a" },
                  { type: "popup", item_id: "bgCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "\u555f\u7528\u6587\u5b57\u5916\u6846" },
                  { type: "static_text", name: "\u6846\u8272\uff1a" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "\u7c97\u7d30\uff1a" },
                  { type: "edit_text", item_id: "bdWd", width: 40 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "\u65b0\u589e\u5230\u76ee\u524d\u9801\u9762", cancel_name: "\u53d6\u6d88" }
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
      app.alert("\u8acb\u5148\u5728\u9801\u9762\u4e0a\u9ede\u9078\u81f3\u5c11\u4e00\u500b\u300c\u6587\u5b57\u8a3b\u89e3\uff08FreeText\uff09\u300d\uff0c\u518d\u57f7\u884c\u6b64\u529f\u80fd\u3002", 1, 0, "43PDF \u5de5\u5177");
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
        name: "43PDF \u4fee\u6539\u9078\u53d6\u6587\u5b57\u6a23\u5f0f\uff08\u5171 " + targets.length + " \u500b\uff09",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "\u6587\u5b57\u5e95\u8272\u8207\u5916\u6846\uff08\u6703\u76f4\u63a5\u5957\u7528\u5230\u9078\u53d6\u7269\u4ef6\uff09",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "\u958b\u555f\u6587\u5b57\u5e95\u8272" },
                  { type: "static_text", name: "\u5e95\u8272\uff1a" },
                  { type: "popup", item_id: "bgCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "\u958b\u555f\u6587\u5b57\u5916\u6846" },
                  { type: "static_text", name: "\u6846\u8272\uff1a" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "\u7c97\u7d30\uff1a" },
                  { type: "edit_text", item_id: "bdWd", width: 40 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u5b57\u578b\u6a23\u5f0f\uff08\u52fe\u9078\u5f8c\u4e00\u4f75\u4fee\u6539\uff09",
            align_children: "align_fill",
            elements: [
              { type: "check_box", item_id: "chgF", name: "\u540c\u6642\u4fee\u6539\u5b57\u7d1a\uff0f\u6587\u5b57\u984f\u8272\uff0f\u7c97\u9ad4" },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u5b57\u7d1a(pt)\uff1a" },
                  { type: "edit_text", item_id: "txtS", width: 46 },
                  { type: "static_text", name: "\u6587\u5b57\u8272\uff1a" },
                  { type: "popup", item_id: "txtK", width: 88 },
                  { type: "check_box", item_id: "txtB", name: "\u7c97\u9ad4" }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "\u5957\u7528\u5230\u9078\u53d6\u6587\u5b57", cancel_name: "\u53d6\u6d88" }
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
        name: "43PDF \u65b0\u589e\u5716\u6848\uff08\u652f\u63f4\u5716\u6848\u5e95\u8272\u8207\u5716\u6848\u6253\u5b57\uff09",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "\u5716\u6848\u985e\u578b\u8207\u6846\u7dda",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u5716\u6848\uff1a" },
                  { type: "popup", item_id: "shKd", width: 170 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u6846\u7dda\u8272\uff1a" },
                  { type: "popup", item_id: "stCl", width: 88 },
                  { type: "static_text", name: "\u7c97\u7d30(pt)\uff1a" },
                  { type: "edit_text", item_id: "stWd", width: 42 },
                  { type: "static_text", name: "\u900f\u660e\u5ea6(%)\uff1a" },
                  { type: "edit_text", item_id: "opac", width: 42 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "flEn", name: "\u555f\u7528\u5716\u6848\u5e95\u8272" },
                  { type: "static_text", name: "\u5e95\u8272\uff1a" },
                  { type: "popup", item_id: "flCl", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u9810\u8a2d\u5bec(pt)\uff1a" },
                  { type: "edit_text", item_id: "shW", width: 52 },
                  { type: "static_text", name: "\u9ad8(pt)\uff1a" },
                  { type: "edit_text", item_id: "shH", width: 52 },
                  { type: "static_text", name: "\uff08\u5efa\u7acb\u5f8c\u53ef\u81ea\u7531\u62d6\u66f3\u7e2e\u653e\uff09" }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u5716\u6848\u6253\u5b57\uff08\u9078\u586b\uff0c\u7559\u767d\u5247\u53ea\u756b\u5716\u6848\uff09",
            align_children: "align_fill",
            elements: [
              { type: "edit_text", item_id: "lbTx", multiline: true, width: 320, height: 42 },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u6587\u5b57\u8272\uff1a" },
                  { type: "popup", item_id: "lbCl", width: 88 },
                  { type: "static_text", name: "\u5b57\u7d1a(pt)\uff1a" },
                  { type: "edit_text", item_id: "lbSz", width: 46 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "\u65b0\u589e\u5230\u76ee\u524d\u9801\u9762", cancel_name: "\u53d6\u6d88" }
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
      app.alert("\u8acb\u5148\u5728\u9801\u9762\u4e0a\u9ede\u9078\u4e00\u500b\u5716\u6848\uff08\u77e9\u5f62\u3001\u5713\u5f62\u3001\u96f2\u578b\u7dda\u7b49\uff09\uff0c\u518d\u57f7\u884c\u300c\u5716\u6848\u5167\u6253\u5b57\u300d\u3002", 1, 0, "43PDF \u5de5\u5177");
      return;
    }
    var root = getGroupRootAnnot(doc, sel[0]);
    var txt = app.response({
      cQuestion: "\u8acb\u8f38\u5165\u8981\u7f6e\u4e2d\u653e\u9032\u9078\u53d6\u5716\u6848\u5167\u7684\u6587\u5b57\uff08\u6703\u81ea\u52d5\u8207\u5716\u6848\u7fa4\u7d44\u7d81\u5b9a\uff0c\u62d6\u66f3\u6642\u4e00\u8d77\u79fb\u52d5\uff09\uff1a",
      cTitle: "43PDF \u5716\u6848\u6253\u5b57",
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
      app.alert("\u8acb\u5148\u9ede\u9078\u81f3\u5c11\u4e00\u500b\u5716\u6848\u6216\u7dda\u689d\u8a3b\u89e3\uff0c\u518d\u57f7\u884c\u6a23\u5f0f\u4fee\u6539\u3002", 1, 0, "43PDF \u5de5\u5177");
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
        name: "43PDF \u4fee\u6539\u9078\u53d6\u5716\u6848\u5e95\u8272\uff0f\u6846\u7dda\uff08\u5171 " + sel.length + " \u500b\uff09",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u6846\u7dda\u8272\uff1a" },
              { type: "popup", item_id: "stCl", width: 88 },
              { type: "static_text", name: "\u7c97\u7d30(pt)\uff1a" },
              { type: "edit_text", item_id: "stWd", width: 42 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "flEn", name: "\u555f\u7528\u5716\u6848\u5e95\u8272" },
              { type: "static_text", name: "\u5e95\u8272\uff1a" },
              { type: "popup", item_id: "flCl", width: 96 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u900f\u660e\u5ea6(%)\uff1a" },
              { type: "edit_text", item_id: "opac", width: 52 }
            ]
          },
          { type: "ok_cancel", ok_name: "\u5957\u7528\u5230\u9078\u53d6\u5716\u6848", cancel_name: "\u53d6\u6d88" }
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
        name: "43PDF \u756b\u7b46\u5de5\u5177\u8a2d\u5b9a",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u756b\u7b46\u984f\u8272\uff1a" },
              { type: "popup", item_id: "pCol", width: 96 },
              { type: "static_text", name: "\u7c97\u7d30(pt)\uff1a" },
              { type: "edit_text", item_id: "pWid", width: 46 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u4e0d\u900f\u660e\u5ea6(%)\uff1a" },
              { type: "edit_text", item_id: "pOpa", width: 46 }
            ]
          },
          {
            type: "check_box",
            item_id: "pApp",
            name: hasSel ? ("\u5c07\u6b64\u756b\u7b46\u6a23\u5f0f\u5957\u7528\u5230\u76ee\u524d\u9078\u53d6\u7684 " + sel.length + " \u500b\u7b46\u756b\uff0f\u7dda\u689d") : "\uff08\u82e5\u5148\u9078\u53d6\u7b46\u756b\uff0c\u53ef\u5728\u6b64\u76f4\u63a5\u6279\u6b21\u6539\u8272\uff0f\u6539\u7c97\u7d30\uff09"
          },
          { type: "static_text", name: "\u63d0\u793a\uff1a\u6309\u4e0b\u78ba\u5b9a\u5f8c\u6703\u81ea\u52d5\u5207\u63db\u6210 Acrobat \u539f\u751f\u81ea\u7531\u756b\u7b46\uff08\u925b\u7b46\uff09\u5de5\u5177\u3002" },
          { type: "ok_cancel", ok_name: "\u78ba\u5b9a\u4e26\u555f\u52d5\u756b\u7b46", cancel_name: "\u53d6\u6d88" }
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
      "\u8acb\u9ede\u9078 Acrobat \u4e0a\u65b9\u300c\u8a3b\u89e3 \u2192 \u7e6a\u5716\u5de5\u5177\uff08\u925b\u7b46\uff09\u300d\u5373\u53ef\u76f4\u63a5\u624b\u7e6a\uff0c\u756b\u5b8c\u5f8c\u9078\u53d6\u7b46\u756b\u518d\u57f7\u884c\u672c\u529f\u80fd\u5373\u53ef\u4e00\u9375\u5957\u7528 43PDF \u984f\u8272\u8207\u7c97\u7d30\u3002"
    );
  }

  function cmdHighlighterTool() {
    var doc = getActiveDoc();
    if (!doc) return;
    var sel = doc.selectedAnnots;
    var hasSel = (sel && sel.length > 0);
    var modes = [
      { key: "text_hl",   label: "\u555f\u52d5 Acrobat \u539f\u751f\u6587\u5b57\u87a2\u5149\u7b46\u5de5\u5177" },
      { key: "free_band", label: "\u5728\u9801\u9762\u65b0\u589e\u4e00\u689d\u534a\u900f\u660e\u300c\u81ea\u7531\u87a2\u5149\u8272\u5e36\u300d\uff08\u9069\u5408\u6383\u63cf\uff0fCAD\u5716\u9762\uff09" },
      { key: "apply_sel", label: "\u5c07\u76ee\u524d\u9078\u53d6\u7684\u7b46\u756b\uff0f\u77e9\u5f62\u8f49\u6210\u534a\u900f\u660e\u87a2\u5149\u6a19\u8a18" }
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
        name: "43PDF \u87a2\u5149\u7b46\u5de5\u5177\uff08\u652f\u63f4\u6383\u63cf\u5716\uff0f\u5de5\u7a0b\u5716\uff09",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "\u52d5\u4f5c\u6a21\u5f0f\uff1a" },
          { type: "popup", item_id: "hMod", width: 340 },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u87a2\u5149\u8272\uff1a" },
              { type: "popup", item_id: "hCol", width: 96 },
              { type: "static_text", name: "\u5bec\u5ea6(pt)\uff1a" },
              { type: "edit_text", item_id: "hWid", width: 46 },
              { type: "static_text", name: "\u900f\u660e\u5ea6(%)\uff1a" },
              { type: "edit_text", item_id: "hOpa", width: 46 }
            ]
          },
          { type: "ok_cancel", ok_name: "\u57f7\u884c", cancel_name: "\u53d6\u6d88" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var rgb = findColorRgb(state.highlight.color);
    var op = state.highlight.opacity / 100.0;

    if (dlg.mode === "text_hl") {
      safeExecMenuItem(
        ["Annots:Tool:HighlightMenuItem", "Annots:Tool:HighLightMenuItem"],
        "\u8acb\u9ede\u9078 Acrobat \u4e0a\u65b9\u300c\u8a3b\u89e3 \u2192 \u9192\u76ee\u63d0\u793a\u6587\u5b57\uff08\u87a2\u5149\u7b46\uff09\u300d\u3002"
      );
      return;
    }

    if (dlg.mode === "apply_sel") {
      if (!hasSel) {
        app.alert("\u76ee\u524d\u6c92\u6709\u9078\u53d6\u4efb\u4f55\u7b46\u756b\u6216\u5716\u6848\u8a3b\u89e3\u3002", 1, 0, "43PDF \u5de5\u5177");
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
      f.userName = savedClean ? ("43PDF_IMG|id=" + imgId + "|w=" + w + "|h=" + h) : "43PDF \u532f\u5165\u5716\u7247";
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
        name: "43PDF \u532f\u5165\u5716\u7247\uff08\u5916\u6846\u8207\u65e5\u671f\u81ea\u52d5\u878d\u5408\u8ddf\u8457\u5716\u7247\u8d70\uff09",
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "\u5716\u7247\u5c3a\u5bf8\uff08\u7b49\u6bd4\u4f8b\u81ea\u52d5\u7e2e\u653e\uff0c\u532f\u5165\u5f8c\u53ef\u8abf\u6574\u4f4d\u7f6e\u5927\u5c0f\uff09",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u6846\u5bec(pt)\uff1a" },
                  { type: "edit_text", item_id: "imW", width: 56 },
                  { type: "static_text", name: "\u6846\u9ad8(pt)\uff1a" },
                  { type: "edit_text", item_id: "imH", width: 56 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u5716\u7247\u52a0\u5916\u6846\uff08\u5916\u6846\u5167\u5efa\u65bc\u5716\u7247\u672c\u8eab\uff0c\u62d6\u66f3\u7e2e\u653e\u81ea\u52d5\u540c\u6b65\uff09",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bdEn", name: "\u81ea\u52d5\u52a0\u4e0a\u5916\u6846" },
                  { type: "static_text", name: "\u6846\u8272\uff1a" },
                  { type: "popup", item_id: "bdCl", width: 88 },
                  { type: "static_text", name: "\u7c97\u7d30(pt)\uff1a" },
                  { type: "edit_text", item_id: "bdWd", width: 42 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u76f8\u6a5f\u65e5\u671f\u7ae0\uff08\u878d\u5408\u65bc\u7167\u7247\u5de6\u4e0b\u89d2\uff0c\u8ddf\u8457\u7167\u7247\u4e00\u8d77\u79fb\u52d5\u7e2e\u653e\uff09",
            align_children: "align_fill",
            elements: [
              { type: "check_box", item_id: "dtEn", name: "\u532f\u5165\u6642\u76f4\u63a5\u628a\u4eca\u5929\u65e5\u671f\u878d\u9032\u7167\u7247\u5de6\u4e0b\u89d2" },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u65e5\u671f\u683c\u5f0f\uff1a" },
                  { type: "popup", item_id: "dtFm", width: 220 }
                ]
              }
            ]
          },
          { type: "static_text", name: "\u63d0\u793a\uff1a\u82e5\u532f\u5165\u524d\u60f3\u81ea\u7531\u88c1\u5207\u7167\u7247\u6216\u8cbc\u4e0a\u622a\u5716\uff0c\u53ef\u5148\u958b\u300c43pdf_image_cropper.html\u300d\u88c1\u597d\u518d\u9078\u6a94\u3002" },
          { type: "ok_cancel", ok_name: "\u9078\u64c7\u5716\u7247\u6a94\u4e26\u532f\u5165...", cancel_name: "\u53d6\u6d88" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    var dStr = state.image.addDateStamp ? formatDateString(state.image.dateFormat, "") : "";
    var res = trustedImportImage(doc, state.image, dStr);
    if (!res || !res.ok) {
      if (res && !res.canceled) {
        app.alert("\u532f\u5165\u5716\u7247\u5931\u6557\uff08\u4ee3\u78bc\uff1a" + res.code + "\uff09\u3002\u8acb\u78ba\u8a8d\u5716\u7247\u683c\u5f0f\u70ba JPG / PNG / PDF\u3002", 0, 0, "43PDF \u5de5\u5177");
      }
      return;
    }
    if (dStr && !res.fusedDate) {
      addCameraDateStampOnRect(doc, res.pageNum, res.rect, dStr, "camorg", true, "black");
    }
    
    safeExecMenuItem(["SelectObjectTool", "Forms:Tool:SelectObject"], null);
    app.alert(
      "\u5716\u7247\u5df2\u532f\u5165\u672c\u9801\uff01\uff08\u5916\u6846\u8207\u65e5\u671f\u5df2\u8207\u5716\u7247\u5408\u70ba\u4e00\u9ad4\uff0c\u79fb\u52d5\u7e2e\u653e\u6703\u81ea\u52d5\u540c\u6b65\uff09\n\n" +
      "\u5c0f\u6280\u5de7\uff1a\n\u2022 \u76f4\u63a5\u7528\u300c\u9078\u53d6\u7269\u4ef6\u5de5\u5177\u300d\u6216\u53f3\u5074\u300c\u6e96\u5099\u8868\u55ae\u300d\u5373\u53ef\u62d6\u66f3\u8207\u7e2e\u653e\u5716\u7247\u3002\n\u2022 \u4e8b\u5f8c\u96a8\u6642\u53ef\u7528\u300c43PDF \u5de5\u5177 \u2192 \u4fee\u6539\u5916\u6846 / \u6a19\u65e5\u671f\u300d\u8abf\u6574\u6216\u79fb\u9664\u5916\u6846\u8207\u65e5\u671f\u3002",
      3, 0, "43PDF \u5de5\u5177"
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
      app.alert("\u672c\u9801\u627e\u4e0d\u5230 43PDF \u532f\u5165\u5716\u7247\uff0c\u4e5f\u672a\u9078\u53d6\u4efb\u4f55\u5716\u7ae0\uff0f\u8a3b\u89e3\u7269\u4ef6\u3002", 1, 0, "43PDF \u5de5\u5177");
      return;
    }

    var scopeItems = [];
    if (hasSelAnnot) scopeItems.push({ key: "sel_annot", label: "\u76ee\u524d\u9078\u53d6\u7684\u8a3b\u89e3\uff0f\u5716\u7ae0\uff08" + sel.length + " \u500b\uff0c\u81ea\u52d5\u7fa4\u7d44\u8ddf\u96a8\uff09" });
    if (imgs.length > 0) scopeItems.push({ key: "page_imgs", label: "\u672c\u9801\u5168\u90e8 43PDF \u532f\u5165\u5716\u7247\uff08" + imgs.length + " \u5f35\uff09" });
    if (state.lastImageFieldName && doc.getField(state.lastImageFieldName)) {
      scopeItems.push({ key: "last_img", label: "\u525b\u525b\u532f\u5165\u7684\u6700\u5f8c\u4e00\u5f35\u5716\u7247" });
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
        name: "43PDF \u5716\u7247\uff0f\u5716\u7ae0\u52a0\u5916\u6846\uff08\u81ea\u52d5\u7d81\u5b9a\u8ddf\u96a8\u79fb\u52d5\uff09",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "\u5957\u7528\u5c0d\u8c61\uff1a" },
          { type: "popup", item_id: "scp", width: 320 },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "bdEn", name: "\u986f\u793a\u5916\u6846\uff08\u53d6\u6d88\u52fe\u9078\uff1d\u79fb\u9664\u5916\u6846\uff09" },
              { type: "static_text", name: "\u6846\u8272\uff1a" },
              { type: "popup", item_id: "bdCl", width: 88 },
              { type: "static_text", name: "\u7c97\u7d30(pt)\uff1a" },
              { type: "edit_text", item_id: "bdWd", width: 42 }
            ]
          },
          { type: "ok_cancel", ok_name: "\u5957\u7528\u5916\u6846", cancel_name: "\u53d6\u6d88" }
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
      "43PDF \u5716\u7247\u88c1\u5207\u65b9\u5f0f\uff08\u5169\u7a2e\u6700\u9806\u624b\u7684\u65b9\u6cd5\uff09\uff1a\n\n" +
      "\u3010\u65b9\u6cd5 1\uff1aAcrobat \u539f\u751f\u88c1\u5207\u5df2\u5167\u5d4c\u5716\u7247\u3011\n" +
      "1. \u9ede\u53f3\u5074\u5de5\u5177\u5217\u300c\u7de8\u8f2f PDF\u300d" + (opened ? "\uff08\u5df2\u70ba\u60a8\u5617\u8a66\u5207\u63db\uff09" : "") + "\u3002\n" +
      "2. \u9ede\u4e00\u4e0b\u9801\u9762\u4e0a\u7684\u5716\u7247 \u2192 \u53f3\u5074\u7269\u4ef6\u6b04\u9ede\u300c\u2702 \u88c1\u5207\u5f71\u50cf\u300d\uff0c\u76f4\u63a5\u62c9\u908a\u6846\u88c1\u5207\u5373\u53ef\u3002\n\n" +
      "\u3010\u65b9\u6cd5 2\uff1a\u532f\u5165\u524d\u81ea\u7531\u88c1\u5207\uff0f\u8cbc\u4e0a\u622a\u5716\u3011\n" +
      "\u76f4\u63a5\u96d9\u64ca\u958b\u555f 43PDF \u5916\u639b\u8cc7\u6599\u593e\u88e1\u7684\u300c43pdf_image_cropper.html\u300d\uff08\u514d\u5b89\u88dd\u3001\u96e2\u7dda\u53ef\u7528\uff09\uff1a\n" +
      "\u652f\u63f4 Ctrl+V \u76f4\u63a5\u8cbc\u622a\u5716\u3001\u6ed1\u9f20\u62c9\u6846\u88c1\u5207\u3001\u9810\u89bd\u5916\u6846\u8207\u76f8\u6a5f\u65e5\u671f\u7ae0\uff0c\u5b58\u51fa PNG \u5f8c\u518d\u9ede\u300c43PDF \u532f\u5165\u5716\u7247\u300d\u5373\u53ef\uff01",
      3, 0, "43PDF \u5716\u7247\u88c1\u5207\u8aaa\u660e"
    );
  }

  
  function cmdDateStamp() {
    var doc = getActiveDoc();
    if (!doc) return;
    var pageNum = doc.pageNum;
    var sel = doc.selectedAnnots;
    var imgs = get43PdfImageFieldsOnPage(doc, pageNum);

    var modeItems = [
      { key: "standalone",      label: "\u5728\u76ee\u524d\u9801\u9762\u65b0\u589e\u300c\u7368\u7acb\u65e5\u671f\u7ae0\u300d" },
      { key: "camera_selected", label: "\u5728\u300c\u9078\u53d6\u7684\u5716\u7ae0\uff0f\u8a3b\u89e3\u300d\u5de6\u4e0b\u89d2\u6a19\u76f8\u6a5f\u65e5\u671f\uff08\u81ea\u52d5\u7fa4\u7d44\u8ddf\u96a8\uff09" + (sel && sel.length ? ("\u3014\u5df2\u9078 " + sel.length + " \u500b\u3015") : "") },
      { key: "camera_page_img", label: "\u5728\u300c\u672c\u9801 43PDF \u532f\u5165\u5716\u7247\u300d\u5de6\u4e0b\u89d2\u878d\u5408\u76f8\u6a5f\u65e5\u671f\uff08\u8ddf\u96a8\u7e2e\u653e\uff09\u3014" + imgs.length + " \u5f35\u3015" },
      { key: "remove_date",     label: "\u79fb\u9664\u300c\u9078\u53d6\u5716\u7ae0\u7fa4\u7d44\u300d\u6216\u300c\u672c\u9801 43PDF \u5716\u7247\u300d\u7684\u76f8\u6a5f\u65e5\u671f\u7ae0" }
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
        name: "43PDF \u6a19\u65e5\u671f\u529f\u80fd\uff08\u65e5\u671f\u81ea\u52d5\u8ddf\u96a8\u5716\u7247\uff0f\u5716\u7ae0\uff09",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "\u6a19\u8a3b\u6a21\u5f0f\uff1a" },
          { type: "popup", item_id: "dMod", width: 390 },
          {
            type: "cluster",
            name: "\u65e5\u671f\u5167\u5bb9\u8207\u683c\u5f0f",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u683c\u5f0f\uff1a" },
                  { type: "popup", item_id: "dFmt", width: 220 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u6307\u5b9a\u65e5\u671f\uff08\u7559\u767d\uff1d\u4eca\u5929\uff09\uff1a" },
                  { type: "edit_text", item_id: "dCus", width: 120 },
                  { type: "static_text", name: "\u4f8b\uff1a2026/12/03 \u6216 115/12/03" }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u5916\u89c0\u6a23\u5f0f\uff08\u7368\u7acb\u65e5\u671f\u7ae0\u53ef\u8abf\u6574\u5168\u90e8\u9805\u76ee\uff09",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "static_text", name: "\u5b57\u7d1a(pt)\uff1a" },
                  { type: "edit_text", item_id: "dSiz", width: 42 },
                  { type: "static_text", name: "\u6587\u5b57\u8272\uff1a" },
                  { type: "popup", item_id: "dCol", width: 92 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "check_box", item_id: "bgEn", name: "\u6df1\u8272\uff0f\u5e95\u8272\u896f\u6258" },
                  { type: "popup", item_id: "bgCl", width: 88 },
                  { type: "check_box", item_id: "bdEn", name: "\u5916\u6846" },
                  { type: "popup", item_id: "bdCl", width: 88 }
                ]
              }
            ]
          },
          { type: "ok_cancel", ok_name: "\u5957\u7528\u65e5\u671f\u7ae0", cancel_name: "\u53d6\u6d88" }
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
      app.alert(removedCnt > 0 ? ("\u5df2\u79fb\u9664 " + removedCnt + " \u500b\u76f8\u6a5f\u65e5\u671f\u7ae0\u3002") : "\u627e\u4e0d\u5230\u53ef\u79fb\u9664\u7684 43PDF \u76f8\u6a5f\u65e5\u671f\u7ae0\u3002", 3, 0, "43PDF \u5de5\u5177");
      return;
    }

    if (state.dateStamp.mode === "camera_selected") {
      if (!sel || sel.length === 0) {
        app.alert("\u76ee\u524d\u6c92\u6709\u9078\u53d6\u4efb\u4f55\u8a3b\u89e3\u6216\u5716\u7ae0\uff0c\u8acb\u5148\u9ede\u9078\u5716\u7247\uff0f\u5716\u7ae0\u518d\u57f7\u884c\u3002", 1, 0, "43PDF \u5de5\u5177");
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
        app.alert("\u672c\u9801\u627e\u4e0d\u5230 43PDF \u532f\u5165\u7684\u5716\u7247\u3002\u60a8\u4e5f\u53ef\u4ee5\u6539\u7528\u300c\u7368\u7acb\u65e5\u671f\u7ae0\u300d\u6a21\u5f0f\u3002", 1, 0, "43PDF \u5de5\u5177");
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
        app.alert("\u8acb\u5148\u9078\u53d6\u8981\u9396\u5b9a\u6216\u89e3\u9396\u7684\u8a3b\u89e3\u7269\u4ef6\u3002", 1, 0, "43PDF \u5c0d\u9f4a\u5de5\u5177");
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
        (isField ? "\u672c\u9801 43PDF \u532f\u5165\u5716\u7247" : "\u672a\u9396\u5b9a\u7684\u9078\u53d6\u8a3b\u89e3") +
        "\u6578\u91cf\u4e0d\u8db3\uff08\u81f3\u5c11\u9700\u8981 " + minCount + " \u500b\u7269\u4ef6\uff0c\u8acb\u6309\u4f4f Ctrl \u591a\u9078\u6216\u62d6\u66f3\u6846\u9078\uff09\u3002",
        1, 0, "43PDF \u5c0d\u9f4a\u5de5\u5177"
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
        name: "43PDF \u5c0d\u9f4a\u8207\u5206\u5e03\u9762\u677f\uff08\u5df2\u9078\u8a3b\u89e3\uff1a" + selCount + "\uff5c\u672c\u9801\u5716\u7247\uff1a" + imgCount + "\uff09",
        align_children: "align_fill",
        elements: [
          { type: "check_box", item_id: "useI", name: "\u6539\u70ba\u5c0d\u9f4a\u672c\u9801\u6240\u6709 43PDF \u532f\u5165\u5716\u7247\uff08\u4e0d\u52fe\u5247\u5c0d\u9f4a\u76ee\u524d\u591a\u9078\u7684\u8a3b\u89e3\uff09" },
          {
            type: "cluster",
            name: "\u6c34\u5e73\u8207\u5782\u76f4\u5c0d\u9f4a\uff08\u9700 \u2265 2 \u500b\u7269\u4ef6\uff09",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bLft", name: "\u9760\u5de6\u5c0d\u9f4a", width: 96 },
                  { type: "button", item_id: "bCx",  name: "\u6c34\u5e73\u7f6e\u4e2d", width: 96 },
                  { type: "button", item_id: "bRgt", name: "\u9760\u53f3\u5c0d\u9f4a", width: 96 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bTop", name: "\u9760\u4e0a\u5c0d\u9f4a", width: 96 },
                  { type: "button", item_id: "bCy",  name: "\u5782\u76f4\u7f6e\u4e2d", width: 96 },
                  { type: "button", item_id: "bBot", name: "\u9760\u4e0b\u5c0d\u9f4a", width: 96 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u7b49\u8ddd\u5206\u5e03\uff08\u2265 3 \u500b\uff09\u8207\u5c3a\u5bf8\u7d71\u4e00",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bDh", name: "\u6c34\u5e73\u7b49\u8ddd\u5206\u5e03", width: 146 },
                  { type: "button", item_id: "bDv", name: "\u5782\u76f4\u7b49\u8ddd\u5206\u5e03", width: 146 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bSw", name: "\u7d71\u4e00\u76f8\u540c\u5bec\u5ea6", width: 146 },
                  { type: "button", item_id: "bSh", name: "\u7d71\u4e00\u76f8\u540c\u9ad8\u5ea6", width: 146 }
                ]
              }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "button", item_id: "bLck", name: "\u9396\u5b9a\u9078\u53d6\u8a3b\u89e3", width: 110 },
              { type: "button", item_id: "bUlk", name: "\u89e3\u9396\u9078\u53d6\u8a3b\u89e3", width: 110 },
              { type: "ok", ok_name: "\u95dc\u9589" }
            ]
          }
        ]
      }
    };

    app.execDialog(dlg);
  }

  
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
        app.alert("\u5df2\u6e05\u9664 " + removed + " \u500b 43PDF \u9801\u78bc\u3002", 3, 0, "43PDF \u9801\u78bc");
      },
      description: {
        name: "43PDF \u6279\u6b21\u52a0\u5165\u9801\u78bc",
        align_children: "align_fill",
        elements: [
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u683c\u5f0f\uff08{n} \u9801\u78bc\u3001{total} \u7e3d\u9801\u6578\uff09\uff1a" },
              { type: "edit_text", item_id: "pnFm", width: 130 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u8d77\u59cb\u9801\u78bc\uff1a" },
              { type: "edit_text", item_id: "pnSt", width: 46 },
              { type: "check_box", item_id: "pnSk", name: "\u7b2c\u4e00\u9801\u4e0d\u7de8\u865f\uff08\u5c01\u9762\uff09" }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "static_text", name: "\u4f4d\u7f6e\uff1a" },
              { type: "popup", item_id: "pnPs", width: 110 },
              { type: "static_text", name: "\u5b57\u7d1a\uff1a" },
              { type: "edit_text", item_id: "pnSz", width: 42 },
              { type: "static_text", name: "\u984f\u8272\uff1a" },
              { type: "popup", item_id: "pnCl", width: 80 }
            ]
          },
          {
            type: "view",
            align_children: "align_row",
            elements: [
              { type: "check_box", item_id: "bgEn", name: "\u5e95\u8272\u896f\u6258" },
              { type: "popup", item_id: "bgCl", width: 92 },
              { type: "button", item_id: "bClr", name: "\u6e05\u9664\u820a 43PDF \u9801\u78bc" }
            ]
          },
          { type: "ok_cancel", ok_name: "\u5957\u7528\u5230\u5168\u90e8\u9801\u9762", cancel_name: "\u53d6\u6d88" }
        ]
      }
    };

    if (app.execDialog(dlg) !== "ok") return;
    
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
      var box = doc.getPageBox("Crop", p); 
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
      { key: "A4P", label: "A4 \u76f4\u5411\uff08210 \u00d7 297 mm\uff09", w: 595.28, h: 841.89 },
      { key: "A4L", label: "A4 \u6a6b\u5411\uff08297 \u00d7 210 mm\uff09", w: 841.89, h: 595.28 },
      { key: "A3P", label: "A3 \u76f4\u5411\uff08297 \u00d7 420 mm\uff09", w: 841.89, h: 1190.55 },
      { key: "A3L", label: "A3 \u6a6b\u5411\uff08420 \u00d7 297 mm\uff09", w: 1190.55, h: 841.89 }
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
        name: "43PDF \u63d2\u5165\u7a7a\u767d\u9801\uff08\u63a5\u5728\u76ee\u524d\u9801\u5f8c\u65b9\uff09",
        align_children: "align_fill",
        elements: [
          { type: "static_text", name: "\u7d19\u5f35\u5c3a\u5bf8\uff1a" },
          { type: "popup", item_id: "szP", width: 240 },
          { type: "ok_cancel", ok_name: "\u63d2\u5165\u7a7a\u767d\u9801", cancel_name: "\u53d6\u6d88" }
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
      "\u78ba\u5b9a\u8981\u5c07\u6574\u4efd PDF \u7684\u6240\u6709\u8a3b\u89e3\u3001\u6587\u5b57\u6846\u3001\u65e5\u671f\u7ae0\u8207 43PDF \u532f\u5165\u5716\u7247\u300c\u5e73\u9762\u5316\u300d\u71d2\u9304\u9032\u9801\u9762\u55ce\uff1f\n\n" +
      "\uff08\u6ce8\u610f\uff1a\u5e73\u9762\u5316\u5f8c\u7269\u4ef6\u6703\u8b8a\u6210\u56fa\u5b9a\u5716\u5c64\u3001\u4e0d\u80fd\u518d\u62d6\u66f3\u4fee\u6539\uff0c\u5efa\u8b70\u5148\u53e6\u5b58\u5099\u4efd\u6a94\uff01\uff09",
      2, 2, "43PDF \u5e73\u9762\u5316\u78ba\u8a8d"
    );
    if (ans !== 4) return; 
    doc.flattenPages();
    app.alert("\u5df2\u5b8c\u6210\u5e73\u9762\u5316\uff01\u8acb\u8a18\u5f97\u6309 Ctrl+S \u6216\u53e6\u5b58\u65b0\u6a94\u3002", 3, 0, "43PDF \u5de5\u5177");
  }

  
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
        name: "43PDF \u6574\u5408\u5de5\u5177\u7bb1 v" + PLUGIN_VER,
        align_children: "align_fill",
        elements: [
          {
            type: "cluster",
            name: "\u6587\u5b57\u8207\u5716\u6848",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bTxt", name: "\u65b0\u589e\u6587\u5b57\uff08\u52a0\u6846\uff0f\u5e95\u8272\uff09", width: 155 },
                  { type: "button", item_id: "bTst", name: "\u4fee\u6539\u9078\u53d6\u6587\u5b57\u6a23\u5f0f", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bShp", name: "\u65b0\u589e\u5716\u6848\uff08\u5e95\u8272\uff0f\u6253\u5b57\uff09", width: 155 },
                  { type: "button", item_id: "bSst", name: "\u4fee\u6539\u9078\u53d6\u5716\u6848\u5e95\u8272\uff0f\u6846", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bStp", name: "\u5728\u9078\u53d6\u5716\u6848\u5167\u6253\u5b57", width: 155 },
                  { type: "button", item_id: "bAln", name: "\u591a\u9078\u5c0d\u9f4a\u8207\u7b49\u8ddd\u5206\u5e03", width: 155 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u756b\u7b46\u3001\u87a2\u5149\u7b46\u3001\u65e5\u671f\u7ae0\u8207\u5716\u7247",
            align_children: "align_fill",
            elements: [
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bPen", name: "\u756b\u7b46\u8a2d\u5b9a\uff0f\u6539\u8272", width: 155 },
                  { type: "button", item_id: "bHl",  name: "\u87a2\u5149\u7b46\uff0f\u81ea\u7531\u8272\u5e36", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bDt",  name: "\u6a19\u65e5\u671f\uff08\u76f8\u6a5f\uff0f\u7368\u7acb\uff09", width: 155 },
                  { type: "button", item_id: "bImg", name: "\u532f\u5165\u5716\u7247\uff08\u52a0\u6846\uff0f\u65e5\u671f\uff09", width: 155 }
                ]
              },
              {
                type: "view",
                align_children: "align_row",
                elements: [
                  { type: "button", item_id: "bIbd", name: "\u4fee\u6539\u5716\u7247\uff0f\u5716\u7ae0\u5916\u6846", width: 155 },
                  { type: "button", item_id: "bIcr", name: "\u5716\u7247\u88c1\u5207\u5de5\u5177\uff0f\u8aaa\u660e", width: 155 }
                ]
              }
            ]
          },
          {
            type: "cluster",
            name: "\u9801\u9762\u8207\u8f38\u51fa\u5de5\u5177",
            align_children: "align_row",
            elements: [
              { type: "button", item_id: "bPn", name: "\u6279\u6b21\u9801\u78bc", width: 100 },
              { type: "button", item_id: "bBl", name: "\u63d2\u5165\u7a7a\u767d\u9801", width: 100 },
              { type: "button", item_id: "bFl", name: "\u5e73\u9762\u5316\u56fa\u5b9a", width: 100 }
            ]
          },
          { type: "ok", ok_name: "\u95dc\u9589" }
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

  
  var _origGetActiveDoc = getActiveDoc;
  getActiveDoc = function (docArg) {
    if (_curDoc && typeof _curDoc.numPages === "number") return _curDoc;
    return _origGetActiveDoc(docArg);
  };

  try {
    app.addSubMenu({ cName: MENU_ROOT, cUser: "43PDF \u5de5\u5177", cParent: "Edit", nPos: 0 });
    var menuItems = [
      { cName: "P43_M_Hub",   cUser: "\u2605 \u958b\u555f 43PDF \u6574\u5408\u5de5\u5177\u7bb1...",       cExec: "P43.Hub(event.target);" },
      { sep: true },
      { cName: "P43_M_Txt",   cUser: "\u6587\u5b57\uff1a\u65b0\u589e\u6587\u5b57\uff08\u52a0\u6846\uff0f\u5e95\u8272\uff09...",    cExec: "P43.AddText(event.target);" },
      { cName: "P43_M_Tst",   cUser: "\u6587\u5b57\uff1a\u4fee\u6539\u9078\u53d6\u6587\u5b57\u52a0\u6846\uff0f\u5e95\u8272...",    cExec: "P43.StyleText(event.target);" },
      { cName: "P43_M_Shp",   cUser: "\u5716\u6848\uff1a\u65b0\u589e\u5716\u6848\uff08\u5e95\u8272\uff0f\u5716\u6848\u6253\u5b57\uff09...", cExec: "P43.AddShape(event.target);" },
      { cName: "P43_M_Sst",   cUser: "\u5716\u6848\uff1a\u4fee\u6539\u9078\u53d6\u5716\u6848\u5e95\u8272\uff0f\u6846\u7dda...",    cExec: "P43.StyleShape(event.target);" },
      { cName: "P43_M_Stp",   cUser: "\u5716\u6848\uff1a\u5728\u9078\u53d6\u5716\u6848\u5167\u6253\u5b57...",          cExec: "P43.TypeInShape(event.target);" },
      { sep: true },
      { cName: "P43_M_Pen",   cUser: "\u756b\u7b46\uff1a\u8a2d\u5b9a\u9810\u8a2d\uff0f\u5957\u7528\u5230\u9078\u53d6\u7b46\u756b...",  cExec: "P43.Pen(event.target);" },
      { cName: "P43_M_Hl",    cUser: "\u87a2\u5149\u7b46\uff1a\u6587\u5b57\u87a2\u5149\uff0f\u81ea\u7531\u87a2\u5149\u8272\u5e36...",  cExec: "P43.Highlight(event.target);" },
      { sep: true },
      { cName: "P43_M_Date",  cUser: "\u6a19\u65e5\u671f\uff1a\u76f8\u6a5f\u65e5\u671f\u7ae0\uff0f\u7368\u7acb\u65e5\u671f\u7ae0...",  cExec: "P43.DateStamp(event.target);" },
      { cName: "P43_M_Img",   cUser: "\u5716\u7247\uff1a\u532f\u5165\u5716\u7247\uff08\u81ea\u52d5\u52a0\u6846\uff0f\u65e5\u671f\uff09...", cExec: "P43.ImportImage(event.target);" },
      { cName: "P43_M_ImgB",  cUser: "\u5716\u7247\uff1a\u4fee\u6539\u5716\u7247\uff0f\u5716\u7ae0\u5916\u6846...",        cExec: "P43.ImageBorder(event.target);" },
      { cName: "P43_M_ImgC",  cUser: "\u5716\u7247\uff1a\u88c1\u5207\u5716\u7247\uff08\u539f\u751f\uff0f\u96e2\u7dda\u88c1\u5207\u5668\uff09", cExec: "P43.ImageCrop(event.target);" },
      { sep: true },
      { cName: "P43_M_Aln",   cUser: "\u5c0d\u9f4a\uff1a\u958b\u555f\u591a\u9078\u5c0d\u9f4a\u8207\u7b49\u8ddd\u9762\u677f...",    cExec: "P43.AlignPanel(event.target);" },
      { sep: true },
      { cName: "P43_M_Pn",    cUser: "\u9801\u9762\uff1a\u6279\u6b21\u52a0\u5165\u9801\u78bc...",              cExec: "P43.PageNumbers(event.target);" },
      { cName: "P43_M_RotL",  cUser: "\u9801\u9762\uff1a\u672c\u9801\u5de6\u8f49 90\u00b0",                 cExec: "P43.RotateL(event.target);" },
      { cName: "P43_M_RotR",  cUser: "\u9801\u9762\uff1a\u672c\u9801\u53f3\u8f49 90\u00b0",                 cExec: "P43.RotateR(event.target);" },
      { cName: "P43_M_Blank", cUser: "\u9801\u9762\uff1a\u63d2\u5165\u7a7a\u767d\u9801...",                cExec: "P43.BlankPage(event.target);" },
      { cName: "P43_M_Flat",  cUser: "\u8f38\u51fa\uff1a\u5e73\u9762\u5316\u56fa\u5b9a\u6240\u6709\u8a3b\u89e3\u8207\u5716\u7247...",  cExec: "P43.Flatten(event.target);" }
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

  
  var toolButtons = [
    { cName: "P43_TB_Hub",  cLabel: "43PDF \u5de5\u5177\u7bb1", cTooltext: "\u958b\u555f 43PDF \u6574\u5408\u5de5\u5177\u7bb1",                   cExec: "P43.Hub(event.target);" },
    { cName: "P43_TB_Txt",  cLabel: "43\u6587\u5b57",       cTooltext: "43PDF \u65b0\u589e\u6587\u5b57\uff08\u652f\u63f4\u52a0\u6846\u8207\u5e95\u8272\uff09",         cExec: "P43.AddText(event.target);" },
    { cName: "P43_TB_Shp",  cLabel: "43\u5716\u6848",       cTooltext: "43PDF \u65b0\u589e\u5716\u6848\uff08\u652f\u63f4\u5e95\u8272\u8207\u5716\u6848\u6253\u5b57\uff09",     cExec: "P43.AddShape(event.target);" },
    { cName: "P43_TB_Hl",   cLabel: "43\u87a2\u5149",       cTooltext: "43PDF \u87a2\u5149\u7b46\uff0f\u81ea\u7531\u87a2\u5149\u8272\u5e36",               cExec: "P43.Highlight(event.target);" },
    { cName: "P43_TB_Date", cLabel: "43\u65e5\u671f",       cTooltext: "43PDF \u6a19\u65e5\u671f\uff08\u76f8\u6a5f\u65e5\u671f\u7ae0\uff0f\u7368\u7acb\u65e5\u671f\u7ae0\uff09",   cExec: "P43.DateStamp(event.target);" },
    { cName: "P43_TB_Img",  cLabel: "43\u5716\u7247",       cTooltext: "43PDF \u532f\u5165\u5716\u7247\uff08\u81ea\u52d5\u52a0\u5916\u6846\u8207\u65e5\u671f\u7ae0\uff09",     cExec: "P43.ImportImage(event.target);" },
    { cName: "P43_TB_Aln",  cLabel: "43\u5c0d\u9f4a",       cTooltext: "43PDF \u591a\u9078\u7269\u4ef6\u5c0d\u9f4a\u8207\u7b49\u8ddd\u5206\u5e03\u9762\u677f",         cExec: "P43.AlignPanel(event.target);" }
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

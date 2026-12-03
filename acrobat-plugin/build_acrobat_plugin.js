/**
 * 將 UTF-8 原始碼 43pdf_acrobat_src.js 編譯為純 ASCII (\uXXXX) 的 43pdf_acrobat.js，
 * 避免 Adobe Acrobat Pro DC 2019 在不同 Windows 語系下讀取 UTF-8 發生中文亂碼，
 * 並同時檢查是否誤用 Acrobat SpiderMonkey 不支援的 ES6 語法。
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const dir = __dirname;
const srcPath = path.join(dir, "43pdf_acrobat_src.js");
const outPath = path.join(dir, "43pdf_acrobat.js");

const src = fs.readFileSync(srcPath, "utf8");

// 基本 ES5 檢查（過濾註解與字串後的程式碼片段）
const stripped = src
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/[^\r\n]*/g, "")
  .replace(/"(?:\\.|[^"\\])*"/g, '""')
  .replace(/'(?:\\.|[^'\\])*'/g, "''");

const es6Checks = [
  { name: "const/let", re: /\b(?:const|let)\s+[A-Za-z_$]/ },
  { name: "arrow function", re: /=>/ },
  { name: "template literal", re: /`/ },
];
for (const chk of es6Checks) {
  if (chk.re.test(stripped)) {
    console.error("ES5 check FAILED: found " + chk.name);
    process.exit(1);
  }
}

// 僅轉換字串內的非 ASCII 字元，並將註解中的非 ASCII 轉成安全 ASCII 標頭，確保整檔純 ASCII
let out = "";
let i = 0;
const len = src.length;
while (i < len) {
  const ch = src[i];
  // 區塊註解
  if (ch === "/" && src[i + 1] === "*") {
    const end = src.indexOf("*/", i + 2);
    i = end === -1 ? len : end + 2;
    continue;
  }
  // 單行註解
  if (ch === "/" && src[i + 1] === "/") {
    const nl = src.indexOf("\n", i + 2);
    i = nl === -1 ? len : nl;
    continue;
  }
  // 雙引號或單引號字串
  if (ch === '"' || ch === "'") {
    const quote = ch;
    out += quote;
    i++;
    while (i < len) {
      const c = src[i];
      if (c === "\\") {
        out += c + (src[i + 1] || "");
        i += 2;
        continue;
      }
      if (c === quote) {
        out += quote;
        i++;
        break;
      }
      const code = c.charCodeAt(0);
      if (code > 127) {
        out += "\\u" + code.toString(16).padStart(4, "0");
      } else {
        out += c;
      }
      i++;
    }
    continue;
  }
  const code = ch.charCodeAt(0);
  if (code > 127) {
    out += "\\u" + code.toString(16).padStart(4, "0");
  } else {
    out += ch;
  }
  i++;
}

const header =
  "/* 43PDF Acrobat Pro DC Plugin v1.0.0 (Auto-generated ASCII-safe ES5 build) */\r\n";
fs.writeFileSync(outPath, header + out.trim() + "\r\n", "ascii");

// 驗證輸出檔語法
execFileSync(process.execPath, ["--check", outPath], { stdio: "inherit" });
console.log("BUILD OK:", outPath, "(" + fs.statSync(outPath).size + " bytes, pure ASCII)");

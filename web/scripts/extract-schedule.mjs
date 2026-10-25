import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function extractArrayLiteral(html, marker) {
  let i = html.indexOf(marker);
  if (i < 0) throw new Error(`Không tìm thấy: ${marker}`);
  i = html.indexOf("[", i);
  let depth = 0;
  let inStr = null;
  let escape = false;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (inStr) {
      if (escape) {
        escape = false;
        continue;
      }
      if (c === "\\" && inStr !== "`") {
        escape = true;
        continue;
      }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      inStr = c;
      continue;
    }
    if (c === "[") depth++;
    else if (c === "]") {
      depth--;
      if (depth === 0) return html.slice(i, j + 1);
    }
  }
  throw new Error("Mảng chưa đóng");
}

const ref = path.join(__dirname, "..", "..", "reference", "app.html");
const html = fs.readFileSync(ref, "utf8");
const Bsrc = extractArrayLiteral(html, "var B=");
const Xsrc = extractArrayLiteral(html, "var X=");
const B = new Function(`return ${Bsrc}`)();
const X = new Function(`return ${Xsrc}`)();

const outDir = path.join(__dirname, "..", "src", "lib");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "schedule-data.json");
fs.writeFileSync(out, JSON.stringify({ B, X }, null, 0), "utf8");
console.log("Đã ghi", out, "B:", B.length, "X:", X.length);

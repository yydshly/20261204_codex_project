"use strict";

const dimensions = document.getElementById("dimensions");
const cutSheet = document.getElementById("cut-sheet");
const cutError = document.getElementById("cut-error");
const cutRecord = document.getElementById("cut-record");
const printCut = document.getElementById("print-cut");
const inputs = Array.from(dimensions.querySelectorAll("input"));
const reference = "河姆渡梁头榫 · https://www.chnmuseum.cn/portals/0/web/zt/202311hmdwh/\n木材含水与尺寸变化 · https://research.fs.usda.gov/treesearch/62243";
const format = value => String(Math.round(value * 100) / 100);

function invalidate(message) {
  cutSheet.hidden = true;
  cutRecord.removeAttribute("href");
  cutRecord.hidden = true;
  printCut.hidden = true;
  cutError.textContent = message;
  cutError.hidden = false;
}

function showPart(id, length, height, thickness, slotWidth, maxLength) {
  const center = format(length / 2);
  const depth = format(height / 2);
  document.getElementById("size-" + id).textContent = [length, height, thickness].map(format).join(" × ");
  document.getElementById("center-" + id).textContent = center;
  document.getElementById("notch-" + id).textContent = format(slotWidth) + " × " + depth;
  const caption = id === "a" ? "甲片 · 自上向下" : "乙片 · 自下向上";
  document.getElementById("label-" + id).textContent = caption + "开槽，槽中心距左端 " + center + " 毫米。";
  const drawing = document.getElementById("shape-" + id);
  drawing.style.setProperty("--length", Math.max(15, length / maxLength * 100) + "%");
  drawing.style.setProperty("--aspect", String(length / height));
  drawing.style.setProperty("--slit", Math.min(40, Math.max(2, slotWidth / length * 50)) + "%");
}

function updateCutSheet() {
  const invalidInput = inputs.find(input =>
    !input.validity.valid || !Number.isSafeInteger(Math.round(input.valueAsNumber * 10))
  );
  if (invalidInput) {
    invalidate("请检查“" + invalidInput.labels[0].textContent.trim() + "”的数值，尺寸用毫米，精确到 0.1 毫米。");
    return;
  }

  const [boxLength, boxWidth, height, thickness, allowance] = inputs.map(input => input.valueAsNumber);
  const lengthA = boxLength - 2;
  const lengthB = boxWidth - 2;
  const slotWidth = thickness + allowance;
  if (lengthA <= 0 || lengthB <= 0) {
    invalidate("盒内长和宽都须大于 2 毫米，才能给两端留出装配空间。");
    return;
  }
  if (slotWidth <= 0 || slotWidth >= Math.min(lengthA, lengthB)) {
    invalidate("请复核板厚与试配余量。槽宽须大于零，并小于两片各自的成品长度。");
    return;
  }

  const summary = "盒内长 " + format(boxLength) + "、宽 " + format(boxWidth) + " 毫米。板高 " + format(height) +
    "、板厚 " + format(thickness) + " 毫米。每片长度留空合计 2 毫米，试配余量 " + format(allowance) + " 毫米。";
  document.getElementById("stock-summary").textContent = summary;
  const maxLength = Math.max(lengthA, lengthB);
  showPart("a", lengthA, height, thickness, slotWidth, maxLength);
  showPart("b", lengthB, height, thickness, slotWidth, maxLength);
  const method = [summary,
    "甲片长 " + format(lengthA) + "，槽中心距左端 " + format(lengthA / 2) + "，上边开口。",
    "乙片长 " + format(lengthB) + "，槽中心距左端 " + format(lengthB / 2) + "，下边开口。",
    "两槽宽 " + format(slotWidth) + "、深 " + format(height / 2) + "，以上均为毫米。成品读数与试配反馈待填写。"
  ].join("\n");
  const query = new URLSearchParams({topic: "可拆十字分隔片", source: reference, method});
  cutRecord.href = "record.html?" + query.toString();
  cutSheet.hidden = false;
  cutRecord.hidden = false;
  printCut.hidden = false;
  cutError.textContent = "";
  cutError.hidden = true;
}

dimensions.disabled = false;
dimensions.addEventListener("input", updateCutSheet);
window.addEventListener("pageshow", updateCutSheet);
printCut.addEventListener("click", () => window.print());
updateCutSheet();

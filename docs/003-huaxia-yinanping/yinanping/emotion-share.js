(() => {
  "use strict";

  const family = '"Chronicle Serif", "Songti SC", SimSun, serif';
  let previewURL;
  let request = 0;

  function wrapLines(context, text, width) {
    return text.split(/\r?\n/).flatMap(paragraph => {
      const lines = [];
      let line = "";
      for (const character of paragraph) {
        if (line && context.measureText(line + character).width > width) {
          const lastCharacter = Array.from(line).pop();
          if (/^[，。！？、：；」』）】”’》]$/u.test(character) && line.length > lastCharacter.length) {
            lines.push(line.slice(0, -lastCharacter.length));
            line = lastCharacter;
          } else {
            lines.push(line);
            line = "";
          }
        }
        line += character;
      }
      return [...lines, line];
    });
  }

  function drawBlock(context, text, { x, y, width, height, size, weight, color, spacing }) {
    let lines;
    let lineHeight;
    do {
      context.font = weight + " " + size + "px " + family;
      lines = wrapLines(context, text, width);
      lineHeight = size * spacing;
      size -= 2;
    } while (lines.length * lineHeight > height && size >= 14);
    context.fillStyle = color;
    lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight, width));
  }

  function paintCard(canvas, entry, source) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");
    const paper = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    paper.addColorStop(0, "#f9f3e5");
    paper.addColorStop(.55, "#eee1c7");
    paper.addColorStop(1, "#f6ebd8");
    context.fillStyle = paper;
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = "rgba(110, 76, 42, .08)";
    for (let index = 0; index < 340; index++) {
      const x = (index * 139 + index * index * 37) % canvas.width;
      const y = (index * 83 + index * index * 29) % canvas.height;
      context.fillRect(x, y, 2 + index % 7, 1);
    }
    context.strokeStyle = "#b49a76";
    context.lineWidth = 2;
    context.strokeRect(36, 36, 768, 1048);
    context.textBaseline = "top";

    drawBlock(context, entry.date, { x: 86, y: 88, width: 668, height: 75, size: 30, weight: 500, color: "#7a3629", spacing: 1.3 });
    drawBlock(context, entry.record.title, { x: 86, y: 169, width: 668, height: 124, size: 42, weight: 700, color: "#37352b", spacing: 1.35 });
    context.beginPath();
    context.moveTo(86, 305);
    context.lineTo(754, 305);
    context.stroke();
    drawBlock(context, "「" + entry.quote.text + "」", {
      x: 86, y: 355, width: 668, height: 415, size: 62, weight: 600, color: "#272720", spacing: 1.52,
    });
    drawBlock(context, entry.quote.by, {
      x: 86, y: 804, width: 668, height: 83, size: 31, weight: 600, color: "#574936", spacing: 1.32,
    });
    drawBlock(context, source ? "出处　" + source[0] : "", {
      x: 86, y: 900, width: 522, height: 124, size: 25, weight: 400, color: "#574936", spacing: 1.28,
    });

    context.fillStyle = "#91392b";
    context.fillRect(636, 906, 118, 118);
    context.strokeStyle = "#f1d9bc";
    context.strokeRect(642, 912, 106, 106);
    context.font = "700 30px " + family;
    context.fillStyle = "#fff2d8";
    context.fillText("华夏", 664, 923);
    context.fillText("意难平", 650, 967);
  }

  window.openEmotionQuoteCard = async (entry, source) => {
    const dialog = document.getElementById("emotion-share-dialog");
    const canvas = document.getElementById("emotion-share-canvas");
    const download = document.getElementById("emotion-share-download");
    const sourceLink = document.getElementById("emotion-share-source");
    const status = document.getElementById("emotion-share-status");
    const currentRequest = ++request;
    if (previewURL) URL.revokeObjectURL(previewURL);
    previewURL = undefined;
    download.removeAttribute("href");
    download.hidden = true;
    canvas.hidden = true;
    status.textContent = "正在排版引文卡…";
    sourceLink.hidden = !source || !/^https?:\/\//i.test(source[1]);
    if (!sourceLink.hidden) sourceLink.href = source[1];
    if (!dialog.open) dialog.showModal();
    dialog.onclose = () => {
      request++;
      if (previewURL) URL.revokeObjectURL(previewURL);
      previewURL = undefined;
      download.removeAttribute("href");
    };

    try {
      await document.fonts?.load("600 62px " + family, entry.quote.text).catch(() => {});
      if (!dialog.open || currentRequest !== request) return;
      paintCard(canvas, entry, source);
      canvas.setAttribute("aria-label", [entry.date, entry.record.title, entry.quote.text, entry.quote.by, source?.[0]].filter(Boolean).join("。"));
      canvas.hidden = false;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
      if (!dialog.open || currentRequest !== request) return;
      if (!blob) throw new Error("PNG unavailable");
      previewURL = URL.createObjectURL(blob);
      download.href = previewURL;
      download.download = "华夏意难平-" + entry.record.id + ".png";
      download.hidden = false;
      status.textContent = "";
    } catch {
      if (dialog.open && currentRequest === request) status.textContent = "这个浏览器暂时无法生成 PNG。";
    }
  };
})();

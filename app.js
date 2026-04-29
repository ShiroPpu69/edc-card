const form = document.querySelector("#cardForm");
const frontCard = document.querySelector("#frontCard");
const backCard = document.querySelector("#backCard");
const printFront = document.querySelector("#printFront");
const printBack = document.querySelector("#printBack");
const frontStack = document.querySelector('[data-side="front"]');
const backStack = document.querySelector('[data-side="back"]');
const limitWarning = document.querySelector("#limitWarning");
const MAX_ROWS_PER_SIDE = 8;

const themeMap = {
  black: "theme-black",
  green: "theme-green",
  grey: "theme-grey",
};

const canvasThemes = {
  black: {
    bg: "#101211",
    border: "#4a4f47",
    line: "#555a51",
    text: "#e8e4d8",
    muted: "#a5a79d",
    title: "#f4efe2",
    accent: "#c46f2a",
  },
  green: {
    bg: "#151a13",
    border: "#596246",
    line: "#606a4c",
    text: "#e4e6d7",
    muted: "#a8af92",
    title: "#f0f2df",
    accent: "#b7823b",
  },
  grey: {
    bg: "#1b1c1b",
    border: "#676966",
    line: "#676966",
    text: "#ededeb",
    muted: "#b8bab7",
    title: "#ffffff",
    accent: "#a9af9d",
  },
};

const frontFields = [
  ["Name", "name"],
  ["Phone", "phone"],
  ["ICE Contact", "iceContact"],
  ["ICE Phone", "icePhone"],
  ["Nationality", "nationality"],
  ["Languages", "languages"],
  ["Email", "email"],
];

const backFields = [
  ["Blood Type", "bloodType"],
  ["Allergies", "allergies"],
  ["Medical Conditions", "conditions"],
  ["Medications", "medications"],
  ["Notes", "notes"],
];

function getData() {
  const values = Object.fromEntries(new FormData(form).entries());
  return { ...values, style: values.style || "black" };
}

function valueOrSample(data, key) {
  return data[key]?.trim() || "";
}

function visibleRows(fields, data) {
  return fields
    .map(([label, key]) => [label, valueOrSample(data, key)])
    .filter(([, value]) => value);
}

function displayRows(fields, data) {
  return visibleRows(fields, data).slice(0, MAX_ROWS_PER_SIDE);
}

function rowTemplate(label, value) {
  const row = document.createElement("div");
  row.className = "data-row";

  const labelNode = document.createElement("div");
  labelNode.className = "data-label";
  labelNode.textContent = label;

  const valueNode = document.createElement("div");
  valueNode.className = "data-value";
  valueNode.textContent = value;

  row.append(labelNode, valueNode);
  return row;
}

function fillStack(container, rows) {
  container.replaceChildren(...rows.map(([label, value]) => rowTemplate(label, value)));
}

function setDensity(card, rowCount) {
  card.classList.toggle("eight-row-card", rowCount >= 7);
}

function cloneCardContent(source, target) {
  target.className = source.className;
  target.innerHTML = source.innerHTML;
}

function applyTheme(style) {
  const themeClass = themeMap[style] || themeMap.black;
  [frontCard, backCard].forEach((card) => {
    card.classList.remove(...Object.values(themeMap));
    card.classList.add(themeClass);
  });
}

function updatePreview() {
  const data = getData();
  const allFrontRows = visibleRows(frontFields, data);
  const allMedicalRows = visibleRows(backFields, data);
  const frontRows = allFrontRows.slice(0, MAX_ROWS_PER_SIDE);
  const medicalRows = allMedicalRows.slice(0, MAX_ROWS_PER_SIDE);

  applyTheme(data.style);
  fillStack(frontStack, frontRows);
  fillStack(backStack, medicalRows);
  setDensity(frontCard, frontRows.length);
  setDensity(backCard, medicalRows.length);
  updateLimitWarning(allFrontRows.length, allMedicalRows.length);
  cloneCardContent(frontCard, printFront);
  cloneCardContent(backCard, printBack);
}

function updateLimitWarning(frontCount, backCount) {
  const messages = [];
  if (frontCount > MAX_ROWS_PER_SIDE) {
    messages.push(`正面已填写 ${frontCount} 条，最多显示 ${MAX_ROWS_PER_SIDE} 条，后面的 ${frontCount - MAX_ROWS_PER_SIDE} 条不会出现在卡片上。`);
  }
  if (backCount > MAX_ROWS_PER_SIDE) {
    messages.push(`背面已填写 ${backCount} 条，最多显示 ${MAX_ROWS_PER_SIDE} 条，后面的 ${backCount - MAX_ROWS_PER_SIDE} 条不会出现在卡片上。`);
  }

  limitWarning.hidden = messages.length === 0;
  limitWarning.textContent = messages.join(" ");
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawTextLines(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      line = testLine;
      return;
    }

    if (line) lines.push(line);
    line = word;
  });

  if (line) lines.push(line);

  const clipped = lines.slice(0, maxLines);
  if (lines.length > maxLines && clipped.length) {
    let last = clipped[clipped.length - 1];
    while (ctx.measureText(`${last}...`).width > maxWidth && last.length > 2) {
      last = last.slice(0, -1);
    }
    clipped[clipped.length - 1] = `${last}...`;
  }

  clipped.forEach((lineText, index) => {
    ctx.fillText(lineText, x, y + index * lineHeight);
  });
  return clipped.length * lineHeight;
}

function drawDataRows(ctx, rows, x, y, labelWidth, valueX, rowWidth, options = {}) {
  const labelSize = options.labelSize || 26;
  const valueSize = options.valueSize || 32;
  const lineHeight = options.lineHeight || 34;
  const rowGap = options.rowGap || 10;
  const maxLines = options.maxLines || 2;
  const theme = options.theme;

  rows.forEach(([label, value]) => {
    ctx.fillStyle = theme.muted;
    ctx.font = `900 ${labelSize}px Arial Narrow, Arial, sans-serif`;
    drawTextLines(ctx, label.toUpperCase(), x, y, labelWidth, labelSize + 2, 2);

    ctx.fillStyle = theme.text;
    ctx.font = `800 ${valueSize}px Arial Narrow, Arial, sans-serif`;
    const usedHeight = Math.max(
      lineHeight,
      drawTextLines(ctx, value, valueX, y, rowWidth - (valueX - x), lineHeight, maxLines),
    );

    ctx.strokeStyle = "rgba(255,255,255,0.13)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + usedHeight + 7);
    ctx.lineTo(x + rowWidth, y + usedHeight + 7);
    ctx.stroke();
    y += usedHeight + rowGap + 10;
  });

  return y;
}

function drawCard(side) {
  const data = getData();
  const theme = canvasThemes[data.style] || canvasThemes.black;
  const width = 1011;
  const height = 638;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  roundedRect(ctx, 0, 0, width, height, 36);
  ctx.clip();
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255,255,255,0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 82) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 82) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 8;
  roundedRect(ctx, 4, 4, width - 8, height - 8, 34);
  ctx.stroke();

  const padX = 54;
  const topY = 50;
  ctx.fillStyle = theme.muted;
  ctx.font = "900 28px Arial Narrow, Arial, sans-serif";
  ctx.fillText(side === "front" ? "EMERGENCY INFO" : "MEDICAL DATA", padX, topY + 20);
  ctx.fillStyle = theme.title;
  ctx.font = "900 64px Arial Narrow, Arial, sans-serif";
  ctx.fillText(side === "front" ? "EDC ID CARD" : "EMERGENCY USE", padX, topY + 82);

  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(width - 198, topY - 4, 106, 72);
  ctx.fillStyle = theme.accent;
  ctx.font = "900 36px Arial Narrow, Arial, sans-serif";
  ctx.fillText(side === "front" ? "ICE" : "MED", width - 172, topY + 44);

  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(padX, 156);
  ctx.lineTo(width - padX, 156);
  ctx.stroke();

  if (side === "front") {
    const rows = displayRows(frontFields, data);

    drawDataRows(ctx, rows, padX, 168, 250, 322, width - padX * 2, {
      theme,
      labelSize: 22,
      valueSize: 27,
      lineHeight: 27,
      rowGap: 0,
      maxLines: 1,
    });

    ctx.beginPath();
    ctx.moveTo(padX, 532);
    ctx.lineTo(width - padX, 532);
    ctx.stroke();

    ctx.fillStyle = theme.muted;
    ctx.font = "900 22px Arial Narrow, Arial, sans-serif";
    ctx.fillText("If found or in emergency, please contact ICE.", padX, 581);
  } else {
    const rows = displayRows(backFields, data);
    drawDataRows(ctx, rows, padX, 168, 310, 366, width - padX * 2, {
      theme,
      labelSize: 21,
      valueSize: 25,
      lineHeight: 27,
      rowGap: 1,
      maxLines: 1,
    });

    ctx.strokeStyle = theme.line;
    ctx.beginPath();
    ctx.moveTo(padX, 558);
    ctx.lineTo(width - padX, 558);
    ctx.stroke();
    ctx.fillStyle = theme.muted;
    ctx.font = "900 27px Arial Narrow, Arial, sans-serif";
    ctx.fillText("Generated Emergency Card / Not an official ID", padX, 600);
  }

  return canvas;
}

function downloadPng(side) {
  const canvas = drawCard(side);
  const link = document.createElement("a");
  link.download = side === "front" ? "edc-emergency-card-front.png" : "edc-emergency-card-back.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

form.addEventListener("input", updatePreview);
form.addEventListener("change", updatePreview);
document.querySelector("#downloadFront").addEventListener("click", () => downloadPng("front"));
document.querySelector("#downloadBack").addEventListener("click", () => downloadPng("back"));
document.querySelector("#printCards").addEventListener("click", () => {
  updatePreview();
  window.print();
});

updatePreview();

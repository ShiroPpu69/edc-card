"use client";

import { useMemo, useState } from "react";

const MAX_ROWS_PER_SIDE = 8;

const initialForm = {
  style: "black",
  finish: "carbon",
  nameZh: "",
  nameEn: "",
  phone: "",
  iceContactZh: "",
  iceContactEn: "",
  icePhone: "",
  bloodType: "",
  allergiesZh: "",
  allergiesEn: "",
  conditionsZh: "",
  conditionsEn: "",
  medicationsZh: "",
  medicationsEn: "",
  nationalityZh: "",
  nationalityEn: "",
  languagesZh: "",
  languagesEn: "",
  email: "",
  notesZh: "",
  notesEn: "",
};

const themeMap = {
  black: "theme-black",
  green: "theme-green",
  grey: "theme-grey",
  coyote: "theme-coyote",
  hazard: "theme-hazard",
  arctic: "theme-arctic",
};

const finishMap = {
  clean: "finish-clean",
  carbon: "finish-carbon",
  grid: "finish-grid",
  strike: "finish-strike",
  topographic: "finish-topographic",
  ballistic: "finish-ballistic",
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
    pattern: "plain",
  },
  green: {
    bg: "#151a13",
    border: "#596246",
    line: "#606a4c",
    text: "#e4e6d7",
    muted: "#a8af92",
    title: "#f0f2df",
    accent: "#b7823b",
    pattern: "plain",
  },
  grey: {
    bg: "#1b1c1b",
    border: "#676966",
    line: "#676966",
    text: "#ededeb",
    muted: "#b8bab7",
    title: "#ffffff",
    accent: "#a9af9d",
    pattern: "plain",
  },
  coyote: {
    bg: "#211d14",
    border: "#6d6047",
    line: "#65563b",
    text: "#efe4ce",
    muted: "#b8aa8b",
    title: "#fff0d4",
    accent: "#c8732a",
    pattern: "plain",
  },
  hazard: {
    bg: "#12110e",
    border: "#5c4730",
    line: "#5a4a39",
    text: "#f0eadc",
    muted: "#b2aa9b",
    title: "#fff4dd",
    accent: "#d07626",
    pattern: "plain",
  },
  arctic: {
    bg: "#171a19",
    border: "#68716d",
    line: "#5b6662",
    text: "#eff2ec",
    muted: "#b8c0ba",
    title: "#ffffff",
    accent: "#d9d3c2",
    pattern: "plain",
  },
};

const colorOptions = [
  ["black", "战术黑"],
  ["green", "靶场绿"],
  ["grey", "极简灰"],
  ["coyote", "土狼棕"],
  ["hazard", "暗橙警示"],
  ["arctic", "雪地灰"],
];

const finishOptions = [
  ["clean", "干净铭牌"],
  ["carbon", "碳纤编织"],
  ["grid", "装甲网格"],
  ["strike", "斜切警戒线"],
  ["topographic", "等高线迷彩"],
  ["ballistic", "防弹织纹"],
];

const frontFields = [
  ["姓名 / Name", ["nameZh", "nameEn"]],
  ["手机号 / Phone", "phone"],
  ["紧急联系人 / ICE Contact", ["iceContactZh", "iceContactEn"]],
  ["紧急联系人电话 / ICE Phone", "icePhone"],
  ["国籍 / Nationality", ["nationalityZh", "nationalityEn"]],
  ["语言 / Languages", ["languagesZh", "languagesEn"]],
  ["邮箱 / Email", "email"],
];

const backFields = [
  ["血型 / Blood Type", "bloodType"],
  ["过敏史 / Allergies", ["allergiesZh", "allergiesEn"]],
  ["基础疾病 / Medical Conditions", ["conditionsZh", "conditionsEn"]],
  ["常用药物 / Medications", ["medicationsZh", "medicationsEn"]],
  ["备注 / Notes", ["notesZh", "notesEn"]],
];

const formFields = [
  ["姓名 / Name", ["nameZh", "nameEn"], "split", ["张三", "Alex Chen"]],
  ["手机号 / Phone", "phone", "tel", "+86 190 0000 0000"],
  ["紧急联系人 / ICE Contact", ["iceContactZh", "iceContactEn"], "split", ["李四", "Partner"]],
  ["紧急联系人电话 / ICE Phone", "icePhone", "tel", "+86 138 0000 0000"],
  ["血型 / Blood Type", "bloodType", "text", "O+ / A-"],
  ["国籍 / Nationality", ["nationalityZh", "nationalityEn"], "split", ["中国", "China"]],
  ["语言 / Languages", ["languagesZh", "languagesEn"], "split", ["中文", "English, Japanese"]],
  ["邮箱 / Email", "email", "email", "name@example.com"],
];

const textareaFields = [
  ["过敏史 / Allergies", ["allergiesZh", "allergiesEn"], ["无明确过敏", "Penicillin / Seafood / None known"], 2],
  ["基础疾病 / Medical Conditions", ["conditionsZh", "conditionsEn"], ["哮喘 / 糖尿病", "Asthma / Diabetes"], 2],
  ["常用药物 / Medications", ["medicationsZh", "medicationsEn"], ["常用药物", "Insulin / Inhaler"], 2],
  ["备注 / Notes", ["notesZh", "notesEn"], ["紧急说明", "Emergency instructions"], 3],
];

function joinedValue(keys, data) {
  if (!Array.isArray(keys)) {
    return String(data[keys] || "").trim();
  }

  const [zhKey, enKey] = keys;
  const zh = String(data[zhKey] || "").trim();
  const en = String(data[enKey] || "").trim();

  if (zh && en) return `${zh} / ${en}`;
  return zh || en;
}

function visibleRows(fields, data) {
  return fields
    .map(([label, key]) => [label, joinedValue(key, data)])
    .filter(([, value]) => value);
}

function displayRows(fields, data) {
  return visibleRows(fields, data).slice(0, MAX_ROWS_PER_SIDE);
}

function getRowStyle(rowCount) {
  const count = Math.max(rowCount, 1);
  const valueSize = Math.max(2.45, Math.min(3.65, 4.42 - count * 0.22));
  const labelSize = Math.max(1.72, valueSize - 0.78);

  return {
    "--row-count": count,
    "--label-size": `${labelSize.toFixed(2)}mm`,
    "--value-size": `${valueSize.toFixed(2)}mm`,
  };
}

function getCanvasRowMetrics(rowCount) {
  const count = Math.max(rowCount, 1);
  return {
    labelSize: Math.max(25, Math.min(36, Math.round(44 - count * 2.2))),
    valueSize: Math.max(32, Math.min(46, Math.round(56 - count * 3))),
  };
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

function drawDataRows(ctx, rows, x, y, labelWidth, valueX, rowWidth, options) {
  const rowHeight = options.fillHeight && rows.length ? options.fillHeight / rows.length : null;

  rows.forEach(([label, value], index) => {
    const rowTop = rowHeight ? y + index * rowHeight : y;
    const baseline = rowHeight ? rowTop + rowHeight / 2 + options.valueSize * 0.35 : y;

    ctx.fillStyle = options.theme.muted;
    ctx.font = `900 ${options.labelSize}px Arial Narrow, Arial, sans-serif`;
    drawTextLines(ctx, label.toUpperCase(), x, baseline, labelWidth, options.labelSize + 2, 2);

    ctx.fillStyle = options.theme.text;
    ctx.font = `800 ${options.valueSize}px Arial Narrow, Arial, sans-serif`;
    const usedHeight = Math.max(
      options.lineHeight,
      drawTextLines(ctx, value, valueX, baseline, rowWidth - (valueX - x), options.lineHeight, options.maxLines),
    );

    ctx.strokeStyle = "rgba(255,255,255,0.13)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const dividerY = rowHeight ? rowTop + rowHeight - 4 : y + usedHeight + 6;
    ctx.moveTo(x, dividerY);
    ctx.lineTo(x + rowWidth, dividerY);
    ctx.stroke();

    if (!rowHeight) {
      y += usedHeight + options.rowGap + 8;
    }
  });

  return y;
}

function drawCard(side, data) {
  const theme = canvasThemes[data.style] || canvasThemes.black;
  const width = 1011;
  const height = 638;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  roundedRect(ctx, 0, 0, width, height, 36);
  ctx.clip();
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  if (data.finish === "carbon") {
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 2;
    for (let x = -height; x < width; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, height);
      ctx.lineTo(x + height, 0);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(0,0,0,0.36)";
    for (let x = -height; x < width; x += 52) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
  }

  if (data.finish === "grid") {
    ctx.strokeStyle = "rgba(255,255,255,0.075)";
    ctx.lineWidth = 3;
    for (let x = 95; x < width; x += 190) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - 120, height);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(0,0,0,0.28)";
    for (let x = -40; x < width; x += 170) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 140, height);
      ctx.stroke();
    }
  }

  if (data.finish === "strike") {
    ctx.fillStyle = "rgba(208,118,38,0.12)";
    for (let x = -width; x < width; x += 78) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.rotate(-Math.PI / 10);
      ctx.fillRect(0, 0, 26, height * 2);
      ctx.restore();
    }
  }

  if (data.finish === "topographic") {
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 2;
    for (let y = 58; y < height; y += 72) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 24) {
        const wave = Math.sin((x + y) / 62) * 12 + Math.sin(x / 35) * 5;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
  }

  if (data.finish === "ballistic") {
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let y = 0; y < height; y += 18) {
      for (let x = (y / 18) % 2 ? 12 : 0; x < width; x += 36) {
        ctx.fillRect(x, y, 18, 5);
      }
    }
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    for (let x = 0; x < width; x += 28) {
      ctx.fillRect(x, 0, 4, height);
    }
  }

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
  const topY = 44;
  ctx.fillStyle = theme.muted;
  ctx.font = "900 24px Arial Narrow, Arial, sans-serif";
  ctx.fillText(side === "front" ? "EMERGENCY INFO" : "MEDICAL DATA", padX, topY + 18);
  ctx.fillStyle = theme.title;
  ctx.font = "900 54px Arial Narrow, Arial, sans-serif";
  ctx.fillText(side === "front" ? "ID CARD" : "EMERGENCY USE", padX, topY + 72);

  const tagText = side === "front" ? "INFO" : "MED";
  const tagWidth = side === "front" ? 132 : 106;
  const tagX = width - 92 - tagWidth;

  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(tagX, topY - 2, tagWidth, 64);
  ctx.fillStyle = theme.accent;
  ctx.font = "900 32px Arial Narrow, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(tagText, tagX + tagWidth / 2, topY + 39);
  ctx.textAlign = "left";

  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(padX, 148);
  ctx.lineTo(width - padX, 148);
  ctx.stroke();

  if (side === "front") {
    const rows = displayRows(frontFields, data);
    const metrics = getCanvasRowMetrics(rows.length);
    drawDataRows(ctx, rows, padX, 160, 330, 410, width - padX * 2, {
      theme,
      labelSize: Math.max(22, metrics.labelSize - 3),
      valueSize: metrics.valueSize,
      lineHeight: metrics.valueSize + 2,
      rowGap: 0,
      maxLines: 1,
      fillHeight: 366,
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
    const metrics = getCanvasRowMetrics(rows.length);
    drawDataRows(ctx, rows, padX, 160, 360, 430, width - padX * 2, {
      theme,
      labelSize: Math.max(21, metrics.labelSize - 4),
      valueSize: Math.max(26, metrics.valueSize - 1),
      lineHeight: metrics.valueSize + 1,
      rowGap: 1,
      maxLines: 1,
      fillHeight: 390,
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

function downloadPng(side, data) {
  const canvas = drawCard(side, data);
  const link = document.createElement("a");
  link.download = side === "front" ? "edc-emergency-card-front.png" : "edc-emergency-card-back.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function DataRows({ rows }) {
  return rows.map(([label, value]) => (
    <div className="data-row" key={label}>
      <div className="data-label">{label}</div>
      <div className="data-value">{value}</div>
    </div>
  ));
}

function SplitInput({ names, placeholders, form, onChange }) {
  const [zhName, enName] = names;
  const [zhPlaceholder, enPlaceholder] = placeholders;

  return (
    <div className="split-field">
      <input name={zhName} type="text" placeholder={zhPlaceholder} value={form[zhName]} onChange={onChange} />
      <span aria-hidden="true">/</span>
      <input name={enName} type="text" placeholder={enPlaceholder} value={form[enName]} onChange={onChange} />
    </div>
  );
}

function SplitTextarea({ names, placeholders, rows, form, onChange }) {
  const [zhName, enName] = names;
  const [zhPlaceholder, enPlaceholder] = placeholders;

  return (
    <div className="split-field split-textarea">
      <textarea name={zhName} rows={rows} placeholder={zhPlaceholder} value={form[zhName]} onChange={onChange} />
      <span aria-hidden="true">/</span>
      <textarea name={enName} rows={rows} placeholder={enPlaceholder} value={form[enName]} onChange={onChange} />
    </div>
  );
}

function Card({ side, data, rows }) {
  const themeClass = themeMap[data.style] || themeMap.black;
  const finishClass = finishMap[data.finish] || finishMap.clean;
  const denseClass = rows.length >= 7 ? "eight-row-card" : "";
  const rowStyle = getRowStyle(rows.length);

  return (
    <article className={`edc-card ${side}-card ${denseClass} ${themeClass} ${finishClass}`} aria-label={`${side} card preview`}>
      <div className="card-inner">
        <header className="card-header">
          <div>
            <p>{side === "front" ? "EMERGENCY INFO" : "MEDICAL DATA"}</p>
            <h3>{side === "front" ? "ID CARD" : "EMERGENCY USE"}</h3>
          </div>
          <span className="tag">{side === "front" ? "INFO" : "MED"}</span>
        </header>
        <div className={`info-stack ${side === "back" ? "medical-stack" : ""}`} style={rowStyle}>
          <DataRows rows={rows} />
        </div>
        <footer className={`card-footer ${side === "back" ? "compact" : ""}`}>
          <p>
            {side === "front"
              ? "If found or in emergency, please contact ICE."
              : "Generated Emergency Card / Not an official ID"}
          </p>
        </footer>
      </div>
    </article>
  );
}

export default function Page() {
  const [form, setForm] = useState(initialForm);
  const [printCopies, setPrintCopies] = useState(4);
  const frontRows = useMemo(() => displayRows(frontFields, form), [form]);
  const backRows = useMemo(() => displayRows(backFields, form), [form]);
  const frontCount = useMemo(() => visibleRows(frontFields, form).length, [form]);
  const backCount = useMemo(() => visibleRows(backFields, form).length, [form]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const warnings = [];
  if (frontCount > MAX_ROWS_PER_SIDE) {
    warnings.push(`正面已填写 ${frontCount} 条，最多显示 ${MAX_ROWS_PER_SIDE} 条，后面的 ${frontCount - MAX_ROWS_PER_SIDE} 条不会出现在卡片上。`);
  }
  if (backCount > MAX_ROWS_PER_SIDE) {
    warnings.push(`背面已填写 ${backCount} 条，最多显示 ${MAX_ROWS_PER_SIDE} 条，后面的 ${backCount - MAX_ROWS_PER_SIDE} 条不会出现在卡片上。`);
  }

  return (
    <>
      <main className="app-shell">
        <section className="control-panel" aria-labelledby="app-title">
          <div className="brand-block">
            <p className="kicker">ID-1 / 85.60mm x 53.98mm</p>
            <h1 id="app-title">EDC Emergency Card</h1>
            <p className="subtitle">随身紧急信息卡生成器</p>
          </div>

          <div className="privacy-alert">
            <strong>隐私提醒</strong>
            <span>不要填写身份证号、护照号、银行卡号、详细家庭住址等高敏感信息。</span>
          </div>

          {warnings.length > 0 && <div className="limit-warning">{warnings.join(" ")}</div>}

          <form className="card-form" autoComplete="on">
            <fieldset>
              <legend>卡片颜色</legend>
              <div className="style-options" role="radiogroup" aria-label="Card style">
                {colorOptions.map(([value, label]) => (
                  <label className="style-chip" key={value}>
                    <input type="radio" name="style" value={value} checked={form.style === value} onChange={updateField} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>表面样式</legend>
              <div className="style-options finish-options" role="radiogroup" aria-label="Surface style">
                {finishOptions.map(([value, label]) => (
                  <label className="style-chip" key={value}>
                    <input type="radio" name="finish" value={value} checked={form.finish === value} onChange={updateField} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="form-grid">
              {formFields.map(([label, name, type, placeholder]) => (
                <label key={Array.isArray(name) ? name.join("-") : name}>
                  <span>{label}</span>
                  {type === "split" ? (
                    <SplitInput names={name} placeholders={placeholder} form={form} onChange={updateField} />
                  ) : (
                    <input name={name} type={type} placeholder={placeholder} value={form[name]} onChange={updateField} />
                  )}
                </label>
              ))}
              {textareaFields.map(([label, name, placeholder, rows]) => (
                <label className="span-2" key={name.join("-")}>
                  <span>{label}</span>
                  <SplitTextarea names={name} placeholders={placeholder} rows={rows} form={form} onChange={updateField} />
                </label>
              ))}
            </div>
          </form>
        </section>

        <section className="preview-panel" aria-label="Card preview">
          <div className="preview-toolbar">
            <div>
              <p className="kicker">Live Preview</p>
              <h2>正面 / 背面</h2>
            </div>
            <div className="actions">
              <label className="print-count-control">
                <span>每张A4份数</span>
                <select value={printCopies} onChange={(event) => setPrintCopies(Number(event.target.value))}>
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={() => downloadPng("front", form)}>
                下载正面 PNG
              </button>
              <button type="button" onClick={() => downloadPng("back", form)}>
                下载背面 PNG
              </button>
              <button type="button" className="accent" onClick={() => window.print()}>
                打印卡片
              </button>
            </div>
          </div>

          <div className="cards-stage">
            <Card side="front" data={form} rows={frontRows} />
            <Card side="back" data={form} rows={backRows} />
          </div>
        </section>
      </main>

      <section className="print-sheet" aria-hidden="true">
        <div className="print-page print-single-page">
          <div className="print-page-label">正反面同页打印 / 左正面 右背面</div>
          <div className="print-ruler">8.56cm 校准线</div>
          {Array.from({ length: printCopies }, (_, index) => (
            <div className="print-pair" key={`pair-${index}`}>
              <div className="print-cut">
                <div className="print-size-label">8.56cm x 5.398cm / ISO ID-1</div>
                <Card side="front" data={form} rows={frontRows} />
              </div>
              <div className="print-cut">
                <div className="print-size-label">8.56cm x 5.398cm / ISO ID-1</div>
                <Card side="back" data={form} rows={backRows} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

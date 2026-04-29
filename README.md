# EDC Emergency Info Card Generator

**Description:** A tactical-style printable EDC emergency information card generator built with Next.js, supporting ISO ID-1 card size, bilingual fields, PNG export, and A4 print layouts.

**项目描述：** 一个战术风格的 EDC 随身紧急信息卡生成器，基于 Next.js 构建，支持 ISO ID-1 银行卡尺寸、中英双语字段、PNG 导出和 A4 打印排版。

---

## 中文说明

### 项目简介

EDC Emergency Info Card Generator 是一个单页网页应用，用于生成随身携带的紧急信息卡。用户可以填写个人联系信息、紧急联系人、血型、过敏史、基础疾病、常用药物等内容，并实时预览正反两面的卡片。

卡片尺寸严格参考 ISO/IEC 7810 ID-1 规格，也就是常见银行卡/信用卡尺寸：

- 长边：8.56cm
- 短边：5.398cm
- 圆角：约 3mm

整体视觉风格偏战术装备、军规铭牌、工业黑灰和低调 EDC gear card 美学。

### 功能特性

- 使用 React / Next.js 构建
- 支持 Node.js 静态服务器
- 提供可选 Go 静态服务器
- 正面 / 背面实时预览
- 中英双语字段
- 中文和英文可分开填写
- 只填写中文或英文时，卡片上不会显示多余斜杠
- 空字段不会显示在卡片上
- 支持下载正面 PNG
- 支持下载背面 PNG
- 支持 A4 纸打印
- 打印尺寸严格对应 ISO ID-1：8.56cm x 5.398cm
- 隐私提醒，避免填写身份证号、护照号、银行卡号、详细家庭住址等高敏感信息

### 卡片颜色

- 战术黑
- 靶场绿
- 极简灰
- 土狼棕
- 暗橙警示
- 雪地灰

### 表面样式

- 干净铭牌
- 碳纤编织
- 装甲网格
- 斜切警戒线
- 等高线迷彩
- 防弹织纹

### 本地运行

安装依赖：

```powershell
npm.cmd install
```

构建并启动：

```powershell
npm.cmd run build
npm.cmd start
```

打开浏览器访问：

```text
http://127.0.0.1:4173
```

### 主要文件

- `app/page.jsx`：React 页面、表单逻辑、卡片预览、PNG 导出
- `app/globals.css`：全局样式、卡片主题、打印布局
- `app/layout.jsx`：Next.js 页面布局和元数据
- `server.js`：Node.js 静态服务器，用于服务 `out` 目录
- `go-server.go`：可选 Go 静态服务器
- `next.config.mjs`：Next.js 静态导出配置

### 打印注意事项

为了让实体打印尺寸准确，请在打印时确认：

- 纸张：A4
- 缩放：100%
- 不要选择“适合页面”
- 不要选择“缩小到可打印区域”
- 不要使用浏览器或打印机驱动的自动缩放

打印后卡片尺寸应为：

```text
8.56cm x 5.398cm
```

当前打印逻辑会将正面和背面放在同一张纸的同一面，避免普通打印机双面打印时产生正反面对不齐的问题。

### 部署到 Vercel

项目使用 Next.js 静态导出：

```js
const nextConfig = {
  output: "export",
};
```

推荐 Vercel 设置：

- Framework Preset：`Next.js`
- Install Command：`npm install`
- Build Command：`npm run build`
- Output Directory：`out`

### 隐私提醒

请不要填写以下高敏感信息：

- 身份证号
- 护照号
- 银行卡号
- 详细家庭住址
- 其他敏感私人识别信息

本卡片不是官方身份证件，仅用于紧急联系和救助参考。

---

## English

### Overview

EDC Emergency Info Card Generator is a single-page web app for creating printable everyday-carry emergency information cards. Users can enter personal contact details, emergency contacts, blood type, allergies, medical conditions, medications, and notes, then preview both the front and back of the card in real time.

The card follows the ISO/IEC 7810 ID-1 size used by bank and credit cards:

- Long edge: 8.56cm
- Short edge: 5.398cm
- Corner radius: around 3mm

The visual direction is inspired by tactical gear labels, military specification plates, matte black industrial surfaces, and understated EDC gear cards.

### Features

- Built with React / Next.js
- Node.js static server support
- Optional Go static server
- Live front and back previews
- Bilingual Chinese / English fields
- Separate inputs for Chinese and English values
- If only Chinese or only English is entered, no extra slash is shown on the card
- Empty fields are hidden automatically
- Download front PNG
- Download back PNG
- A4 print support
- Print size follows ISO ID-1: 8.56cm x 5.398cm
- Privacy reminder for sensitive information such as ID numbers, passport numbers, bank card numbers, and detailed home addresses

### Card Colors

- Tactical Black
- Field Green
- Minimal Grey
- Coyote Tan
- Burnt Orange
- Arctic Grey

### Surface Styles

- Clean Plate
- Carbon Weave
- Armor Grid
- Strike Lines
- Topographic Camo
- Ballistic Weave

### Local Usage

Install dependencies:

```powershell
npm.cmd install
```

Build and start:

```powershell
npm.cmd run build
npm.cmd start
```

Open in your browser:

```text
http://127.0.0.1:4173
```

### Main Files

- `app/page.jsx` - React page, form logic, card preview, PNG export
- `app/globals.css` - global styles, card themes, print layout
- `app/layout.jsx` - Next.js layout and metadata
- `server.js` - Node.js static server for the exported `out` directory
- `go-server.go` - optional Go static server
- `next.config.mjs` - Next.js static export configuration

### Printing Notes

For accurate physical size, check these settings before printing:

- Paper: A4
- Scale: 100%
- Do not use "Fit to page"
- Do not use "Shrink to printable area"
- Do not use automatic scaling from the browser or printer driver

After printing, the card should measure:

```text
8.56cm x 5.398cm
```

The current print layout places the front and back cards on the same side of the paper to avoid alignment drift caused by duplex printing on common printers.

### Deploying to Vercel

This project uses Next.js static export:

```js
const nextConfig = {
  output: "export",
};
```

Recommended Vercel settings:

- Framework Preset: `Next.js`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `out`

### Privacy

Do not enter highly sensitive information such as:

- National ID number
- Passport number
- Bank card number
- Detailed home address
- Other sensitive private identifiers

This card is not an official ID. It is only intended as an emergency contact and rescue reference card.

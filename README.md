# EDC Emergency Info Card Generator

A tactical-style single-page web app for generating printable EDC emergency information cards.

The card follows the ISO/IEC 7810 ID-1 size used by bank and credit cards:

- 85.60mm x 53.98mm
- Rounded corners around 3mm
- Front and back card previews
- PNG export for both sides
- A4 print layout with real-size crop guides

## Features

- React / Next.js app
- Node.js static server for local exported builds
- Optional Go static server
- Live front/back card preview
- Bilingual Chinese / English fields
- Split inputs for Chinese and English values
- Optional fields are hidden when empty
- Privacy reminder for sensitive information
- Tactical / military-inspired UI
- Card colors:
  - 战术黑
  - 靶场绿
  - 极简灰
  - 土狼棕
  - 暗橙警示
  - 雪地灰
- Surface styles:
  - 干净铭牌
  - 碳纤编织
  - 装甲网格
  - 斜切警戒线
  - 等高线迷彩
  - 防弹织纹

## Getting Started

Install dependencies:

```powershell
npm.cmd install
```

Run a development build:

```powershell
npm.cmd run build
npm.cmd start
```

Open:

```text
http://127.0.0.1:4173
```

## Development

Main source files:

- `app/page.jsx` - React UI, form logic, card rendering, PNG export
- `app/globals.css` - app styling, card themes, print layout
- `app/layout.jsx` - Next.js layout metadata
- `server.js` - Node.js static server for the exported `out` directory
- `go-server.go` - optional Go static server

Build:

```powershell
npm.cmd run build
```

## Printing Notes

For accurate physical size:

- Paper: A4
- Scale: 100%
- Do not use "Fit to page"
- Do not use "Shrink to printable area"
- Card size should measure 8.56cm x 5.398cm

The app prints front and back on the same side of the paper to avoid duplex printer alignment drift.

## Deploying to Vercel

This project uses static export:

```js
// next.config.mjs
const nextConfig = {
  output: "export",
};
```

Recommended Vercel settings:

- Framework Preset: Next.js
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `out`

## Privacy

Do not enter highly sensitive information such as:

- ID card number
- Passport number
- Bank card number
- Detailed home address
- Other sensitive private identifiers

This card is not an official ID.

import "./globals.css";

export const metadata = {
  title: "EDC Emergency Info Card Generator",
  description: "Generate printable ID-1 emergency information cards.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

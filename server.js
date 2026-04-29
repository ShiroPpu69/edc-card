const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "out");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function resolveRequest(url) {
  const parsedUrl = new URL(url, `http://${host}:${port}`);
  const requestPath = decodeURIComponent(parsedUrl.pathname).replace(/^[/\\]+/, "");
  const wantsRsc = parsedUrl.searchParams.has("_rsc") || requestPath.endsWith(".txt");
  const safePath = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.resolve(root, safePath);

  if (!filePath.startsWith(root)) {
    return path.join(root, "404.html");
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return filePath;
  }

  if (wantsRsc) {
    const txtPath = path.join(filePath, "index.txt");
    if (fs.existsSync(txtPath)) {
      return txtPath;
    }
    return path.join(root, "index.txt");
  }

  const indexPath = path.join(filePath, "index.html");
  if (fs.existsSync(indexPath)) {
    return indexPath;
  }

  return path.join(root, "index.html");
}

const server = http.createServer((req, res) => {
  const filePath = resolveRequest(req.url || "/");
  const ext = path.extname(filePath);
  const stream = fs.createReadStream(filePath);

  res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
  stream.on("error", () => {
    res.statusCode = 404;
    res.end("Not found");
  });
  stream.pipe(res);
});

server.listen(port, host, () => {
  console.log(`EDC card app running at http://${host}:${port}`);
});

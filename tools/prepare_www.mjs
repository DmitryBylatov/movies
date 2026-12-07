import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const www = path.join(root, "www");

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });

fs.copyFileSync(path.join(root, "index.html"), path.join(www, "index.html"));

// Copy posters one by one. fs.cpSync crashes on this Windows setup.
const postersSrc = path.join(root, "posters");
const postersDst = path.join(www, "posters");
fs.mkdirSync(postersDst, { recursive: true });
let posters = 0;
for (const name of fs.readdirSync(postersSrc)) {
  const from = path.join(postersSrc, name);
  if (!fs.statSync(from).isFile()) continue;
  fs.copyFileSync(from, path.join(postersDst, name));
  posters++;
}

// Self-hosted fonts keep the app looking the same without a network.
const fontsSrc = path.join(root, "fonts");
const fontsDst = path.join(www, "fonts");
fs.mkdirSync(fontsDst, { recursive: true });
let fonts = 0;
for (const name of fs.readdirSync(fontsSrc)) {
  const from = path.join(fontsSrc, name);
  if (!fs.statSync(from).isFile()) continue;
  fs.copyFileSync(from, path.join(fontsDst, name));
  fonts++;
}

// Local PDF engine and QR asset for offline export.
const vendorSrc = path.join(root, "vendor");
const vendorDst = path.join(www, "vendor");
fs.mkdirSync(vendorDst, { recursive: true });
for (const name of fs.readdirSync(vendorSrc)) {
  const from = path.join(vendorSrc, name);
  if (!fs.statSync(from).isFile()) continue;
  fs.copyFileSync(from, path.join(vendorDst, name));
}
fs.mkdirSync(path.join(www, "assets"), { recursive: true });
fs.copyFileSync(path.join(root, "assets", "qr-code.png"), path.join(www, "assets", "qr-code.png"));
fs.copyFileSync(path.join(root, "assets", "icon.png"), path.join(www, "assets", "icon.png"));

// A local copy is useful when the app starts without a network connection.
fs.mkdirSync(path.join(www, "data"), { recursive: true });
fs.copyFileSync(path.join(root, "data", "watched.json"), path.join(www, "data", "watched.json"));

console.log(`www prepared: index.html, ${posters} posters, ${fonts} font files, PDF assets, data/watched.json`);

import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outfile = path.join(root, "vendor", "pdf-lib.bundle.js");
fs.mkdirSync(path.dirname(outfile), { recursive: true });

await build({
  stdin: {
    contents: `
      import { PDFDocument, rgb, StandardFonts, PDFString } from "pdf-lib";
      import fontkitModule from "@pdf-lib/fontkit";
      const fontkit = fontkitModule.default || fontkitModule;
      window.PolkaPDF = { PDFDocument, rgb, StandardFonts, PDFString, fontkit };
    `,
    resolveDir: root,
    sourcefile: "pdf-entry.js",
  },
  bundle: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: ["es2018"],
  outfile,
  logLevel: "warning",
});

console.log(`pdf bundle written: ${Math.round(fs.statSync(outfile).size / 1024)} KB`);

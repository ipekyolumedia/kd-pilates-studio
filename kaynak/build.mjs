// Siteyi derler ve bir üst klasöre (GitHub Pages kökü) yazar: npm install && npm run build
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";

const common = { bundle: true, minify: true, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "info" };
await build({ ...common, entryPoints: { site: "src/main.tsx" }, outdir: "..", target: "es2020", external: ["assets/*"] });

// İlk açılış ve paylaşım önizlemesi için sayfayı hazır HTML olarak da yaz
const tmp = mkdtempSync("./.tmp-");
await build({ ...common, minify: false, platform: "node", format: "cjs", outfile: `${tmp}/ssr.cjs`,
  stdin: { resolveDir: ".", loader: "tsx", contents: 'import { renderToString } from "react-dom/server"; import App from "./src/App"; export const html = renderToString(<App />);' } });
const { default: m } = await import(pathToFileURL(`${tmp}/ssr.cjs`).href);
rmSync(tmp, { recursive: true });
const v = createHash("sha1").update(readFileSync("../site.js")).update(readFileSync("../site.css")).digest("hex").slice(0, 8);
writeFileSync("../index.html", readFileSync("sablon.html", "utf8").replaceAll("@@V@@", v).replace("<!--app-->", () => m.html));

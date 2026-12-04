import { spawnSync } from "node:child_process";
import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const validation = spawnSync(process.execPath, [join(root, "scripts", "validate-data.mjs")], {
  cwd: root,
  stdio: "inherit",
});
if (validation.error) throw validation.error;
if (validation.status !== 0) process.exit(validation.status ?? 1);

const html = readFileSync(join(root, "index.html"), "utf8");
const styles = [];
const scripts = [];
// Preserve comments and inline scripts while collecting the page's external imports.
const resourceTags = /<!--[\s\S]*?-->|<(link)\b([^>]*)>|<(script)\b([^>]*)>[\s\S]*?<\/script\s*>/gi;

function readResource(name) {
  const source = resolve(root, name);
  const path = relative(root, source);
  if (/^(?:[a-z][a-z\d+.-]*:|[\\/])/i.test(name) || !path || path === ".." || path.startsWith(`..${sep}`)) {
    throw new Error(`页面资源必须位于项目内：${name}`);
  }
  return readFileSync(source, "utf8");
}

const bundledHtml = html.replace(resourceTags, (tag, link, linkAttributes, script, scriptAttributes) => {
  if (!link && !script) return tag;
  const attributes = Object.fromEntries(
    [...(linkAttributes ?? scriptAttributes).matchAll(/([^\s=/<>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)]
      .map(([, name, double, single, bare]) => [name.toLowerCase(), double ?? single ?? bare ?? ""]),
  );

  if (link && attributes.rel?.toLowerCase() === "stylesheet" && attributes.href) {
    const first = styles.length === 0;
    styles.push(readResource(attributes.href));
    return first ? '<link rel="stylesheet" href="app.bundle.css">' : "";
  }
  if (script && attributes.src && Object.hasOwn(attributes, "defer")) {
    const first = scripts.length === 0;
    scripts.push(readResource(attributes.src));
    return first ? '<script src="app.bundle.js" defer></script>' : "";
  }
  return tag;
}).replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, (head) => head.replace(/^[ \t]+\r?\n/gm, ""));

if (!styles.length || !scripts.length) throw new Error("index.html 缺少样式或 defer 脚本引用");
// Keep the CSS separator in a comment so it cannot consume the next selector.
const css = styles.join("\n/* ; */\n").trimEnd() + "\n";
const js = scripts.join("\n;\n").trimEnd() + "\n";
new Script(js, { filename: "app.bundle.js" });

function directoryBytes(path) {
  const item = lstatSync(path, { throwIfNoEntry: false });
  if (!item) return 0;
  if (item.isSymbolicLink()) throw new Error(`发布目录和资产不可包含符号链接：${path}`);
  if (item.isFile()) return item.size;
  return readdirSync(path).reduce((total, name) => total + directoryBytes(join(path, name)), 0);
}

const sourceAssets = join(root, "assets");
const assetBytes = directoryBytes(sourceAssets);
directoryBytes(dist);
mkdirSync(dist, { recursive: true });
cpSync(sourceAssets, join(dist, "assets"), { recursive: true });
writeFileSync(join(dist, "app.bundle.css"), css, "utf8");
writeFileSync(join(dist, "app.bundle.js"), js, "utf8");
writeFileSync(join(dist, "index.html"), bundledHtml, "utf8");

const size = (bytes) => `${(bytes / 1024).toFixed(2)} KiB`;
for (const [name, inputs, bundle] of [["CSS", styles, css], ["JS", scripts, js]]) {
  const original = inputs.reduce((total, source) => total + Buffer.byteLength(source), 0);
  console.log(`${name} ${inputs.length} 个文件 ${size(original)} → 1 个文件 ${size(Buffer.byteLength(bundle))}`);
}
console.log(`${styles.length + scripts.length} 个 CSS/JS 资源请求 → 2 个请求`);
console.log(`HTML ${size(Buffer.byteLength(html))} → ${size(Buffer.byteLength(bundledHtml))} · 资产原样复制 ${size(assetBytes)}`);
console.log(`发布目录 ${dist}`);

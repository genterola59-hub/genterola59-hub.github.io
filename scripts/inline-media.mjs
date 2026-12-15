// Replaces every media/<name>.<ext> reference in the single-file build with an embedded data URI.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const src = path.join(root, "dist-single", "index.html");
const out = path.join(root, "isagani-portfolio.html");
const types = { jpg: "image/jpeg", mp4: "video/mp4" };
let html = fs.readFileSync(src, "utf8");
let count = 0;
html = html.replace(/media\/([\w-]+)\.(jpg|mp4)/g, (_, name, ext) => {
  count++;
  const b64 = fs.readFileSync(path.join(root, "public", "media", `${name}.${ext}`)).toString("base64");
  return `data:${types[ext]};base64,${b64}`;
});
// Dynamic references built in code: m("name") -> `media/${name}.jpg`
const files = fs.readdirSync(path.join(root, "public", "media")).filter((f) => f.endsWith(".jpg") && !/^(sb|va|ybl|efr|ea)-/.test(f)); // sb-* gallery images stay as files in media/ (loaded lazily)
const map = Object.fromEntries(files.map((f) => [f.slice(0, -4), `data:image/jpeg;base64,${fs.readFileSync(path.join(root, "public", "media", f)).toString("base64")}`]));
html = html.replace("<head>", `<head><script>window.__MEDIA__=${JSON.stringify(map)}</script>`);
fs.writeFileSync(out, html);
console.log(`inlined ${count} static refs + ${files.length} images -> ${out} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);

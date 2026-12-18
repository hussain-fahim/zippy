// Makes the icon pictures for the /customize page from the extension's own
// icon code (../zippy/icon-styles.js), so the site shows exactly the icons you
// can pick in the popup. Run again if the icons change:
//   node scripts/make-look-icons.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname);
const source = fs.readFileSync(path.join(here, "../../zippy/icon-styles.js"), "utf8");
const sandbox = {};
vm.runInNewContext(source + "\nthis.out = { ICON_COLOURS, ICON_FUN, zippyIconSVG };", sandbox);
const { ICON_COLOURS, ICON_FUN, zippyIconSVG } = sandbox.out;

const outDir = path.join(here, "../public/looks/icons");
fs.mkdirSync(outDir, { recursive: true });
const list = { colours: [], fun: [] };
for (const [group, items] of [["colours", ICON_COLOURS], ["fun", ICON_FUN]]) {
  for (const [id, name] of items) {
    for (const shape of ["ff", "z"]) fs.writeFileSync(path.join(outDir, `${shape}-${id}.svg`), zippyIconSVG(shape, id, 128));
    list[group].push([id, name]);
  }
}
// The names, in the popup's order, for app/customize/page.js
fs.writeFileSync(path.join(here, "../app/customize/icons.json"), JSON.stringify(list, null, 2) + "\n");
console.log(`made ${(list.colours.length + list.fun.length) * 2} icons`);

// In ra đoạn mã cho use_figma (Figma MCP): dựng khung tạm "TEMP <Component> review (Claude)" với các hàng
// trong scripts/review/<tên>.json, mỗi hàng một frame tên bằng id. Dùng: node --experimental-strip-types scripts/review-figma.ts badge
// Xem scripts/review/README.md.
import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"

const name = process.argv[2]
// --read: in đoạn mã đọc lại id các hàng (use_figma hay báo hết 60 giây dù đã chạy xong; đọc lại, không chạy lại).
// --remove: in đoạn mã xoá khung tạm sau khi chụp.
const mode = process.argv[3]
if (!name) {
  console.error("Dùng: review-figma.ts <tên spec, ví dụ badge>")
  process.exit(1)
}
const spec = JSON.parse(
  readFileSync(
    join(resolve(import.meta.dirname), "review", `${name}.json`),
    "utf8"
  )
)

const finder = `const set = await figma.getNodeByIdAsync(${JSON.stringify(spec.figmaSet)});
let page = set; while (page.type !== "PAGE") page = page.parent;
const frames = page.children.filter((n) => n.name === ${JSON.stringify(`TEMP ${spec.component} review (Claude)`)});`
if (mode === "--read") {
  console.log(`${finder}
return frames.map((f) => ({ root: f.id, rows: Object.fromEntries(f.children.map((r) => [r.name, r.id])) }));`)
  process.exit(0)
}
if (mode === "--remove") {
  console.log(`${finder}
for (const f of frames) f.remove();
return frames.length;`)
  process.exit(0)
}

// Chỉ gửi phần Figma cần (bỏ label, note) cho gọn.
const slim = {
  component: spec.component,
  figmaSet: spec.figmaSet,
  hoverChild: spec.hoverChild,
  swap: spec.swap,
  rows: spec.rows.map(
    (r: {
      id: string
      hover?: boolean
      variants: unknown[]
      props?: Record<string, unknown>
    }) => ({
      id: r.id,
      hover: r.hover,
      variants: r.variants,
      props: r.props,
    })
  ),
}

const code = `const SPEC = ${JSON.stringify(slim)};
const set = await figma.getNodeByIdAsync(SPEC.figmaSet);
let page = set; while (page.type !== "PAGE") page = page.parent;
await figma.setCurrentPageAsync(page);
// Chạy lại thì xoá khung tạm cũ trước (chỉ khung do script này tạo).
for (const old of page.children.filter((n) => n.name === "TEMP " + SPEC.component + " review (Claude)")) old.remove();
const match = (c, v) => Object.entries(v).every(([k, val]) => c.variantProperties[k] === val);
const root = figma.createFrame();
root.name = "TEMP " + SPEC.component + " review (Claude)";
root.layoutMode = "VERTICAL"; root.itemSpacing = 16;
root.x = set.x; root.y = set.y + set.height + 400;
const rows = {}, missing = [];
// swap: đổi icon (INSTANCE_SWAP) mọi instance sang component thư viện theo key, để khớp icon bên code.
const swapTo = SPEC.swap ? await figma.importComponentByKeyAsync(SPEC.swap.key) : null;
for (const r of SPEC.rows) {
  const f = figma.createFrame(); f.name = r.id; f.layoutMode = "HORIZONTAL"; f.itemSpacing = 8;
  f.counterAxisAlignItems = "CENTER"; f.paddingLeft = f.paddingRight = f.paddingTop = f.paddingBottom = 12;
  f.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
  root.appendChild(f); f.layoutSizingHorizontal = "HUG"; f.layoutSizingVertical = "HUG";
  for (const v of r.variants) {
    const c = set.children.find((c) => match(c, v));
    if (!c) { missing.push(r.id + ":" + JSON.stringify(v)); continue; }
    const i = c.createInstance(); f.appendChild(i);
    // props: property thường (TEXT, BOOLEAN) cho cả hàng, khớp theo tên trước dấu # (ví dụ count, showRing).
    if (r.props) { const cp = i.componentProperties, set2 = {}; for (const [k, val] of Object.entries(r.props)) { const key = Object.keys(cp).find((x) => x === k || x.startsWith(k + "#")); if (key) set2[key] = val; else missing.push(r.id + ":prop " + k); } i.setProperties(set2); }
    if (swapTo) { const k = Object.keys(i.componentProperties).find((x) => x.startsWith(SPEC.swap.prop + "#")); if (k) i.setProperties({ [k]: swapTo.id }); else missing.push(r.id + ":swap"); }
    if (r.hover && SPEC.hoverChild) { const x = i.findOne((n) => n.type === "INSTANCE" && n.name === SPEC.hoverChild); if (x) x.setProperties({ state: "hover" }); }
  }
  rows[r.id] = f.id;
}
root.layoutSizingHorizontal = "HUG"; root.layoutSizingVertical = "HUG";
return { root: root.id, rows, missing };`

console.log(code)

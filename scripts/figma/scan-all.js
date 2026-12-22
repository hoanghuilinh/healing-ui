// Quét gộp cho A9 bước 1 và sau mỗi đợt sửa description (CS-039): chỉ đọc.
// In ra bằng `pnpm figma:scan`, dán nguyên vào MCP use_figma (file RCHSdihNFoRAU45jXRv6Jd).
// Đạt khi: descriptions.count = 0, codeSyntax.missing chỉ còn biến trong ALLOWED_MISSING, codeSyntax.dup rỗng,
// oldLinks.count = 0 (link healing-ui.vercel.app/docs/... trỏ trang không còn; DOC_PATHS do scripts/figma-scan.ts chèn).
// links -> docs/figma-doc-links.json (pnpm figma:links); keywords -> docs/figma-keywords.json (pnpm mapping:build).
const ALLOWED_MISSING = ["show-on-desktop", "show-on-compact"] // BOOLEAN, không sang CSS (docs/ui-rules.md B1)
const decode = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
const ENTITY = /&(lt|gt|quot|#39|amp);/
const multi = (s) => ENTITY.test(decode(s || ""))
const hits = []
const oldLinks = []
const links = [] // mọi link docs, lưu vào docs/figma-doc-links.json
const keywords = [] // dòng "Từ khoá:" của từng set, lưu vào docs/figma-keywords.json (CI so với mục 16 bảng mapping)
const KEYWORDS = /Từ khoá:\s*([^\n]+)/ // thường là một dòng riêng; vài set cũ (Tag input) viết giữa đoạn đầu
const LINK = /healing-ui\.vercel\.app(\/[^\s"'<>)#?]*)/g // /docs/..., /blocks
const checkLinks = (id, name, desc) => {
  if (typeof DOC_PATHS === "undefined") return
  for (const m of decode(decode(desc || "")).matchAll(LINK)) {
    const path = m[1].replace(/[.,;:]+$/, "").replace(/\/$/, "")
    if (links.some((l) => l.id === id && l.path === path)) continue // một set nhắc một link nhiều lần (mỗi type một dòng Code)
    links.push({ id, name, path })
    if (!DOC_PATHS.includes(path)) oldLinks.push({ id, name, path })
  }
}
for (const page of figma.root.children) {
  await page.loadAsync()
  for (const n of page.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })) {
    const inSet = n.type === "COMPONENT" && n.parent && n.parent.type === "COMPONENT_SET"
    const name = inSet ? n.parent.name + " / " + n.name : n.name
    if (multi(n.description)) hits.push({ id: n.id, name, page: page.name.trim() })
    checkLinks(n.id, name, n.description)
    const kw = decode(decode(n.description || "")).match(KEYWORDS)
    if (kw && !inSet) keywords.push({ id: n.id, name, keywords: kw[1].split(",").map((w) => w.trim().replace(/\.$/, "")).filter(Boolean) })
  }
}
const styles = [
  ...(await figma.getLocalPaintStylesAsync()),
  ...(await figma.getLocalEffectStylesAsync()),
  ...(await figma.getLocalTextStylesAsync()),
  ...(await figma.getLocalGridStylesAsync()),
]
for (const s of styles) if (multi(s.description)) hits.push({ id: s.id, name: s.name, page: "style" })
const cols = await figma.variables.getLocalVariableCollectionsAsync()
const skip = new Set(cols.filter((c) => c.name.startsWith(".") || c.name.startsWith("7.")).map((c) => c.id))
const missing = []
const dup = []
const seen = new Map()
for (const v of await figma.variables.getLocalVariablesAsync()) {
  if (multi(v.description)) hits.push({ id: v.id, name: v.name, page: "variable" })
  if (skip.has(v.variableCollectionId)) continue
  const web = v.codeSyntax && v.codeSyntax.WEB
  if (!web) {
    if (!ALLOWED_MISSING.includes(v.name)) missing.push(v.name)
    continue
  }
  if (seen.has(web)) dup.push(`${web}: ${seen.get(web)} | ${v.name}`)
  else seen.set(web, v.name)
}
const ok = hits.length === 0 && missing.length === 0 && dup.length === 0 && oldLinks.length === 0
return {
  scannedAt: new Date().toISOString(),
  ok,
  descriptions: { count: hits.length, hits: hits.slice(0, 50) },
  codeSyntax: { missing, dup },
  oldLinks: { count: oldLinks.length, paths: [...new Set(oldLinks.map((l) => l.path))], hits: oldLinks.slice(0, 80) },
  links,
  keywords,
  fix: ok ? "" : "Description: giải mã lặp tới khi ổn định rồi gán (docs/lessons.md). Code syntax: báo Linh. oldLinks: trình Linh danh sách rồi sửa ở một đợt CS.",
}

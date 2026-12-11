// Quét description bị mã hoá lặp (FB-18) trong [HL] Design System (RCHSdihNFoRAU45jXRv6Jd), chỉ đọc. Chạy qua MCP use_figma (scripts/figma/README.md).
// Getter `description` trả chuỗi đã escape MỘT lần (`"` thành `&quot;`): mức đó là bình thường.
// Còn entity sau khi giải mã một lần (`&amp;quot;`, `&amp;lt;`…) nghĩa là chuỗi từng bị ghi lại nguyên dạng escape: lỗi thật.
// Sửa: giải mã hết các lớp rồi gán lại chuỗi thô (AI Guide spec 5 mục 15). Kết quả phải là { count: 0 }.
const decode = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
const ENTITY = /&(lt|gt|quot|#39|amp);/
const multi = (s) => ENTITY.test(decode(s || ""))
const hits = []
for (const page of figma.root.children) {
  await page.loadAsync()
  for (const n of page.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })) {
    const inSet = n.type === "COMPONENT" && n.parent && n.parent.type === "COMPONENT_SET"
    if (multi(n.description)) hits.push({ kind: inSet ? "variant" : "component", id: n.id, name: inSet ? n.parent.name + " / " + n.name : n.name, page: page.name.trim() })
  }
}
const styles = [
  ...(await figma.getLocalPaintStylesAsync()),
  ...(await figma.getLocalEffectStylesAsync()),
  ...(await figma.getLocalTextStylesAsync()),
  ...(await figma.getLocalGridStylesAsync()),
]
for (const s of styles) if (multi(s.description)) hits.push({ kind: "style", id: s.id, name: s.name })
for (const v of await figma.variables.getLocalVariablesAsync()) if (multi(v.description)) hits.push({ kind: "variable", id: v.id, name: v.name })
return { scannedAt: new Date().toISOString(), count: hits.length, hits }

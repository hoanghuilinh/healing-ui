// Quét bóng có spread mà Figma vẽ sai (CS-350): khung mang vòng focus, shadow-md, shadow-lg, shadow-xl nhưng thiếu nền hoặc tắt
// Clip content. Figma chỉ tính spread khi có đủ hai thứ đó: thiếu thì vòng focus mất hẳn, bóng của khung nổi đậm hơn code.
// Chỉ đọc. Dán nguyên vào MCP use_figma (cả file khoảng 12 giây); stop khác null thì chạy tiếp từ trang đó. Đạt khi found rỗng.
const FROM = 16
const TO = 145
// Đã xem và cố ý để lại, ghi theo "tên set | tên lớp":
const KEEP = [
  /logo/i, // logo bên thứ ba
  /^(Folder icon|Illustration) /, // hình vẽ, bóng chỉnh bằng mắt
  /^Light & Deep = \w+ \| Text$/, // chữ trang trí ở trang Tactile button
  /^Event calendar \| Header$/, // các ô con phủ kín khung, không thấy khác
  /^Pricing tier card \| \(gốc\)$/, // thẻ có dải kêu gọi: mọi instance đã đặt bóng riêng
  /^Sign up page \| Card shadow$/, // khung bọc chỉ để đổ bóng cho thẻ kính
]
const start = Date.now()
const groups = {}
let stop = null
let seen = 0
for (let i = FROM; i <= TO && figma.root.children[i]; i++) {
  if (Date.now() - start > 40000) {
    stop = i
    break
  }
  const page = figma.root.children[i]
  await page.loadAsync()
  for (const node of page.findAllWithCriteria({ types: ["COMPONENT", "FRAME"] })) {
    if (node.id.startsWith("I")) continue // lớp trong instance theo component gốc
    seen++
    const shadows = node.effects.filter((e) => e.visible && e.type.endsWith("SHADOW") && e.spread)
    if (!shadows.length) continue
    const filled =
      Array.isArray(node.fills) && node.fills.some((f) => f.visible !== false && f.opacity !== 0)
    // Bóng trong (gờ của nút) không cần nền, nhưng vẫn cần Clip content.
    const lacks = [
      !filled && shadows.some((e) => e.type === "DROP_SHADOW") && "nền",
      !node.clipsContent && "Clip content",
    ].filter(Boolean)
    if (!lacks.length) continue
    let top = node
    while (top.type !== "COMPONENT" && top.parent.type !== "PAGE" && top.parent.type !== "SECTION")
      top = top.parent
    const set = top.parent.type === "COMPONENT_SET" ? top.parent.name : top.name
    const place = `${set} | ${node === top ? "(gốc)" : node.name}`
    if (KEEP.some((rule) => rule.test(place))) continue
    ;(groups[`${i} | ${place} | thiếu ${lacks.join(", ")}`] ??= []).push(node.id)
  }
}
return {
  stop,
  ms: Date.now() - start,
  seen,
  found: Object.entries(groups).map(([key, ids]) => `${key} ×${ids.length} ${ids.slice(0, 5).join(" ")}`),
}

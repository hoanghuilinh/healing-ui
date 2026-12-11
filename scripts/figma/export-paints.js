// Xuất paint style gradient của [HL] Design System (RCHSdihNFoRAU45jXRv6Jd), chỉ đọc. Chạy qua MCP use_figma (scripts/figma/README.md).
// Chỉ style có dòng "Code: --gradient-…" trong description (AI Guide spec 1 mục 8: Gradient/<tên> → --gradient-<tên>).
// Màu gắn biến: ghi đường dẫn biến "{Collection/tên}" để tokens:import đổi sang alias DTCG.
// Góc: đổi gradientTransform của Figma sang góc CSS (0deg hướng lên, 90deg hướng sang phải).
const all = await figma.variables.getLocalVariableCollectionsAsync()
const nameOfCollection = Object.fromEntries(all.map((c) => [c.id, c.name]))
const hex = (c) => {
  const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0")
  return "#" + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 1 ? h(c.a) : "")
}
const ref = async (id) => {
  const v = await figma.variables.getVariableByIdAsync(id)
  return v ? `{${nameOfCollection[v.variableCollectionId]}/${v.name}}` : `{missing:${id}}`
}
// gradientTransform ánh xạ hộp node (0..1) sang không gian gradient; nghịch đảo để lấy điểm đầu, cuối trong hộp node.
const angleOf = ([[a, b, c], [d, e, f]]) => {
  const det = a * e - b * d
  const inv = (x, y) => [(e * (x - c) - b * (y - f)) / det, (-d * (x - c) + a * (y - f)) / det]
  const [x0, y0] = inv(0, 0.5)
  const [x1, y1] = inv(1, 0.5)
  const deg = (Math.atan2(x1 - x0, -(y1 - y0)) * 180) / Math.PI
  return Math.round(((deg % 360) + 360) % 360 * 10) / 10
}
const paints = []
for (const s of await figma.getLocalPaintStylesAsync()) {
  const code = (s.description || "").split("\n").find((l) => l.startsWith("Code:"))
  if (!code) continue
  const layers = []
  for (const p of s.paints) {
    if (p.visible === false) continue
    if (p.type !== "GRADIENT_LINEAR") {
      layers.push({ type: p.type })
      continue
    }
    const stops = []
    for (const g of p.gradientStops) {
      const b = g.boundVariables || {}
      stops.push({ position: g.position, color: b.color ? await ref(b.color.id) : hex(g.color) })
    }
    layers.push({ type: p.type, angle: angleOf(p.gradientTransform), opacity: p.opacity ?? 1, stops })
  }
  paints.push({ name: s.name, code, paints: layers })
}
return { exportedAt: new Date().toISOString(), paints }

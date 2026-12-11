// Xuất effect style của [HL] Design System (RCHSdihNFoRAU45jXRv6Jd), chỉ đọc. Chạy qua MCP use_figma (scripts/figma/README.md).
// Chỉ các nhóm có trong tokens-plan mục 5: Shadows/Base, Focus rings, Backdrop blurs.
// Màu gắn biến: ghi đường dẫn biến "{Collection/tên}" để tokens:import đổi sang alias DTCG.
const GROUPS = ["Shadows/Base/", "Focus rings/", "Backdrop blurs/"]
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
const styles = []
for (const s of await figma.getLocalEffectStylesAsync()) {
  if (!GROUPS.some((g) => s.name.startsWith(g))) continue
  const effects = []
  for (const e of s.effects) {
    if (!e.visible) continue
    const b = e.boundVariables || {}
    const x = { type: e.type }
    if (e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW") {
      x.x = e.offset.x
      x.y = e.offset.y
      x.blur = e.radius
      x.spread = e.spread || 0
      x.color = b.color ? await ref(b.color.id) : hex(e.color)
    } else {
      x.radius = e.radius
    }
    for (const k of ["offsetX", "offsetY", "radius", "spread"])
      if (b[k]) x[k + "Var"] = await ref(b[k].id)
    effects.push(x)
  }
  const code = (s.description || "").split("\n").find((l) => l.startsWith("Code:")) || ""
  styles.push({ name: s.name, code, effects })
}
return { exportedAt: new Date().toISOString(), styles }

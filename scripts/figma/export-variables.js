// Xuất Variables của [HL] Design System (RCHSdihNFoRAU45jXRv6Jd) ra dạng gọn, chỉ đọc.
// Chạy qua MCP use_figma. Thay __COLLECTIONS__, __START__, __END__ trước khi chạy (scripts/figma/README.md).
// Giới hạn của use_figma: kết quả tối đa 64 KB. Claude Code lưu kết quả trên khoảng 50 KB ra file,
// nên kết quả được độn thêm khoảng trắng tới 52 KB để luôn nằm trong file, không tràn vào hội thoại.
// Dòng biến: [name, type, codeSyntaxWeb, scopes, codeLines, valuesByMode]
// Giá trị: "#rrggbb(aa)", số, chuỗi, boolean, alias "{Collection/tên}", alias có opacity {"ref": "{…}", "opacity": 40}.
// codeLines: chỉ các dòng description bắt đầu bằng "Code:".
const COLLECTIONS = ["__COLLECTIONS__"]
const START = __START__
const END = __END__
const PAD_TO = 52000
const hex = (c) => {
  const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0")
  return "#" + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 1 ? h(c.a) : "")
}
const all = await figma.variables.getLocalVariableCollectionsAsync()
const nameOfCollection = Object.fromEntries(all.map((c) => [c.id, c.name]))
const cache = new Map()
const getVar = async (id) => {
  if (!cache.has(id)) cache.set(id, await figma.variables.getVariableByIdAsync(id))
  return cache.get(id)
}
const ref = async (id) => {
  const t = await getVar(id)
  return t ? `{${nameOfCollection[t.variableCollectionId]}/${t.name}}` : `{missing:${id}}`
}
const out = []
for (const col of all.filter((c) => COLLECTIONS.includes(c.name))) {
  const rows = []
  for (const id of col.variableIds.slice(START, END)) {
    const v = await getVar(id)
    if (!v) continue
    const values = {}
    for (const m of col.modes) {
      const raw = v.valuesByMode[m.modeId]
      let val = raw
      if (raw && typeof raw === "object" && raw.type === "VARIABLE_ALIAS") {
        val = await ref(raw.id)
      } else if (raw && typeof raw === "object" && raw.color && raw.color.type === "VARIABLE_ALIAS") {
        val = { ref: await ref(raw.color.id), opacity: Math.round(raw.opacity * 100) / 100 }
      } else if (raw && typeof raw === "object" && "r" in raw) {
        val = hex(raw)
      }
      values[m.name] = val
    }
    const codeLines = (v.description || "").split("\n").filter((l) => l.startsWith("Code:")).join("\n")
    rows.push([v.name, v.resolvedType, v.codeSyntax.WEB || "", v.scopes, codeLines, values])
  }
  out.push({ name: col.name, modes: col.modes.map((m) => m.name), total: col.variableIds.length, start: START, variables: rows })
}
const result = { exportedAt: new Date().toISOString(), collections: out, pad: "" }
const size = JSON.stringify(result).length
result.pad = " ".repeat(Math.max(0, PAD_TO - size))
return result

// Quét màu kẹt (CS-341): lớp đã gắn biến màu nhưng màu lưu kèm khác giá trị của biến, nên Figma vẽ sai (trắng, đen, màu cũ).
// Chỉ đọc. Dán nguyên vào MCP use_figma, đổi FROM, TO (số thứ tự trang). Mỗi lượt khoảng 40 giây: stop khác null thì chạy
// tiếp từ trang đó. Đạt khi pages rỗng. Sửa: gắn lại bằng setBoundVariableForPaint với color là giá trị của biến.
const FROM = 9
const TO = 26
const start = Date.now()
figma.skipInvisibleInstanceChildren = true
const variables = new Map()
const variable = async (id) => {
  if (!variables.has(id))
    variables.set(id, await figma.variables.getVariableByIdAsync(id))
  return variables.get(id)
}
const near = (a, b) => Math.abs(a - b) < 0.006
const rgb = (c) => [c.r, c.g, c.b].map((x) => +x.toFixed(2)).join("/")
const pages = []
let stop = null
for (let i = FROM; i <= TO && figma.root.children[i]; i++) {
  if (Date.now() - start > 32000) {
    stop = i
    break
  }
  const page = figma.root.children[i]
  await page.loadAsync()
  const wrong = {}
  let count = 0
  let cut = false
  const visit = async (node) => {
    if (Date.now() - start > 42000) {
      cut = true
      return
    }
    for (const key of ["fills", "strokes"]) {
      const paints = node[key]
      if (!Array.isArray(paints)) continue // chữ nhiều màu là figma.mixed
      for (const paint of paints) {
        const id =
          paint.type === "SOLID" &&
          paint.visible !== false &&
          paint.boundVariables?.color?.id
        const bound = id && (await variable(id))
        const value = bound && bound.resolveForConsumer(node).value
        if (!value || value.r === undefined) continue
        const alpha = value.a === undefined ? 1 : value.a
        const opacity = paint.opacity === undefined ? 1 : paint.opacity
        const same =
          near(value.r, paint.color.r) &&
          near(value.g, paint.color.g) &&
          near(value.b, paint.color.b)
        // Biến đặc màu thì lớp được phép tự mờ; biến có sẵn độ mờ thì opacity của lớp phải bằng độ mờ đó.
        if (same && (alpha === 1 || near(alpha, opacity))) continue
        count++
        const label = `${key} ${bound.name.split("/").pop()}: đang ${rgb(paint.color)}, đúng ${rgb(value)}`
        ;(wrong[label] ??= []).push(`${node.id} ${node.name.slice(0, 40)}`)
      }
    }
    if ("children" in node)
      for (const child of node.children) await visit(child)
  }
  for (const child of page.children) await visit(child)
  if (count || cut)
    pages.push({
      index: i,
      page: page.name.trim(),
      count,
      cut,
      wrong: Object.fromEntries(
        Object.entries(wrong).map(([k, v]) => [k, v.slice(0, 5)])
      ),
    })
}
return { stop, ms: Date.now() - start, pages }

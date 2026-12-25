// Quét biến thể (CS-347): property có trong bảng điều khiển mà đổi không ăn, và nội dung tràn khỏi khung cố định.
// Chỉ đọc. Dán nguyên vào MCP use_figma, đổi FROM, TO (số thứ tự trang). Mỗi lượt khoảng 40 giây: stop khác null thì chạy
// tiếp từ trang đó (trang Badge rất nặng: chạy riêng). Kết quả là danh sách để xem lại, không phải lỗi chắc chắn: có biến
// thể cố ý không dùng một property.
const FROM = 9
const TO = 26
const start = Date.now()
const late = () => Date.now() - start > 40000
figma.skipInvisibleInstanceChildren = true

/** Lớp của chính biến thể (không vào trong instance); flow là lớp nằm trong dòng, không bị khung cha cắt. */
const own = (variant) => {
  const out = []
  const visit = (parent, flow) => {
    for (const node of parent.children || []) {
      const here = flow && node.visible && node.layoutPositioning !== "ABSOLUTE"
      out.push({ node, flow: here })
      if (node.type !== "INSTANCE") visit(node, here && !node.clipsContent)
    }
  }
  visit(variant, !variant.clipsContent)
  return out
}

const unused = [] // property không nối với lớp nào ở mọi biến thể
const partial = [] // nối ở biến thể này, nhưng lớp cùng loại, cùng tên ở biến thể khác thì không
const overflow = [] // chữ hoặc instance tràn khỏi khung của biến thể
let stop = null

for (let i = FROM; i <= TO && figma.root.children[i] && stop === null; i++) {
  const page = figma.root.children[i]
  await page.loadAsync()
  for (const set of page.findAllWithCriteria({ types: ["COMPONENT_SET"] })) {
    if (late()) {
      stop = `${i} ${set.name}`
      break
    }
    const variants = set.children.map((variant) => ({ variant, layers: own(variant) }))
    const keys = Object.entries(set.componentPropertyDefinitions)
      .filter(([, def]) => def.type !== "VARIANT")
      .map(([key]) => key)
    for (const key of keys) {
      const places = new Map() // lớp mang property này, theo loại và tên, kèm trường được nối (visible, characters…)
      const linked = new Set()
      for (const { variant, layers } of variants)
        for (const { node } of layers)
          for (const [field, ref] of Object.entries(node.componentPropertyReferences || {}))
            if (ref === key) {
              places.set(`${node.type}|${node.name}`, field)
              linked.add(variant.id)
            }
      if (!linked.size) {
        unused.push([i, set.name, set.id, key].join(" | "))
        continue
      }
      const lost = variants.filter(
        ({ variant, layers }) =>
          !linked.has(variant.id) &&
          layers.some(({ node }) => {
            const field = places.get(`${node.type}|${node.name}`)
            return field && !(node.componentPropertyReferences || {})[field]
          })
      )
      if (lost.length)
        partial.push([i, set.name, set.id, key, `${lost.length}/${variants.length}`, lost[0].variant.name].join(" | "))
    }
    for (const { variant, layers } of variants) {
      const box = variant.absoluteBoundingBox
      if (!box) continue
      let worst = 0
      let which = ""
      for (const { node, flow } of layers) {
        const at = flow && (node.type === "TEXT" || node.type === "INSTANCE") && node.absoluteBoundingBox
        if (!at) continue
        const past = Math.max(at.y + at.height - box.y - box.height, at.x + at.width - box.x - box.width)
        if (past > worst) {
          worst = past
          which = node.name
        }
      }
      if (worst > 1)
        overflow.push([i, set.name, variant.id, variant.name, `${Math.round(worst)} px`, which.slice(0, 40)].join(" | "))
    }
  }
}
return { stop, ms: Date.now() - start, unused, partial, overflow }

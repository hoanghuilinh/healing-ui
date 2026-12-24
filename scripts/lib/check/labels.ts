// Chữ có sẵn trong component (registry/healing/lib/labels.tsx): mặc định tiếng Anh, khai báo trong LABELS ở đầu file, đọc bằng useLabels
// hoặc LabelText với tên nhóm trùng tên file. Module này chặn ba lỗi: viết thẳng tiếng Việt trong component; gọi sai tên nhóm;
// bộ chữ labels-vi.ts, labels-ja.ts thiếu, thừa hoặc sai kiểu (chữ hay hàm) so với LABELS.
import ts from "typescript"
import { each, PACKS, parse, readDefaults, readPack, sources } from "../labels.ts"
import type { Check, Report } from "./common.ts"

/** Tên riêng giữ tiếng Việt ở mọi ngôn ngữ. */
const PROPER_NAMES = /Quần đảo (Hoàng|Trường) Sa/
/** Tệp dữ liệu chỉ có tên riêng (tên tỉnh, thành). */
const NAME_FILES = new Set(["registry/healing/ui/vietnam-province-data.ts"])
const VIETNAMESE = /[ăâđêôơưĂÂĐÊÔƠƯ\u0300\u0301\u0303\u0309\u0323]/

function checkVietnamese(source: ts.SourceFile, file: string, report: Report) {
  each(source, (n) => {
    if (!ts.isStringLiteralLike(n) && !ts.isTemplateHead(n) && !ts.isTemplateMiddleOrTemplateTail(n) && !ts.isJsxText(n)) return
    if (!VIETNAMESE.test(n.text.normalize("NFD") + n.text) || PROPER_NAMES.test(n.text)) return
    const line = source.getLineAndCharacterOfPosition(n.getStart()).line + 1
    report(`${file}:${line}  [labels]  chữ tiếng Việt trong component: "${n.text.trim()}" (viết tiếng Anh trong LABELS, bản dịch ở labels-vi.ts)`)
  })
}

export const check: Check = {
  name: "labels",
  run(root, report) {
    for (const file of sources(root)) if (!NAME_FILES.has(file)) checkVietnamese(parse(root, file), file, report)
    const defaults = readDefaults(root, report)
    for (const file of Object.values(PACKS)) {
      const pack = readPack(root, file)
      for (const [key, { kind }] of defaults) {
        const own = pack.get(key)
        if (!own) report(`${file}  [labels]  thiếu ${key}`)
        else if (own.kind !== kind) report(`${file}  [labels]  ${key} phải là ${kind}, đang là ${own.kind}`)
      }
      for (const key of pack.keys()) if (!defaults.has(key)) report(`${file}  [labels]  thừa ${key}`)
    }
  },
}

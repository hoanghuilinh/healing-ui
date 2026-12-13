// File mô tả trang duyệt (scripts/review/*.json) đúng định dạng: sai chỉ lộ ra khi dựng trang
// (câu hỏi thiếu label từng hiện "undefined"). Khoá lạ cũng báo, để bắt gõ nhầm tên.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import type { Check } from "./common.ts"

export const check: Check = {
  name: "review-specs",
  run(root, report) {
    const REVIEW_TOP = ["component", "figmaSet", "hoverSelector", "hoverChild", "swap", "rows", "questions", "effects"]
    const REVIEW_ROW = ["id", "label", "note", "variants", "hover", "focus", "props"]
    const reviewDir = join(root, "scripts/review")
    for (const f of readdirSync(reviewDir).filter((f) => f.endsWith(".json"))) {
      const bad = (msg: string) => report(`scripts/review/${f}  [trang duyệt]  ${msg}`)
      let spec: Record<string, unknown>
      try {
        spec = JSON.parse(readFileSync(join(reviewDir, f), "utf8"))
      } catch (e) {
        bad(`JSON lỗi: ${(e as Error).message}`)
        continue
      }
      const isStr = (v: unknown) => typeof v === "string" && v.trim() !== ""
      for (const k of Object.keys(spec)) if (!REVIEW_TOP.includes(k)) bad(`khoá lạ "${k}"`)
      if (!isStr(spec.component)) bad(`thiếu "component"`)
      if (typeof spec.figmaSet !== "string" || !/^\d+:\d+$/.test(spec.figmaSet)) bad(`"figmaSet" phải là node id dạng 123:456`)
      const ids = new Set<string>()
      const addId = (id: unknown, where: string) => {
        if (!isStr(id)) return bad(`${where}: thiếu "id"`)
        if (ids.has(id as string)) bad(`${where}: trùng id "${id}"`)
        ids.add(id as string)
      }
      const rows = spec.rows
      if (!Array.isArray(rows) || !rows.length) bad(`"rows" phải là mảng có ít nhất một hàng`)
      else
        rows.forEach((r: Record<string, unknown>, i: number) => {
          const w = `rows[${i}]`
          for (const k of Object.keys(r)) if (!REVIEW_ROW.includes(k)) bad(`${w}: khoá lạ "${k}"`)
          addId(r.id, w)
          if (!isStr(r.label)) bad(`${w}: thiếu "label"`)
          if (!Array.isArray(r.variants) || !r.variants.length) bad(`${w}: "variants" phải là mảng có phần tử`)
          for (const b of ["hover", "focus"] as const)
            if (b in r && typeof r[b] !== "boolean") bad(`${w}: "${b}" phải là true/false`)
        })
      const qs = spec.questions ?? []
      if (!Array.isArray(qs)) bad(`"questions" phải là mảng`)
      else
        qs.forEach((q: unknown, i: number) => {
          if (typeof q === "string") return isStr(q) || bad(`questions[${i}]: chuỗi rỗng`)
          const o = (q ?? {}) as Record<string, unknown>
          addId(o.id, `questions[${i}]`)
          if (!isStr(o.label)) bad(`questions[${i}]: thiếu "label" (hoặc ghi cả câu hỏi thành chuỗi)`)
        })
      const effects = spec.effects ?? []
      if (!Array.isArray(effects)) bad(`"effects" phải là mảng`)
      else
        effects.forEach((e: Record<string, unknown>, i: number) => {
          addId(e?.id, `effects[${i}]`)
          if (!isStr(e?.label) || !isStr(e?.note)) bad(`effects[${i}]: cần "label" và "note"`)
        })
    }
  },
}

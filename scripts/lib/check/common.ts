// Phần dùng chung của các module kiểm tra (scripts/check-rules.ts gọi lần lượt).
import { readdirSync, statSync } from "node:fs"
import { join } from "node:path"

/** Ghi một lỗi: in ra stderr, check-rules cộng vào tổng. */
export type Report = (line: string) => void

export type Check = {
  /** Tên module, trùng tên file trong scripts/lib/check (không có .ts). */
  name: string
  run: (root: string, report: Report) => void | Promise<void>
}

/** "group-hover/row:opacity-100" thành [["group-hover/row"], "opacity-100"]; dấu hai chấm trong ngoặc không tách. */
export function splitVariants(name: string): [string[], string] {
  const parts: string[] = []
  let depth = 0
  let from = 0
  for (let i = 0; i < name.length; i++) {
    if ("[(".includes(name[i])) depth++
    else if ("])".includes(name[i])) depth--
    else if (name[i] === ":" && depth === 0) {
      parts.push(name.slice(from, i))
      from = i + 1
    }
  }
  return [parts, name.slice(from)]
}

const SKIP = new Set(["node_modules", ".next", ".git", "archive"])

export function walk(path: string, out: string[]) {
  let st
  try {
    st = statSync(path)
  } catch {
    return
  }
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP.has(name)) walk(join(path, name), out)
    }
  } else {
    out.push(path)
  }
}

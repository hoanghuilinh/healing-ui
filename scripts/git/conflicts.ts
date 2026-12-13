// Đọc các khối xung đột git (<<<<<<< ======= >>>>>>>) của một file. Dùng chung cho hai lệnh gộp.
export type Block = { ours: string[]; theirs: string[] }
export type Part = string | Block

export function parse(text: string): Part[] {
  const lines = text.split("\n")
  const parts: Part[] = []
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("<<<<<<<")) {
      parts.push(lines[i])
      continue
    }
    const mid = lines.indexOf("=======", i)
    const end = lines.findIndex((l, k) => k > mid && l.startsWith(">>>>>>>"))
    if (mid < 0 || end < 0) throw new Error(`khối xung đột ở dòng ${i + 1} không đóng`)
    parts.push({ ours: lines.slice(i + 1, mid), theirs: lines.slice(mid + 1, end) })
    i = end
  }
  return parts
}

/** Số dòng đầu mục đánh số in đậm ("5. **...") trong một danh sách dòng. */
export const countItems = (lines: string[]) => lines.filter((l) => /^[0-9]+\. \*\*/.test(l)).length

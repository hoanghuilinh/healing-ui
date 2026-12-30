// Skill cho trợ lý AI (skills/<tên>/SKILL.md) là lời hứa với người ngoài: tên component, block nào nêu trong đó phải cài được thật và có trang
// docs, không thì trợ lý chạy lệnh hỏng rồi tự bịa. Phần đầu tệp theo chuẩn Agent Skills: name trùng thư mục, description tối đa 1.024 chữ cái.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import type { Check } from "./common.ts"

/** Dòng của bảng "Cần gì, dùng gì" mà cột đầu bắt đầu như vầy: mẫu ghép chép ở trang docs, không có trong registry. */
const SAMPLES = "Mẫu ghép"

export const check: Check = {
  name: "skill",
  run(root, report) {
    const items = new Set((JSON.parse(readFileSync(join(root, "registry.json"), "utf8")) as { items: { name: string }[] }).items.map((item) => item.name))
    const hasPage = (name: string) => existsSync(join(root, `src/app/(site)/docs/components/${name}/page.tsx`))
    for (const folder of readdirSync(join(root, "skills"))) {
      const file = `skills/${folder}/SKILL.md`
      const text = readFileSync(join(root, file), "utf8")
      const tell = (line: number, what: string) => report(`${file}:${line}  [skill]  ${what}`)
      const [, name, quoted] = /^---\nname: (\S+)\ndescription: (".+")\n---\n/.exec(text) ?? []
      if (name !== folder) tell(2, `name phải là "${folder}" như tên thư mục, và phần đầu tệp chỉ có name rồi tới description trong ngoặc kép`)
      const description = quoted ? (JSON.parse(quoted) as string) : ""
      if (description.length > 1024) tell(3, `description dài ${description.length} chữ cái, chuẩn cho tối đa 1.024`)
      for (const [at, line] of text.split("\n").entries()) {
        for (const [, used] of line.matchAll(/@healing\/([a-z0-9-]+)/g)) if (!items.has(used)) tell(at + 1, `không có @healing/${used} trong registry.json`)
        const [need, use, more] = line.startsWith("| ") ? line.split(" | ") : []
        // Bảng hai cột là bảng chọn component; bảng quy ước có ba cột và chứa mã, không phải tên.
        if (!use || more !== undefined || !use.startsWith("`")) continue
        const sample = need.startsWith(`| ${SAMPLES}`)
        for (const [, used] of use.matchAll(/`([^`]+)`/g)) {
          if (!hasPage(used)) tell(at + 1, `"${used}" không có trang docs /docs/components/${used}`)
          if (!sample && !items.has(used)) tell(at + 1, `"${used}" không có trong registry.json nên không cài được bằng tên này`)
          if (sample && items.has(used)) tell(at + 1, `"${used}" cài được, đừng để ở dòng "${SAMPLES}"`)
        }
      }
    }
  },
}

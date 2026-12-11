// Kiểm cn hiểu nhóm class token Healing (chạy sau tokens:build).
import { cn } from "../registry/healing/lib/cn-config.ts"
const cases: [string[], string][] = [
  [["p-xs", "p-md"], "p-md"],
  [["px-2xl", "px-sm"], "px-sm"],
  [["text-sm", "text-display-xs"], "text-display-xs"],
  [["rounded-sm", "rounded-lg"], "rounded-lg"],
  [["text-text-primary", "text-sm"], "text-text-primary text-sm"],
  [["bg-bg-primary", "bg-utility-red-100"], "bg-utility-red-100"],
  [["gap-4", "gap-xl"], "gap-xl"],
]
let bad = 0
for (const [i, e] of cases) {
  const o = cn(...i)
  if (o !== e) {
    bad++
    console.log("FAIL", i, "=>", o, "expected", e)
  }
}
if (bad) process.exit(1)
console.log(`cn-check: ${cases.length} trường hợp đạt`)

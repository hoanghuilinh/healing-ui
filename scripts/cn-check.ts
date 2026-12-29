// Kiểm cn hiểu nhóm class token Healing (chạy sau tokens:build).
import { cn } from "../registry/healing/lib/cn-config.ts"
const cases: [string[], string][] = [
  [["p-xs", "p-md"], "p-md"],
  [["px-2xl", "px-sm"], "px-sm"],
  [["text-sm", "text-display-xs"], "text-display-xs"],
  [["rounded-sm", "rounded-lg"], "rounded-lg"],
  [["text-primary", "text-sm"], "text-primary text-sm"],
  [["text-primary", "text-brand-secondary"], "text-brand-secondary"],
  [["text-md", "text-xxs"], "text-xxs"],
  [["bg-primary", "bg-utility-red-100"], "bg-utility-red-100"],
  [["border-primary", "border-2"], "border-primary border-2"],
  [["border-primary", "border-error"], "border-error"],
  [["text-fg-primary", "text-tertiary"], "text-tertiary"],
  [["gap-4", "gap-xl"], "gap-xl"],
  [["max-w-md", "max-w-4xs"], "max-w-4xs"],
  [["max-w-(--width-md)", "max-w-none"], "max-w-none"],
  [["w-full", "w-10xl"], "w-10xl"],
  [["leading-none", "leading-tight"], "leading-tight"],
  [["shadow-xs-skeuomorphic", "shadow-none"], "shadow-none"],
  [["shadow-md", "shadow-lg"], "shadow-lg"],
  [["focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic", "focus-visible:shadow-focus-ring"], "focus-visible:shadow-focus-ring"],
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

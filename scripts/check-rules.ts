// Kiểm tra quy tắc CLAUDE.md A7. Mọi mục phải không có kết quả.
// Mỗi loại kiểm tra là một module trong scripts/lib/check/ (trừ common.ts); file này chỉ gọi lần lượt và cộng số lỗi.
import { readdirSync } from "node:fs"
import { join } from "node:path"
import { check as classes } from "./lib/check/classes.ts"
import type { Check } from "./lib/check/common.ts"
import { check as direction } from "./lib/check/direction.ts"
import { check as docsProps } from "./lib/check/docs-props.ts"
import { check as generated } from "./lib/check/generated.ts"
import { check as grepRules } from "./lib/check/grep-rules.ts"
import { check as hoverOnly } from "./lib/check/hover-only.ts"
import { check as iconImports } from "./lib/check/icon-imports.ts"
import { check as iconScope } from "./lib/check/icon-scope.ts"
import { check as labels } from "./lib/check/labels.ts"
import { check as oneLine } from "./lib/check/one-line.ts"
import { check as ownProps } from "./lib/check/own-props.ts"
import { check as registryDeps } from "./lib/check/registry-deps.ts"
import { check as registryFiles } from "./lib/check/registry-files.ts"
import { check as registryNames } from "./lib/check/registry-names.ts"
import { check as reviewSpecs } from "./lib/check/review-specs.ts"
import { check as skill } from "./lib/check/skill.ts"
import { check as sourceImports } from "./lib/check/source-imports.ts"
import { check as tailwindNames } from "./lib/check/tailwind-names.ts"
import { check as testReady } from "./lib/check/test-ready.ts"
import { check as testSettled } from "./lib/check/test-settled.ts"

const ROOT = process.cwd()
const CHECKS: Check[] = [classes, direction, docsProps, generated, grepRules, hoverOnly, iconImports, iconScope, labels, oneLine, ownProps, registryDeps, registryFiles, registryNames, reviewSpecs, skill, sourceImports, tailwindNames, testReady, testSettled]

let failures = 0
const report = (line: string) => {
  failures++
  console.error(line)
}

// Chặn quên gọi: module nào có trong thư mục mà không nằm trong CHECKS thì báo lỗi.
const onDisk = readdirSync(join(ROOT, "scripts/lib/check"))
  .filter((f) => f.endsWith(".ts") && f !== "common.ts")
  .map((f) => f.replace(/\.ts$/, ""))
const called = new Set(CHECKS.map((c) => c.name))
for (const name of onDisk) {
  if (!called.has(name)) report(`scripts/lib/check/${name}.ts  [check-rules]  module chưa được gọi trong CHECKS`)
}

for (const c of CHECKS) await c.run(ROOT, report)

if (failures > 0) {
  console.error(`\ncheck-rules: ${failures} lỗi`)
  process.exit(1)
}
console.log(`check-rules: đạt (${CHECKS.length} module)`)

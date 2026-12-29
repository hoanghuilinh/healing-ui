// File sinh ra từ bảng mapping, từ các trang docs và từ LABELS phải khớp nguồn. Thêm một mục vào trang docs mà quên chạy mapping:build thì tìm
// kiếm không ra mục đó, và CI đỏ sau nhiều phút (16/12/2026, 28/12/2026).
import { spawnSync } from "node:child_process"
import type { Check } from "./common.ts"

export const check: Check = {
  name: "generated",
  run(root, report) {
    const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", "scripts/mapping-build.ts", "--check"], {
      cwd: root,
      encoding: "utf8",
    })
    if (r.status !== 0) return report(`docs/mapping/component-mapping.md  [generated]  mapping:build không chạy được: ${r.stderr.trim()}`)
    for (const file of r.stdout.split("\n").filter(Boolean)) report(`${file}  [generated]  đã cũ, chạy pnpm mapping:build rồi ghi commit`)
  },
}

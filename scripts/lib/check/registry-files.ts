// registry.json phải liệt kê đủ file trong registry/healing (tokens, lib, ui), để dev cài không thiếu file.
// Lệnh cài của shadcn chỉ chép từ câu lệnh đầu tiên: chú thích đứng trước nó mất ở máy người dùng, kể cả phần ghi nguồn mà giấy
// phép buộc giữ (27/12/2026: bản đồ Việt Nam, CC BY 3.0 IGO). JSDoc của chính câu lệnh đầu thì được, trừ khi nó ghi nguồn.
// Đuôi tệp: khuôn monorepo và trang Package imports của shadcn chỉ mở "./lib/*" tới .ts, "./components/*" tới .tsx. Tệp ngược đuôi thì
// dự án như vậy báo không tìm thấy module (29/12/2026: 58 tệp, 605 lỗi biên dịch).
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { isDeepStrictEqual } from "node:util"
import { type Check, walk } from "./common.ts"

const WRONG_EXT = /^registry\/healing\/(lib\/.*\.tsx|(ui|blocks)\/.*\.ts)$/
const LOST = /^\s*(\/\/|\/\*(?!\*)|\/\*\*(?:(?!\*\/)[^])*?(nguồn:|giấy phép|licen[cs]e|copyright|©))/i

export const check: Check = {
  name: "registry-files",
  run(root, report) {
    const registry = readFileSync(join(root, "registry.json"), "utf8")
    const shipped: string[] = []
    walk(join(root, "registry/healing"), shipped)
    for (const file of shipped) {
      const rel = relative(root, file)
      if (!registry.includes(`"${rel}"`)) {
        report(`${rel}  [registry.json]  chưa có trong registry.json`)
      }
      if (WRONG_EXT.test(rel)) {
        report(`${rel}  [đuôi tệp]  trong lib là .ts (viết bằng React.createElement), trong ui và blocks là .tsx`)
      }
      if (/\.tsx?$/.test(file) && LOST.test(readFileSync(file, "utf8"))) {
        report(`${rel}:1  [ghi chú đầu tệp]  mất khi cài bằng shadcn: đặt sau nhóm import hay sau câu lệnh đầu tiên`)
      }
    }
    // Lệnh init chỉ đọc config của mục được gọi thẳng, không gộp config của mục phụ thuộc: base-monorepo phải chép đủ config của base.
    const { items } = JSON.parse(registry) as { items: { name: string; config?: Record<string, unknown> }[] }
    const [base, monorepo] = ["base", "base-monorepo"].map((name) => items.find((item) => item.name === name)?.config)
    if (!isDeepStrictEqual({ ...monorepo, aliases: base?.aliases }, { ...base, aliases: base?.aliases }))
      report("registry.json base-monorepo  [registry.json]  config phải giống base, chỉ thêm aliases")
  },
}

// Đo chiều cao từng block ở bề ngang khung xem desktop, ghi block thấp hơn 900 vào src/lib/generated/block-heights.json.
// Trang /blocks/<nhóm> đặt sẵn chiều cao này nên khung không co lại trước mắt người xem; số đo cũ vài px không sao,
// BlockViewer tự chỉnh theo nội dung sau khi tải. Thêm block hoặc đổi bố cục thì chạy lại.
// Dùng khi site đang chạy: pnpm blocks:heights [cổng, mặc định 3000] [tên block hoặc tên nhóm…]
// Có tên thì chỉ đo các block đó, số của block khác giữ nguyên.
import { readFileSync, writeFileSync } from "node:fs"
import { chromium } from "@playwright/test"

import { BLOCKS } from "../src/lib/blocks.ts"

const OUT = "src/lib/generated/block-heights.json"
const [port = "3000", ...only] = process.argv.slice(2)
const queue = BLOCKS.map((block) => block.name).filter(
  (name) =>
    only.length === 0 ||
    only.includes(name) ||
    only.includes(name.replace(/-\d+$/, ""))
)
const heights = new Map<string, number>(
  only.length > 0
    ? Object.entries(JSON.parse(readFileSync(OUT, "utf8")))
    : undefined
)

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM_PATH || undefined,
})
await Promise.all(
  Array.from({ length: 4 }, async () => {
    // 1238: cột nội dung 1280 trừ lề và viền khung; 900: chiều cao lớn nhất của khung.
    const page = await browser.newPage({
      viewport: { width: 1238, height: 900 },
    })
    for (let name = queue.shift(); name; name = queue.shift()) {
      await page.goto(`http://localhost:${port}/view/${name}`)
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      const height = await page
        .locator("#block")
        .evaluate((block) => Math.ceil(block.getBoundingClientRect().height))
      if (height < 900) heights.set(name, height)
      else heights.delete(name)
    }
  })
)
await browser.close()

const sorted = BLOCKS.flatMap(({ name }) =>
  heights.has(name) ? [[name, heights.get(name)] as const] : []
)
writeFileSync(OUT, `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`)
console.log(`${sorted.length}/${BLOCKS.length} block thấp hơn 900 → ${OUT}`)

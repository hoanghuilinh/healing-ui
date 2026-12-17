// Chụp từng hàng của trang /review/<tên> (cần pnpm build trước) vào review-out/<tên>/c/<id>.png, tỉ lệ 1:1, nền sáng.
// Hàng có "hover": true thì ép :hover cho phần tử khớp hoverSelector. Dùng: node --experimental-strip-types scripts/review-shots.ts badge
import { spawn } from "node:child_process"
import { mkdirSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { chromium } from "@playwright/test"

const name = process.argv[2]
if (!name) {
  console.error("Dùng: review-shots.ts <tên spec, ví dụ badge>")
  process.exit(1)
}
const ROOT = resolve(import.meta.dirname, "..")
const spec = JSON.parse(
  readFileSync(join(ROOT, "scripts", "review", `${name}.json`), "utf8")
)
const out = join(ROOT, "review-out", name, "c")
mkdirSync(out, { recursive: true })

const PORT = 3301
// Cổng đã có server (lần chạy trước bị ngắt) thì dừng: chụp nhầm bản build cũ.
try {
  await fetch(`http://localhost:${PORT}/`)
  console.error(
    `review-shots: cổng ${PORT} đang có server khác, tắt nó trước (lsof -ti:${PORT} | xargs kill)`
  )
  process.exit(1)
} catch {}
// detached: server chạy trong nhóm tiến trình riêng, để tắt cả pnpm lẫn next-server con.
const server = spawn("pnpm", ["start", "--port", String(PORT)], {
  cwd: ROOT,
  stdio: "ignore",
  detached: true,
})
const stop = () => {
  try {
    if (server.pid) process.kill(-server.pid, "SIGTERM")
  } catch {}
}
process.on("SIGINT", () => {
  stop()
  process.exit(130)
})
try {
  const url = `http://localhost:${PORT}/review/${name}`
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(url)).ok) break
    } catch {}
    await new Promise((r) => setTimeout(r, 500))
  }
  const browser = await chromium.launch(
    process.env.PW_CHROMIUM_PATH
      ? { executablePath: process.env.PW_CHROMIUM_PATH }
      : {}
  )
  const page = await browser.newPage({
    viewport: { width: 1600, height: 900 },
    colorScheme: "light",
    // Tắt chuyển động (nháy, quay) để ảnh chụp đứng yên như khung Figma.
    reducedMotion: "reduce",
  })
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  const cdp = await page.context().newCDPSession(page)
  await cdp.send("DOM.enable")
  await cdp.send("CSS.enable")
  const { root } = await cdp.send("DOM.getDocument", { depth: -1 })
  for (const r of spec.rows) {
    // "focus": true ép :focus-visible (biến thể state=focused trong Figma), "hover": true ép :hover.
    const pseudo = [
      ...(r.hover ? ["hover"] : []),
      ...(r.focus ? ["focus", "focus-visible"] : []),
    ]
    if (!pseudo.length || !spec.hoverSelector) continue
    const { nodeIds } = await cdp.send("DOM.querySelectorAll", {
      nodeId: root.nodeId,
      selector: `#${r.id} ${spec.hoverSelector}`,
    })
    for (const nodeId of nodeIds)
      await cdp.send("CSS.forcePseudoState", {
        nodeId,
        forcedPseudoClasses: pseudo,
      })
  }
  for (const r of spec.rows) {
    await page
      .locator(`#${r.id}`)
      .screenshot({ path: join(out, `${r.id}.png`) })
    console.log(`chụp ${r.id}`)
  }
  await browser.close()
} finally {
  stop()
}

// node thu-iphone.mjs <gốc trang> <udid> <thư mục ảnh>: lái Safari thật trong iPhone giả lập qua safaridriver (WebDriver)
import { execFileSync } from "node:child_process"
import { mkdirSync, writeFileSync } from "node:fs"

const [base, udid, out] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const driver = "http://localhost:4444"
const log = (...args) => console.log(...args)

async function call(method, path, body) {
  const res = await fetch(driver + path, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const text = await res.text()
  let data
  try { data = JSON.parse(text) } catch { data = { value: text } }
  if (!res.ok) throw new Error(`${method} ${path} ${res.status}: ${JSON.stringify(data).slice(0, 400)}`)
  return data.value
}

const created = await call("POST", "/session", {
  capabilities: {
    alwaysMatch: {
      browserName: "Safari",
      platformName: "iOS",
      "safari:useSimulator": true,
      "safari:deviceUDID": udid,
    },
  },
})
const session = `/session/${created.sessionId}`
log("phiên", JSON.stringify(created.capabilities))

const go = (path) => call("POST", `${session}/url`, { url: base + path })
const js = (fn, ...args) =>
  call("POST", `${session}/execute/sync`, { script: `return (${fn}).apply(null, arguments)`, args })
const find = async (selector) => {
  const el = await call("POST", `${session}/element`, { using: "css selector", value: selector })
  return Object.values(el)[0]
}
const click = async (selector) => call("POST", `${session}/element/${await find(selector)}/click`, {})
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const phone = (name) => {
  execFileSync("xcrun", ["simctl", "io", udid, "screenshot", `${out}/${name}.png`], { stdio: "ignore" })
}
const page = async (name) => writeFileSync(`${out}/${name}-trang.png`, Buffer.from(await call("GET", `${session}/screenshot`), "base64"))
const viewport = () =>
  js(() => ({
    inner: [innerWidth, innerHeight],
    visual: [visualViewport.width, visualViewport.height, visualViewport.offsetTop, visualViewport.scale],
    scroll: scrollY,
    active: document.activeElement && document.activeElement.tagName,
    ua: navigator.userAgent,
  }))

const step = async (name, run) => {
  try { await run(); log("xong", name) } catch (error) { log("HỎNG", name, String(error).slice(0, 500)); try { phone(`hong-${name}`) } catch {} }
}

await step("mở trang chủ", async () => { await go("/"); await wait(3000); log(JSON.stringify(await viewport())); phone("trang-chu"); await page("trang-chu") })
await step("mở Input", async () => {
  await go("/docs/components/input"); await wait(3000)
  const id = await js(() => { const i = [...document.querySelectorAll("main input:not([disabled]):not([type=hidden])")].find((x) => x.offsetParent); i.scrollIntoView({ block: "center" }); i.id ||= "thu-o"; return i.id })
  await click(`[id="${id}"]`); await wait(2000)
  log("sau khi chạm vào ô", JSON.stringify(await viewport())); phone("o-nhap")
})
await step("mở ngăn kéo", async () => {
  await go("/docs/components/drawer"); await wait(3000); phone("drawer-1")
  log(JSON.stringify(await viewport()))
})
await call("DELETE", session)

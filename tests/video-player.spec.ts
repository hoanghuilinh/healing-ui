import { expect, test, type Locator, type Page } from "@playwright/test"

import { firefoxMouse } from "./firefox-mouse"
import { ready } from "./hydrated"

// Video player (docs/mapping/video-player.md): số đo theo Figma; phát, dừng, phím tắt; ảnh và giờ khi trỏ, kéo trên thanh
// tiến độ; đoạn đã tải; thanh điều khiển tự ẩn; toàn màn hình; phụ đề không bị thanh điều khiển che.

const DOCS = "/docs/components/video-player"
const CASES = "/review/video-player"
const SAMPLE = "Một ngày trên đồi"

const section = (page: Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)
const part = (own: Locator, slot: string) =>
  own.locator(`[data-slot=video-${slot}]`)
const button = (own: Locator, name: string) =>
  own.getByRole("button", { name, exact: true })
/** Nút phát giữa khung. */
const bigPlay = (own: Locator) => part(own, "overlay").getByRole("button")

/** Mở trang, đưa trình phát mang tên đó vào giữa màn hình và chờ đọc xong độ dài. */
async function open(page: Page, path: string, name: string) {
  await page.goto(path)
  await ready(page)
  const own = page.getByRole("group", { name, exact: true })
  await own.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  await loaded(own)
  return own
}

/**
 * Trình phát đã đọc xong video: biết dài bao nhiêu, có phụ đề hay không. Nút phụ đề hiện ra thì thanh tiến độ ngắn lại, nên đo trước
 * lúc đó là đo nhầm.
 */
const loaded = (own: Locator) =>
  expect
    .poll(() =>
      own.evaluate((frame) => {
        const video = frame.querySelector("video")!
        const seek = frame.querySelector<HTMLInputElement>(
          "[data-slot=video-seek] input"
        )
        return (
          video.readyState > 0 &&
          (!seek ||
            (!seek.disabled &&
              Boolean(video.querySelector("track[kind=captions]")) ===
                Boolean(frame.querySelector("[aria-keyshortcuts=c]"))))
        )
      })
    )
    .toBe(true)

const now = (own: Locator) =>
  own.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime)

/** Video đã tới giây đó và hết tua. WebKit: lần tua trước vừa xong thì currentTime lùi về chỗ ấy một nhịp rồi mới tới chỗ mới, nên hỏi lại. */
const arrived = (own: Locator, seconds: number) =>
  expect
    .poll(() =>
      own
        .locator("video")
        .evaluate((video: HTMLVideoElement) =>
          video.seeking ? -1 : video.currentTime
        )
    )
    .toBeCloseTo(seconds, 1)

const playing = (own: Locator) =>
  own.locator("video").evaluate((video: HTMLVideoElement) => !video.paused)
/**
 * Video mẫu chỉ dài 12 giây: máy chậm thì hết phim giữa bài thử, và hết phim thì thanh điều khiển hiện lại là đúng. Bài nào cần phim
 * còn chạy thì cho phát lặp lại.
 */
const endless = (own: Locator) =>
  own.locator("video").evaluate((video: HTMLVideoElement) => {
    video.loop = true
  })
const muted = (own: Locator) =>
  own.locator("video").evaluate((video: HTMLVideoElement) => video.muted)
const captions = (own: Locator) =>
  own
    .locator("video")
    .evaluate((video: HTMLVideoElement) => video.textTracks[0]?.mode)
const seekTo = (own: Locator, seconds: number) =>
  own.locator("video").evaluate((video: HTMLVideoElement, seconds) => {
    video.currentTime = seconds
  }, seconds)

/** Điểm trên thanh tiến độ ứng với từng giây: núm 16 px nằm gọn trong rãnh nên hai đầu chừa 8. */
async function track(own: Locator) {
  const box = (await part(own, "seek").boundingBox())!
  const length = await own
    .locator("video")
    .evaluate((video: HTMLVideoElement) => video.duration)
  return {
    box,
    y: box.y + box.height / 2,
    x: (seconds: number) => box.x + 8 + ((box.width - 16) * seconds) / length,
  }
}

/** Tâm núm tua, tính từ mép trái màn hình. */
async function thumb(own: Locator) {
  const box = (await part(own, "seek")
    .locator("[data-slot=slider-thumb]")
    .boundingBox())!
  return box.x + box.width / 2
}

/** Ô thứ mấy của ảnh ghép 4 × 3 đang nằm vừa khít khung xem trước; -1 là chưa có ảnh hoặc lệch ô. */
const tile = (own: Locator) =>
  part(own, "preview-image").evaluate((frame) => {
    const image = frame.querySelector("img")!
    if (!image.naturalWidth) return -1
    const a = frame.getBoundingClientRect()
    const b = image.getBoundingClientRect()
    const cell = { width: b.width / 4, height: b.height / 3 }
    const column = (a.left - b.left) / cell.width
    const row = (a.top - b.top) / cell.height
    const off = [
      cell.width / a.width - 1,
      cell.height / a.height - 1,
      column - Math.round(column),
      row - Math.round(row),
    ]
    return off.some((value) => Math.abs(value) > 0.01)
      ? -1
      : Math.round(row) * 4 + Math.round(column)
  })

test("khung và bo góc theo size, nút phát 64, nút 32, lề thanh điều khiển", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(DOCS)
  await ready(page)
  const players = section(page, "size").locator("[data-slot=video-player]")
  const geo = await players.evaluateAll((els) =>
    els.map((el) => {
      const { width, height } = el.getBoundingClientRect()
      const radius = getComputedStyle(el).borderTopLeftRadius
      return [Math.round(width), Math.round(height), radius]
    })
  )
  expect(geo).toEqual([
    [320, 180, "8px"],
    [560, 315, "8px"],
    [720, 405, "12px"],
  ])
  expect((await bigPlay(players.nth(1)).boundingBox())!.width).toBe(64)
  const bars = section(page, "size").locator("[data-slot=video-actions-bar]")
  const pad = await bars.evaluateAll((els) =>
    els.map((el) => {
      const style = getComputedStyle(el)
      return [style.paddingTop, style.paddingLeft, style.paddingBottom]
    })
  )
  expect(pad).toEqual([
    ["24px", "4px", "4px"],
    ["40px", "20px", "16px"],
    ["48px", "32px", "24px"],
  ])
  const full = bars.nth(2).getByRole("button", { name: "Full screen" })
  expect((await full.boundingBox())!.width).toBe(32)
  // sm không có thanh tiến độ; lg có thanh âm lượng 44 và nút tốc độ.
  await expect(bars.nth(0).getByRole("slider")).toHaveCount(0)
  await expect(bars.nth(2).getByRole("slider", { name: "Volume" })).toHaveCount(
    1
  )
  await expect(
    bars.nth(2).getByRole("button", { name: /Playback speed 1×/ })
  ).toBeVisible()
})

test("phát bằng nút giữa: chuột thì phím tắt chạy ngay, bàn phím thì sang nút Pause", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  await bigPlay(own).click()
  await expect(part(own, "overlay")).toHaveCount(0)
  await expect.poll(() => playing(own)).toBe(true)
  // Nút vừa bấm đã mất: focus về khung, không hiện viền.
  await expect(own).toBeFocused()
  expect(await own.evaluate((el) => el.matches(":focus-visible"))).toBe(false)
  await page.keyboard.press(" ")
  await expect.poll(() => playing(own)).toBe(false)

  await bigPlay(own).press("Enter")
  await expect.poll(() => playing(own)).toBe(true)
  await expect(button(own, "Pause")).toBeFocused()
  expect(
    await button(own, "Pause").evaluate((el) => el.matches(":focus-visible"))
  ).toBe(true)
  await page.keyboard.press("Enter")
  await expect.poll(() => playing(own)).toBe(false)
})

test("phím tắt chạy sau khi bấm vào hình: phát, tua 5 giây, tắt tiếng, phụ đề", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  await own.locator("video").click({ position: { x: 40, y: 40 } })
  await expect.poll(() => playing(own)).toBe(true)
  await page.keyboard.press("k")
  await expect.poll(() => playing(own)).toBe(false)

  await seekTo(own, 3)
  await expect(part(own, "time")).toHaveText("00:03")
  for (const [key, seconds] of [
    ["ArrowRight", 8],
    ["ArrowRight", 12],
    ["ArrowLeft", 7],
    ["ArrowLeft", 2],
    ["ArrowLeft", 0],
  ] as const) {
    await page.keyboard.press(key)
    await arrived(own, seconds)
  }

  await page.keyboard.press("m")
  await expect(button(own, "Unmute")).toBeVisible()
  await page.keyboard.press("c")
  await expect(button(own, "Turn off captions")).toHaveAttribute(
    "aria-pressed",
    "true"
  )
  expect(await captions(own)).toBe("showing")
  await page.keyboard.press("c")
  await expect(button(own, "Turn on captions")).toBeVisible()
  expect(await captions(own)).toBe("disabled")
})

test("phím tắt chạy cả khi đang ở nút hay thanh trượt, trừ phím của chính nó", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  await button(own, "Mute").focus()
  await page.keyboard.press("k")
  await expect.poll(() => playing(own)).toBe(true)
  await page.keyboard.press("k")
  await expect.poll(() => playing(own)).toBe(false)
  // Space trên nút là bấm nút đó, không phải phát.
  await page.keyboard.press(" ")
  await expect.poll(() => muted(own)).toBe(true)
  expect(await playing(own)).toBe(false)
  // Mũi tên trên nút không tua: để trang cuộn như thường.
  const before = await now(own)
  await page.keyboard.press("ArrowRight")
  await page.waitForTimeout(100)
  expect(await now(own)).toBe(before)

  const seek = own.getByRole("slider", { name: "Seek" })
  await seekTo(own, 2)
  await expect(part(own, "time")).toHaveText("00:02")
  await seek.focus()
  await page.keyboard.press("ArrowRight")
  await expect.poll(() => now(own)).toBe(3)
  await expect(seek).toHaveAttribute("aria-valuetext", "00:03 / 00:12")
  await page.keyboard.press("PageUp")
  await expect.poll(() => now(own)).toBe(8)
  await page.keyboard.press("m")
  await expect.poll(() => muted(own)).toBe(false)
  await page.keyboard.press(" ")
  await expect.poll(() => playing(own)).toBe(true)
})

test("bấm phím tua liền tay: cú sau tính tiếp từ cú trước, không chờ tua xong", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  await own.focus()
  await seekTo(own, 1)
  await arrived(own, 1)
  const time = part(own, "time")
  await expect(time).toHaveText("00:01")
  // Đọc nhãn giờ sau từng cú, không đọc chỗ đứng lúc cuối: tua chồng nhau thì WebKit trên Linux đôi khi báo mãi chỗ của một lần tua cũ,
  // dù hình đã đứng đúng chỗ (CI ngày 29/12/2026).
  const seen = await time.evaluateHandle((el) => {
    const seen: (string | null)[] = []
    new MutationObserver(() => seen.push(el.textContent)).observe(el, {
      characterData: true,
      childList: true,
      subtree: true,
    })
    return seen
  })
  for (const key of ["ArrowRight", "ArrowRight", "ArrowLeft", "ArrowLeft"])
    await page.keyboard.press(key)
  await expect
    .poll(async () => (await seen.jsonValue()).slice(0, 4))
    .toEqual(["00:06", "00:11", "00:06", "00:01"])
})

test("không giành phím của trình duyệt, giữ phím không bật tắt liên tục", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const taken: boolean[] = []
    ;(window as unknown as { taken: boolean[] }).taken = taken
    window.addEventListener("keydown", (e) => taken.push(e.defaultPrevented))
  })
  const last = () =>
    page.evaluate(() =>
      (window as unknown as { taken: boolean[] }).taken.at(-1)
    )
  const own = await open(page, CASES, "Hẹp")
  await endless(own)
  await own.locator("video").click({ position: { x: 20, y: 20 } })
  await expect.poll(() => playing(own)).toBe(true)
  for (const key of ["Control+f", "Meta+m", "Shift+k", "Alt+ArrowLeft"]) {
    await page.keyboard.press(key)
    expect(await last(), key).toBe(false)
  }
  // Video này không có phụ đề: C không làm gì nên cũng không giữ phím.
  await page.keyboard.press("c")
  expect(await last(), "c").toBe(false)
  await page.keyboard.press("ArrowDown")
  expect(await last(), "ArrowDown").toBe(false)
  expect(await playing(own)).toBe(true)
  expect(await muted(own)).toBe(false)
  expect(await page.evaluate(() => document.fullscreenElement)).toBeNull()

  // Bốn lần (một lần bấm, ba lần lặp): bật tắt theo từng lần thì cuối cùng lại có tiếng.
  for (let i = 0; i < 4; i++) await page.keyboard.down("m")
  await page.keyboard.up("m")
  expect(await last(), "m").toBe(true)
  await expect.poll(() => muted(own)).toBe(true)
  await page.waitForTimeout(100)
  expect(await muted(own)).toBe(true)
})

test("trỏ vào thanh tiến độ: hiện ảnh và giờ của chỗ đó, chưa tua", async ({
  page,
}) => {
  const files: string[] = []
  page.on("request", (r) => files.push(new URL(r.url()).pathname))
  const own = await open(page, DOCS, SAMPLE)
  const list = "/examples/sample-video-thumbnails.vtt"
  await own.hover({ position: { x: 40, y: 40 } })
  await page.waitForTimeout(200)
  expect(files, "chưa trỏ vào thanh thì chưa tải ảnh").not.toContain(list)

  const seek = await track(own)
  for (const [seconds, time] of [
    [1.5, "00:01"],
    [6.4, "00:06"],
    [10.8, "00:10"],
  ] as const) {
    await page.mouse.move(seek.x(seconds), seek.y)
    await expect(part(own, "preview-time")).toHaveText(`${time}00:12`)
    await expect.poll(() => tile(own), time).toBe(Math.floor(seconds))
    // Ảnh 128 × 72 và vạch dọc đứng giữa con trỏ.
    const image = (await part(own, "preview-image").boundingBox())!
    expect([image.width, image.height]).toEqual([128, 72])
    expect(Math.abs(image.x + 64 - seek.x(seconds))).toBeLessThanOrEqual(1)
    const line = (await part(own, "preview-line").boundingBox())!
    expect(
      Math.abs(line.x + line.width / 2 - seek.x(seconds))
    ).toBeLessThanOrEqual(1)
    expect([line.width, line.height]).toEqual([1, 32])
  }
  expect(files).toContain(list)
  expect(await now(own)).toBe(0)
  await expect(part(own, "preview")).toHaveAttribute("aria-hidden", "true")

  await page.mouse.move(seek.x(6), seek.box.y - 80)
  await expect(part(own, "preview")).toHaveCount(0)
})

test("ảnh xem trước tính bằng hàm; cỡ lớn 160 × 90; thiếu ảnh, ảnh hỏng hay khung hẹp thì còn giờ", async ({
  page,
}) => {
  const hover = async (name: string, seconds: number) => {
    // Trang trước để chuột đúng chỗ sắp trỏ thì trình duyệt không báo gì: đưa ra góc đã.
    await page.mouse.move(0, 0)
    const own = await open(page, CASES, name)
    const seek = await track(own)
    await page.mouse.move(seek.x(seconds), seek.y)
    await expect(part(own, "preview-time")).toHaveText(
      `00:${String(Math.floor(seconds)).padStart(2, "0")}00:12`
    )
    return own
  }
  const large = await hover("Lớn", 7.3)
  await expect.poll(() => tile(large)).toBe(7)
  const box = (await part(large, "preview-image").boundingBox())!
  expect([box.width, box.height]).toEqual([160, 90])

  const each = await hover("Từng ảnh", 5.9)
  await expect(part(each, "preview-image").locator("img")).toHaveAttribute(
    "src",
    "/examples/sample-video-poster.jpg"
  )
  await expect(part(await hover("Từng ảnh", 6.1), "preview-image")).toHaveCount(
    0
  )
  await expect(part(await hover("Ảnh hỏng", 4.5), "preview-image")).toHaveCount(
    0
  )
  await expect(
    part(await hover("Không có ảnh", 4.5), "preview-image")
  ).toHaveCount(0)
  await expect(part(await hover("Hẹp", 4.5), "preview-image")).toHaveCount(0)
})

test("khung xem trước không ra ngoài khung hình, vạch vẫn đứng ở con trỏ", async ({
  page,
}) => {
  // Trang nhúng không cho mở toàn màn hình: hết nút bên phải, thanh tiến độ kéo ra sát mép.
  await page.addInitScript(() => {
    Object.defineProperty(document, "fullscreenEnabled", { get: () => false })
    Element.prototype.requestFullscreen = async function () {
      document.title = "đã xin mở toàn màn hình"
    }
    // Cách riêng của Safari: thẻ video tự mở toàn màn hình.
    Reflect.deleteProperty(HTMLVideoElement.prototype, "webkitEnterFullscreen")
  })
  const own = await open(page, CASES, "Hẹp")
  await expect(button(own, "Full screen")).toHaveCount(0)
  const frame = (await own.boundingBox())!
  const seek = await track(own)
  await page.mouse.move(seek.box.x + seek.box.width - 1, seek.y)
  await expect(part(own, "preview-time")).toHaveText("00:1200:12")
  const time = (await part(own, "preview-time").boundingBox())!
  const right = frame.x + frame.width
  expect(right - (time.x + time.width)).toBeGreaterThanOrEqual(8)
  expect(right - (time.x + time.width)).toBeLessThan(12)
  const line = (await part(own, "preview-line").boundingBox())!
  expect(line.x).toBeCloseTo(seek.box.x + seek.box.width - 8.5, 0)
  // Không có nút thì phím F cũng không giữ lại.
  await own.locator("video").click({ position: { x: 20, y: 20 } })
  await page.keyboard.press("f")
  await expect(page).not.toHaveTitle("đã xin mở toàn màn hình")
})

test("nhấn và kéo trên thanh tiến độ: hình theo đúng con trỏ, kéo ra ngoài vẫn theo", async ({
  page,
}) => {
  await firefoxMouse(page)
  const own = await open(page, DOCS, SAMPLE)
  const seek = await track(own)
  // Vùng nhấn cao 32 như hàng nút, dù rãnh chỉ 4.
  await page.mouse.move(seek.x(3.4), seek.y + 14)
  await page.mouse.down()
  await expect.poll(() => now(own)).toBeCloseTo(3.4, 1)
  expect(await thumb(own)).toBeCloseTo(seek.x(3.4), 0)
  await expect(part(own, "time")).toHaveText("00:03")
  await expect(part(own, "remaining")).toHaveText("-00:09")

  // Đã tới nơi rồi mới thả: WebKit trên Linux mà bị bảo tua tiếp giữa chừng thì có lúc dừng ở chặng vừa đi qua.
  await page.mouse.move(seek.x(7.62), seek.y - 120, { steps: 6 })
  await arrived(own, 7.62)
  expect(await thumb(own)).toBeCloseTo(seek.x(7.62), 0)
  await expect(part(own, "preview-time")).toHaveText("00:0700:12")
  await page.mouse.up()
  await expect(part(own, "preview")).toHaveCount(0)
  await arrived(own, 7.62)
  await expect.poll(() => thumb(own)).toBeCloseTo(seek.x(7.62), 0)
  // Kéo thanh không phải bấm vào hình.
  expect(await playing(own)).toBe(false)
  // Thả rồi thì rê chuột qua thanh chỉ xem trước, không tua.
  await page.mouse.move(seek.x(2.4), seek.y)
  await expect(part(own, "preview-time")).toHaveText("00:0200:12")
  await arrived(own, 7.62)
})

/** Thẻ video tua chậm theo ý bài thử: ghi lại mọi giây được bảo tới, chỉ tới nơi khi gọi `finish`. */
async function slowSeeks(own: Locator) {
  await own.locator("video").evaluate((video: HTMLVideoElement) => {
    let time = 0
    let busy = false
    const asked: number[] = []
    Object.defineProperties(video, {
      seeking: { get: () => busy },
      currentTime: {
        get: () => time,
        set: (seconds: number) => {
          asked.push(Math.floor(seconds))
          time = seconds
          busy = true
        },
      },
    })
    Object.assign(video, {
      asked,
      finish: () => {
        busy = false
        video.dispatchEvent(new Event("timeupdate"))
        video.dispatchEvent(new Event("seeked"))
      },
    })
  })
  type Slow = HTMLVideoElement & { asked: number[]; finish: () => void }
  const video = own.locator("video")
  return {
    asked: () => video.evaluate((video) => (video as Slow).asked),
    finish: () => video.evaluate((video) => (video as Slow).finish()),
  }
}

test("kéo nhanh hơn trình duyệt kịp tua: xong chặng này mới tới chỗ con trỏ đang đứng, thả ra thì tới thẳng chỗ thả", async ({
  page,
}) => {
  await firefoxMouse(page)
  const own = await open(page, DOCS, SAMPLE)
  const seek = await track(own)
  const { asked, finish } = await slowSeeks(own)
  // Nhắm vào giữa từng giây: vị trí con trỏ có thể bị làm tròn tới điểm ảnh.
  const point = (second: number) => seek.x(second + 0.5)

  await page.mouse.move(point(2), seek.y)
  await page.mouse.down()
  for (const second of [4, 6, 8]) {
    await page.mouse.move(point(second), seek.y)
    await expect(part(own, "time")).toHaveText(`00:0${second}`)
  }
  // Chặng đầu chưa xong: núm và giờ đã theo con trỏ, hình thì chưa bị bảo tua thêm lần nào.
  expect(await asked()).toEqual([2])
  await finish()
  expect(await asked()).toEqual([2, 8])
  await expect(part(own, "time")).toHaveText("00:08")
  // Xong hết rồi thì thôi, không tua lại chỗ cũ.
  await finish()
  expect(await asked()).toEqual([2, 8])

  // Thả giữa chừng: tới thẳng chỗ thả, chặng còn chờ thì bỏ.
  await page.mouse.move(point(5), seek.y)
  await page.mouse.move(point(3), seek.y)
  await expect(part(own, "time")).toHaveText("00:03")
  expect(await asked()).toEqual([2, 8, 5])
  await page.mouse.up()
  await expect.poll(asked).toEqual([2, 8, 5, 3])
  await finish()
  await expect(part(own, "time")).toHaveText("00:03")
  expect(await asked()).toEqual([2, 8, 5, 3])
})

test("giữ yên trên thanh tiến độ lúc đang phát: núm đứng ở con trỏ, thả ra thì phát từ chỗ đó", async ({
  page,
}) => {
  await firefoxMouse(page)
  const own = await open(page, DOCS, SAMPLE)
  await endless(own)
  await bigPlay(own).click()
  await expect.poll(() => now(own)).toBeGreaterThan(0)
  const seek = await track(own)
  await page.mouse.move(seek.x(2.2), seek.y)
  await page.mouse.down()
  // Video vẫn chạy tiếp, nhưng núm không trôi khỏi con trỏ.
  await expect.poll(() => now(own)).toBeGreaterThan(3.5)
  expect(await thumb(own)).toBeCloseTo(seek.x(2.2), 0)
  await expect(part(own, "time")).toHaveText("00:02")
  await page.mouse.up()
  await expect.poll(() => now(own), { intervals: [20] }).toBeLessThan(3)
  await expect.poll(() => thumb(own)).toBeGreaterThan(seek.x(2.6))
})

test("đoạn đã tải: chỉ vẽ đoạn chứa chỗ đang xem, và chỉ khi đã xem", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  /** Giả một kết nối chậm: các đoạn đã tải, tính bằng giây. */
  const load = (ranges: [number, number][]) =>
    own.locator("video").evaluate((video, ranges) => {
      Object.defineProperty(video, "buffered", {
        configurable: true,
        get: () => ({
          length: ranges.length,
          start: (i: number) => ranges[i][0],
          end: (i: number) => ranges[i][1],
        }),
      })
      video.dispatchEvent(new Event("progress"))
    }, ranges)
  await load([
    [0, 5],
    [8, 10],
  ])
  await expect(part(own, "buffered")).toHaveCount(0)
  const seek = await track(own)
  const end = async () => {
    const box = (await part(own, "buffered").boundingBox())!
    expect(box.height).toBe(4)
    return box.x + box.width
  }
  await seekTo(own, 2)
  await expect.poll(end).toBeCloseTo(seek.x(5), 0)
  await seekTo(own, 9)
  await expect.poll(end).toBeCloseTo(seek.x(10), 0)
  await load([[0, 11.8]])
  await expect.poll(end).toBeCloseTo(seek.box.x + seek.box.width, 0)
})

test("đang phát mà 3 giây không động tới thì thanh điều khiển ẩn, động tới lại hiện", async ({
  page,
}) => {
  await page.clock.install()
  const own = await open(page, DOCS, SAMPLE)
  await endless(own)
  // Đồng hồ của trang đứng yên, chỉ trôi khi bài thử cho trôi: máy chậm thêm nửa giây cũng không lệch.
  await page.clock.pauseAt(Date.now() + 60_000)
  const bar = part(own, "actions-bar")
  const shown = async () => {
    await expect(bar).toHaveCSS("opacity", "1")
    await expect(bar).toHaveCSS("pointer-events", "auto")
  }
  const hidden = async () => {
    await expect(bar).toHaveCSS("opacity", "0")
    await expect(bar).toHaveCSS("pointer-events", "none")
  }
  const box = (await own.boundingBox())!
  const at = (x: number, y: number) => page.mouse.move(box.x + x, box.y + y)
  await at(60, 60)
  await page.mouse.down()
  await page.mouse.up()
  await expect.poll(() => playing(own)).toBe(true)
  await shown()
  await page.clock.fastForward(2500)
  await shown()
  await page.clock.fastForward(1000)
  await hidden()

  // Chuột đứng yên trên thanh: còn đang chọn nút, chưa ẩn.
  await at(100, 60)
  await shown()
  const mute = (await button(own, "Mute").boundingBox())!
  await page.mouse.click(mute.x + 16, mute.y + 16)
  await expect(button(own, "Unmute")).toBeVisible()
  await page.clock.fastForward(5000)
  await shown()
  // Bấm nút bằng chuột rồi đưa chuột về hình: vẫn ẩn, dù focus còn ở nút.
  await at(120, 60)
  await page.clock.fastForward(3500)
  await expect(button(own, "Unmute")).toBeFocused()
  await hidden()

  // Rời khỏi khung thì ẩn ngay, không chờ 3 giây.
  await at(100, 60)
  await shown()
  await at(100, -40)
  await expect(bar).toHaveCSS("opacity", "0", { timeout: 1500 })

  // Dùng bàn phím tới nút nào thì thanh luôn hiện.
  await page.keyboard.press("Tab")
  await shown()
  await page.clock.fastForward(5000)
  await shown()
  // Dừng thì hiện cho tới khi phát tiếp.
  await page.keyboard.press("k")
  await expect.poll(() => playing(own)).toBe(false)
  await page.clock.fastForward(5000)
  await shown()
})

test("hết phim thì thanh điều khiển và nút phát hiện lại, bấm là phát từ đầu", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  const bar = part(own, "actions-bar")
  await seekTo(own, 11)
  await arrived(own, 11)
  await own.locator("video").click({ position: { x: 60, y: 60 } })
  await expect(part(own, "overlay")).toHaveCount(0)
  // Rời khỏi khung cho thanh ẩn, rồi để phim chạy nốt.
  await page.mouse.move(0, 0)
  await expect(bigPlay(own)).toBeVisible()
  await expect(bar).toHaveCSS("opacity", "1")
  await expect(button(own, "Play").last()).toBeVisible()
  await expect(part(own, "time")).toHaveText("00:12")
  await expect(part(own, "remaining")).toHaveText("-00:00")

  await bigPlay(own).click()
  await expect(part(own, "overlay")).toHaveCount(0)
  await expect.poll(() => now(own)).toBeLessThan(11)
})

test("không có thanh điều khiển: phát bằng phím thì khung nhận focus, viền focus ẩn khi đang xem", async ({
  page,
}) => {
  await page.clock.install()
  const own = await open(page, CASES, "Không thanh")
  await endless(own)
  await bigPlay(own).press("Enter")
  await expect.poll(() => playing(own)).toBe(true)
  await expect(own).toBeFocused()
  await expect(own).not.toHaveCSS("box-shadow", "none")
  await page.clock.fastForward(3500)
  await expect(own).toHaveCSS("box-shadow", "none")
  await page.keyboard.press("k")
  await expect.poll(() => playing(own)).toBe(false)
  await expect(own).not.toHaveCSS("box-shadow", "none")
})

test("toàn màn hình: thấy trọn hình, tooltip hiện được, F để thoát", async ({
  page,
}) => {
  await page.clock.install()
  await page.setViewportSize({ width: 1000, height: 800 })
  const own = await open(page, CASES, "Lớn")
  await endless(own)
  const video = own.locator("video")
  await expect(video).toHaveCSS("object-fit", "cover")
  await own.locator("video").click({ position: { x: 40, y: 40 } })
  await page.keyboard.press("f")
  await expect
    .poll(() => own.evaluate((el) => document.fullscreenElement === el))
    .toBe(true)
  await expect(video).toHaveCSS("object-fit", "contain")
  await expect(own).toHaveCSS("border-top-left-radius", "0px")
  // Con trỏ chuột ẩn cùng thanh điều khiển.
  await expect(own).not.toHaveCSS("cursor", "none")
  await page.clock.fastForward(3500)
  await expect(own).toHaveCSS("cursor", "none")
  // Thanh đang ẩn thì nút không nhận con trỏ: động chuột cho thanh hiện ra đã, như người dùng.
  await page.mouse.move(500, 400)
  // Ở toàn màn hình, thứ nằm ngoài khung không hiện: tooltip phải mở trong khung.
  await button(own, "Exit full screen").hover()
  await expect(own.locator("[data-slot=tooltip-content]")).toContainText(
    "Exit full screen"
  )
  await page.keyboard.press("f")
  await expect
    .poll(() => page.evaluate(() => document.fullscreenElement))
    .toBeNull()
  await expect(button(own, "Full screen")).toHaveCount(1)
  await expect(video).toHaveCSS("object-fit", "cover")
})

test("size sm: toàn màn hình thì có đủ thanh tua, phụ đề, tốc độ; nút đang focus không bị dựng lại", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1000, height: 800 })
  const own = await open(page, CASES, "Nhỏ")
  const more = [
    part(own, "progress"),
    button(own, "Turn on captions"),
    button(own, "Playback speed 1×"),
    own.getByRole("slider", { name: "Volume" }),
  ]
  for (const control of more) await expect(control).toHaveCount(0)
  await button(own, "Mute").focus()
  await page.keyboard.press("f")
  for (const control of more) await expect(control).toBeVisible()
  await expect(button(own, "Mute")).toBeFocused()
  const { x, y } = await track(own)
  await page.mouse.click(x(6), y)
  await expect.poll(() => now(own)).toBeCloseTo(6, 0)
  await button(own, "Mute").focus()
  await page.keyboard.press("f")
  for (const control of more) await expect(control).toHaveCount(0)
  await expect(button(own, "Mute")).toBeFocused()
})

test("iPhone: mở toàn màn hình bằng trình phát của máy; máy không cho chỉnh âm lượng thì không có thanh âm lượng", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "fullscreenEnabled", {
      get: () => undefined,
    })
    Object.defineProperty(Element.prototype, "requestFullscreen", {
      value: undefined,
    })
    Object.defineProperty(HTMLVideoElement.prototype, "webkitEnterFullscreen", {
      configurable: true,
      value(this: HTMLElement) {
        this.dataset.entered = "true"
      },
    })
    Object.defineProperty(HTMLMediaElement.prototype, "volume", {
      get: () => 1,
      set() {},
    })
  })
  const own = await open(page, CASES, "Lớn")
  await expect(own.getByRole("slider", { name: "Seek" })).toHaveCount(1)
  await expect(own.getByRole("slider", { name: "Volume" })).toHaveCount(0)
  await expect(button(own, "Mute")).toBeVisible()
  await button(own, "Full screen").click()
  await expect(own.locator("video")).toHaveAttribute("data-entered", "true")
})

test("tốc độ: bấm thì đổi, đổi ở chỗ khác thì nút theo", async ({ page }) => {
  const own = await open(page, CASES, "Lớn")
  const speed = own.getByRole("button", { name: /Playback speed/ })
  await speed.click()
  await expect(speed).toHaveAccessibleName("Playback speed 1.25×")
  await own.locator("video").evaluate((video: HTMLVideoElement) => {
    video.playbackRate = 2
  })
  await expect(speed).toHaveAccessibleName("Playback speed 2×")
  await speed.click()
  await expect(speed).toHaveAccessibleName("Playback speed 0.5×")
})

test("đổi video giữa lúc phát thì về trạng thái dừng; phát trực tiếp thì không tua được", async ({
  page,
}) => {
  const own = await open(page, DOCS, SAMPLE)
  const video = own.locator("video")
  await bigPlay(own).click()
  await expect(part(own, "overlay")).toHaveCount(0)
  await video.evaluate((el: HTMLVideoElement) => el.load())
  await expect(bigPlay(own)).toBeVisible()
  await loaded(own)

  const seek = own.getByRole("slider", { name: "Seek" })
  await expect(seek).toBeEnabled()
  await video.evaluate((el) => {
    Object.defineProperty(el, "duration", { get: () => Infinity })
    el.dispatchEvent(new Event("durationchange"))
  })
  await expect(seek).toBeDisabled()
  await expect(part(own, "remaining")).toHaveText("-00:00")
  const box = (await part(own, "seek").boundingBox())!
  await page.mouse.move(box.x + 60, box.y + box.height / 2)
  await page.waitForTimeout(100)
  await expect(part(own, "preview")).toHaveCount(0)
})

const showCaptions = (own: Locator, mode: TextTrackMode) =>
  own.locator("video").evaluate((video: HTMLVideoElement, mode) => {
    video.textTracks[0].mode = mode
  }, mode)

const activeCues = (own: Locator) =>
  own
    .locator("video")
    .evaluate(
      (video: HTMLVideoElement) => video.textTracks[0].activeCues?.length ?? 0
    )

/**
 * Hàng trên cùng và dưới cùng có phụ đề, tính từ mép trên của khung: so ảnh lúc có và lúc tắt phụ đề, vì phần trình
 * duyệt vẽ không đo được bằng DOM. Chỉ nhìn cột giữa, nửa trên hoặc nửa dưới, để tránh nút phát giữa và nút CC.
 */
async function captionRows(page: Page, own: Locator, half: "top" | "bottom") {
  const box = (await own.boundingBox())!
  const clip = {
    x: box.x + box.width * 0.3,
    y: half === "top" ? box.y : box.y + box.height / 2 + 40,
    width: box.width * 0.4,
    height: box.height / 2 - 40,
  }
  await page.waitForTimeout(300)
  const on = await page.screenshot({ clip })
  await showCaptions(own, "hidden")
  await page.waitForTimeout(100)
  const off = await page.screenshot({ clip })
  await showCaptions(own, "showing")
  await page.waitForTimeout(100)
  const rows = await page.evaluate(
    async ([a, b]) => {
      const read = async (png: string) => {
        const bytes = Uint8Array.from(atob(png), (c) => c.charCodeAt(0))
        const bitmap = await createImageBitmap(new Blob([bytes]))
        const { width, height } = bitmap
        const canvas = new OffscreenCanvas(width, height)
        const context = canvas.getContext("2d")!
        context.drawImage(bitmap, 0, 0)
        return context.getImageData(0, 0, width, height)
      }
      const [on, off] = [await read(a), await read(b)]
      let [first, last] = [-1, -1]
      on.data.forEach((value, i) => {
        if (Math.abs(value - off.data[i]) <= 24) return
        const row = Math.floor(i / 4 / on.width)
        if (first < 0) first = row
        last = row
      })
      return [first, last]
    },
    [on.toString("base64"), off.toString("base64")]
  )
  // Không thấy phụ đề thì trả null, để phép so ở nơi gọi không lặng lẽ đạt.
  if (rows[0] < 0) return null
  const shift = clip.y - box.y
  return { first: shift + rows[0], last: shift + rows[1] }
}

/** Coi như đang phát, hình đứng yên để so được: thanh ẩn khi chuột ở ngoài. */
async function hideBar(page: Page, own: Locator) {
  await page.mouse.move(0, 0)
  await own.locator("video").dispatchEvent("play")
  await expect(part(own, "actions-bar")).toHaveCSS("opacity", "0")
}

test("phụ đề nằm trên hàng nút khi thanh điều khiển hiện, cách mép dưới 3% khi thanh ẩn", async ({
  page,
}) => {
  for (const [path, name] of [
    [CASES, "Nhỏ"],
    [DOCS, "Video mẫu, cỡ md"],
    [DOCS, "Video mẫu, cỡ lg"],
    [CASES, "Không thanh"],
  ]) {
    const own = await open(page, path, name)
    await seekTo(own, 2)
    await showCaptions(own, "showing")
    await expect.poll(() => activeCues(own)).toBe(1)
    const box = (await own.boundingBox())!
    if (name !== "Không thanh") {
      const buttons = (await button(own, "Mute").boundingBox())!.y - box.y
      const raised = await captionRows(page, own, "bottom")
      expect(raised, `${name}: thanh hiện`).not.toBeNull()
      expect(raised!.last, `${name}: thanh hiện`).toBeLessThanOrEqual(buttons)
      await hideBar(page, own)
    }
    const rest = await captionRows(page, own, "bottom")
    expect(rest, `${name}: thanh ẩn`).not.toBeNull()
    const gap = box.height - (rest!.last + 1)
    expect(gap, `${name}: thanh ẩn`).toBeGreaterThan(box.height * 0.03 - 1.5)
    expect(gap, `${name}: thanh ẩn`).toBeLessThan(box.height * 0.03 + 1.5)
  }
})

/** Thay phụ đề của tệp bằng một câu, đặt ở chỗ cho trước. */
async function onlyCue(
  own: Locator,
  text: string,
  place: Partial<Pick<VTTCue, "line" | "snapToLines" | "vertical">>,
  mode: TextTrackMode = "showing"
) {
  await showCaptions(own, mode)
  // Tệp tải xong mới thêm được: lúc tải xong, danh sách trong tệp thay cho danh sách cũ.
  await expect
    .poll(() =>
      own
        .locator("video")
        .evaluate(
          (video: HTMLVideoElement) => video.textTracks[0].cues?.length ?? 0
        )
    )
    .toBeGreaterThan(0)
  await own.locator("video").evaluate(
    (video: HTMLVideoElement, [text, place]) => {
      const track = video.textTracks[0]
      for (const cue of Array.from(track.cues!)) track.removeCue(cue)
      track.addCue(Object.assign(new VTTCue(0, 60, text), place))
    },
    [text, place] as const
  )
  await seekTo(own, 2)
  await expect.poll(() => activeCues(own)).toBe(1)
}

test("phụ đề ở nửa trên hoặc viết dọc đứng yên khi thanh điều khiển hiện, ẩn", async ({
  page,
}) => {
  const own = await open(page, DOCS, "Video mẫu, cỡ md")
  for (const [text, place, height] of [
    ["Dòng đầu tiên", { line: 0 }, 12],
    ["Cách mép trên 10%", { snapToLines: false, line: 10 }, 12],
    ["Dòng thứ 17 từ dưới lên", { line: -17 }, 12],
    [
      "Phụ đề viết dọc gần hết hình",
      { vertical: "rl", snapToLines: false, line: 50 },
      60,
    ],
  ] as const) {
    await own.locator("video").dispatchEvent("pause")
    await expect(part(own, "actions-bar")).toHaveCSS("opacity", "1")
    await onlyCue(own, text, place)
    const shown = await captionRows(page, own, "top")
    expect(shown, `${text}: thanh hiện`).not.toBeNull()
    // Cả dòng chữ còn trong hình, không bị đẩy lên khỏi mép trên.
    expect(shown!.last - shown!.first, text).toBeGreaterThan(height)
    await hideBar(page, own)
    expect(await captionRows(page, own, "top"), `${text}: thanh ẩn`).toEqual(
      shown
    )
  }
})

test("bật phụ đề đúng lúc câu đặt ở trên đang chạy thì câu đó nằm trong hình", async ({
  page,
}) => {
  const own = await open(page, DOCS, "Video mẫu, cỡ md")
  // Phụ đề đang tắt mà trình duyệt vẫn đọc (hidden): bật lên thì câu không đổi, nên không có sự kiện đổi câu.
  await onlyCue(own, "Dòng đầu tiên", { line: 0 }, "hidden")
  await page.waitForTimeout(200)
  await showCaptions(own, "showing")
  const rows = await captionRows(page, own, "top")
  expect(rows).not.toBeNull()
  expect(rows!.last - rows!.first).toBeGreaterThan(12)
})

test("phụ đề ghi rõ chỗ ở nửa dưới vẫn được nâng lên trên hàng nút", async ({
  page,
}) => {
  const own = await open(page, DOCS, "Video mẫu, cỡ md")
  const box = (await own.boundingBox())!
  const buttons = (await button(own, "Mute").boundingBox())!.y - box.y
  for (const [text, place] of [
    // Đi từ câu ở trên sang câu ở dưới: vị trí đọc lại theo từng câu.
    ["Dòng đầu tiên", { line: 0 }],
    ["Dòng cuối", { line: -1 }],
    ["Dòng thứ 17", { line: 16 }],
    ["Cách mép trên 90%", { snapToLines: false, line: 90 }],
    ["Dòng một\nDòng hai\nDòng ba của cùng một câu", {}],
  ] as const) {
    await onlyCue(own, text, place)
    if ("line" in place && place.line === 0) continue
    const raised = await captionRows(page, own, "bottom")
    expect(raised, text).not.toBeNull()
    expect(raised!.last, text).toBeLessThanOrEqual(buttons)
  }
  // Thanh ẩn thì câu về đúng chỗ ghi trong tệp, không xuống đáy hình.
  await onlyCue(own, "Cách mép trên 75%", { snapToLines: false, line: 75 })
  await hideBar(page, own)
  const back = await captionRows(page, own, "bottom")
  expect(back).not.toBeNull()
  expect(back!.first / box.height).toBeGreaterThan(0.7)
  expect(back!.last / box.height).toBeLessThan(0.85)
})

test("núm tua và núm âm lượng nằm gọn trong rãnh ở hai đầu, không chạm chữ số thời gian", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  const own = await open(page, DOCS, "Video mẫu, cỡ lg")
  /** Núm lọt ra ngoài rãnh bao nhiêu px ở mỗi bên. */
  const outside = (name: string) =>
    own.getByRole("slider", { name }).evaluate((input) => {
      const root = input.closest("[data-slot=slider]")!
      const thumb = root
        .querySelector("[data-slot=slider-thumb]")!
        .getBoundingClientRect()
      const track = root
        .querySelector("[data-slot=slider-track]")!
        .getBoundingClientRect()
      return Math.max(
        0,
        Math.round(track.left - thumb.left),
        Math.round(thumb.right - track.right)
      )
    })
  for (const name of ["Seek", "Volume"]) {
    const slider = own.getByRole("slider", { name })
    for (const key of ["Home", "End"]) {
      await slider.focus()
      await page.keyboard.press(key)
      await expect(slider).toHaveAttribute(
        "aria-valuenow",
        (await slider.getAttribute(key === "Home" ? "min" : "max"))!
      )
      expect(await outside(name), `${name} ${key}`).toBe(0)
    }
  }
})

test("thanh điều khiển vừa khung ở điện thoại", async ({ page }) => {
  for (const width of [393, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(DOCS)
    await ready(page)
    const bars = page.locator("[data-slot=video-actions-bar]")
    await expect(bars).toHaveCount(4)
    const out = await bars.evaluateAll((els) =>
      els.flatMap((bar) => {
        const box = bar.getBoundingClientRect()
        const controls = [
          ...bar.querySelectorAll<HTMLElement>(
            "button, [data-slot=slider], [data-slot=video-time]"
          ),
        ].filter((el) => el.checkVisibility())
        const rects = controls
          .map((el) => el.getBoundingClientRect())
          .sort((a, b) => a.left - b.left)
        return [
          ...(bar.scrollWidth > bar.clientWidth
            ? [`thanh tràn ${bar.scrollWidth - bar.clientWidth}`]
            : []),
          ...rects
            .filter((r) => r.left < box.left - 1 || r.right > box.right + 1)
            .map(
              (r) =>
                `ra ngoài khung ${Math.round(r.left)} đến ${Math.round(r.right)}`
            ),
          ...rects
            .slice(1)
            .flatMap((r, i) =>
              r.left < rects[i].right - 1
                ? [`đè nhau ở ${Math.round(r.left)}`]
                : []
            ),
        ]
      })
    )
    expect(out, `rộng ${width}`).toEqual([])
    // Ở khung hẹp vẫn phát, tắt tiếng, tua và mở toàn màn hình được.
    const own = page.getByRole("group", { name: "Video mẫu, cỡ lg" })
    for (const name of ["Play", "Mute", "Full screen"])
      await expect(button(own, name).last()).toBeVisible()
    await expect(own.getByRole("slider", { name: "Seek" })).toHaveCount(1)
  }
})

test.describe("trên điện thoại", () => {
  test.use({
    viewport: { width: 390, height: 800 },
    hasTouch: true,
    isMobile: true,
  })

  test(
    "kéo thanh tiến độ bằng ngón tay: ảnh chỉ hiện khi đang chạm, trang không cuộn",
    { tag: "@chromium" },
    async ({ page }) => {
      const own = await open(page, DOCS, SAMPLE)
      const seek = await track(own)
      const cdp = await page.context().newCDPSession(page)
      const touch = (type: string, points: { x: number; y: number }[]) =>
        cdp.send("Input.dispatchTouchEvent", {
          type: type as "touchStart",
          touchPoints: points,
        })
      const scrolled = await page.evaluate(() => window.scrollY)
      await touch("touchStart", [{ x: seek.x(1.3), y: seek.y }])
      await expect(part(own, "preview-time")).toHaveText("00:0100:12")
      for (let step = 1; step <= 10; step++) {
        await touch("touchMove", [
          { x: seek.x(1.3 + step * 0.52), y: seek.y - step * 6 },
        ])
        await page.waitForTimeout(16)
      }
      await expect.poll(() => now(own)).toBeCloseTo(6.5, 1)
      await expect.poll(() => tile(own)).toBe(6)
      expect(await thumb(own)).toBeCloseTo(seek.x(6.5), 0)
      await touch("touchEnd", [])
      await expect(part(own, "preview")).toHaveCount(0)
      await arrived(own, 6.5)
      expect(await page.evaluate(() => window.scrollY)).toBe(scrolled)
    }
  )

  test(
    "chạm vào nút rồi vuốt để cuộn trang: thanh vẫn tự ẩn",
    { tag: "@chromium" },
    async ({ page }) => {
      await page.clock.install()
      const own = await open(page, DOCS, SAMPLE)
      await endless(own)
      const bar = part(own, "actions-bar")
      await bigPlay(own).tap()
      await expect.poll(() => playing(own)).toBe(true)
      const mute = (await button(own, "Mute").boundingBox())!
      const cdp = await page.context().newCDPSession(page)
      const from = await page.evaluate(() => window.scrollY)
      for (const [type, dy] of [
        ["touchStart", 0],
        ["touchMove", -20],
        ["touchMove", -60],
        ["touchMove", -100],
        ["touchEnd", 0],
      ] as const) {
        await cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints:
            type === "touchEnd"
              ? []
              : [{ x: mute.x + 16, y: mute.y + 16 + dy }],
        })
        await page.waitForTimeout(30)
      }
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBeGreaterThan(from)
      expect(await muted(own)).toBe(false)
      await expect(bar).toHaveCSS("opacity", "1")
      await page.clock.fastForward(3500)
      await expect(bar).toHaveCSS("opacity", "0")
    }
  )

  test("chạm lúc thanh đang ẩn: chỉ hiện thanh, không bấm trúng nút không thấy", async ({
    page,
  }) => {
    await page.clock.install()
    const own = await open(page, DOCS, SAMPLE)
    await endless(own)
    const bar = part(own, "actions-bar")
    await bigPlay(own).tap()
    await expect.poll(() => playing(own)).toBe(true)
    await expect(bar).toHaveCSS("opacity", "1")
    await page.clock.fastForward(3500)
    await expect(bar).toHaveCSS("opacity", "0")

    const mute = (await button(own, "Mute").boundingBox())!
    await page.touchscreen.tap(mute.x + 16, mute.y + 16)
    await expect(bar).toHaveCSS("opacity", "1")
    expect(await muted(own)).toBe(false)
    expect(await playing(own)).toBe(true)
    // Đang thấy nút thì chạm là bấm; xong lại tự ẩn.
    await page.touchscreen.tap(mute.x + 16, mute.y + 16)
    await expect.poll(() => muted(own)).toBe(true)
    await page.clock.fastForward(3500)
    await expect(bar).toHaveCSS("opacity", "0")

    const box = (await own.boundingBox())!
    await page.touchscreen.tap(box.x + 50, box.y + 50)
    await expect(bar).toHaveCSS("opacity", "1")
    expect(await playing(own)).toBe(true)
    await page.touchscreen.tap(box.x + 50, box.y + 50)
    await expect.poll(() => playing(own)).toBe(false)
  })
})

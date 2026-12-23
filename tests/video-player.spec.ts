import { expect, test } from "@playwright/test"

// Video player (docs/mapping/video-player.md): số đo theo Figma; phát, dừng bằng nút và phím; tắt tiếng; tua; phụ đề.

const PAGE = "/docs/components/video-player"

test("video player: khung theo size, bo 12, nút phát 64, nút 32, lề thanh điều khiển", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const players = page.locator("[data-slot=video-player]")
  const geo = await players.evaluateAll((els) => els.map((e) => [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)]))
  expect(geo).toEqual([[320, 180], [560, 315], [720, 405]])
  await expect(players.first()).toHaveCSS("border-top-left-radius", "12px")
  const overlay = players.nth(1).getByRole("button", { name: "Play" }).first()
  expect(await overlay.evaluate((e) => e.getBoundingClientRect().width)).toBe(64)
  const bars = page.locator("[data-slot=video-actions-bar]")
  const pad = await bars.evaluateAll((els) => els.map((e) => { const s = getComputedStyle(e); return [s.paddingTop, s.paddingLeft, s.paddingBottom] }))
  expect(pad).toEqual([["24px", "4px", "4px"], ["40px", "20px", "16px"], ["48px", "32px", "24px"]])
  const btn = bars.nth(2).getByRole("button", { name: "Full screen" })
  expect(await btn.evaluate((e) => e.getBoundingClientRect().width)).toBe(32)
  // sm không có thanh tiến độ; lg có thanh âm lượng 44 và nút tốc độ.
  await expect(bars.nth(0).getByRole("slider")).toHaveCount(0)
  await expect(bars.nth(2).getByRole("slider", { name: "Volume" })).toHaveCount(1)
  await expect(bars.nth(2).getByRole("button", { name: /Playback speed 1×/ })).toBeVisible()
})

test("video player: phát, dừng, phím Space và M, tua, phụ đề", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const player = page.locator("[data-slot=video-player]").nth(1)
  const video = player.locator("video")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(0)
  await expect(player.locator("[data-slot=video-remaining]")).toHaveText("-00:12")

  await player.locator("[data-slot=video-overlay]").getByRole("button", { name: "Play" }).click()
  await expect(player.locator("[data-slot=video-overlay]")).toHaveCount(0)
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true)
  const pause = player.getByRole("button", { name: "Pause" })
  await pause.focus()
  await pause.press("Enter")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)

  // Phím trên khung (không phải trên nút): Space phát, M tắt tiếng.
  await player.evaluate((e) => (e as HTMLElement).setAttribute("tabindex", "-1"))
  await player.focus()
  await page.keyboard.press("m")
  await expect(player.getByRole("button", { name: "Unmute" })).toBeVisible()
  await page.keyboard.press(" ")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true)
  await page.keyboard.press("k")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)

  const seek = player.getByRole("slider", { name: "Seek" })
  await seek.focus()
  await page.keyboard.press("PageUp")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => Math.round(v.currentTime))).toBeGreaterThanOrEqual(5)
  await expect(seek).toHaveAttribute("aria-valuetext", /^00:0[5-9] \/ 00:12$/)

  const cc = player.getByRole("button", { name: "Turn on captions" })
  await cc.click()
  await expect(player.getByRole("button", { name: "Turn off captions" })).toHaveAttribute("aria-pressed", "true")
  expect(await video.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode)).toBe("showing")
})

test("video player: núm tua và núm âm lượng nằm gọn trong rãnh ở hai đầu, không chạm chữ số thời gian", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const player = page.locator("[data-slot=video-player]").last()
  const video = player.locator("video")
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(0)
  /** Núm lọt ra ngoài rãnh bao nhiêu px ở mỗi bên. */
  const outside = (name: string) =>
    player.getByRole("slider", { name }).evaluate((input) => {
      const root = input.closest("[data-slot=slider]")!
      const thumb = root.querySelector("[data-slot=slider-thumb]")!.getBoundingClientRect()
      const track = root.querySelector("[data-slot=slider-track]")!.getBoundingClientRect()
      return Math.max(0, Math.round(track.left - thumb.left), Math.round(thumb.right - track.right))
    })
  for (const name of ["Seek", "Volume"]) {
    const slider = player.getByRole("slider", { name })
    for (const key of ["Home", "End"]) {
      await slider.focus()
      await page.keyboard.press(key)
      await expect(slider).toHaveAttribute("aria-valuenow", (await slider.getAttribute(key === "Home" ? "min" : "max"))!)
      expect(await outside(name), `${name} ${key}`).toBe(0)
    }
  }
})

test("video player: thanh điều khiển vừa khung ở điện thoại", async ({ page }) => {
  for (const width of [393, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(PAGE)
    await page.waitForLoadState("networkidle")
    const bars = page.locator("[data-slot=video-actions-bar]")
    await expect(bars).toHaveCount(3)
    const out = await bars.evaluateAll((els) =>
      els.flatMap((bar) => {
        const box = bar.getBoundingClientRect()
        const controls = [...bar.querySelectorAll<HTMLElement>("button, [data-slot=slider], [data-slot=video-time]")].filter((e) => e.checkVisibility())
        const rects = controls.map((e) => e.getBoundingClientRect()).sort((a, b) => a.left - b.left)
        return [
          ...(bar.scrollWidth > bar.clientWidth ? [`thanh tràn ${bar.scrollWidth - bar.clientWidth}`] : []),
          ...rects.filter((r) => r.left < box.left - 1 || r.right > box.right + 1).map((r) => `ra ngoài khung ${Math.round(r.left)} đến ${Math.round(r.right)}`),
          ...rects.slice(1).flatMap((r, i) => (r.left < rects[i].right - 1 ? [`đè nhau ở ${Math.round(r.left)}`] : [])),
        ]
      })
    )
    expect(out, `rộng ${width}`).toEqual([])
    // Ở khung hẹp vẫn phát, tắt tiếng, tua và mở toàn màn hình được.
    const player = page.locator("[data-slot=video-player]").last()
    for (const name of ["Play", "Mute", "Full screen"]) await expect(player.getByRole("button", { name }).last()).toBeVisible()
    await expect(player.getByRole("slider", { name: "Seek" })).toHaveCount(1)
  }
})

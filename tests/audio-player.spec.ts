import { expect, test } from "@playwright/test"

import { logEvents, saveEvents } from "./event-log"
import { ready } from "./hydrated"

// Audio player: tên, thanh tua, phát dừng, một trình phát một lúc, tốc độ, dạng sóng co theo khung.

test.beforeEach(({ page }) => logEvents(page))
test.afterEach(({ page }, info) => saveEvents(page, info))

test("audio player: tên, số đo, tua bằng phím", async ({ page }) => {
  await page.goto("/docs/components/audio-player")
  await ready(page)
  const player = page.getByRole("group", { name: "Weekly update" })
  await expect(player.locator("[data-slot=audio-waveform]")).toHaveCSS(
    "height",
    "32px"
  )
  const seek = player.getByRole("slider", { name: "Seek" })
  await expect(seek).toHaveAttribute("aria-valuetext", "0:00 of 0:14")
  await seek.focus()
  await page.keyboard.press("ArrowRight")
  await expect(seek).toHaveAttribute("aria-valuetext", "0:05 of 0:14")
  await expect(player.locator("[data-slot=audio-time]")).toHaveText("0:05")
  const played = await player
    .locator("[data-slot=audio-waveform] [data-played]")
    .count()
  const all = await player.locator("[data-slot=audio-waveform] > span").count()
  expect(played / all).toBeGreaterThan(0.3)
  expect(played / all).toBeLessThan(0.42)
  await page.keyboard.press("End")
  await expect(seek).toHaveAttribute("aria-valuetext", /^0:14 of 0:14$/)
  await page.keyboard.press("Home")
  await expect(seek).toHaveAttribute("aria-valuetext", "0:00 of 0:14")
})

test("audio player: phát, dừng, phát trình khác thì dừng, tốc độ, tắt tiếng", async ({
  page,
}) => {
  await page.goto("/docs/components/audio-player")
  await ready(page)
  const first = page.getByRole("group", { name: "Weekly update" })
  const second = page.getByRole("group", { name: "Podcast episode" })
  await first.getByRole("button", { name: "Play", exact: true }).click()
  await expect(first.getByRole("button", { name: "Pause" })).toBeVisible()
  await expect
    .poll(() =>
      first.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)
    )
    .toBeGreaterThan(0.2)
  await second.getByRole("button", { name: "Play", exact: true }).click()
  await expect(second.getByRole("button", { name: "Pause" })).toBeVisible()
  await expect(
    first.getByRole("button", { name: "Play", exact: true })
  ).toBeVisible()
  await second.getByRole("button", { name: "Pause" }).click()
  await expect(second.locator("audio")).toHaveJSProperty("paused", true)

  await first.getByRole("button", { name: "Playback speed 1×" }).click()
  await expect(
    first.getByRole("button", { name: "Playback speed 1.25×" })
  ).toBeVisible()
  await expect(first.locator("audio")).toHaveJSProperty("playbackRate", 1.25)
  await first.getByRole("button", { name: "Mute" }).click()
  await expect(first.getByRole("button", { name: "Unmute" })).toBeVisible()
})

test("audio player: đọc sóng từ tệp, tệp sai báo lỗi, khung hẹp không tràn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto("/docs/components/audio-player")
  await ready(page)
  const input = page.locator('main input[type="file"]')
  await input.setInputFiles({
    name: "notes.mp3",
    mimeType: "audio/mpeg",
    buffer: Buffer.from("not audio"),
  })
  await expect(
    page.getByText("This file can't be read. Choose an audio file.", {
      exact: true,
    })
  ).toBeVisible()
  await input.setInputFiles("public/examples/sample-audio.mp3")
  const player = page.getByRole("group", { name: "sample-audio.mp3" })
  await expect(player.getByRole("slider", { name: "Seek" })).toHaveAttribute(
    "aria-valuetext",
    "0:00 of 0:14"
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true)
})

test("audio player: đổi tệp khi đang phát thì dừng, giữ tốc độ đã chọn", async ({
  page,
}) => {
  await page.goto("/docs/components/audio-player")
  await ready(page)
  const player = page.getByRole("group", { name: "Weekly update" })
  const audio = player.locator("audio")
  await player.getByRole("button", { name: "Playback speed 1×" }).click()
  await player.getByRole("button", { name: "Play", exact: true }).click()
  await expect
    .poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime))
    .toBeGreaterThan(0.2)
  await audio.evaluate((a: HTMLAudioElement) => {
    a.src = "/examples/sample-audio.mp3?b"
  })
  await expect(
    player.getByRole("button", { name: "Play", exact: true })
  ).toBeVisible()
  await expect(player.getByRole("slider", { name: "Seek" })).toHaveAttribute(
    "aria-valuetext",
    "0:00 of 0:14"
  )
  await expect(audio).toHaveJSProperty("playbackRate", 1.25)
})

// Bộ test chạy trên Chrome là chính, nên giả lại hai chỗ Firefox báo khác.
test("audio player: tua tới cuối lúc đang dừng thì đứng ở cuối dù có ended, phát hết bài thì về đầu, có error mà vẫn chạy thì vẫn là nút dừng", async ({
  page,
}) => {
  await page.goto("/docs/components/audio-player")
  await ready(page)
  const player = page.getByRole("group", { name: "Weekly update" })
  const audio = player.locator("audio")
  const seek = player.getByRole("slider", { name: "Seek" })
  const play = player.getByRole("button", { name: "Play", exact: true })
  const pause = player.getByRole("button", { name: "Pause" })

  const seekToEnd = async (late: string[] = []) => {
    await seek.focus()
    await page.keyboard.press("End")
    await expect(seek).toHaveAttribute("aria-valuetext", "0:14 of 0:14")
    await audio.evaluate((a, types) => {
      for (const type of types) a.dispatchEvent(new Event(type))
    }, late.concat("ended"))
    await expect(audio).toHaveJSProperty("currentTime", 14)
    await expect(seek).toHaveAttribute("aria-valuetext", "0:14 of 0:14")
    await page.keyboard.press("Home")
  }
  await seekToEnd()
  await play.click()
  await pause.click()
  await seekToEnd()

  // Máy bận: sự kiện pause tới sau cú tua, ở đây là không tới luôn.
  await play.click()
  await audio.evaluate((a) =>
    window.addEventListener(
      "pause",
      (event) => event.target === a && event.stopPropagation(),
      { capture: true, once: true }
    )
  )
  await pause.click()
  await seekToEnd()
  // Bận hơn nữa: cả sự kiện play cũng tới sau cú tua.
  await seekToEnd(["play"])

  await play.click()
  await audio.evaluate((a) => void a.dispatchEvent(new Event("error")))
  await expect(pause).toBeVisible()
  await audio.evaluate((a: HTMLAudioElement) => {
    a.currentTime = 13.7
  })
  await expect(play).toBeVisible()
  await expect(seek).toHaveAttribute("aria-valuetext", "0:00 of 0:14")
  await expect(audio).toHaveJSProperty("currentTime", 0)
})

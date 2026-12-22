import { expect, test } from "@playwright/test"

// Hành vi Spinner (không phụ thuộc điểm ảnh): vai trò, tên, cỡ vòng, nét, nhãn, chế độ giảm chuyển động.
// Số đo: docs/mapping/spinner.md.

test("spinner: role status, tên mặc định Loading, có nhãn thì tên lấy từ nhãn", async ({
  page,
}) => {
  await page.goto("/docs/components/spinner")
  await page.waitForLoadState("networkidle")
  const plain = page.locator('section[aria-labelledby="variant"] [data-slot="spinner"]').first()
  await expect(plain).toHaveAttribute("role", "status")
  await expect(plain).toHaveAttribute("aria-label", "Loading")
  const labelled = page.locator('section[aria-labelledby="label"] [data-slot="spinner"]').first()
  await expect(labelled).not.toHaveAttribute("aria-label", /.*/)
  await expect(labelled).toHaveAccessibleName(/Loading/)
  await expect(page.locator('[data-slot="spinner-graphic"]').first()).toHaveAttribute(
    "aria-hidden",
    "true"
  )
})

test("spinner: cỡ sm, md, lg, xl là 32, 48, 56, 64 px; nét 4, 6, 6, 8", async ({
  page,
}) => {
  await page.goto("/docs/components/spinner")
  await page.waitForLoadState("networkidle")
  const got = await page
    .locator('section[aria-labelledby="size"] [data-slot="spinner-graphic"][data-variant="line-simple"]')
    .evaluateAll((els) =>
      els.map((e) => [
        // Đo width tính được: vòng đang quay làm khung bao lớn hơn.
        parseFloat(getComputedStyle(e).width),
        Number(e.querySelector("circle")?.getAttribute("stroke-width")),
      ])
    )
  expect(got).toEqual([
    [32, 4],
    [48, 6],
    [56, 6],
    [64, 8],
  ])
})

test("spinner: line-spinner không có rãnh; line-simple có rãnh", async ({ page }) => {
  await page.goto("/docs/components/spinner")
  await page.waitForLoadState("networkidle")
  const count = (v: string) =>
    page
      .locator(`section[aria-labelledby="variant"] [data-variant="${v}"] circle`)
      .count()
  expect(await count("line-simple")).toBe(2)
  expect(await count("line-spinner")).toBe(1)
})

test("spinner: giảm chuyển động thì quay chậm 3 s thay vì dừng hẳn", async ({
  browser,
}) => {
  for (const [motion, dur] of [
    ["no-preference", "1s"],
    ["reduce", "3s"],
  ] as const) {
    const ctx = await browser.newContext({ reducedMotion: motion })
    const page = await ctx.newPage()
    await page.goto("/docs/components/spinner")
    await page.waitForLoadState("networkidle")
    const d = await page
      .locator('[data-slot="spinner-graphic"]')
      .first()
      .evaluate((e) => getComputedStyle(e).animationDuration)
    expect(d).toBe(dur)
    await ctx.close()
  }
})

test("spinner: Button loading dùng Spinner inline 1em theo màu chữ", async ({ page }) => {
  await page.goto("/docs/components/spinner")
  await page.waitForLoadState("networkidle")
  const g = page.locator(
    'section[aria-labelledby="button"] [data-slot="button"] [data-slot="button-icon"]'
  ).first()
  await expect(g).toHaveAttribute("data-slot", "button-icon")
  const ok = await g.evaluate((e) => {
    const btn = e.closest('[data-slot="button"]') as HTMLElement
    const arc = e.querySelectorAll("circle")[1]
    return getComputedStyle(arc).stroke === getComputedStyle(btn).color
  })
  expect(ok).toBe(true)
})

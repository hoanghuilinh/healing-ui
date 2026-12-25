// Docs cho máy đọc (scripts/docs-build.ts): bản Markdown của mọi trang, llms.txt, blocks.md; và mã của từng ví dụ trên website.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { expect, test, type APIRequestContext } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { DOCS_PAGES, SITE_URL } from "../src/lib/site"
import { PAGES } from "./pages"

const EXAMPLES = join(import.meta.dirname, "../src/lib/generated/examples")
const COMPONENT_PAGES = DOCS_PAGES.filter((path) =>
  path.startsWith("/docs/components/")
)

/** Làm từng nhóm nhỏ: gửi vài trăm yêu cầu một lúc thì server chậm hơn hạn chờ. */
async function each<T, R>(
  items: readonly T[],
  run: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = []
  for (let i = 0; i < items.length; i += 20)
    results.push(...(await Promise.all(items.slice(i, i + 20).map(run))))
  return results
}

const text = async (request: APIRequestContext, path: string) => {
  const response = await request.get(path)
  expect(response.status(), path).toBe(200)
  return response.text()
}

const markdownPages = (request: APIRequestContext) =>
  each(DOCS_PAGES, async (path) => ({
    path,
    markdown: await text(request, `${path}.md`),
  }))

test("mọi trang docs có bản Markdown, và trang HTML chỉ tới bản đó", async ({
  request,
}) => {
  const type = (await request.get("/docs.md")).headers()["content-type"]
  // Thiếu bảng mã thì trình duyệt đọc sai chữ có dấu.
  expect(type.toLowerCase()).toBe("text/markdown; charset=utf-8")
  for (const { path, markdown } of await markdownPages(request)) {
    expect.soft(markdown, path).toMatch(/^# \S/)
    expect.soft(markdown, path).toContain(`Trang gốc: ${SITE_URL}${path}\n`)
  }
  await each(DOCS_PAGES, async (path) => {
    expect
      .soft(await text(request, path), path)
      .toMatch(
        new RegExp(
          `<link(?=[^>]* rel="alternate")(?=[^>]* type="text/markdown")[^>]* href="${path}\\.md"`
        )
      )
  })
})

test("trang component dạng Markdown đủ lệnh cài, cách dùng, ví dụ, bảng props", async ({
  request,
}) => {
  await each(COMPONENT_PAGES, async (path) => {
    const markdown = await text(request, `${path}.md`)
    expect.soft(markdown, path).toContain("npx shadcn@latest add @healing/")
    for (const title of ["Usage", "Examples", "API Reference"])
      expect.soft(markdown, path).toMatch(new RegExp(`^## ${title}$`, "m"))
    // Mỗi ví dụ là một mục có khung mã.
    const examples = markdown
      .split(/^## /m)
      .find((s) => s.startsWith("Examples"))
    for (const example of examples!.split(/^### /m).slice(1))
      expect.soft(example, path).toContain("```")
  })
})

test("mọi link trong llms.txt, blocks.md và các trang Markdown mở được", async ({
  request,
}) => {
  const files = [
    await text(request, "/llms.txt"),
    await text(request, "/blocks.md"),
    ...(await markdownPages(request)).map((page) => page.markdown),
  ]
  const links = new Set(
    files.flatMap((file) =>
      [...file.matchAll(/\]\((https:[^)\s]+)\)/g)].map((m) => m[1])
    )
  )
  const own = [...links]
    .filter((link) => link.startsWith(SITE_URL))
    .map((link) => link.slice(SITE_URL.length).replace(/#.*/, ""))
  // Mọi trang docs đều có trong mục lục.
  for (const path of DOCS_PAGES)
    if (path !== "/docs/components") expect.soft(own).toContain(`${path}.md`)
  await each([...new Set(own)], async (path) => {
    expect.soft((await request.get(path || "/")).status(), path).toBe(200)
  })
})

test("sitemap.xml có mọi trang công khai, robots.txt chỉ tới nó", async ({
  request,
}) => {
  const listed = [
    ...(await text(request, "/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((m) => m[1].slice(SITE_URL.length))
  expect(listed.sort()).toEqual(
    PAGES.filter((path) => !BLOCK_VIEW_PAGES.includes(path)).sort()
  )
  expect(await text(request, "/robots.txt")).toContain(
    `Sitemap: ${SITE_URL}/sitemap.xml`
  )
})

test("bản cho máy đọc không lẫn ghi chú nội bộ hay chữ hỏng", async ({
  request,
}) => {
  const files = [
    { path: "/llms.txt", markdown: await text(request, "/llms.txt") },
    { path: "/blocks.md", markdown: await text(request, "/blocks.md") },
    ...(await markdownPages(request)),
  ]
  const found = (text: string, wrong: RegExp) =>
    [...text.matchAll(wrong)].map((m) =>
      text.slice(Math.max(0, m.index - 40), m.index + 40)
    )
  for (const { path, markdown } of files) {
    expect
      .soft(
        found(
          markdown,
          /\b(FB|CS)-\d|docs\/mapping|HANDOFF|(?<!Hoàng )Linh duyệt|\[object |\u2014/g
        ),
        path
      )
      .toEqual([])
    // Ngoài khung mã: thẻ chưa đổi thành Markdown, giá trị rỗng in ra thành chữ.
    const prose = markdown
      .replace(/^(`{3,})[\s\S]*?^\1$/gm, "")
      .replace(/``.*?``|`[^`\n]*`/g, "")
    expect
      .soft(found(prose, /[|:] undefined( \||$)|(?<!\\)<[\p{L}/]/gmu), path)
      .toEqual([])
  }
})

test("mỗi ví dụ trên website có mã của chính nó", async ({ request }) => {
  const slugs = readdirSync(EXAMPLES).map((file) => file.replace(".json", ""))
  // Đủ trang: thiếu một trang là bộ sinh bỏ sót, không phải trang đó không có ví dụ.
  expect(slugs.sort()).toEqual(
    COMPONENT_PAGES.map((path) => path.split("/").pop()!).sort()
  )
  await each(slugs, async (slug) => {
    const codes = Object.keys(
      JSON.parse(readFileSync(join(EXAMPLES, `${slug}.json`), "utf8"))
    )
    const page = await text(request, `/docs/components/${slug}`)
    expect
      .soft(page.split("<details data-example-code").length - 1, slug)
      .toBe(codes.length)
  })
})

test("Xem mã: mở bằng phím, đúng mã của ví dụ, chép được", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/docs/components/slider")
  await page.waitForLoadState("networkidle")
  const codes = JSON.parse(readFileSync(join(EXAMPLES, "slider.json"), "utf8"))
  const example = page.locator("section[aria-labelledby=range]")
  const button = example.locator("summary")
  const code = example.locator("pre")
  // Nhiều nút giống nhau trên một trang: tên có thêm tiêu đề của ví dụ.
  await expect(button).toHaveText(/^Xem mã: \S/)
  await expect(code).toBeHidden()

  await button.focus()
  await page.keyboard.press("Enter")
  await expect(code).toBeVisible()
  await expect(code).toHaveText(codes.range, { useInnerText: true })
  await page.keyboard.press("Tab")
  await expect(code).toBeFocused()

  await example.getByRole("button", { name: "Chép code" }).click()
  await expect(example.getByRole("status")).toHaveText("Đã chép vào bộ nhớ tạm")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    codes.range
  )

  await button.focus()
  await page.keyboard.press("Space")
  await expect(code).toBeHidden()
})

test("Xem mã dài: khung mã cuộn bên trong, không đẩy trang", async ({
  page,
}) => {
  await page.goto("/docs/components/event-calendar")
  const details = page.locator("details[data-example-code]").first()
  await details.locator("summary").click()
  const code = details.locator("pre")
  await expect(code).toBeVisible()
  const { height, inner } = await code.evaluate((el) => ({
    height: el.getBoundingClientRect().height,
    inner: el.scrollHeight,
  }))
  expect(inner).toBeGreaterThan(1000)
  expect(height).toBeLessThanOrEqual(page.viewportSize()!.height * 0.7 + 1)
})

test("Chép bản Markdown: cả trang vào bộ nhớ tạm; mất mạng thì mở trang Markdown", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/docs/components/slider")
  await page.waitForLoadState("networkidle")
  const markdown = await (
    await page.request.get("/docs/components/slider.md")
  ).text()
  const copy = page.getByRole("button", { name: "Chép bản Markdown" })
  await copy.click()
  await expect(
    page.getByRole("status").filter({ hasText: "Đã chép vào bộ nhớ tạm" })
  ).toHaveCount(1)
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    markdown
  )
  await expect(
    page.getByRole("link", { name: "Mở bản Markdown" })
  ).toHaveAttribute("href", "/docs/components/slider.md")

  await page.evaluate(() => {
    window.fetch = () => Promise.reject(new Error("mất mạng"))
  })
  await copy.click()
  await expect(page).toHaveURL(/\/docs\/components\/slider\.md$/)
})

import { expect, test } from "@playwright/test"

import { BLOCK_GROUP_PAGES } from "../src/lib/blocks"
import { DOCS_PAGES, SITE_DESCRIPTION, SITE_URL } from "../src/lib/site"

const PATHS = [
  "/",
  ...DOCS_PAGES,
  "/blocks",
  ...BLOCK_GROUP_PAGES,
  "/charts",
  "/typeset",
  "/create",
]

// Dán link một trang vào tin nhắn, hay thấy nó trong kết quả tìm kiếm, phải đọc được trang đó nói về gì.
test("mỗi trang có tên, câu giới thiệu riêng và đường dẫn chuẩn", async ({
  request,
}) => {
  test.slow()
  const seen = new Map<string, string>()
  for (const path of PATHS) {
    const html = await (await request.get(path)).text()
    const meta = (key: string) =>
      html.match(
        new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`)
      )?.[1]
    const link = (rel: string) =>
      html.match(new RegExp(`<link rel="${rel}"[^>]* href="([^"]*)"`))?.[1]

    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""
    expect(title, path).toMatch(
      path === "/" ? /^Healing UI$/ : /.+ · Healing UI$/
    )
    expect(seen.get(title), `${path}: trùng tên trang`).toBeUndefined()
    seen.set(title, path)

    const description = meta("description") ?? ""
    expect(description.length, path).toBeGreaterThan(30)
    // Dấu Markdown còn sót, hoặc còn dùng câu chung của cả website.
    expect(description, path).not.toMatch(/`|\]\(|\*\*/)
    if (path !== "/") expect(description, path).not.toBe(SITE_DESCRIPTION)
    expect(
      seen.get(description),
      `${path}: trùng câu giới thiệu`
    ).toBeUndefined()
    seen.set(description, path)

    expect(meta("og:title"), path).toBe(title)
    expect(meta("og:description"), path).toBe(description)
    expect(meta("og:image"), path).toMatch(/^https:/)
    expect(new URL(link("canonical")!).href, path).toBe(
      new URL(path, SITE_URL).href
    )
  }
})

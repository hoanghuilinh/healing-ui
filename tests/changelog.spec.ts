import { expect, test, type Page } from "@playwright/test"

import { SITE_URL } from "../src/lib/site"
import { ready } from "./hydrated"

// Trang Changelog, và RSS mà scripts/docs-build.ts viết từ chính trang đó.

const PATH = "/docs/changelog"

/** Các mục đang hiện trên trang, từ trên xuống. */
const entries = (page: Page) =>
  page.locator("main section[aria-labelledby]").evaluateAll((sections) =>
    sections.map((section) => {
      const heading = section.querySelector("h2")!
      const time = section.querySelector("time")!
      return {
        id: heading.id,
        title: heading.textContent,
        day: time.dateTime,
        shown: time.textContent,
      }
    })
  )

test("mục mới ở trên, ngày đọc được cả bằng máy, mỗi mục một địa chỉ", async ({
  page,
}) => {
  await page.goto(PATH)
  const list = await entries(page)
  expect(list.length).toBeGreaterThan(20)
  expect(new Set(list.map(({ id }) => id)).size).toBe(list.length)
  for (const { day, shown, title } of list) {
    expect(new Date(day).toISOString().slice(0, 10), title).toBe(day)
    expect(shown, title).toBe(day.split("-").reverse().join("/"))
  }
  const days = list.map(({ day }) => day)
  expect(days).toEqual(days.toSorted().reverse())
})

test("mọi link tới hướng dẫn mở đúng mục", async ({ page, request }) => {
  await page.goto(PATH)
  const links = await page
    .locator('main section a[href^="/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!))
  expect(links.length).toBeGreaterThan(40)
  const pages = Map.groupBy(new Set(links), (link) => link.replace(/#.*/, ""))
  for (const [path, targets] of pages) {
    const response = await request.get(path)
    expect.soft(response.status(), path).toBe(200)
    const html = await response.text()
    for (const target of targets) {
      const id = target.split("#")[1]
      if (id) expect.soft(html, target).toContain(` id="${id}"`)
    }
  }
})

test("RSS: đúng các mục của trang, link về từng mục, mô tả là chữ thường", async ({
  page,
  request,
}) => {
  const response = await request.get("/rss.xml")
  expect(response.status()).toBe(200)
  expect(response.headers()["content-type"]).toMatch(/\bxml\b/)
  await page.goto(PATH)
  const list = await entries(page)
  const feed = await page.evaluate(
    (xml) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml")
      const read = (parent: Element, name: string) =>
        Array.from(parent.children).find((child) => child.nodeName === name)
          ?.textContent
      const channel = doc.querySelector("channel")!
      return {
        broken: doc.querySelector("parsererror")?.textContent,
        link: read(channel, "link"),
        self: Array.from(channel.children)
          .find((child) => child.nodeName === "atom:link")
          ?.getAttribute("href"),
        built: read(channel, "lastBuildDate"),
        items: Array.from(doc.querySelectorAll("item"), (item) => ({
          title: read(item, "title"),
          link: read(item, "link"),
          guid: read(item, "guid"),
          day: read(item, "pubDate"),
          description: read(item, "description") ?? "",
        })),
      }
    },
    await response.text()
  )
  expect(feed.broken).toBeUndefined()
  expect(feed.link).toBe(`${SITE_URL}${PATH}`)
  expect(feed.self).toBe(`${SITE_URL}/rss.xml`)
  const date = (day: string) => new Date(day).toUTCString()
  expect(feed.built).toBe(date(list[0].day))
  expect(feed.items).toEqual(
    list.map(({ id, title, day }) => ({
      title,
      link: `${SITE_URL}${PATH}#${id}`,
      guid: `${SITE_URL}${PATH}#${id}`,
      day: date(day),
      description: expect.any(String),
    }))
  )
  for (const { title, description } of feed.items) {
    expect.soft(description.length, title!).toBeGreaterThan(20)
    // Còn dấu của Markdown, thẻ, hay ngày của mục là lấy nhầm.
    expect
      .soft(description, title!)
      .not.toMatch(/\]\(|\*\*|```|<\/?\w|\n- |^\d\d\/\d\d\/\d{4}/)
  }
})

test("trang nào cũng báo có RSS, trang Changelog có nút dẫn tới", async ({
  page,
}) => {
  for (const path of ["/", "/docs/components/button", "/blocks", PATH]) {
    await page.goto(path)
    const feed = page.locator(
      'head link[rel="alternate"][type="application/rss+xml"]'
    )
    await expect(feed, path).toHaveAttribute("href", "/rss.xml")
    await expect(feed, path).toHaveAttribute("title", "Healing UI Changelog")
  }
  await expect(
    page.getByRole("link", { name: "Theo dõi qua RSS" })
  ).toHaveAttribute("href", "/rss.xml")
})

test("trang chủ báo tin mới nhất, bấm vào là tới trang Changelog", async ({
  page,
}) => {
  await page.goto(PATH)
  const [newest] = await entries(page)
  await page.goto("/")
  await ready(page)
  const news = page.getByRole("main").getByRole("link", { name: /^Mới / })
  await expect(news).toContainText(newest.title)
  await news.click()
  await expect(page).toHaveURL(new RegExp(`${PATH}$`))
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Changelog")
})

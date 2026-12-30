// Bài thử của check:rules: với từng module trong scripts/lib/check, cài tạm một lỗi đúng loại module đó kiểm,
// chạy check:rules và đòi phải báo đúng dòng; rồi bỏ lời gọi từng module, chốt chặn trong check-rules.ts phải báo.
// Mọi file thử được xoá hoặc hoàn lại kể cả khi lỗi giữa chừng.
// Lúc viết luật mới: thêm một chữ trong tên bài để chỉ chạy bài đó, ví dụ node scripts/check-rules-selftest.ts direction.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const SCRIPT = join(ROOT, "scripts/check-rules.ts")

function runCheck(): { code: number; out: string } {
  try {
    const out = execFileSync(process.execPath, ["--experimental-strip-types", SCRIPT], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    })
    return { code: 0, out }
  } catch (e) {
    const err = e as { status: number; stdout: string; stderr: string }
    return { code: err.status, out: `${err.stdout}${err.stderr}` }
  }
}

/** content: cả nội dung file (file mới thì xoá sau khi thử, file có sẵn thì hoàn lại); prepend, append: chèn vào đầu, cuối một file có sẵn rồi hoàn lại; swap: thay một đoạn của file có sẵn. reject: dòng không được báo (báo nhầm). */
type Case = { name: string; file: string; content?: string; prepend?: string; append?: string; swap?: [from: string, to: string]; expect: string[]; reject?: string[] }

const CASES: Case[] = [
  {
    name: "grep-rules: mã hex trong tsx",
    file: "src/components/_selftest.tsx",
    content: 'export const x = "#ff0000"\n',
    expect: ["_selftest.tsx:1  [Mã màu hex trong tsx (dùng token)]"],
  },
  {
    name: "grep-rules: class màu Tailwind và gạch ngang dài",
    file: "src/components/_selftest.tsx",
    content: `export const y = "text-red-500 ${"\u2014"}"\n`,
    expect: ["[Class màu Tailwind có sẵn (dùng token)]", "[Dấu gạch ngang dài]"],
  },
  {
    name: "grep-rules: breakpoint sm: không tồn tại (key sm: của object không tính)",
    file: "src/components/_selftest.tsx",
    content: 'export const z = { sm: "p-md sm:flex-row" }\n',
    expect: ["_selftest.tsx:1  [Breakpoint sm:, md:, lg:, xl: không tồn tại (dùng tablet:, desktop:)]"],
  },
  {
    name: "grep-rules: thẻ main thứ hai trong trang review",
    file: "src/app/(site)/review/_selftest.tsx",
    content: "export default function Page() {\n  return <main />\n}\n",
    expect: ["_selftest.tsx:2  [Thẻ main thứ hai (layout đã có main, dùng div)]"],
  },
  {
    name: "grep-rules: hỏi thẳng phần tử người dùng đưa vào (child của React.Children không tính)",
    file: "registry/healing/blocks/_selftest.tsx",
    content:
      "export const a = (icon) => React.cloneElement(icon, {})\nexport const b = (it) => isValidElement<{ a: Map<string, 1> }>(it)\nexport const c = (all) => React.Children.map(all, (child) => React.cloneElement(child, {}))\n",
    expect: ["_selftest.tsx:1  [Hỏi thẳng phần tử", "_selftest.tsx:2  [Hỏi thẳng phần tử"],
    reject: ["_selftest.tsx:3  [Hỏi thẳng phần tử"],
  },
  {
    name: "grep-rules: cuộn êm và giảm chuyển động tự viết",
    file: "registry/healing/blocks/_selftest.tsx",
    content:
      'export const a = () => scrollBy({ top: 9, behavior: "smooth" })\nexport const b = () => matchMedia("(prefers-reduced-motion: reduce)").matches\n',
    expect: ["_selftest.tsx:1  [Cuộn êm, giảm chuyển động tự viết", "_selftest.tsx:2  [Cuộn êm, giảm chuyển động tự viết"],
  },
  {
    name: "grep-rules: đọc giờ máy lúc vẽ",
    file: "registry/healing/ui/_selftest.tsx",
    content: "export const a = () => new Date()\nexport const b = () => Date.now()\nexport const c = () => new Date(2026, 0, 1)\n",
    expect: ["_selftest.tsx:1  [Đọc giờ máy", "_selftest.tsx:2  [Đọc giờ máy"],
    reject: ["_selftest.tsx:3  [Đọc giờ máy"],
  },
  {
    name: "grep-rules: toolbar không có phím mũi tên",
    file: "src/components/_selftest.tsx",
    content: 'export const a = <div role="toolbar" />\nexport const b = (\n  <div\n    role="toolbar"\n  />\n)\n// role="toolbar"\n',
    expect: ["_selftest.tsx:1  [role=\"toolbar\" không có phím", "_selftest.tsx:4  [role=\"toolbar\" không có phím"],
    reject: ["_selftest.tsx:7  [role"],
  },
  {
    name: "grep-rules: toolbar có toolbarKeys thì được",
    file: "src/components/_selftest.tsx",
    content: 'export const a = <div role="toolbar" onKeyDown={(e) => toolbarKeys(e)} />\nexport const hex = "#ff0000"\n',
    expect: ["_selftest.tsx:2  [Mã màu hex trong tsx (dùng token)]"],
    reject: ["_selftest.tsx:1  [role"],
  },
  {
    name: "grep-rules: thẻ button viết thẳng trong component",
    file: "registry/healing/ui/_selftest.tsx",
    content: "export const a = (\n  <button type=\"button\" />\n)\n// render={<button />} thì được\n",
    expect: ["_selftest.tsx:2  [Thẻ button viết thẳng"],
    reject: ["_selftest.tsx:4  [Thẻ button"],
  },
  {
    name: "grep-rules: finalFocus không hỏi focus đang ở đâu",
    file: "registry/healing/ui/_selftest.tsx",
    content: "export const a = <Menu finalFocus={button} />\nexport const b = <Menu finalFocus={() => button.current} />\nexport const c = <Menu finalFocus={finalFocus} />\n",
    expect: ["_selftest.tsx:1  [finalFocus giật focus", "_selftest.tsx:2  [finalFocus giật focus"],
    reject: ["_selftest.tsx:3  [finalFocus"],
  },
  {
    name: "grep-rules: khung nổi không theo chiều chữ",
    file: "registry/healing/ui/_selftest.tsx",
    content: "export const a = <Menu.Portal>{x}</Menu.Portal>\nexport const b = <Menu.Portal dir={dir}>{x}</Menu.Portal>\nexport const c = createPortal(x, document.body)\n",
    expect: ["_selftest.tsx:1  [Khung nổi không theo chiều chữ", "_selftest.tsx:3  [createPortal không theo chiều chữ"],
    reject: ["_selftest.tsx:2  [Khung nổi không"],
  },
  {
    name: "grep-rules: trình duyệt cũ (hàm quá mới, field-sizing không dự phòng, thanh cuộn ẩn thiếu cách của Safari)",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      'export const a = (el: Element) => el.checkVisibility()\nexport const b = URL.canParse("x")\nexport const c = "field-sizing-content"\nexport const d = "[scrollbar-width:none]"\nexport const e = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"\n',
    expect: [
      "_selftest.tsx:1  [Hàm trình duyệt quá mới",
      "_selftest.tsx:2  [Hàm trình duyệt quá mới",
      "_selftest.tsx:3  [field-sizing không có cách dự phòng",
      "_selftest.tsx:4  [Ẩn thanh cuộn mà Safari",
    ],
    reject: ["_selftest.tsx:5  [Ẩn thanh cuộn"],
  },
  {
    name: "grep-rules: giữ con trỏ tự viết, thanh trượt Base UI thiếu holdPointer",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      'import { Slider } from "@base-ui/react/slider"\nexport const a = (e) => e.currentTarget.setPointerCapture(e.pointerId)\nexport const b = <Slider.Control />\n',
    expect: ["_selftest.tsx:1  [Thanh trượt của Base UI", "_selftest.tsx:2  [Giữ con trỏ tự viết"],
  },
  {
    name: "grep-rules: hàm mà jsdom không có; gọi bằng ?.( hay qua lib thì được",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      "export const a = (e: Element) => e.scrollIntoView({ block: \"nearest\" })\nexport const b = () => new ResizeObserver(() => 1)\nexport const c = (id: string) => CSS.escape(id)\nexport const d = () => window.matchMedia(\"(hover: none)\").matches\nexport const e = (e: Element) => e.scrollIntoView?.({ block: \"nearest\" })\nexport const f = () => window.scrollTo(0, 0)\n",
    expect: ["_selftest.tsx:1  [Gọi thẳng hàm", "_selftest.tsx:2  [Gọi thẳng hàm", "_selftest.tsx:3  [Gọi thẳng hàm", "_selftest.tsx:4  [Gọi thẳng hàm"],
    reject: ["_selftest.tsx:5  [Gọi thẳng hàm", "_selftest.tsx:6  [Gọi thẳng hàm"],
  },
  {
    name: "grep-rules: thanh trượt Base UI có holdPointer thì được",
    file: "registry/healing/ui/_selftest.tsx",
    content: 'import { Slider } from "@base-ui/react/slider"\nexport const a = <Slider.Control onPointerDown={holdPointer} />\n',
    expect: [],
    reject: ["[Thanh trượt của Base UI"],
  },
  {
    name: "grep-rules: dấu ba chấm đi cùng plaintext; ::before thì được",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      'export const a = <span className="max-w-full truncate [unicode-bidi:plaintext]" />\nexport const b = <i className="before:truncate before:[unicode-bidi:plaintext]" />\nexport const c = <span className="[unicode-bidi:plaintext] min-w-0 truncate" />\n',
    expect: ["_selftest.tsx:1  [Chữ một dòng", "_selftest.tsx:3  [Chữ một dòng"],
    reject: ["_selftest.tsx:2  [Chữ một dòng"],
  },
  {
    name: "grep-rules: đọc giá trị của x.y++; đứng một mình, biến thường thì được",
    file: "registry/healing/blocks/_selftest.tsx",
    content:
      "export const a = () => {\n  const id = next.current++\n  next.current++\n  const b = `P-${all[0]--}`\n  let i = 0\n  const c = i++\n  const d = 'bg-(--x-y) a.b--c'\n}\n",
    expect: ["_selftest.tsx:2  [Đọc giá trị của x.y++", "_selftest.tsx:4  [Đọc giá trị của x.y++"],
    reject: ["_selftest.tsx:3  [Đọc giá trị", "_selftest.tsx:6  [Đọc giá trị", "_selftest.tsx:7  [Đọc giá trị"],
  },
  {
    name: "grep-rules: thẻ style, script chèn thêm, eval; ghi chú nhắc tới thì được",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      '// Không dùng thẻ <style>.\nexport const a = () => <style>{".x{}"}</style>\nexport const b = () => document.createElement("style")\nexport const c = (x: string) => eval(x)\n/** <script> */\nexport const d = <p style={{ width: 1 }} />\nexport const e = useEditor({})\n',
    expect: [
      "_selftest.tsx:2  [Thẻ style, script",
      "_selftest.tsx:3  [Thẻ style, script",
      "_selftest.tsx:4  [Thẻ style, script",
      "_selftest.tsx:7  [useEditor không tắt injectCSS",
    ],
    reject: ["_selftest.tsx:1  [Thẻ style", "_selftest.tsx:5  [Thẻ style", "_selftest.tsx:6  [Thẻ style"],
  },
  {
    name: "grep-rules: cao tối thiểu bằng màn hình cả trên giấy; có print:min-h thì được",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      'export const A = () => <i className="flex min-h-svh" />\nexport const B = () => <i className="flex min-h-svh print:min-h-0" />\nexport const C = () => <i className="desktop:min-h-screen desktop:print:min-h-120" />\n',
    expect: ["_selftest.tsx:1  [Cao tối thiểu bằng màn hình"],
    reject: ["_selftest.tsx:2  [Cao tối thiểu", "_selftest.tsx:3  [Cao tối thiểu"],
  },
  {
    name: "grep-rules: test chờ mạng im, test đọc bộ nhớ tạm bằng quyền của Chrome, test đòi hiện trọn 100%, giới hạn viết bằng số thô",
    file: "tests/_selftest.ts",
    content:
      'export const a = (page) => page.goto("/", { waitUntil: "networkidle" })\nexport const b = (context) => context.grantPermissions(["clipboard-read"])\nexport const c = () => navigator.clipboard.readText()\nexport const d = (box) => expect(box).toBeInViewport({ ratio: 1 })\nexport const e = (box) => expect(box).toBeInViewport({ ratio: 0.9 })\nexport const f = () => test.setTimeout(90_000)\nexport const g = () => test.setTimeout(seconds(90))\n',
    expect: ["_selftest.ts:1  [Test chờ mạng im", "_selftest.ts:2  [Test đọc bộ nhớ tạm", "_selftest.ts:3  [Test đọc bộ nhớ tạm", "_selftest.ts:4  [Test đòi hiện trọn", "_selftest.ts:6  [Giới hạn thời gian"],
    reject: ["_selftest.ts:5  [Test đòi hiện trọn", "_selftest.ts:7  [Giới hạn thời gian"],
  },
  {
    name: "test-ready: bấm, sửa chữ của trang khi trang chưa chắc đã chạy (cả qua hàm của tệp, hàm nhập vào; bài chỉ đọc, bài sau, phần tử đo tạm thì không tính)",
    file: "tests/_selftest.ts",
    content: [
      'import { test } from "@playwright/test"',
      'import { ready } from "./hydrated"',
      'import { standOn } from "./stand-on"',
      'const open = (page) => page.goto("/a")',
      "const enter = async (page) => { await open(page); await ready(page) }",
      'test.beforeEach(async ({ page }) => { await page.goto("/b"); await ready(page) })',
      'test("1", async ({ page }) => { await open(page); await page.locator("a").click() })',
      'test("2", async ({ page }) => { await enter(page); await page.locator("a").click() })',
      'test("3", async ({ page }) => { await page.goto("/c"); await page.title() })',
      'test("4", async ({ page }) => { await page.locator("a").click() })',
      'test("5", async ({ page }) => { await page.reload(); await standOn(page.locator("a")) })',
      'test("6", async ({ page }) => { await page.goto("/d"); await page.locator("a").evaluate((el) => { el.textContent = "b" }) })',
      'test("7", async ({ page }) => { await enter(page); await page.locator("a").evaluate((el) => el.remove()) })',
      'test("8", async ({ page }) => { await page.goto("/e"); await page.evaluate(() => { const el = document.createElement("i"); document.body.append(el); const width = el.offsetWidth; el.remove(); return width }) })',
      "",
    ].join("\n"),
    expect: ["_selftest.ts:7  [test-ready]", "_selftest.ts:11  [test-ready]", "_selftest.ts:12  [test-ready]"],
    reject: [
      "_selftest.ts:8  [test-ready]",
      "_selftest.ts:9  [test-ready]",
      "_selftest.ts:10  [test-ready]",
      "_selftest.ts:13  [test-ready]",
      "_selftest.ts:14  [test-ready]",
    ],
  },
  {
    name: "test-settled: bấm vào khung nổi vừa mở mà chưa chờ nó đứng yên (qua biến, viết thẳng; đóng rồi mở lại thì chờ lại; đọc cỡ, bấm nút ngoài khung thì không tính)",
    file: "tests/_selftest.ts",
    content: [
      'import { expect, test } from "@playwright/test"',
      'import { settled } from "./settled"',
      'test("1", async ({ page }) => { const box = page.getByRole("dialog"); await expect(box).toBeVisible(); await box.getByRole("button").click() })',
      'test("2", async ({ page }) => { const box = page.getByRole("dialog"); await settled(box); await box.getByRole("button").click() })',
      'test("3", async ({ page }) => { const box = page.getByRole("menu").first(); await box.boundingBox(); await page.locator("a").click() })',
      'test("4", async ({ page }) => { await page.getByRole("listbox", { name: "A" }).getByRole("option").hover() })',
      'test("5", async ({ page }) => { await settled(page.getByRole("listbox")); await page.getByRole("listbox").getByRole("option").click() })',
      'test("6", async ({ page }) => {',
      '  const box = page.locator("[data-slot=drawer-content]")',
      "  await settled(box)",
      '  await box.getByText("x").click()',
      "  await expect(box).toBeHidden()",
      '  await page.locator("a").click()',
      '  await box.getByText("x").click()',
      "})",
      'test("7", async ({ page }) => { const panel = page.locator("[data-slot=tabs-content]"); await panel.getByRole("button").click() })',
      'test("8", async ({ page }) => { await settled(own(page)); await own(page).getByRole("listbox").getByRole("option").click() })',
      "",
    ].join("\n"),
    expect: ["_selftest.ts:3  [test-settled]", "_selftest.ts:6  [test-settled]", "_selftest.ts:14  [test-settled]"],
    reject: ["_selftest.ts:4  [test-settled]", "_selftest.ts:5  [test-settled]", "_selftest.ts:7  [test-settled]", "_selftest.ts:11  [test-settled]", "_selftest.ts:16  [test-settled]", "_selftest.ts:17  [test-settled]"],
  },
  {
    name: "test-settled: qua hàm phụ của bài test, và mục của menu, danh sách tìm thẳng từ trang (clickItem hay settled thì được)",
    file: "tests/_selftest.ts",
    content: [
      'import { expect, test, type Locator, type Page } from "@playwright/test"',
      'import { clickItem, settled } from "./settled"',
      'const menu = (page: Page) => page.getByRole("menu")',
      "function button(box: Page | Locator, name: string) {",
      '  return box.getByRole("button", { name })',
      "}",
      'const item = (page: Page, name: string) => page.getByRole("menuitem", { name })',
      'test("1", async ({ page }) => { await menu(page).getByText("x").click() })',
      'test("2", async ({ page }) => { await settled(menu(page)); await menu(page).getByText("x").click() })',
      'test("3", async ({ page }) => { const box = page.getByRole("dialog"); await button(box, "a").click() })',
      'test("4", async ({ page }) => { const box = page.getByRole("dialog"); await settled(box); await button(box, "a").click(); await button(page, "b").click() })',
      'test("5", async ({ page }) => { await page.getByRole("option", { name: "a" }).click() })',
      'test("6", async ({ page }) => { await clickItem(page.getByRole("option", { name: "a" })) })',
      'test("7", async ({ page }) => { await item(page, "a").click() })',
      'test("8", async ({ page }) => { const own = item(page, "a"); await own.hover() })',
      'test("9", async ({ page }) => { const own = item(page, "a"); await settled(own); await own.hover() })',
      'test("10", async ({ page }) => { await expect(page.getByRole("option")).toHaveCount(3) })',
      "",
    ].join("\n"),
    expect: ["_selftest.ts:8  [test-settled]", "_selftest.ts:10  [test-settled]", "_selftest.ts:12  [test-settled]", "_selftest.ts:14  [test-settled]", "_selftest.ts:15  [test-settled]"],
    reject: ["_selftest.ts:9  [test-settled]", "_selftest.ts:11  [test-settled]", "_selftest.ts:13  [test-settled]", "_selftest.ts:16  [test-settled]", "_selftest.ts:17  [test-settled]"],
  },
  {
    name: "grep-rules: tắt luật ESLint mà dự án của người dùng có thể không có",
    file: "registry/healing/ui/_selftest.tsx",
    content:
      "// eslint-disable-next-line @next/next/no-img-element\nexport const a = 1\n// eslint-disable-next-line react-hooks/exhaustive-deps\nexport const b = 2\n/* eslint-disable */\n",
    expect: ["_selftest.tsx:1  [Tắt luật ESLint", "_selftest.tsx:5  [Tắt luật ESLint"],
    reject: ["_selftest.tsx:3  [Tắt luật ESLint"],
  },
  {
    name: "grep-rules: ghi chú nội bộ trong mã phát hành (tên người trong nội dung mẫu không tính)",
    file: "registry/healing/ui/dot.tsx",
    prepend: '// Viền đậm hơn (FB-12, Linh duyệt).\nexport const _selftest = "Hoàng Linh duyệt đơn"\n',
    expect: ["registry/healing/ui/dot.tsx:1  [Ghi chú nội bộ (chuyển sang docs/mapping)]"],
  },
  {
    name: "grep-rules: ghi chú nội bộ trong CHANGELOG (link tới trang docs, tên người mẫu không tính)",
    file: "CHANGELOG.md",
    prepend:
      '- **Dot** Stable (trang so 3 hàng, Claude tự duyệt theo A13).\n- **Dot**: sửa viền (CS-012).\n- **Dot**: xem docs/mapping/dot.md.\n- **Dot**: "Hoàng Linh duyệt đơn", trang [Dot](https://healing-ui.vercel.app/docs/components/dot), bản `/docs/components/dot.md`.\n',
    expect: ["CHANGELOG.md:1  [Ghi chú nội bộ trong CHANGELOG]", "CHANGELOG.md:2  [Ghi chú nội bộ", "CHANGELOG.md:3  [Ghi chú nội bộ"],
    reject: ["CHANGELOG.md:4  ["],
  },
  {
    name: "classes: tên không sinh CSS, tên ghép chuỗi, biến không khai báo, outline thiếu kiểu nét, đường kẻ thiếu viền tương phản cao (giá trị so sánh, khoá tra bảng không tính)",
    file: "registry/healing/ui/_selftest.tsx",
    content: `import { cn } from "@/registry/healing/lib/utils"
const ON = "has-[input:focus]"
const PAD: Record<string, string> = { sm: "p-sm", md: "p-md" }
export const A = ({ size }: { size?: string }) => (
  <i className={cn("flex bg-white p-md", \`\${ON}:shadow-sm\`, size === "md" && "gap-md", PAD[size ?? "sm"])} />
)
export const B = () => <i className="border-(--color-khong-co) outline-none focus-visible:outline-2" />
export const C = () => <i className="shadow-[inset_0_-1px_0_var(--color-border-secondary)]" />
export const D = () => <i className="shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t" />
`,
    expect: [
      "_selftest.tsx:5  [classes]  class không sinh CSS: bg-white",
      "_selftest.tsx:5  [classes]  tên class ghép chuỗi, viết đủ tên: ${…}:shadow-sm",
      "_selftest.tsx:7  [classes]  biến không khai báo: --color-khong-co",
      "_selftest.tsx:7  [classes]  thêm focus-visible:outline-solid cạnh focus-visible:outline-2",
      "_selftest.tsx:8  [classes]  thêm forced-colors:border-… cạnh shadow-[inset_0_-1px_0_",
    ],
    reject: ["_selftest.tsx:9", "class không sinh CSS: md", "class không sinh CSS: sm"],
  },
  {
    name: "classes: website có biến thể mà dự án cài về không có",
    file: "src/app/globals.css",
    append: "\n@custom-variant data-open (&[data-open]);\n",
    expect: ["[classes]  data-open:", "ra CSS khác ở dự án cài về"],
    reject: ["[classes]  data-closed:"],
  },
  {
    name: "docs-props: prop và giá trị mới chưa có trong bảng API",
    file: "registry/healing/ui/dot.tsx",
    prepend: 'export type { _SelftestProps }\ntype _SelftestProps = {\n  /** Thử. */\n  _selftest?: "_mot" | "_hai"\n}\n',
    expect: ['bảng API thiếu prop "_selftest" (_SelftestProps', "bảng API thiếu giá trị của _selftest: _mot, _hai"],
  },
  {
    name: "hover-only: nội dung chỉ hiện khi rê chuột (có cách hiện trên màn cảm ứng, hoặc chỉ là hiệu ứng, thì không tính)",
    file: "registry/healing/ui/_selftest.tsx",
    content: `import { cn } from "@/registry/healing/lib/utils"
export const A = () => <i className="opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100" />
export const B = ({ on }: { on?: boolean }) => <i className={cn("flex hidden", on && "group-focus-within:block group-hover:block")} />
export const C = () => <i className="grid-rows-[0fr] pointer-coarse:p-md peer-hover:grid-rows-[1fr]" />
export const D = () => <i className="hidden group-hover:block [@media(hover:none)]:block" />
export const E = () => <i className="opacity-0 group-hover:opacity-100 pointer-coarse:opacity-100" />
export const F = () => <i className={cn("opacity-0 group-hover:opacity-100", "group-data-tapped:opacity-100")} />
export const G = () => <i className="opacity-70 hover:opacity-100" />
export const H = () => <i className="before:opacity-0 hover:before:opacity-100" />
`,
    expect: [
      "_selftest.tsx:2  [hover-only]  chỉ hiện khi rê chuột, điện thoại không thấy: group-hover/row:opacity-100",
      "_selftest.tsx:3  [hover-only]  chỉ hiện khi rê chuột, điện thoại không thấy: group-hover:block",
      "_selftest.tsx:4  [hover-only]  chỉ hiện khi rê chuột, điện thoại không thấy: peer-hover:grid-rows-[1fr]",
    ],
    reject: ["_selftest.tsx:5  [hover-only]", "_selftest.tsx:6  [hover-only]", "_selftest.tsx:7  [hover-only]", "_selftest.tsx:8  [hover-only]", "_selftest.tsx:9  [hover-only]"],
  },
  {
    name: "direction: class cứng trái phải, icon chỉ hướng chưa lật, chữ in thẳng (canh giữa, cạnh vật lý, icon có rtl: ở mình hay ở thẻ bọc thì không tính)",
    file: "registry/healing/ui/_selftest.tsx",
    content: `import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
export const A = () => <i className="pl-md hover:-ml-xs tablet:text-right" />
export const B = () => <i className="absolute left-0 rounded-tl-lg border-r-2" />
export const C = () => <i className="absolute left-1/2 -translate-x-1/2" />
export const D = () => <i className="data-[side=left]:right-0 text-left-links" />
export const E = () => <ArrowRightIcon className="size-4" />
export const F = () => <ArrowRightIcon className="size-4 rtl:-scale-x-100" />
export const G = () => <b className="rtl:[&_svg]:-scale-x-100"><ChevronLeftIcon /></b>
export const H = [{ icon: ChevronLeftIcon }, { icon: PlusIcon }]
export const I = () => <i className="hover:shadow-[inset_2px_0_0_red] -translate-x-4 origin-[0_0]" />
export const J = () => <i className="rtl:rotate-90 tablet:-rotate-90 rotate-90" />
export const K = () => <i className="shadow-[inset_-3px_0_0_red] rtl:shadow-[inset_3px_0_0_red] translate-x-2 rtl:-translate-x-2" />
export const L = () => <i className="shadow-[1px_2px_3px_red] start-1/2 -translate-x-1/2 rtl:text-right" />
export const M = () => <i className="-translate-x-1/2" />
export const N = () => <i className="origin-top-left hover:origin-right space-x-md cursor-e-resize" />
export const O = () => <i className="start-0 tablet:-translate-x-1/2 rtl:tablet:translate-x-1/2 tablet:origin-[0_0] rtl:tablet:origin-top-right origin-top -translate-1/2" />
export const P = () => <i className="top-1/2 left-1/2 -translate-1/2" />
export const Q = ({ title, ...props }) => <i><b>{title}</b><p data-slot="x-description" {...props} /></i>
export const R = ({ items, label }) => <ul>{items.map((item) => <li>{item.name ?? label}</li>)}</ul>
export const S = ({ children }) => <span>{children}</span>
export const T = ({ title, name, children }) => <i><b>{asWritten(title)}</b><b dir="auto">{name}</b><bdi>{name}</bdi><InlineText>{title}</InlineText><div>{children}</div></i>
export const U = ({ items }) => <ul dir="auto">{items.map((item) => <li>{item.name}</li>)}</ul>
export const V = ({ label, value }) => <i><b className="sr-only"><i>{label}</i></b><b className="[unicode-bidi:plaintext]">{value}</b></i>
export const W = () => <i className="tablet:[clip-path:polygon(80px_0,100%_0,70%_100%,calc(100%-2px)_100%)] [clip-path:inset(-8px_-100vw_0_-8px)]" />
export const X = () => <i className="[clip-path:inset(-4px)] [clip-path:inset(0_4px_1px_4px)] [clip-path:polygon(0_0,100%_0)] rtl:-scale-x-100" />
export const Y = () => <i className="hover:[clip-path:polygon(0_0,30%_0)] hover:rtl:[clip-path:polygon(100%_0,70%_0)]" />
export const Z = () => <i className="hidden -scale-x-100 rounded-[1px_2px_3px_4px/5%_5%_6%_6%]" />
export const AA = () => <i className="rounded-[1px_2px_3px_4px] rtl:-scale-x-100"><b className="-scale-x-100 rounded-[4px_4px_0_0] rtl:scale-x-100" /></i>
`,
    expect: [
      "_selftest.tsx:24  [direction]  class theo chiều ngang chưa có bản soi gương: tablet:[clip-path:polygon(80px_0,100%_0,70%_100%,calc(100%-2px)_100%)] (thêm rtl:[clip-path:polygon(calc(100%-80px)_0,0_0,30%_100%,2px_100%)])",
      "_selftest.tsx:27  [direction]  class theo chiều ngang chưa có bản soi gương: rounded-[1px_2px_3px_4px/5%_5%_6%_6%] (thêm rtl:rounded-[2px_1px_4px_3px/5%_5%_6%_6%])",
      "_selftest.tsx:24  [direction]  class theo chiều ngang chưa có bản soi gương: [clip-path:inset(-8px_-100vw_0_-8px)] (thêm rtl:[clip-path:inset(-8px_-8px_0_-100vw)])",
      "_selftest.tsx:2  [direction]  class cứng trái phải: pl-md (dùng ps-md)",
      "_selftest.tsx:2  [direction]  class cứng trái phải: hover:-ml-xs (dùng -ms-xs)",
      "_selftest.tsx:2  [direction]  class cứng trái phải: tablet:text-right (dùng text-end)",
      "_selftest.tsx:3  [direction]  class cứng trái phải: left-0 (dùng start-0)",
      "_selftest.tsx:3  [direction]  class cứng trái phải: rounded-tl-lg (dùng rounded-ss-lg)",
      "_selftest.tsx:3  [direction]  class cứng trái phải: border-r-2 (dùng border-e-2)",
      "_selftest.tsx:6  [direction]  icon chỉ hướng chưa lật: ArrowRightIcon",
      "_selftest.tsx:9  [direction]  icon chỉ hướng truyền như component: ChevronLeftIcon",
      "_selftest.tsx:10  [direction]  class theo chiều ngang chưa có bản soi gương: hover:shadow-[inset_2px_0_0_red] (thêm rtl:shadow-[inset_-2px_0_0_red])",
      "_selftest.tsx:10  [direction]  class theo chiều ngang chưa có bản soi gương: -translate-x-4 (thêm rtl:translate-x-4)",
      "_selftest.tsx:10  [direction]  class theo chiều ngang chưa có bản soi gương: origin-[0_0] (thêm rtl:origin-top-right)",
      "_selftest.tsx:11  [direction]  class theo chiều ngang chưa có bản soi gương: tablet:-rotate-90 (thêm rtl:rotate-90)",
      "_selftest.tsx:11  [direction]  class theo chiều ngang chưa có bản soi gương: rotate-90 (thêm rtl:-rotate-90)",
      "_selftest.tsx:14  [direction]  class theo chiều ngang chưa có bản soi gương: -translate-x-1/2 (thêm rtl:translate-x-1/2)",
      "_selftest.tsx:15  [direction]  origin-top-left: lệnh cài của shadcn đổi thành origin-top-start",
      "_selftest.tsx:15  [direction]  hover:origin-right: lệnh cài của shadcn đổi thành origin-start",
      "_selftest.tsx:15  [direction]  space-x-md: lệnh cài của shadcn thêm bản đảo",
      "_selftest.tsx:15  [direction]  cursor-e-resize: lệnh cài của shadcn thêm bản đảo",
      "_selftest.tsx:17  [direction]  -translate-1/2 đi với left-1/2: lệnh cài của shadcn không thêm bản rtl: cho class này, viết -translate-x-1/2 -translate-y-1/2",
      ...["18 title", "18 {...props}", "19 item.name", "19 label", "20 children"].map((at) => {
        const [line, text] = at.split(" ")
        return `_selftest.tsx:${line}  [direction]  chữ in thẳng, trang phải sang trái đảo "+5" thành "5+": ${text} (`
      }),
    ],
    reject: ["_selftest.tsx:1  [direction]", "_selftest.tsx:21  [direction]", "_selftest.tsx:22  [direction]", "_selftest.tsx:23  [direction]", "_selftest.tsx:25  [direction]", "_selftest.tsx:26  [direction]", "_selftest.tsx:28  [direction]", "_selftest.tsx:12  [direction]", "_selftest.tsx:13  [direction]", "_selftest.tsx:16  [direction]", "_selftest.tsx:4  [direction]", "_selftest.tsx:5  [direction]", "_selftest.tsx:7  [direction]", "_selftest.tsx:8  [direction]", "KEEP thừa"],
  },
  {
    name: "direction: hình vẽ có hướng, hình đã lật sẵn của block",
    file: "registry/healing/blocks/faq-01/components/_selftest.tsx",
    content: `export const A = () => <HandDrawnArrow className="absolute start-0" />
export const B = () => <HandDrawnArrow className="absolute start-0 rtl:-scale-x-100" />
export const C = () => <Popover.Arrow className="size-2" />
export const D = () => <Wreath className="size-2 -scale-x-100" />
export const E = () => <LinePattern className="absolute" />
`,
    expect: [
      "_selftest.tsx:1  [direction]  hình vẽ có hướng chưa lật: HandDrawnArrow",
      "_selftest.tsx:4  [direction]  class theo chiều ngang chưa có bản soi gương: -scale-x-100 (thêm rtl:scale-x-100)",
      "_selftest.tsx:5  [direction]  hình vẽ có hướng chưa lật: LinePattern",
    ],
    reject: ["_selftest.tsx:2  [direction]", "_selftest.tsx:3  [direction]"],
  },
  {
    name: "registry-files: file phát hành chưa có trong registry.json",
    file: "registry/healing/lib/_selftest.ts",
    content: "export {}\n",
    expect: ["registry/healing/lib/_selftest.ts  [registry.json]"],
  },
  {
    name: "registry-files: config của base-monorepo lệch base",
    file: "registry.json",
    swap: ['"aliases": {\n          "lib": "@workspace/ui/lib"', '"rtl": true,\n        "aliases": {\n          "lib": "@workspace/ui/lib"'],
    expect: ["registry.json base-monorepo  [registry.json]  config phải giống base"],
  },
  {
    name: "skill: nêu tên không cài được, tên không có trang docs",
    file: "skills/healing-ui/SKILL.md",
    swap: ["| `button`; `icon-button`; `button-utility` |", "| `button`; `icon-buton`; `button-utility` |"],
    expect: [
      '"icon-buton" không có trang docs /docs/components/icon-buton',
      '"icon-buton" không có trong registry.json nên không cài được bằng tên này',
    ],
  },
  {
    name: "skill: mẫu ghép chỉ chép ở trang docs mà xếp vào hàng cài được",
    file: "skills/healing-ui/SKILL.md",
    swap: ["| `prompt-input`; `assistant-message`; `trace` |", "| `prompt-input`; `assistant-message`; `tool` |"],
    expect: ['"tool" không có trong registry.json nên không cài được bằng tên này'],
    reject: ['"tool" không có trang docs'],
  },
  {
    name: "skill: lệnh cài một block không có",
    file: "skills/healing-ui/SKILL.md",
    swap: ["npx shadcn@latest add @healing/log-in-01`", "npx shadcn@latest add @healing/log-in-99`"],
    expect: ["không có @healing/log-in-99 trong registry.json"],
  },
  {
    name: "skill: name lệch tên thư mục",
    file: "skills/healing-ui/SKILL.md",
    swap: ["name: healing-ui\n", "name: healing\n"],
    expect: ['skills/healing-ui/SKILL.md:2  [skill]  name phải là "healing-ui"'],
  },
  {
    name: "registry-files: ghi chú đứng trước câu lệnh đầu tiên",
    file: "registry/healing/lib/_selftest.ts",
    content: "// Nguồn dữ liệu\nexport {}\n",
    expect: ["registry/healing/lib/_selftest.ts:1  [ghi chú đầu tệp]"],
  },
  {
    name: "registry-files: JSDoc đầu tệp có ghi nguồn",
    file: "registry/healing/lib/_selftest.ts",
    content: "/**\n * Đường viền.\n * Giấy phép CC BY 3.0 IGO.\n */\nexport const a = 1\n",
    expect: ["registry/healing/lib/_selftest.ts:1  [ghi chú đầu tệp]"],
  },
  {
    name: "registry-files: JSDoc của câu lệnh đầu, ghi nguồn đứng sau đó",
    file: "registry/healing/lib/_selftest.ts",
    content: "/** Một số. */\nexport const a = 1\n\n/** Giấy phép CC BY 3.0 IGO. */\nexport const b = 2\n",
    expect: ["registry/healing/lib/_selftest.ts  [registry.json]"],
    reject: ["[ghi chú đầu tệp]"],
  },
  {
    name: "registry-files: tệp lib đuôi .tsx",
    file: "registry/healing/lib/_selftest.tsx",
    content: "export const a = 1\n",
    expect: ["registry/healing/lib/_selftest.tsx  [đuôi tệp]"],
  },
  {
    name: "grep-rules: bề rộng theo tên trong registry (website dùng được, biến --width-md không tính)",
    file: "registry/healing/blocks/_selftest.tsx",
    content:
      'export const a = "flex max-w-md"\nexport const b = "basis-2xs"\nexport const c = "max-h-none"\nexport const d = "max-w-(--width-md) w-full max-w-[none] group-w-md-x"\n',
    expect: ["_selftest.tsx:1  [Bề rộng theo tên", "_selftest.tsx:2  [Bề rộng theo tên", "_selftest.tsx:3  [Bề rộng theo tên"],
    reject: ["_selftest.tsx:4  [Bề rộng theo tên"],
  },
  {
    name: "tailwind-names: token khoảng cách chen vào class của Tailwind",
    file: "registry/healing/tokens/theme.css",
    append: "\n@theme reference {\n  --max-width-md: initial;\n  --leading-none: initial;\n}\n",
    expect: ["[tailwind-names]  max-w-md lấy token khoảng cách cùng tên, Tailwind: max-width: var(--container-md)", "[tailwind-names]  leading-none lấy"],
    reject: ["[tailwind-names]  max-w-lg"],
  },
  {
    name: "registry-files: tệp ui đuôi .ts",
    file: "registry/healing/ui/_selftest.ts",
    content: "export const a = 1\n",
    expect: ["registry/healing/ui/_selftest.ts  [đuôi tệp]"],
  },
  {
    name: "registry-files: tệp của block đuôi .ts",
    file: "registry/healing/blocks/faq-01/components/_selftest.ts",
    content: "export const a = 1\n",
    expect: ["registry/healing/blocks/faq-01/components/_selftest.ts  [đuôi tệp]"],
  },
  {
    name: "registry-deps: file import gói npm chưa khai báo trong dependencies",
    file: "registry/healing/ui/button.tsx",
    prepend: 'import "_selftest-pkg"\n',
    expect: ['registry.json button  [registry-deps]  thiếu "dependencies": _selftest-pkg'],
  },
  {
    name: "registry-deps: file import mục khác chưa khai báo trong registryDependencies",
    file: "registry/healing/ui/dot.tsx",
    prepend: 'import "@/registry/healing/ui/kbd"\n',
    expect: ['registry.json dot  [registry-deps]  thiếu "registryDependencies": kbd'],
  },
  {
    name: "registry-deps: khai báo thứ mà mã không còn nhập (gói npm, mục khác)",
    file: "registry/healing/ui/color-swatch-group.tsx",
    content: "export {}\n",
    expect: [
      'registry.json color-swatch-group  [registry-deps]  thừa "dependencies": @base-ui/react',
      'registry.json color-swatch-group  [registry-deps]  thừa "registryDependencies": color-swatch',
    ],
    // Mục cố ý mang theo ô chọn, gói đi kèm của Tiptap.
    reject: ["registry.json checkbox-group", "registry.json rich-text-editor"],
  },
  {
    name: "source-imports: nhập qua tệp chỉ xuất lại, kể cả đổi tên và nhiều dòng (nhập từ nơi khai báo thì được)",
    file: "registry/healing/ui/dot.tsx",
    prepend: `import { chartText } from "@/registry/healing/ui/chart-base"
import type { ChartConfig as Config } from "@/registry/healing/ui/chart"
import {
  ChartTooltip,
  type ChartSwatch,
} from "@/registry/healing/ui/chart"
import { useChartText } from "@/registry/healing/lib/chart-text"
import { niceAxis } from "@/registry/healing/ui/chart-base"
`,
    expect: [
      "registry/healing/ui/dot.tsx:1  [source-imports]  chartText khai báo ở lib/chart-text, đang nhập qua ui/chart-base",
      "registry/healing/ui/dot.tsx:2  [source-imports]  ChartConfig khai báo ở ui/chart-base, đang nhập qua ui/chart",
      "registry/healing/ui/dot.tsx:3  [source-imports]  ChartSwatch khai báo ở ui/chart-base, đang nhập qua ui/chart",
    ],
    reject: ["ChartTooltip khai báo", "useChartText khai báo", "niceAxis khai báo"],
  },
  {
    name: "source-imports: đường dẫn tương đối trong ui và lib (alias thì được)",
    file: "registry/healing/ui/dot.tsx",
    prepend: `import { cn as own } from "./badge"
import "../lib/labels"
export { kbd } from "./kbd"
export const later = () => import("./table")
import { cn as fromAlias } from "@/registry/healing/lib/utils"
`,
    expect: [
      'registry/healing/ui/dot.tsx:1  [source-imports]  nhập "./badge" bằng đường dẫn tương đối',
      'registry/healing/ui/dot.tsx:2  [source-imports]  nhập "../lib/labels" bằng đường dẫn tương đối',
      'registry/healing/ui/dot.tsx:3  [source-imports]  nhập "./kbd" bằng đường dẫn tương đối',
      'registry/healing/ui/dot.tsx:4  [source-imports]  nhập "./table" bằng đường dẫn tương đối',
    ],
    reject: ["registry/healing/ui/dot.tsx:5  [source-imports]"],
  },
  {
    name: "labels: chữ tiếng Việt trong component",
    file: "registry/healing/ui/dot.tsx",
    prepend: 'export const _selftest = "Đang tải"\n',
    expect: ['registry/healing/ui/dot.tsx:1  [labels]  chữ tiếng Việt trong component: "Đang tải"'],
  },
  {
    name: "labels: nhóm chữ sai tên file, bộ chữ thiếu khoá",
    file: "registry/healing/ui/dot.tsx",
    prepend: 'const LABELS = { _selftest: "x" }\nexport const _t = () => useLabels("dots", LABELS)\n',
    expect: ['nhóm chữ "dots" phải trùng tên file: "dot"', "labels-vi.ts  [labels]  thiếu dot._selftest", "labels-ja.ts  [labels]  thiếu dot._selftest"],
  },
  {
    name: "direction: mũi tên giữa hai phím của KbdGroup không lật",
    file: "src/app/(site)/docs/components/_selftest.tsx",
    content: `export const A = () => <KbdGroup><Kbd>G</Kbd><ArrowRightIcon aria-hidden /><Kbd>N</Kbd></KbdGroup>
export const B = () => <KbdGroup><Kbd>G</Kbd><ArrowRightIcon className="rtl:-scale-x-100" /><Kbd>N</Kbd></KbdGroup>
export const C = () => <Kbd><ArrowRightIcon /></Kbd>
`,
    expect: [
      "_selftest.tsx:2  [direction]  mũi tên trong KbdGroup không lật: ArrowRightIcon",
      "_selftest.tsx:3  [direction]  icon chỉ hướng chưa lật: ArrowRightIcon",
    ],
    reject: ["_selftest.tsx:1  [direction]"],
  },
  {
    name: "icon-scope: luật tô, đặt cỡ icon chạm cả icon của component nằm bên trong",
    file: "registry/healing/ui/_selftest.tsx",
    content: `export const a = "flex [&_svg]:size-5"
export const b = "hover:[&_svg:not([class*='text-'])]:text-fg-quaternary"
export const c = "[&_:where(svg)]:size-4"
export const d = "[&_:where(svg:not(&_[data-slot]:not([data-slot=spinner])_svg))]:size-4"
export const e = "[:where(&)_:where(svg)]:text-fg-quaternary"
export const f = "[&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-4 [&_svg]:shrink-0"
export const g = "[&>svg]:size-5 [&_[data-slot=x-icon]_svg]:size-4 [:where(&)_:where(svg)]:size-4"
// [&_svg]:size-5 trong ghi chú thì không tính
`,
    expect: [
      "_selftest.tsx:1,2  [icon-scope]  2 luật đặt thẳng lên mọi svg bên trong",
      "_selftest.tsx:3  [icon-scope]  chưa chừa icon của component khác nằm bên trong",
      "_selftest.tsx:4  [icon-scope]  thiếu & ở cuối danh sách phần riêng",
      "_selftest.tsx:5  [icon-scope]  màu đặt lên icon của cả component khác nằm bên trong",
    ],
    reject: ["_selftest.tsx:6  [icon-scope]", "_selftest.tsx:7  [icon-scope]", "_selftest.tsx:8  [icon-scope]"],
  },
  {
    name: "icon-imports: nhập cả bộ (cả trong mã mẫu), tên không có thật, nhầm tên (tên kèm kiểu icon, import type thì được)",
    file: "src/components/_selftest.tsx",
    content: `import { CheckIcon } from "@healing-icons/react"
import { CheckIcon as B } from "@healing-icons/react/fill"
import HomeIcon from "@healing-icons/react/outline/home"
import TrashIcon from "@healing-icons/react/outline/check"
import CheckIcon from "@healing-icons/react/outline/check"
import CheckFillIcon from "@healing-icons/react/fill/check"
import type { IconProps } from "@healing-icons/react"
export const sample = \`import { CheckIcon } from "@healing-icons/react"\`
export const all = () => import("@healing-icons/react")
import {
  MinusIcon,
} from "@healing-icons/react"
import * as icons from "@healing-icons/react/fill-duo"
import Icon from "@healing-icons/react/line/check"
`,
    expect: [
      '_selftest.tsx:1  [icon-imports]  nhập cả bộ icon: import { CheckIcon } from "@healing-icons/react"',
      '_selftest.tsx:2  [icon-imports]  nhập cả bộ icon: import { CheckIcon as B } from "@healing-icons/react/fill"',
      "_selftest.tsx:3  [icon-imports]  không có icon này trong gói đang cài: outline/home",
      "_selftest.tsx:4  [icon-imports]  outline/check là CheckIcon, không phải TrashIcon",
      "_selftest.tsx:8  [icon-imports]  nhập cả bộ icon",
      "_selftest.tsx:9  [icon-imports]  nhập cả bộ icon",
      "_selftest.tsx:10  [icon-imports]  nhập cả bộ icon: import { MinusIcon, } from",
      "_selftest.tsx:13  [icon-imports]  nhập cả bộ icon: import * as icons from",
      "_selftest.tsx:14  [icon-imports]  không có icon này trong gói đang cài: line/check",
    ],
    reject: ["_selftest.tsx:5  [icon-imports]", "_selftest.tsx:6  [icon-imports]", "_selftest.tsx:7  [icon-imports]"],
  },
  {
    name: "one-line: chữ một dòng bị cắt mà không đọc được đủ (hằng class, phần tử con, tệp chạy trên máy chủ)",
    file: "registry/healing/ui/_selftest.tsx",
    content: `"use client"
const LABEL = "truncate font-medium"
export const a = (name: string) => <span className="truncate">{name}</span>
export const b = (name: string) => <span className={cn(ONE_LINE, "p-md")}>{name}</span>
export const c = (name: string) => <span className={LABEL}>{name}</span>
export const d = (name: string) => <span className="truncate" onPointerEnter={titleWhenCut}>{name}</span>
export const e = (name: string) => <div className="[&>span]:truncate">{name}</div>
`,
    expect: ["_selftest.tsx:3  [one-line]", "_selftest.tsx:4  [one-line]", "_selftest.tsx:5  [one-line]"],
    reject: ["_selftest.tsx:6  [one-line]", "_selftest.tsx:7  [one-line]"],
  },
  {
    name: "one-line: component chạy được trên máy chủ thì dùng <OneLine>, không gắn sự kiện",
    file: "registry/healing/ui/_selftest.tsx",
    content: `export const a = (name: string) => <span className="truncate">{name}</span>
export const b = (name: string) => <OneLine className="truncate">{name}</OneLine>
export const c = (name: string) => <span className="truncate" onPointerEnter={titleWhenCut}>{name}</span>
`,
    expect: ["_selftest.tsx:1  [one-line]  <span> một dòng", "_selftest.tsx:3  [one-line]  titleWhenCut ở tệp không có"],
    reject: ["_selftest.tsx:2  [one-line]"],
  },
  {
    name: "own-props: component mất ref, sự kiện của mình, hoặc nuốt sự kiện của nơi dùng",
    file: "registry/healing/ui/_selftest.tsx",
    content: `import * as React from "react"
type A = Omit<React.ComponentProps<"div">, "id"> & { size?: "sm" }
export function A({ size, ...props }: A) {
  const own = React.useRef<HTMLDivElement>(null)
  return <div ref={own} id={size} onBlur={() => own.current?.focus()} {...props} />
}
export function B({ onBlur, ...props }: A) {
  return <div onBlur={onBlur} {...props} onFocus={() => {}} />
}
declare const pick: (props: A) => A
export function C(props: A) {
  const { size, ...rest } = pick(props)
  return <div title={size} {...rest} onFocus={() => {}} />
}
declare const names: (id: string) => { id: string; title: string }
export function D() {
  const own = React.useRef<HTMLDivElement>(null)
  const { id, ...rest } = names("a")
  return <div title={id} {...rest} ref={own} />
}
`,
    expect: [
      "_selftest.tsx:5  [own-props]  ref trên <div>: nơi dùng truyền ref thì ref của component bị mất",
      "_selftest.tsx:5  [own-props]  onBlur trên <div>: nơi dùng truyền onBlur thì onBlur của component bị mất",
      "_selftest.tsx:8  [own-props]  onFocus trên <div>: nơi dùng truyền onFocus thì onFocus của nơi dùng bị mất",
      "_selftest.tsx:13  [own-props]  onFocus trên <div>",
    ],
    // C đưa props qua một hàm rồi mới tách: vẫn là của nơi dùng. D tách từ kết quả của hàm riêng: không phải.
    reject: ["[own-props]  id trên", "_selftest.tsx:8  [own-props]  onBlur", "_selftest.tsx:19  [own-props]"],
  },
  {
    name: "generated: thêm mục vào trang docs mà quên chạy mapping:build",
    file: "src/lib/generated/doc-sections.ts",
    append: "// _selftest\n",
    expect: ["src/lib/generated/doc-sections.ts  [generated]"],
    reject: ["src/lib/generated/components.ts  [generated]", "src/lib/generated/labels.ts  [generated]"],
  },
  {
    name: "registry-names: hai block có file trùng tên khác nội dung",
    file: "registry/healing/blocks/features-36/components/credit-card.tsx",
    prepend: "// _selftest\n",
    expect: ["[registry-names]  trùng tên khác nội dung"],
  },
  {
    name: "review-specs: khoá lạ, trùng id, thiếu label",
    file: "scripts/review/_selftest.json",
    content: JSON.stringify({
      component: "x",
      figmaSet: "1:2",
      rowz: 1,
      rows: [
        { id: "a", label: "A", variants: [{}] },
        { id: "a", variants: [{}] },
      ],
    }),
    expect: ['khoá lạ "rowz"', 'trùng id "a"', 'rows[1]: thiếu "label"'],
  },
]

let failed = 0
const fail = (msg: string) => {
  failed++
  console.error(`  HỎNG: ${msg}`)
}

const base = runCheck()
if (base.code !== 0) {
  console.error(base.out)
  console.error("check-rules-selftest: repo đang không sạch, sửa lỗi check:rules trước")
  process.exit(1)
}

const only = process.argv[2]
const cases = CASES.filter((c) => !only || c.name.includes(only))
if (cases.length === 0) fail(`không có bài nào tên chứa "${only}"`)

for (const c of cases) {
  const path = join(ROOT, c.file)
  const before = existsSync(path) ? readFileSync(path, "utf8") : null
  if (c.swap && before?.split(c.swap[0]).length !== 2) fail(`${c.name}: chuỗi cần thay phải có đúng một chỗ trong ${c.file}`)
  writeFileSync(path, c.content ?? `${c.prepend ?? ""}${c.swap ? before!.replace(c.swap[0], () => c.swap![1]) : (before ?? "")}${c.append ?? ""}`)
  try {
    const r = runCheck()
    console.log(`${c.name}: exit ${r.code}`)
    if (r.code === 0) fail("check:rules không báo lỗi")
    for (const e of c.expect) if (!r.out.includes(e)) fail(`thiếu dòng chứa "${e}"`)
    for (const e of c.reject ?? []) if (r.out.includes(e)) fail(`báo nhầm dòng chứa "${e}"`)
  } finally {
    if (before !== null) writeFileSync(path, before)
    else rmSync(path, { force: true })
  }
}

// Bỏ lời gọi từng module: chốt chặn phải báo module chưa được gọi.
const original = readFileSync(SCRIPT, "utf8")
const listLine = original.match(/const CHECKS: Check\[\] = \[(.*)\]/)
if (!listLine) {
  fail("không tìm thấy dòng CHECKS trong check-rules.ts")
} else if (!only) {
  for (const name of listLine[1].split(",").map((s) => s.trim())) {
    const rest = listLine[1]
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== name)
    writeFileSync(SCRIPT, original.replace(listLine[0], `const CHECKS: Check[] = [${rest.join(", ")}]`))
    try {
      const r = runCheck()
      console.log(`bỏ lời gọi ${name}: exit ${r.code}`)
      if (r.code === 0 || !r.out.includes("module chưa được gọi trong CHECKS")) fail(`bỏ ${name} mà chốt chặn không báo`)
    } finally {
      writeFileSync(SCRIPT, original)
    }
  }
}

if (failed > 0) {
  console.error(`\ncheck-rules-selftest: ${failed} lỗi`)
  process.exit(1)
}
console.log("check-rules-selftest: đạt")

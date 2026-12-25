import type { Metadata } from "next"

import { BookmarkIcon } from "@healing-icons/react"
import Link from "next/link"

import { ThemeScope } from "@/components/ThemeScope"
import colorTokens from "@/lib/generated/color-tokens.json"
import contrast from "@/lib/generated/contrast.json"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Rating } from "@/registry/healing/ui/rating"

export const metadata: Metadata = { title: "Colors" }

type ColorToken = (typeof colorTokens)[number]

// Tỉ lệ thấp nhất của token trên mọi nền đã đo (pnpm tokens:contrast, 100 tổ hợp).
const worstByFg = new Map<string, (typeof contrast)[number]>()
for (const c of contrast) {
  const prev = worstByFg.get(c.fg)
  if (!prev || c.worst / c.min < prev.worst / prev.min) worstByFg.set(c.fg, c)
}

const MAIN_GROUPS = [
  "Text",
  "Foreground",
  "Border",
  "Background",
  "Focus ring",
  "Chart",
  "Alpha",
]

// Màu trong suốt (hex 8 số) đặt trên ô ca rô để thấy độ trong, như bảng màu của Figma.
const CHECKER =
  "repeating-conic-gradient(var(--color-white) 0 25%, var(--color-neutral-400) 0 50%) 0 0 / 12px 12px"

function Swatch({ token }: { token: ColorToken }) {
  const ratio = worstByFg.get(token.name)
  const color = `var(${token.cssVar})`
  const clear = token.light.length > 7 || token.dark.length > 7
  return (
    <li className="flex items-center gap-lg">
      <span
        aria-hidden
        className="size-10 shrink-0 rounded-md border border-secondary"
        style={
          clear
            ? { background: `linear-gradient(${color}, ${color}), ${CHECKER}` }
            : { backgroundColor: color }
        }
      />
      <div className="flex min-w-0 flex-col">
        <code className="truncate font-mono text-xs text-primary">
          {token.className}
        </code>
        <span className="font-mono text-xs text-tertiary">
          {token.light} · {token.dark}
        </span>
        {ratio && (
          <span className="text-xs text-tertiary">
            Thấp nhất {ratio.worst.toFixed(2)}:1 trên {ratio.bg} (mốc{" "}
            {ratio.min}
            {ratio.known ? `, ${ratio.known}` : ""})
          </span>
        )}
      </div>
    </li>
  )
}

function Group({ title, tokens }: { title: string; tokens: ColorToken[] }) {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby={`g-${title}`}>
      <h2 id={`g-${title}`} className="text-lg font-semibold">
        {title}{" "}
        <span className="text-sm font-normal text-tertiary">
          ({tokens.length})
        </span>
      </h2>
      <ul className="grid grid-cols-1 gap-xl tablet:grid-cols-2 desktop:grid-cols-3">
        {tokens.map((t) => (
          <Swatch key={t.name} token={t} />
        ))}
      </ul>
    </section>
  )
}

function NestedDemo() {
  const card =
    "flex flex-col gap-lg rounded-lg border border-secondary bg-primary p-2xl text-primary"
  const chip =
    "w-fit rounded-md bg-brand-solid px-lg py-xs text-sm font-medium text-on-brand-solid"
  return (
    <div data-brand="orange" data-testid="nest-1" className={card}>
      <p className="text-sm">data-brand=&quot;orange&quot;</p>
      <span className={chip}>Nút brand</span>
      <div data-neutral="stone" data-testid="nest-2" className={card}>
        <p className="text-sm text-secondary">
          + data-neutral=&quot;stone&quot;
        </p>
        <div data-theme="dark" data-testid="nest-3" className={card}>
          <p className="text-sm text-secondary">
            + data-theme=&quot;dark&quot;
          </p>
          <span className={chip}>Nút brand</span>
        </div>
      </div>
    </div>
  )
}

const HOVER = [
  [
    "Nền, viền, icon khi trỏ vào",
    "hover:bg-primary-hover",
    "tên token thêm -hover",
  ],
  [
    "Mục đang chọn: trỏ vào vẫn thấy là đang chọn",
    "data-active:hover:bg-tertiary",
    "viết riêng, vì hover: thắng data-active:",
  ],
  [
    "Ô bị khoá hoặc chỉ đọc: trỏ vào không đổi màu",
    "disabled:hover-off",
    "tương tự với data-disabled:, data-readonly:",
  ],
] as const

// Ảnh không đổi theo giao diện nên màu đặt trên ảnh cũng không được đổi: chọn theo việc cần làm.
const ON_PHOTO = [
  [
    "Nền nút, thẻ kính tối (chữ, icon trắng)",
    "bg-overlay-control",
    "thêm -hover, -pressed",
  ],
  [
    "Nền nút kính sáng (icon đen)",
    "bg-overlay-control-light",
    "thêm -hover, -pressed",
  ],
  ["Nút trong suốt khi trỏ vào", "bg-overlay-ghost-hover", ""],
  ["Rãnh thanh trượt, thanh tua", "bg-overlay-track", ""],
  ["Phủ nhẹ cả ảnh, video", "bg-overlay-veil", ""],
  ["Viền thẻ kính", "border-overlay-card", ""],
  [
    "Chữ trắng đặt thẳng trên ảnh",
    "bg-(image:--gradient-overlay-scrim)",
    "đệm trên pt-12xl",
  ],
  [
    "Component nằm trong vùng phủ tối (sao, nút, nhãn)",
    'data-theme="dark"',
    "đặt trên vùng phủ",
  ],
] as const

function PhotoCard({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      data-theme={theme}
      className="flex flex-1 flex-col gap-md rounded-lg border border-secondary bg-primary p-xl"
    >
      <div className="relative h-60 overflow-hidden rounded-md bg-[url(/examples/landscape.svg)] bg-cover bg-center">
        <IconButton
          hierarchy="overlay"
          size="sm"
          icon={<BookmarkIcon />}
          accessibleLabel="Lưu ảnh"
          className="absolute top-lg right-lg"
        />
        <div
          data-theme="dark"
          className="absolute inset-x-lg bottom-lg flex flex-col gap-xs rounded-lg bg-overlay-control p-xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset"
        >
          <p className="text-md font-semibold">Đồi xanh buổi sớm</p>
          <Rating value={5} />
        </div>
      </div>
      <p className="text-sm text-secondary">
        {theme === "light" ? "Giao diện sáng" : "Giao diện tối"}
      </p>
    </div>
  )
}

function UseTable({
  caption,
  rows,
}: {
  caption: string
  rows: readonly (readonly [string, string, string])[]
}) {
  return (
    <div tabIndex={0} className="relative overflow-x-auto">
      <table className="w-full table-fixed text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              Việc cần làm
            </th>
            <th scope="col" className="py-sm font-medium">
              Dùng
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([job, use, more]) => (
            <tr key={use} className="border-b border-secondary align-top">
              <td className="py-sm pr-xl text-secondary">{job}</td>
              <td className="py-sm [overflow-wrap:anywhere] text-tertiary">
                <code className="font-mono text-primary">{use}</code>
                {more && `, ${more}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function OnPhoto() {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby="on-photo">
      <h2 id="on-photo" className="text-lg font-semibold">
        Màu trên ảnh, video
      </h2>
      <p className="max-w-(--paragraph-max-width) text-sm text-tertiary">
        Ảnh không đổi theo giao diện, nên màu đặt trên ảnh cũng không đổi: dùng
        nhóm overlay. Hai nhóm alpha-white, alpha-black đảo màu ở giao diện tối,
        chỉ dùng trên nền của hệ thống. Ba gradient cho ảnh xem ở{" "}
        <Link
          href="/docs/gradients"
          className="text-brand-secondary underline underline-offset-2"
        >
          trang Gradients
        </Link>
        .
      </p>
      <div className="flex flex-col gap-xl tablet:flex-row">
        <PhotoCard theme="light" />
        <PhotoCard theme="dark" />
      </div>
      <UseTable caption="Chọn màu trên ảnh, video" rows={ON_PHOTO} />
    </section>
  )
}

export default function ColorsPage() {
  const utility = colorTokens.filter((t) => t.group.startsWith("Utility "))
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Colors</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          {colorTokens.length} màu semantic của collection 3. Color trong Figma.
          Mã hex ghi giá trị Sáng · Tối ở brand Blue, neutral Neutral; ô màu
          dùng biến CSS nên đổi theo chủ đề. Tỉ lệ tương phản lấy từ{" "}
          <code>pnpm tokens:contrast</code> (thấp nhất trên 10 brand × 5 neutral
          × sáng, tối).
        </p>
      </header>

      <section className="flex flex-col gap-xl" aria-labelledby="nest">
        <h2 id="nest" className="text-lg font-semibold">
          Đổi chủ đề trên một khung con
        </h2>
        <p className="max-w-(--paragraph-max-width) text-sm text-tertiary">
          Giống đặt mode trên frame trong Figma: thuộc tính data-brand,
          data-neutral, data-theme áp dụng cho mọi thứ bên trong, lồng nhiều cấp
          vẫn đúng.
        </p>
        <NestedDemo />
      </section>

      <section className="flex flex-col gap-xl" aria-labelledby="hover">
        <h2 id="hover" className="text-lg font-semibold">
          Màu khi trỏ chuột
        </h2>
        <p className="max-w-(--paragraph-max-width) text-sm text-tertiary">
          Trỏ chuột chỉ đổi màu ở thứ bấm được. Class hover-off đi kèm bộ token,
          giữ màu lúc thường cho viền ô, icon phụ và nền của ô đánh dấu, công
          tắc.
        </p>
        <UseTable caption="Chọn màu khi trỏ chuột" rows={HOVER} />
      </section>

      <OnPhoto />

      <ThemeScope>
        <div className="flex flex-col gap-6xl">
          {MAIN_GROUPS.map((g) => (
            <Group
              key={g}
              title={g}
              tokens={colorTokens.filter((t) => t.group === g)}
            />
          ))}
          <Group title="Utility" tokens={utility} />
        </div>
      </ThemeScope>
    </div>
  )
}

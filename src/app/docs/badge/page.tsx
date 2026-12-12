import type { Metadata } from "next"
import {
  ArrowRightIcon,
  ArrowUpIcon,
  GlobeIcon,
  StarIcon,
  UserIcon,
} from "@healing-icons/react"

import { BadgeRemoveDemo } from "@/components/BadgeRemoveDemo"
import { Badge } from "@/registry/healing/ui/badge"
import {
  BADGE_COLORS,
  BADGE_SIZES,
  BADGE_TYPES,
} from "@/registry/healing/ui/badge-variants"

export const metadata: Metadata = { title: "Badge" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-3819"

const PROPS = [
  [
    "type",
    "outline-pill · outline · soft · strong · solid · modern",
    "outline-pill",
  ],
  [
    "color",
    "gray · brand · error · warning · success · slate · sky · blue · indigo · purple · pink · orange",
    "gray",
  ],
  ["size", "sm · md · lg", "md (Figma sm)"],
  ["dot", "true: chấm trạng thái trước chữ", "không có"],
  ["iconLeading, iconTrailing", "ReactNode: icon 12 px", "không có"],
  ["flag", "ReactNode: cờ 16 px (Figma icon=country)", "không có"],
  ["avatar", "ReactNode: avatar 16 px, Badge luôn bo tròn", "không có"],
  ["onRemove", "hàm: có là hiện nút xoá (Figma icon=x-close)", "không có"],
  ["removeLabel", "string: tên đọc nút xoá", '"Remove {chữ}"'],
  ["accessibleLabel", "string: bắt buộc khi chỉ có icon", "không có"],
] as const

const INSTALL = `npx shadcn add @healing/badge`

const CODE = `import { Badge } from "@/components/ui/badge"
import { ArrowUpIcon } from "@healing-icons/react"

<Badge color="success" dot>Active</Badge>
<Badge type="soft" color="brand" iconLeading={<ArrowUpIcon />}>12%</Badge>
<Badge color="blue" onRemove={() => remove("design")}>Design</Badge>
<Badge iconLeading={<StarIcon />} accessibleLabel="Featured" />`

const avatar = (
  <span className="flex items-center justify-center bg-tertiary text-fg-quaternary [&_svg]:size-3">
    <UserIcon />
  </span>
)

function Section({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby={id}>
      <div className="flex flex-col gap-xs">
        <h2 id={id} className="text-lg font-semibold">
          {title}
        </h2>
        {note ? <p className="text-sm text-tertiary">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

export default function BadgePage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Badge</h1>
          <Badge color="blue">Aligned</Badge>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Nhãn nhỏ không bấm được: trạng thái, phân loại, số đếm. Badge bấm được
          (lọc, chọn) dùng Tag hoặc Chip. Tên khác: Badge (shadcn), Label, Pill.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Badge trong Figma
          </a>
          . Kích thước mặc định trong code là{" "}
          <code className="font-mono">md</code> (Figma để sm vì kéo từ Assets
          ra).
        </p>
      </header>

      <Section
        id="types"
        title="Type và color"
        note="outline-pill mặc định; soft, strong để nhấn mạnh dần; solid nổi nhất; modern khung trung tính trên nền nhiều màu (color chỉ tô dot và icon)."
      >
        <div className="flex flex-col gap-md">
          {BADGE_TYPES.map((t) => (
            <div key={t} className="flex flex-wrap items-center gap-sm">
              <code className="w-28 font-mono text-sm text-tertiary">{t}</code>
              {BADGE_COLORS.map((c) =>
                t === "modern" ? (
                  <Badge key={c} type={t} color={c} dot>
                    {c}
                  </Badge>
                ) : (
                  <Badge key={c} type={t} color={c}>
                    {c}
                  </Badge>
                )
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="content"
        title="Nội dung phụ"
        note="Mỗi lần một thứ: dot, icon trước hoặc sau, cờ, avatar, nút xoá, hoặc chỉ icon."
      >
        <div className="flex flex-col gap-md">
          {(["outline-pill", "outline", "solid"] as const).map((t) => (
            <div key={t} className="flex flex-wrap items-center gap-md">
              <code className="w-28 font-mono text-sm text-tertiary">{t}</code>
              <Badge type={t} color="brand">
                Label
              </Badge>
              <Badge type={t} color="brand" dot>
                Label
              </Badge>
              <Badge type={t} color="brand" iconLeading={<ArrowUpIcon />}>
                Label
              </Badge>
              <Badge type={t} color="brand" iconTrailing={<ArrowRightIcon />}>
                Label
              </Badge>
              <Badge type={t} color="brand" flag={<GlobeIcon />}>
                Label
              </Badge>
              <Badge type={t} color="brand" avatar={avatar}>
                Label
              </Badge>
              <Badge
                type={t}
                color="brand"
                iconLeading={<StarIcon />}
                accessibleLabel="Featured"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section id="size" title="Size" note="sm 20 px, md 24 px, lg 28 px.">
        <div className="flex flex-col gap-md">
          {(["outline-pill", "outline"] as const).map((t) => (
            <div key={t} className="flex flex-wrap items-center gap-md">
              {BADGE_SIZES.map((s) => (
                <Badge key={s} type={t} size={s} color="success" dot>
                  {s}
                </Badge>
              ))}
              {BADGE_SIZES.map((s) => (
                <Badge
                  key={`${s}-icon`}
                  type={t}
                  size={s}
                  color="success"
                  iconLeading={<ArrowUpIcon />}
                  accessibleLabel={`Tăng, size ${s}`}
                />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="remove"
        title="Nút xoá"
        note="Rê chuột, dùng phím Tab để xem hover, focus. Xoá xong focus sang Badge kế tiếp."
      >
        <BadgeRemoveDemo />
      </Section>

      <Section
        id="install"
        title="Cài đặt"
        note="Khai báo registry @healing một lần (xem trang Button), cài Badge kéo theo token và cn."
      >
        <pre
          tabIndex={0}
          className="overflow-x-auto rounded-lg bg-secondary p-xl font-mono text-sm text-secondary"
        >
          <code>{INSTALL}</code>
        </pre>
      </Section>

      <Section id="usage" title="Cách dùng">
        <pre
          tabIndex={0}
          className="overflow-x-auto rounded-lg bg-secondary p-xl font-mono text-sm text-secondary"
        >
          <code>{CODE}</code>
        </pre>
        <div tabIndex={0} className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Props của Badge</caption>
            <thead className="text-tertiary">
              <tr className="border-b border-secondary">
                <th scope="col" className="py-sm pr-xl font-medium">
                  Prop
                </th>
                <th scope="col" className="py-sm pr-xl font-medium">
                  Giá trị
                </th>
                <th scope="col" className="py-sm font-medium">
                  Mặc định
                </th>
              </tr>
            </thead>
            <tbody>
              {PROPS.map(([name, values, def]) => (
                <tr key={name} className="border-b border-secondary align-top">
                  <td className="py-sm pr-xl font-mono text-primary">{name}</td>
                  <td className="py-sm pr-xl text-secondary">{values}</td>
                  <td className="py-sm font-mono text-secondary">{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Figma có trục <code className="font-mono">icon</code> (false, dot,
            x-close, icon-leading, icon-trailing, only, country, avatar); code
            không có prop này, truyền nội dung nào hiện nội dung đó.
          </li>
          <li>Kích thước mặc định md (Figma sm).</li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Thẻ span, không vào thứ tự Tab. Chữ là tên; màu chỉ bổ trợ, không
            mang nghĩa một mình (WCAG 1.4.1).
          </li>
          <li>Dot và icon trang trí, ẩn với trình đọc màn hình.</li>
          <li>
            Chỉ icon: role=&quot;img&quot; và aria-label lấy từ accessibleLabel
            (bắt buộc).
          </li>
          <li>
            Nút xoá: thẻ button, tên đọc &quot;Remove {"{chữ}"}&quot;, Enter và
            Space kích hoạt, có focus ring. Vùng bấm 16 px đạt WCAG 2.5.8 nhờ
            ngoại lệ khoảng cách: giữ 24 px quanh nút không có vùng bấm khác.
            Xoá xong, đưa focus sang Badge kế tiếp.
          </li>
          <li>
            Giá trị đổi liên tục (số đếm, trạng thái): đặt
            aria-live=&quot;polite&quot; ở vùng chứa.
          </li>
        </ul>
      </Section>
    </div>
  )
}

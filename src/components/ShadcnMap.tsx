// Bảng đổi từ shadcn sang Healing UI, đặt trong mục "Khác shadcn" của trang component (ComponentDoc prop shadcnDiff).
// Mỗi dòng: cách viết shadcn, cách viết Healing UI, ghi chú (lý do khác, hoặc component thay thế).
// Dữ liệu từng component để ở src/lib/shadcn-map.ts để trang docs và trang duyệt dùng chung.

import { Fragment } from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { StackedTable } from "@/components/DocSection"
import type { ShadcnMapRow } from "@/lib/shadcn-map"

const COLUMNS = [
  { head: "shadcn", className: "font-mono text-secondary" },
  {
    head: "Healing UI",
    className: "font-mono text-primary max-tablet:flex max-tablet:gap-sm",
  },
  { head: "Ghi chú", className: "text-secondary" },
]

/** Hai thẻ viết liền nhau thì được xuống dòng ở giữa: Firefox không tự ngắt ở đó, màn hẹp là bẻ đôi tên thẻ. */
const breakable = (code: string) =>
  code.split(/(?<=>)(?=<)/).map((tag, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {tag}
    </Fragment>
  ))

export function ShadcnMap({
  caption,
  rows,
}: {
  caption: string
  rows: readonly ShadcnMapRow[]
}) {
  return (
    <StackedTable
      caption={caption}
      columns={COLUMNS}
      // Nhiều dòng cùng ghi "(không có)" ở cột shadcn: khoá phải kèm cột Healing UI.
      rows={rows.map(([from, to, note]) => [
        `${from} ${to}`,
        breakable(from),
        <>
          {/* Màn hẹp: hai cách viết nằm trên dưới, mũi tên nói dòng nào là của Healing UI. */}
          <ArrowRightIcon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-tertiary tablet:hidden"
          />
          <span className="min-w-0">{breakable(to)}</span>
        </>,
        note,
      ])}
    />
  )
}

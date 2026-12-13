import Link from "next/link"

import { COMPONENTS } from "@/lib/generated/components"

// Mục "So sánh" của template ComponentDoc: component dễ nhầm, mỗi dòng một câu "dùng khi".
// Có link khi component đã có trang (bảng mapping: hasPage); chưa có thì ghi "Coming soon".
// Trang hiện tại in đậm.

/** [slug trong bảng mapping, mô tả "dùng khi"] */
export type ComparisonItem = readonly [slug: string, what: string]

export function ComparisonList({
  current,
  items,
}: {
  current: string
  items: readonly ComparisonItem[]
}) {
  return (
    <>
      {items.map(([slug, what]) => {
        const entry = COMPONENTS.find((c) => c.slug === slug)
        if (!entry) throw new Error(`ComparisonList: slug "${slug}" không có trong bảng mapping`)
        return (
          <li key={slug}>
            {slug === current ? (
              <strong className="font-semibold text-primary">{entry.name} (trang này)</strong>
            ) : entry.hasPage ? (
              <Link
                href={`/docs/components/${slug}`}
                className="text-brand-secondary underline underline-offset-4"
              >
                {entry.name}
              </Link>
            ) : (
              <>
                {entry.name} <span className="text-tertiary">(Coming soon)</span>
              </>
            )}
            : {what}
          </li>
        )
      })}
    </>
  )
}

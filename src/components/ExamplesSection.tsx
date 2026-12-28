"use client"

import FlipHorizontalIcon from "@healing-icons/react/outline/flip-horizontal"
import { createContext, use, useState, type ReactNode } from "react"

import { DirectionProvider } from "@/registry/healing/ui/direction"
import { Toggle } from "@/registry/healing/ui/toggle"

const Rtl = createContext(false)

/** Mục Examples của trang component, có nút xem mọi ví dụ ở chiều viết từ phải sang trái. */
export function ExamplesSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const [rtl, setRtl] = useState(false)
  return (
    <section className="flex flex-col gap-5xl" aria-labelledby="examples">
      <div className="flex items-center justify-between gap-xl print:break-inside-avoid print:break-after-avoid">
        <h2 id="examples" className="scroll-mt-xl text-lg font-semibold">
          {title}
        </h2>
        {/* Lề âm: nút cao hơn dòng tiêu đề mà hàng vẫn cao bằng tiêu đề. */}
        <Toggle
          data-examples-direction=""
          size="xs"
          className="-my-xxs -mr-(--button-padding-x-xs) print:hidden"
          iconLeading={<FlipHorizontalIcon />}
          pressed={rtl}
          onPressedChange={setRtl}
        >
          Phải sang trái
        </Toggle>
      </div>
      <Rtl value={rtl}>{children}</Rtl>
    </section>
  )
}

/**
 * Phần hình của một ví dụ. Tiêu đề, lời dẫn và mã của ví dụ giữ chiều của trang docs. `className` là cách xếp của mục chứa nó: khung bọc
 * thêm ở chiều phải sang trái phải xếp y như vậy.
 */
export function ExampleBody({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  if (!use(Rtl)) return children
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className={className}>
        {children}
      </div>
    </DirectionProvider>
  )
}

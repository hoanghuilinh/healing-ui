"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Accordion theo Figma Accordion 18842:532 (nhóm) và Accordion item 15669:185 (mục), docs/mapping/accordion.md.
// type, size đặt ở Accordion và truyền xuống mục qua context như Figma ("type, size
// của mục phải trùng nhóm"). Nội dung trượt chiều cao như Collapsible.

type AccordionType = "divider" | "card" | "filled"
type AccordionSize = "sm" | "md" | "lg"

const Ctx = React.createContext<{ type: AccordionType; size: AccordionSize }>({ type: "divider", size: "sm" })

/** Đo từ Figma: padding dọc 8, 12, 16; ngang card, filled 16, 16, 20; khoảng cách 8, 8, 12; icon 16, 20, 24 (icon trong Badge, Kbd giữ cỡ của nó). */
const SIZE: Record<AccordionSize, { item: string; x: string; radius: string; gap: string; title: string; content: string; icon: string; indent: string }> = {
  sm: { item: "py-md", x: "px-2xl", radius: "rounded-xl", gap: "gap-md", title: "text-sm", content: "text-sm", icon: "[&_:where(svg:not(&_[data-slot]:not([data-slot=accordion-chevron],[data-slot=spinner],&)_svg))]:size-4", indent: "pe-6 group-has-[[data-has-icon]]/accordion-item:ps-6" },
  md: { item: "py-xl", x: "px-2xl", radius: "rounded-xl", gap: "gap-md", title: "text-md", content: "text-md", icon: "[&_:where(svg:not(&_[data-slot]:not([data-slot=accordion-chevron],[data-slot=spinner],&)_svg))]:size-5", indent: "pe-7 group-has-[[data-has-icon]]/accordion-item:ps-7" },
  lg: { item: "py-2xl", x: "px-3xl", radius: "rounded-2xl", gap: "gap-xl", title: "text-lg", content: "text-lg", icon: "[&_:where(svg:not(&_[data-slot]:not([data-slot=accordion-chevron],[data-slot=spinner],&)_svg))]:size-6", indent: "pe-9 group-has-[[data-has-icon]]/accordion-item:ps-9" },
}

type AccordionProps = Omit<React.ComponentProps<typeof AccordionPrimitive.Root>, "className"> & {
  className?: string
  /** divider (mục liền nhau, viền dưới) · card (thẻ viền) · filled (thẻ nền bg-secondary, đặt trên bg-primary). */
  type?: AccordionType
  /** sm · md · lg: chữ Text sm, md, lg. */
  size?: AccordionSize
}

function Accordion({ type = "divider", size = "sm", className, ...props }: AccordionProps) {
  return (
    <Ctx.Provider value={{ type, size }}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-type={type}
        className={cn("flex w-full flex-col", type !== "divider" && "gap-md", className)}
        {...props}
      />
    </Ctx.Provider>
  )
}

type AccordionItemProps = Omit<React.ComponentProps<typeof AccordionPrimitive.Item>, "className"> & {
  className?: string
}

function AccordionItem({ className, ...props }: AccordionItemProps) {
  const { type, size } = React.useContext(Ctx)
  const s = SIZE[size]
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "group/accordion-item flex flex-col",
        s.item,
        type === "divider" && "border-b border-secondary",
        type !== "divider" && [s.x, s.radius, "has-focus-visible:shadow-focus-ring"],
        type === "card" &&
          "border border-secondary bg-primary has-[[data-slot=accordion-trigger]:not([data-disabled]):hover]:bg-primary-hover",
        type === "filled" &&
          "bg-secondary forced-edge has-[[data-slot=accordion-trigger]:not([data-disabled]):hover]:bg-(--color-bg-secondary-hover)",
        "data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

type AccordionTriggerProps = Omit<React.ComponentProps<typeof AccordionPrimitive.Trigger>, "className"> & {
  className?: string
  /** Icon đầu tiêu đề (trang trí, aria-hidden); nội dung tự lùi thẳng cột tiêu đề. */
  icon?: React.ReactNode
  /** Cấp heading của tiêu đề (mặc định h3). Mọi mục trong nhóm cùng cấp. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

function AccordionTrigger({ className, icon, headingLevel = 3, children, ...props }: AccordionTriggerProps) {
  const { type, size } = React.useContext(Ctx)
  const s = SIZE[size]
  const Heading = `h${headingLevel}` as const
  return (
    <AccordionPrimitive.Header data-slot="accordion-header" render={<Heading />} className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        data-has-icon={icon ? "" : undefined}
        className={cn(
          "group/accordion-trigger flex min-w-0 flex-1 cursor-pointer items-start text-start font-semibold text-primary outline-none data-disabled:cursor-not-allowed",
          s.gap,
          s.title,
          s.icon,
          // Rê chuột thì chỉ mũi tên đậm lên (Figma). Icon có class màu riêng, icon của component khác giữ màu của nó.
          "[&_svg]:shrink-0 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=spinner],&)_svg))]:text-fg-quaternary hover:[&>[data-slot=accordion-chevron]]:text-fg-quaternary-hover",
          // Khoá riêng nút này (không khoá cả mục): mờ ở đây. Cả mục khoá thì mục đã mờ, nút không mờ thêm.
          "data-disabled:opacity-50 data-disabled:hover-off",
          // divider: vòng focus quanh hàng tiêu đề; card, filled: quanh cả thẻ (ở AccordionItem).
          type === "divider" && "rounded-xs focus-visible:shadow-focus-ring",
          className
        )}
        {...props}
      >
        {icon && (
          <span aria-hidden className="flex h-[1lh] items-center">
            {icon}
          </span>
        )}
        <span className="min-w-0 flex-1">{asWritten(children)}</span>
        <span aria-hidden data-slot="accordion-chevron" className="flex h-[1lh] items-center text-fg-quaternary">
          <ChevronDownIcon className="transition-transform duration-200 motion-reduce:transition-none group-data-panel-open/accordion-trigger:rotate-180" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

type AccordionContentProps = Omit<React.ComponentProps<typeof AccordionPrimitive.Panel>, "className"> & {
  className?: string
}

/** Nội dung lùi trái thẳng cột tiêu đề khi tiêu đề có icon, lùi phải theo chevron (Figma iconSpacer, chevronSpacer). */
function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const { size } = React.useContext(Ctx)
  const s = SIZE[size]
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      // Chỉ cắt trong lúc trượt (clip-path nới ra 4 px). Đứng yên thì không cắt: viền focus của link, nút sát mép còn nguyên, chữ vẫn sắc.
      // allow-discrete chỉ dành cho clip-path; cho cả height thì lúc đóng khung nhảy thẳng từ auto về 0.
      className="flow-root h-(--accordion-panel-height) transition-[height,clip-path] duration-200 [transition-behavior:normal,allow-discrete] ease-[var(--easing-enter),step-end] motion-reduce:transition-none data-ending-style:h-0 data-ending-style:ease-[var(--easing-enter),step-start] data-ending-style:[clip-path:inset(-4px)] data-starting-style:h-0 data-starting-style:[clip-path:inset(-4px)]"
      {...props}
    >
      {/* Khoảng cách tới tiêu đề nằm trong panel để khi đóng không còn khoảng trống. Lùi phải theo chevron. */}
      <div
        className={cn(
          "font-normal text-tertiary",
          size === "lg" ? "pt-xl" : "pt-md",
          s.content,
          s.indent,
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
export type { AccordionProps, AccordionItemProps, AccordionTriggerProps, AccordionContentProps, AccordionType, AccordionSize }

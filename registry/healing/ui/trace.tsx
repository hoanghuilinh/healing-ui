"use client"

import * as React from "react"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import {
  asWritten,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/healing/ui/collapsible"

// Không có hình Figma (docs/mapping/trace.md). API như shadcn Trace: một dòng gồm icon, tiêu đề, mô tả, trạng thái; dòng
// mở ra được, làm link hoặc mở Dialog. Nền cho Reasoning, Tool, Task, Sources, Plan... của cụm AI Elements.

type TraceStatus = "running" | "error" | "pending"

/** Danh sách các bước trợ lý đã làm. Thẻ a, button bọc trực tiếp một TraceLine tự ôm chữ và có vòng focus. */
function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn(
        "flex w-full min-w-0 flex-col gap-lg text-sm",
        "*:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-sm *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:shadow-focus-ring",
        className
      )}
      {...props}
    />
  )
}

type TraceLineProps = React.ComponentProps<"span"> & {
  /** Bỏ trống: đã xong · running: đang chạy (kèm Spinner) · error: hỏng · pending: chưa tới. Tiêu đề cũng phải nói rõ. */
  status?: TraceStatus
}

/** Một dòng, cao 20. Muốn bấm được thì bọc bằng trigger, link hoặc button. */
function TraceLine({ className, status, ...props }: TraceLineProps) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-md text-sm text-tertiary transition-colors motion-reduce:transition-none",
        "in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-primary",
        "data-[status=error]:text-error-primary data-[status=error]:in-[a:hover,button:hover]:text-error-primary data-[status=running]:text-secondary",
        className
      )}
      {...props}
    />
  )
}

/** Icon trang trí (aria-hidden) 16 px. Bước chưa tới thì mờ. */
function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn(
        "flex size-4 shrink-0 items-center justify-center in-data-[status=pending]:opacity-60 forced-colors:in-data-[status=pending]:opacity-100 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** Tiêu đề một dòng: hết chỗ mới cắt bằng dấu ba chấm. */
function TraceTitle({
  className,
  children,
  onPointerEnter,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-title"
      className={cn(SHARE_ROW, "truncate", className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        titleWhenCut(event)
      }}
      {...props}
    >
      {asWritten(children)}
    </span>
  )
}

/** Chữ phụ sau tiêu đề (thời gian, số lượng, tên miền): tiêu đề dài thì vẫn đủ chữ, chỉ cắt khi cả hai cùng dài. */
function TraceDescription({
  className,
  children,
  onPointerEnter,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-description"
      className={cn(
        SHARE_ROW,
        "truncate text-quaternary tabular-nums",
        className
      )}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        titleWhenCut(event)
      }}
      {...props}
    >
      {asWritten(children)}
    </span>
  )
}

/** Dòng mở ra được. Mặc định đóng; muốn tự mở khi đang chạy: open={open ?? running}. */
function TraceCollapsible({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Collapsible>, "className"> & {
  className?: string
}) {
  return (
    <Collapsible
      data-slot="trace-collapsible"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...props}
    />
  )
}

/** Nút mở, bọc TraceLine; mũi tên xoay khi mở. */
function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string
}) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn(
        "group/trace-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-xs rounded-sm text-start text-tertiary outline-none hover:text-primary focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:text-tertiary",
        className
      )}
      {...props}
    >
      {children}
      <TraceIcon className="text-fg-quaternary transition-transform group-aria-expanded/trace-trigger:rotate-90 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-aria-expanded/trace-trigger:-rotate-90">
        <ChevronRightIcon />
      </TraceIcon>
    </CollapsibleTrigger>
  )
}

/** Chi tiết của dòng: thụt vào, có đường kẻ thẳng dưới icon. Chứa chữ, CodeBlock hoặc một Trace con. */
function TraceCollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="trace-collapsible-content"
      className="min-w-0"
      {...props}
    >
      <div
        data-slot="trace-collapsible-content-inner"
        className={cn(
          "ms-md mt-md mb-xs min-w-0 border-s border-secondary ps-xl pe-xs text-sm wrap-break-word text-tertiary",
          className
        )}
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
}
export type { TraceLineProps, TraceStatus }

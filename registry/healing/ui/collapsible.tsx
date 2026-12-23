"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

import { cn } from "@/registry/healing/lib/utils"

// Collapsible (APG Disclosure), docs/mapping/collapsible.md. Figma không có set riêng:
// là nền cho Accordion, Sidebar, Tree view. Tên phần con giữ như shadcn.
// Trigger không có style: truyền render={<Button />} hoặc tự style; mũi tên xoay theo data-panel-open.

function Collapsible(props: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger(props: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
}

type CollapsibleContentProps = Omit<React.ComponentProps<typeof CollapsiblePrimitive.Panel>, "className"> & {
  className?: string
}

/**
 * Mở, đóng trượt chiều cao 200 ms; giảm chuyển động thì không trượt. Cắt nội dung bằng clip-path nới ra 4 px chứ không
 * phải overflow-hidden, để viền focus của mục sát mép không bị cắt.
 */
function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn(
        "flow-root h-(--collapsible-panel-height) [clip-path:inset(-4px)] transition-[height] duration-200 ease-out motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0",
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
export type { CollapsibleContentProps }

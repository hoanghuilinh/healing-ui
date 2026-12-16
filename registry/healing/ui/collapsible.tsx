"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

import { cn } from "@/registry/healing/lib/utils"

// Collapsible (APG Disclosure), docs/mapping/collapsible.md (Claude tự duyệt theo A13). Figma không có set riêng
// (bảng mapping: nền cho Accordion, Sidebar, Tree view). Tên phần con giữ như shadcn.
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

/** Mở, đóng trượt chiều cao 200 ms; giảm chuyển động thì không trượt. */
function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0",
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
export type { CollapsibleContentProps }

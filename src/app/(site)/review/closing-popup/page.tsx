"use client"

import * as React from "react"

import { SAMPLE } from "@/lib/color-samples"
import { Button } from "@/registry/healing/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/healing/ui/collapsible"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  InlineField,
  InlineFieldNumber,
} from "@/registry/healing/ui/inline-field"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { TagInput } from "@/registry/healing/ui/tag-input"

// Trang thử của tests/closing-popup.spec.ts: ô nhập trong khung nổi, chữ còn gõ dở mà bấm Esc.
// Bản nháp còn thì khung mở, đóng khung là bỏ bản nháp: ô nào ghi thêm một lần sau khi đóng thì khung lại mở ra.

const SAVED = {
  stock: 4,
  width: 320,
  depth: 60,
  tags: ["Oak"],
  accent: SAMPLE.green,
  fill: SAMPLE.blue,
  due: new Date(2026, 4, 12),
}
type Values = typeof SAVED

function useDraft() {
  const [draft, setDraft] = React.useState<Values | null>(null)
  const [writes, setWrites] = React.useState(0)
  const values = draft ?? SAVED
  const wrote = () => setWrites((n) => n + 1)
  const change = (part: Partial<Values>) => {
    wrote()
    setDraft({ ...values, ...part })
  }
  return {
    writes,
    popup: {
      open: draft !== null,
      onOpenChange: (open: boolean) => setDraft(open ? SAVED : null),
    },
    fields: (
      <div className="flex flex-col gap-xl">
        <NumberInput
          aria-label="Stock"
          value={values.stock}
          onValueChange={(stock) => change({ stock: stock ?? 0 })}
          onValueCommitted={wrote}
        />
        <InlineField label="Width">
          <InlineFieldNumber
            value={values.width}
            onValueChange={(width) => change({ width: width ?? 0 })}
            onValueCommitted={wrote}
          />
        </InlineField>
        {/* Ô tự giữ giá trị: số vừa gõ đã là giá trị, chỉ còn onValueCommitted để biết lúc nào lưu. */}
        <NumberInput
          aria-label="Seats"
          defaultValue={2}
          onValueCommitted={wrote}
        />
        <InlineField label="Height">
          <InlineFieldNumber defaultValue={90} onValueCommitted={wrote} />
        </InlineField>
        {/* Khối thu gọn đang đóng, khung nổi thì đang mở: ô nằm ngoài phần đóng vẫn là ô đang dùng. */}
        <Collapsible className="flex flex-col gap-xl">
          <NumberInput
            aria-label="Depth"
            value={values.depth}
            onValueChange={(depth) => change({ depth: depth ?? 0 })}
            onValueCommitted={wrote}
          />
          <CollapsibleTrigger render={<Button hierarchy="tertiary" />}>
            More about depth
          </CollapsibleTrigger>
          <CollapsibleContent>Measured without the handle.</CollapsibleContent>
        </Collapsible>
        <TagInput
          aria-label="Tags"
          value={values.tags}
          onValueChange={(tags) => change({ tags })}
        />
        <DateInput
          aria-label="Due"
          value={values.due}
          onValueChange={(due) => change({ due })}
        />
        <ColorInput
          aria-label="Accent"
          value={values.accent}
          onValueChange={(accent) => change({ accent })}
        />
        <ColorPicker
          alpha
          value={values.fill}
          onValueChange={(fill) => change({ fill })}
        />
      </div>
    ),
  }
}

function Writes({ of, count }: { of: string; count: number }) {
  return <output aria-label={`${of} writes`}>{count}</output>
}

function InPopover() {
  const { writes, popup, fields } = useDraft()
  return (
    <>
      <Popover {...popup}>
        <PopoverTrigger render={<Button hierarchy="secondary" />}>
          Popover
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Popover</PopoverTitle>
          {fields}
        </PopoverContent>
      </Popover>
      <Writes of="Popover" count={writes} />
    </>
  )
}

function InDialog() {
  const { writes, popup, fields } = useDraft()
  return (
    <>
      <Dialog {...popup}>
        <DialogTrigger render={<Button hierarchy="secondary" />}>
          Dialog
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog</DialogTitle>
          </DialogHeader>
          <DialogBody>{fields}</DialogBody>
        </DialogContent>
      </Dialog>
      <Writes of="Dialog" count={writes} />
    </>
  )
}

function InDrawer() {
  const { writes, popup, fields } = useDraft()
  return (
    <>
      <Drawer {...popup}>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Drawer
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drawer</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>{fields}</DrawerBody>
        </DrawerContent>
      </Drawer>
      <Writes of="Drawer" count={writes} />
    </>
  )
}

export default function ClosingPopupPage() {
  return (
    <div className="flex flex-col items-start gap-md p-xl">
      <InPopover />
      <InDialog />
      <InDrawer />
    </div>
  )
}

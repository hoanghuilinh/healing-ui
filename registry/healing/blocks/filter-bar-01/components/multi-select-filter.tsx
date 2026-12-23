"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"

// Ô chọn nhiều giá trị của thanh lọc (Figma Multi-select 12206:577041): ô bấm như Select, bảng có ô tìm, ô tick, Cancel và Apply.
// Tick chỉ là nháp; Apply mới đổi bộ lọc, Cancel hay Esc giữ như cũ.

type MultiSelectFilterProps = {
  options: readonly string[]
  value: readonly string[]
  onValueChange: (value: string[]) => void
  /** Chữ khi chưa chọn, nghĩa là không lọc: "All countries". */
  placeholder: string
  searchPlaceholder?: string
  /** Tên của ô khi không nằm trong Field có FieldLabel. */
  "aria-label"?: string
  className?: string
}

export function MultiSelectFilter({
  options,
  value,
  onValueChange,
  placeholder,
  searchPlaceholder = "Search",
  className,
  ...props
}: MultiSelectFilterProps) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<string[]>([])
  return (
    <Combobox
      items={options}
      multiple
      size="sm"
      value={open ? draft : [...value]}
      onValueChange={setDraft}
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft([...value])
        setOpen(next)
      }}
    >
      <ComboboxTrigger className={className} {...props}>
        <ComboboxValue placeholder={placeholder} max={1} />
      </ComboboxTrigger>
      <ComboboxContent className="min-w-64">
        <ComboboxInput placeholder={searchPlaceholder} />
        <ComboboxEmpty>No matches.</ComboboxEmpty>
        <ComboboxList>
          {(option: string) => (
            <ComboboxItem key={option} value={option} indicator="checkbox">
              {option}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxFooter>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => {
              onValueChange(draft)
              setOpen(false)
            }}
          >
            Apply
          </Button>
        </ComboboxFooter>
      </ComboboxContent>
    </Combobox>
  )
}

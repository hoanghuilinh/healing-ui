"use client"

import * as React from "react"

import {
  CATEGORIES,
  TAGS,
  type Category,
  type Stock,
  type Tag,
} from "@/registry/healing/blocks/data-table-05/components/products"
import { Badge, type BadgeColor } from "@/registry/healing/ui/badge"
import { BadgeDuo } from "@/registry/healing/ui/badge-duo"
import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/registry/healing/ui/combobox"
import {
  InlineField,
  InlineFieldNumber,
} from "@/registry/healing/ui/inline-field"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import {
  TableCellEditor,
  TableCellTrigger,
} from "@/registry/healing/ui/table-cell-editor"

// Ba loại ô sửa của bảng sản phẩm (Figma Table cell editor: select-dropdown, badges-multiple, badge-duo).

type CellProps<Value> = {
  /** Tên của ô cho trình đọc màn hình: "Tags of Linen sofa". */
  label: string
  value: Value
  onValueChange: (value: Value) => void
}

export function CategoryCell({
  label,
  value,
  onValueChange,
}: CellProps<Category | null>) {
  return (
    <TableCellEditor>
      <Select size="sm" value={value} onValueChange={onValueChange}>
        <SelectTrigger aria-label={label} className="w-30">
          <SelectValue placeholder="Choose" />
        </SelectTrigger>
        <SelectContent>
          {CATEGORIES.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </TableCellEditor>
  )
}

const TAG_COLOR: Record<Tag, BadgeColor> = {
  New: "blue",
  Bestseller: "purple",
  Sale: "orange",
  Handmade: "pink",
  Recycled: "success",
  Limited: "indigo",
}
const TAGS_SHOWN = 2

/** Bấm đâu trong ô cũng mở danh sách nhãn; hai nhãn đầu hiện ra, còn lại gom vào "+1". */
export function TagsCell({ label, value, onValueChange }: CellProps<Tag[]>) {
  const more = value.slice(TAGS_SHOWN)
  return (
    <TableCellEditor>
      <Combobox
        items={TAGS}
        multiple
        size="sm"
        value={value}
        onValueChange={onValueChange}
      >
        <ComboboxTrigger aria-label={label} render={<TableCellTrigger />}>
          {value.length === 0 ? (
            <span className="text-placeholder">Add tags</span>
          ) : (
            value.slice(0, TAGS_SHOWN).map((tag) => (
              <Badge key={tag} size="sm" color={TAG_COLOR[tag]}>
                {tag}
              </Badge>
            ))
          )}
          {more.length > 0 ? (
            <Badge size="sm">
              <span aria-hidden="true">+{more.length}</span>
              <span className="sr-only">{more.join(", ")}</span>
            </Badge>
          ) : null}
        </ComboboxTrigger>
        <ComboboxContent className="min-w-60">
          <ComboboxInput placeholder="Search tags" />
          <ComboboxEmpty>No tag found.</ComboboxEmpty>
          <ComboboxList>
            {(tag: Tag) => (
              <ComboboxItem key={tag} value={tag} indicator="checkbox">
                {tag}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </TableCellEditor>
  )
}

const PLACES = [
  { key: "store", label: "Store" },
  { key: "warehouse", label: "Warehouse" },
] as const

/** Hai số trong một ô, sửa trong bảng nhỏ. Đóng bảng nhỏ mới lưu, một lần cho cả hai số; Esc thì bỏ. */
export function StockCell({ label, value, onValueChange }: CellProps<Stock>) {
  const [draft, setDraft] = React.useState<Stock | null>(null)
  const stock = draft ?? value

  function close(save: boolean) {
    setDraft(null)
    if (save && draft && PLACES.some(({ key }) => draft[key] !== value[key]))
      onValueChange(draft)
  }

  return (
    <TableCellEditor>
      <Popover
        open={draft !== null}
        onOpenChange={(open, { reason }) =>
          open ? setDraft(value) : close(reason !== "escape-key")
        }
      >
        <PopoverTrigger render={<TableCellTrigger />}>
          {PLACES.map(({ key, label }) => (
            <BadgeDuo
              key={key}
              color={stock[key] === 0 ? "error" : "gray"}
              label={label}
              value={stock[key]}
            />
          ))}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <PopoverTitle>{label}</PopoverTitle>
          <form
            className="flex flex-col gap-md"
            onSubmit={(event) => {
              event.preventDefault()
              close(true)
            }}
          >
            {PLACES.map(({ key, label }) => (
              <InlineField key={key} label={label}>
                <InlineFieldNumber
                  min={0}
                  value={stock[key]}
                  onValueChange={(next) =>
                    setDraft({ ...stock, [key]: next ?? 0 })
                  }
                />
              </InlineField>
            ))}
            <Button type="submit" size="sm" className="mt-xs w-full">
              Done
            </Button>
          </form>
        </PopoverContent>
      </Popover>
    </TableCellEditor>
  )
}

"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  type ComboboxSize,
} from "@/registry/healing/ui/combobox"
import { Field } from "@/registry/healing/ui/field"
import { Kbd } from "@/registry/healing/ui/kbd"

import spec from "../../../../../scripts/review/combobox.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/combobox.json.
// Figma: tắt nhãn, gợi ý, mô tả trong ô (showLabel, showHint, showDescription false); ô rộng 320, multiple 400; phím tắt ⌘K.
// Hàng "open": danh sách mở sẵn 8 dòng "Label Description", dòng 2 đang chọn.
type V = { multiple: string; invalid: string; size: string; state: string }
type Item = { id: number; label: string }
const ITEMS: Item[] = Array.from({ length: 8 }, (_, i) => ({ id: i, label: "Label" }))

function Single({ v }: { v: V }) {
  const open = v.state === "open"
  const filled = v.state === "filled" || open
  return (
    <Field invalid={v.invalid === "true"} className="w-80 shrink-0">
      <Combobox
        size={v.size as ComboboxSize}
        items={ITEMS}
        defaultValue={filled ? ITEMS[1] : null}
        itemToStringLabel={() => "Value"}
        isItemEqualToValue={(a: Item, b: Item) => a.id === b.id}
        open={open || undefined}
        modal={false}
        disabled={v.state === "disabled"}
      >
        <ComboboxInput placeholder="Placeholder" shortcut={<Kbd>⌘K</Kbd>} />
        <ComboboxContent className="data-starting-style:scale-100 data-starting-style:opacity-100">
          <ComboboxList>
            {(it: Item) => (
              <ComboboxItem key={it.id} value={it} description="Description">
                {it.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

function Multiple({ v }: { v: V }) {
  return (
    <div className="w-100 shrink-0">
      <Combobox size={v.size as ComboboxSize} items={ITEMS} multiple defaultInputValue="Value" defaultValue={[ITEMS[0], ITEMS[1]]} isItemEqualToValue={(a: Item, b: Item) => a.id === b.id}>
        <ComboboxChips shortcut={<Kbd>⌘K</Kbd>}>
          <ComboboxValue>
            {(selected: Item[]) =>
              selected.map((p) => (
                <ComboboxChip
                  key={p.id}
                  avatar={
                    <Avatar size="2xs">
                      <AvatarFallback>L</AvatarFallback>
                    </Avatar>
                  }
                >
                  {p.label}
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsInput />
        </ComboboxChips>
      </Combobox>
    </div>
  )
}

export default function ComboboxReview() {
  React.useEffect(() => {
    const t = window.setTimeout(() => window.dispatchEvent(new Event("resize")), 300)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className="flex flex-col items-start gap-xl p-xl pb-[480px]">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-start gap-md bg-primary p-xl"
          style={r.id === "open" ? { height: 326 } : undefined}
        >
          {r.variants.map((v, i) => (v.multiple === "true" ? <Multiple key={i} v={v} /> : <Single key={i} v={v} />))}
        </div>
      ))}
    </div>
  )
}

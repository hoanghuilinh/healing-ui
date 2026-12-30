"use client"

import * as React from "react"
import UserIcon from "@healing-icons/react/outline/user"

import { Dot } from "@/registry/healing/ui/dot"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type SelectSize,
} from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/select.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/select.json.
// Mỗi instance Figma: nhãn "Label" + ô rộng 320; giá trị "Value", chữ phụ "Description" cách 6; menu 8 dòng "Label Description".
// Hàng "open": menu mở sẵn (open), không nhận focus; hàng cao cố định như khung Figma (12 + ô + 4 + menu + 12).

type V = { size: string; type: string; invalid: string; state: string }

function ValueText({ leading }: { leading?: React.ReactNode }) {
  return (
    <>
      {leading}
      <span className="flex min-w-0 items-center gap-sm">
        <span>Value</span>
        <span className="text-tertiary">Description</span>
      </span>
    </>
  )
}

function Instance({ v }: { v: V }) {
  const size = v.size as SelectSize
  const open = v.state === "open"
  const filled = v.state !== "placeholder" && v.state !== "disabled"
  const leading =
    v.type === "icon-leading" ? (
      <UserIcon aria-hidden="true" className="text-fg-quaternary" />
    ) : v.type === "dot-leading" ? (
      <Dot size={size === "xs" || size === "sm" ? "sm" : "md"} color="success" aria-hidden="true" />
    ) : undefined
  return (
    <Field invalid={v.invalid === "true"} className="w-80 shrink-0">
      <FieldLabel>Label</FieldLabel>
      <Select
        size={size}
        defaultValue={filled ? "1" : null}
        open={open || undefined}
        disabled={v.state === "disabled"}
        readOnly={v.state === "read-only"}
        modal={false}
      >
        <SelectTrigger>
          {filled ? (
            <SelectValue>{() => <ValueText leading={leading} />}</SelectValue>
          ) : (
            <SelectValue placeholder="Placeholder" />
          )}
        </SelectTrigger>
        <SelectContent className="data-starting-style:scale-100 data-starting-style:opacity-100">
          {Array.from({ length: 8 }, (_, i) => (
            <SelectItem key={i} value={String(i + 1)} description="Description">
              Label
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

const OPEN_H: Record<string, number> = { "open-md": 350, "open-xs": 310 }

export default function SelectReview() {
  // Menu mở sẵn tính vị trí trước khi các hàng trên đủ cao: báo resize để Base UI đặt lại.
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
          className={r.id.startsWith("open") ? "flex items-start gap-md bg-primary p-xl" : "flex items-center gap-md bg-primary p-xl"}
          style={OPEN_H[r.id] ? { height: OPEN_H[r.id] } : undefined}
        >
          {r.variants.map((v, i) => (
            <Instance key={i} v={v as V} />
          ))}
        </div>
      ))}
    </div>
  )
}

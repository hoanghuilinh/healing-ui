"use client"

import * as React from "react"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Nút kính lúp mở thành ô tìm: focus vào ô ngay, Escape xoá chữ và trả focus về nút, rời ô còn trống thì thu lại.

type SearchToggleProps = {
  /** Tên của nút và chữ gợi ý trong ô: "Search orders". */
  label: string
  value: string
  onValueChange: (value: string) => void
  /** Lớp của ô tìm, thường để đặt bề rộng. */
  className?: string
}

export function SearchToggle({
  label,
  value,
  onValueChange,
  className,
}: SearchToggleProps) {
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const [focused, setFocused] = React.useState(false)

  if (!focused && value === "")
    return (
      <IconButton
        ref={buttonRef}
        size="sm"
        hierarchy="secondary"
        icon={<MagnifierIcon />}
        accessibleLabel={label}
        aria-expanded={false}
        onClick={() => setFocused(true)}
      />
    )
  return (
    <SearchField
      autoFocus={focused}
      placeholder={label}
      value={value}
      onValueChange={onValueChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        // Esc chỉ thu ô tìm, không đóng hộp thoại đang chứa thanh lọc.
        event.stopPropagation()
        event.nativeEvent.stopImmediatePropagation()
        onValueChange("")
        setFocused(false)
        requestAnimationFrame(() => buttonRef.current?.focus())
      }}
      className={className}
    />
  )
}

"use client"

import * as React from "react"
import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"

// Ô tìm của thanh lọc: lọc ngay khi gõ, nút xoá khi có chữ, phím tắt ⌘K (Ctrl K) đưa focus vào ô.

type SearchFieldProps = {
  ref?: React.Ref<HTMLInputElement>
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  /** Bật phím tắt ⌘K và hiện gợi ý phím từ 768 px. */
  shortcut?: boolean
  autoFocus?: boolean
  onFocus?: React.FocusEventHandler<HTMLInputElement>
  onBlur?: React.FocusEventHandler<HTMLInputElement>
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>
  className?: string
}

export function SearchField({
  ref,
  value,
  onValueChange,
  placeholder = "Search orders",
  shortcut = false,
  className,
  ...props
}: SearchFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current!, [])
  React.useEffect(() => {
    if (!shortcut) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k") return
      if (!event.metaKey && !event.ctrlKey) return
      event.preventDefault()
      inputRef.current?.focus()
      inputRef.current?.select()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [shortcut])

  return (
    <InputGroup size="sm" className={className}>
      <InputGroupAddon>
        <MagnifierIcon />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onValueChange={onValueChange}
        // Tắt dấu X riêng của trình duyệt: ô đã có nút xoá.
        className="[&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      {value ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            icon={<CircleXmarkIcon />}
            accessibleLabel="Clear search"
            onClick={() => {
              onValueChange("")
              inputRef.current?.focus()
            }}
          />
        </InputGroupAddon>
      ) : shortcut ? (
        <InputGroupAddon align="inline-end" className="max-tablet:hidden">
          <Kbd mod aria-hidden="true">
            K
          </Kbd>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

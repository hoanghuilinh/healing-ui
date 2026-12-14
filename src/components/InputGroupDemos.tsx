"use client"

import { useRef, useState } from "react"
import { CircleXmarkIcon, EyeIcon, EyeSlashIcon, LockIcon, MagnifierIcon } from "@healing-icons/react"

import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"

// Mẫu mật khẩu (docs/mapping/input-group.md mục 13): nút mắt là Icon button aria-pressed, tên giữ nguyên.
export function PasswordDemo() {
  const [shown, setShown] = useState(false)
  return (
    <Field className="max-w-80">
      <FieldLabel>Mật khẩu</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <LockIcon />
        </InputGroupAddon>
        <InputGroupInput
          id="pw-demo"
          type={shown ? "text" : "password"}
          autoComplete="current-password"
          defaultValue="healing-ui"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            icon={shown ? <EyeSlashIcon /> : <EyeIcon />}
            accessibleLabel="Hiện mật khẩu"
            aria-pressed={shown}
            onClick={() => setShown((v) => !v)}
          />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Ít nhất 8 ký tự.</FieldDescription>
    </Field>
  )
}

// Mẫu tìm kiếm: nút xoá chỉ hiện khi có chữ, xoá xong focus về ô. Phím tắt là Kbd mod (⌘K trên máy Apple, Ctrl K ở máy khác).
export function SearchDemo() {
  const [value, setValue] = useState("")
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div className="max-w-80">
      <InputGroup>
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id="search-demo"
          type="search"
          aria-label="Tìm kiếm"
          placeholder="Tìm kiếm"
          value={value}
          onValueChange={setValue}
        />
        <InputGroupAddon align="inline-end">
          {value ? (
            <InputGroupButton
              icon={<CircleXmarkIcon />}
              accessibleLabel="Xoá"
              onClick={() => {
                setValue("")
                ref.current?.focus()
              }}
            />
          ) : (
            <Kbd mod aria-hidden="true">
              K
            </Kbd>
          )}
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

// Bộ đếm ký tự (mục 15): ở hàng gợi ý của Field (FieldDescription aside), không nằm trong ô.
// Chỉ đọc to (aria-live polite) khi còn 10 ký tự trở xuống, để không đọc mỗi lần gõ.
export function CounterDemo() {
  const max = 40
  const [value, setValue] = useState("Healing UI")
  const left = max - value.length
  return (
    <Field className="max-w-80">
      <FieldLabel>Tên hiển thị</FieldLabel>
      <InputGroup>
        <InputGroupInput id="counter-demo" maxLength={max} value={value} onValueChange={setValue} />
      </InputGroup>
      <FieldDescription
        aside={
          <span aria-live={left <= 10 ? "polite" : "off"}>
            {value.length}/{max}
          </span>
        }
      >
        Hiện trên hồ sơ của bạn.
      </FieldDescription>
    </Field>
  )
}

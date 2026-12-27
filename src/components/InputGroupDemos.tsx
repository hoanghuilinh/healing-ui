"use client"

import { useRef, useState } from "react"
import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"
import EyeIcon from "@healing-icons/react/outline/eye"
import EyeSlashIcon from "@healing-icons/react/outline/eye-slash"
import LockIcon from "@healing-icons/react/outline/lock"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Label } from "@/registry/healing/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"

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

// Dropdown trong ô (Figma leading-dropdown, trailing-dropdown, phone-number; docs/mapping/input-group.md mục 14):
// Select đặt trong InputGroupAddon, nhóm tự bỏ viền ô Select; Select cùng size với nhóm; ô Select cần aria-label.
// Bọc Field cũng được: nhãn, giá trị của Field là của ô nhập, Select giữ tên riêng.
const COUNTRIES = [
  { value: "VN", label: "VN", code: "+84" },
  { value: "US", label: "US", code: "+1" },
  { value: "JP", label: "JP", code: "+81" },
  { value: "SG", label: "SG", code: "+65" },
]
const CURRENCIES = [
  { value: "VND", label: "VND" },
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
]

export function PhoneDemo({ size = "md" }: { size?: "xs" | "sm" | "md" | "lg" }) {
  const [country, setCountry] = useState("VN")
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <div className="flex max-w-80 flex-col gap-sm">
      <Label htmlFor={`phone-${size}`}>Số điện thoại</Label>
      {/* Số điện thoại đọc từ trái sang phải ở mọi ngôn ngữ, mã nước đứng trước số. */}
      <InputGroup dir="ltr" size={size}>
        <InputGroupAddon>
          <Select
            size={size}
            items={COUNTRIES}
            value={country}
            onValueChange={(v) => v && setCountry(v)}
          >
            <SelectTrigger aria-label="Quốc gia">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-48">
              {COUNTRIES.map((c) => (
                <SelectItem key={c.value} value={c.value} description={c.code}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </InputGroupAddon>
        <InputGroupInput
          id={`phone-${size}`}
          type="tel"
          autoComplete="tel-national"
          placeholder={`${code} 912 345 678`}
        />
      </InputGroup>
    </div>
  )
}

export function CurrencyDemo() {
  return (
    <div className="flex max-w-80 flex-col gap-sm">
      <Label htmlFor="amount-demo">Số tiền</Label>
      <InputGroup>
        <InputGroupInput id="amount-demo" inputMode="decimal" placeholder="1,000.00" />
        <InputGroupAddon align="inline-end">
          <Select items={CURRENCIES} defaultValue="USD">
            <SelectTrigger aria-label="Đơn vị tiền">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" className="w-32">
              {CURRENCIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

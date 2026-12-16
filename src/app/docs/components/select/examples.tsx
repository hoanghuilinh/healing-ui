"use client"

import * as React from "react"
import { GlobeIcon, UserIcon } from "@healing-icons/react"

import { Dot } from "@/registry/healing/ui/dot"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectSize,
} from "@/registry/healing/ui/select"

const FRUITS = { apple: "Táo", banana: "Chuối", mango: "Xoài", grape: "Nho", orange: "Cam" }

export function BasicExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Trái cây</FieldLabel>
      <Select items={FRUITS}>
        <SelectTrigger>
          <SelectValue placeholder="Chọn một loại" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(FRUITS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>Chọn một giá trị, không gõ.</FieldDescription>
    </Field>
  )
}

export function SizesExample() {
  return (
    <div className="grid max-w-80 gap-xl">
      {(["xs", "sm", "md", "lg"] as SelectSize[]).map((size) => (
        <Field key={size}>
          <FieldLabel>{`size ${size}`}</FieldLabel>
          <Select size={size} items={FRUITS} defaultValue="mango">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(FRUITS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      ))}
    </div>
  )
}

const PEOPLE = [
  { value: "olivia", label: "Olivia Rhye", handle: "@olivia" },
  { value: "phoenix", label: "Phoenix Baker", handle: "@phoenix" },
  { value: "lana", label: "Lana Steiner", handle: "@lana" },
]

export function DescriptionExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Người phụ trách</FieldLabel>
      <Select items={PEOPLE} defaultValue="olivia">
        <SelectTrigger>
          <SelectValue>
            {(value: string) => {
              const p = PEOPLE.find((x) => x.value === value)
              return p ? (
                <>
                  <UserIcon aria-hidden="true" className="text-fg-quaternary" />
                  <span className="truncate">{p.label}</span>
                  <span className="truncate text-tertiary">{p.handle}</span>
                </>
              ) : null
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {PEOPLE.map((p) => (
            <SelectItem key={p.value} value={p.value} description={p.handle}>
              <UserIcon aria-hidden="true" className="text-fg-quaternary" />
              {p.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

const STATUS = [
  { value: "online", label: "Đang hoạt động", color: "success" },
  { value: "away", label: "Vắng mặt", color: "warning" },
  { value: "offline", label: "Ngoại tuyến", color: "gray" },
] as const

export function DotExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Trạng thái</FieldLabel>
      <Select items={STATUS} defaultValue="online">
        <SelectTrigger>
          <SelectValue>
            {(value: string) => {
              const s = STATUS.find((x) => x.value === value)
              return s ? (
                <>
                  <Dot size="md" color={s.color} aria-hidden="true" />
                  {s.label}
                </>
              ) : null
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {STATUS.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              <Dot size="md" color={s.color} aria-hidden="true" />
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

const TIMEZONES = {
  "asia-hcm": "Hồ Chí Minh (GMT+7)",
  "asia-tokyo": "Tokyo (GMT+9)",
  "europe-london": "London (GMT+0)",
  "europe-paris": "Paris (GMT+1)",
  "us-ny": "New York (GMT-5)",
  "us-la": "Los Angeles (GMT-8)",
}

export function GroupsExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Múi giờ</FieldLabel>
      <Select items={TIMEZONES}>
        <SelectTrigger>
          <GlobeIcon aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />
          <SelectValue placeholder="Chọn múi giờ" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Châu Á</SelectLabel>
            <SelectItem value="asia-hcm">{TIMEZONES["asia-hcm"]}</SelectItem>
            <SelectItem value="asia-tokyo">{TIMEZONES["asia-tokyo"]}</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Châu Âu</SelectLabel>
            <SelectItem value="europe-london">{TIMEZONES["europe-london"]}</SelectItem>
            <SelectItem value="europe-paris">{TIMEZONES["europe-paris"]}</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Châu Mỹ</SelectLabel>
            <SelectItem value="us-ny">{TIMEZONES["us-ny"]}</SelectItem>
            <SelectItem value="us-la" disabled>
              {TIMEZONES["us-la"]}
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}

export function StatesExample() {
  const options = (
    <SelectContent>
      {Object.entries(FRUITS).map(([value, label]) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectContent>
  )
  return (
    <div className="grid max-w-80 gap-xl">
      <Field>
        <FieldLabel>Khoá</FieldLabel>
        <Select items={FRUITS} defaultValue="apple" disabled>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          {options}
        </Select>
      </Field>
      <Field>
        <FieldLabel>Chỉ đọc</FieldLabel>
        <Select items={FRUITS} defaultValue="apple" readOnly>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          {options}
        </Select>
      </Field>
      <Field invalid>
        <FieldLabel>Lỗi</FieldLabel>
        <Select items={FRUITS}>
          <SelectTrigger>
            <SelectValue placeholder="Chọn một loại" />
          </SelectTrigger>
          {options}
        </Select>
        <FieldError>Hãy chọn một loại trái cây.</FieldError>
      </Field>
    </div>
  )
}

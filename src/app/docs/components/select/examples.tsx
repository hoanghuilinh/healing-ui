"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import GlobeIcon from "@healing-icons/react/outline/globe"
import UserIcon from "@healing-icons/react/outline/user"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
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
                  <bdi className="truncate text-tertiary">{p.handle}</bdi>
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

const ASSIGNEES = [
  { value: "an", name: "Nguyễn An", initials: "NA", email: "an@example.com" },
  { value: "binh", name: "Trần Bình", initials: "TB", email: "binh@example.com" },
  { value: "chi", name: "Lê Chi", initials: "LC", email: "chi@example.com" },
]

/** Tên đứng ngay cạnh nên ảnh đại diện chỉ để trang trí (aria-hidden). */
function PersonAvatar({ initials }: { initials: string }) {
  return (
    <Avatar size="xs" aria-hidden="true">
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}

export function AvatarExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Người phụ trách</FieldLabel>
      <Select items={ASSIGNEES.map((p) => ({ value: p.value, label: p.name }))} defaultValue="an">
        <SelectTrigger>
          <SelectValue>
            {(value: string) => {
              const p = ASSIGNEES.find((x) => x.value === value)
              return p ? (
                <>
                  <PersonAvatar initials={p.initials} />
                  {p.name}
                </>
              ) : null
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {ASSIGNEES.map((p) => (
            <SelectItem key={p.value} value={p.value} description={p.email}>
              <PersonAvatar initials={p.initials} />
              {p.name}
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

const SORTS = { newest: "Mới nhất", popular: "Phổ biến", price: "Giá thấp" }

export function InlineExample() {
  return (
    <div className="flex flex-col gap-2xl">
      <p className="flex flex-wrap items-center gap-xs text-sm text-tertiary">
        <span id="sort-label">Sắp xếp theo:</span>
        <Select size="sm" items={SORTS} defaultValue="newest">
          <SelectTrigger variant="inline" aria-labelledby="sort-label select-inline-sm">
            <ArrowDownIcon aria-hidden="true" />
            <SelectValue id="select-inline-sm" />
          </SelectTrigger>
          <SelectContent className="w-auto min-w-40">
            {Object.entries(SORTS).map(([v, l]) => (
              <SelectItem key={v} value={v}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </p>
      <p className="flex flex-wrap items-center gap-sm text-md text-tertiary">
        <span id="range-label">Doanh thu</span>
        <Select size="md" items={RANGES} defaultValue="30d">
          <SelectTrigger variant="inline" aria-labelledby="range-label select-inline-md">
            <SelectValue id="select-inline-md" />
          </SelectTrigger>
          <SelectContent className="w-auto min-w-44">
            {Object.entries(RANGES).map(([v, l]) => (
              <SelectItem key={v} value={v}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </p>
      <p className="flex items-center gap-xs text-sm text-tertiary">
        <span id="sort-disabled">Sắp xếp theo:</span>
        <Select size="sm" items={SORTS} defaultValue="newest" disabled>
          <SelectTrigger variant="inline" aria-labelledby="sort-disabled select-inline-disabled">
            <SelectValue id="select-inline-disabled" />
          </SelectTrigger>
          <SelectContent className="w-auto min-w-40">
            {Object.entries(SORTS).map(([v, l]) => (
              <SelectItem key={v} value={v}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </p>
    </div>
  )
}

const RANGES = { "7d": "7 ngày qua", "30d": "30 ngày qua", "90d": "90 ngày qua" }
const CURRENCIES = { vnd: "VND", usd: "USD", eur: "EUR" }
const LANGS = { vi: "Tiếng Việt", en: "English", ja: "日本語" }

export function CompactExample() {
  return (
    <div className="flex flex-col gap-2xl">
      <div className="flex flex-wrap items-center gap-xl">
        {(["xs", "sm", "md"] as const).map((size) => (
          <Select key={size} size={size} items={LANGS} defaultValue="vi">
            <SelectTrigger variant="compact" aria-label={`Ngôn ngữ (${size})`}>
              <GlobeIcon aria-hidden="true" />
              <SelectValue className="sr-only" />
            </SelectTrigger>
            <SelectContent className="w-auto min-w-40">
              {Object.entries(LANGS).map(([v, l]) => (
                <SelectItem key={v} value={v}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-xl">
        {(["xs", "sm", "md"] as const).map((size) => (
          <Select key={size} size={size} items={CURRENCIES} defaultValue="vnd">
            <SelectTrigger variant="compact" aria-label={`Loại tiền (${size})`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-auto min-w-28">
              {Object.entries(CURRENCIES).map(([v, l]) => (
                <SelectItem key={v} value={v}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
        <Select size="md" items={CURRENCIES}>
          <SelectTrigger variant="compact" aria-label="Loại tiền (sai)" aria-invalid="true">
            <SelectValue placeholder="Chọn" />
          </SelectTrigger>
          <SelectContent className="w-auto min-w-28">
            {Object.entries(CURRENCIES).map(([v, l]) => (
              <SelectItem key={v} value={v}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select size="md" items={CURRENCIES} defaultValue="usd" disabled>
          <SelectTrigger variant="compact" aria-label="Loại tiền (tắt)">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="w-auto min-w-28">
            {Object.entries(CURRENCIES).map(([v, l]) => (
              <SelectItem key={v} value={v}>{l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

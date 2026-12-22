"use client"

import * as React from "react"
import { PlusIcon } from "@healing-icons/react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  type ComboboxSize,
} from "@/registry/healing/ui/combobox"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"

const CITIES = ["Hà Nội", "Hải Phòng", "Huế", "Đà Nẵng", "Nha Trang", "Đà Lạt", "TP Hồ Chí Minh", "Cần Thơ", "Vũng Tàu", "Quy Nhơn"]

function CityList() {
  return (
    <ComboboxContent>
      <ComboboxEmpty>Không có thành phố khớp.</ComboboxEmpty>
      <ComboboxList>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  )
}

export function BasicExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Thành phố</FieldLabel>
      <Combobox items={CITIES}>
        <ComboboxInput placeholder="Gõ để tìm" />
        <CityList />
      </Combobox>
      <FieldDescription>Gõ vài chữ để lọc, Enter để chọn.</FieldDescription>
    </Field>
  )
}

export function SizesExample() {
  return (
    <div className="flex max-w-80 flex-col gap-xl">
      {(["xs", "sm", "md", "lg"] as ComboboxSize[]).map((size) => (
        <Combobox key={size} items={CITIES} size={size}>
          <ComboboxInput placeholder={`Thành phố (${size})`} aria-label={`Thành phố cỡ ${size}`} />
          <CityList />
        </Combobox>
      ))}
    </div>
  )
}

type Person = { id: string; name: string; email: string }
const PEOPLE: Person[] = [
  { id: "lan", name: "Nguyễn Lan", email: "lan@healing.vn" },
  { id: "minh", name: "Trần Minh", email: "minh@healing.vn" },
  { id: "an", name: "Lê An", email: "an@healing.vn" },
  { id: "hoa", name: "Phạm Hoa", email: "hoa@healing.vn" },
  { id: "khoa", name: "Võ Khoa", email: "khoa@healing.vn" },
]
const initials = (name: string) =>
  name
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")

export function ShortcutExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Người duyệt</FieldLabel>
      <Combobox items={PEOPLE} itemToStringLabel={(p: Person) => p.name}>
        <ComboboxInput placeholder="Tìm người" shortcut={<Kbd mod>K</Kbd>} showClear />
        <ComboboxContent>
          <ComboboxEmpty>Không tìm thấy người.</ComboboxEmpty>
          <ComboboxList>
            {(p: Person) => (
              <ComboboxItem key={p.id} value={p} description={p.email}>
                {p.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Chữ phụ (description) là email; nút X xoá giá trị.</FieldDescription>
    </Field>
  )
}

function PeopleField({ label, description, className }: { label: string; description: string; className?: string }) {
  const [value, setValue] = React.useState<Person[]>([PEOPLE[0], PEOPLE[1]])
  return (
    <Field className={className}>
      <FieldLabel>{label}</FieldLabel>
      <Combobox
        items={PEOPLE}
        multiple
        value={value}
        onValueChange={setValue}
        itemToStringLabel={(p: Person) => p.name}
        isItemEqualToValue={(a: Person, b: Person) => a.id === b.id}
      >
        <ComboboxChips>
          <ComboboxValue>
            {(selected: Person[]) =>
              selected.map((p) => (
                <ComboboxChip
                  key={p.id}
                  avatar={
                    <Avatar size="2xs">
                      <AvatarFallback>{initials(p.name)}</AvatarFallback>
                    </Avatar>
                  }
                >
                  {p.name}
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsInput placeholder={value.length ? "" : "Thêm người"} />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>Không tìm thấy người.</ComboboxEmpty>
          <ComboboxList>
            {(p: Person) => (
              <ComboboxItem key={p.id} value={p}>
                <Avatar size="xs">
                  <AvatarFallback>{initials(p.name)}</AvatarFallback>
                </Avatar>
                {p.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>{description}</FieldDescription>
    </Field>
  )
}

export function MultipleExample() {
  return (
    <PeopleField
      label="Người nhận"
      description="Backspace ở ô trống xoá người cuối; mũi tên trái đi qua các chip."
      className="max-w-100"
    />
  )
}

const PROJECTS = ["Healing UI", "Healing Icons", "FanPlus Live"]

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Chia sẻ dự án</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Chia sẻ dự án</DialogTitle>
          <DialogDescription>Người được chọn nhận email mời xem dự án.</DialogDescription>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-xl">
          <Field>
            <FieldLabel>Dự án</FieldLabel>
            <Combobox items={PROJECTS} defaultValue="Healing UI">
              <ComboboxInput placeholder="Tìm dự án" />
              <ComboboxContent>
                <ComboboxEmpty>Không có dự án khớp.</ComboboxEmpty>
                <ComboboxList>
                  {(project: string) => (
                    <ComboboxItem key={project} value={project}>
                      {project}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <PeopleField label="Chia sẻ với" description="Esc lần đầu đóng danh sách, lần sau mới đóng hộp thoại." />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
          <DialogClose render={<Button />}>Gửi lời mời</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type Group = { label: string; items: string[] }
const REGIONS: Group[] = [
  { label: "Miền Bắc", items: ["Hà Nội", "Hải Phòng", "Hạ Long"] },
  { label: "Miền Trung", items: ["Huế", "Đà Nẵng", "Nha Trang"] },
  { label: "Miền Nam", items: ["TP Hồ Chí Minh", "Cần Thơ", "Vũng Tàu"] },
]

export function GroupsExample() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Điểm đến</FieldLabel>
      <Combobox items={REGIONS}>
        <ComboboxInput placeholder="Gõ để tìm" showTrigger />
        <ComboboxContent>
          <ComboboxEmpty>Không có điểm đến khớp.</ComboboxEmpty>
          <ComboboxList>
            {(group: Group, index: number) => (
              <ComboboxGroup key={group.label} items={group.items}>
                {index > 0 ? <ComboboxSeparator /> : null}
                <ComboboxLabel>{group.label}</ComboboxLabel>
                <ComboboxCollection>
                  {(city: string) => (
                    <ComboboxItem key={city} value={city}>
                      {city}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>showTrigger thêm nút mũi tên để mở danh sách bằng chuột.</FieldDescription>
    </Field>
  )
}

export function CreateExample() {
  const [labels, setLabels] = React.useState(["Thiết kế", "Nghiên cứu", "Code"])
  const [query, setQuery] = React.useState("")
  const [value, setValue] = React.useState<string | null>(null)
  const trimmed = query.trim()
  const exists = labels.some((l) => l.toLowerCase() === trimmed.toLowerCase())
  const CREATE = "__create__"
  const items = trimmed && !exists ? [...labels, CREATE] : labels
  return (
    <Field className="max-w-80">
      <FieldLabel>Nhãn</FieldLabel>
      <Combobox
        items={items}
        value={value}
        inputValue={query}
        onInputValueChange={setQuery}
        filter={(item: string, q: string) => item === CREATE || item.toLowerCase().includes(q.toLowerCase())}
        onValueChange={(v: string | null) => {
          if (v === CREATE) {
            setLabels((ls) => [...ls, trimmed])
            setValue(trimmed)
            setQuery(trimmed)
            return
          }
          setValue(v)
        }}
      >
        <ComboboxInput placeholder="Chọn hoặc tạo nhãn" />
        <ComboboxContent>
          <ComboboxList>
            {(item: string) =>
              item === CREATE ? (
                <ComboboxItem key={item} value={item}>
                  <PlusIcon aria-hidden className="text-fg-quaternary" />
                  Tạo &ldquo;{trimmed}&rdquo;
                </ComboboxItem>
              ) : (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )
            }
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Figma showCreate: dòng Tạo ở cuối khi chữ gõ chưa có trong danh sách.</FieldDescription>
    </Field>
  )
}

export function StatesExample() {
  return (
    <div className="flex max-w-80 flex-col gap-2xl">
      <Field invalid>
        <FieldLabel>Thành phố</FieldLabel>
        <Combobox items={CITIES} defaultValue="Sài Gòn">
          <ComboboxInput placeholder="Gõ để tìm" />
          <CityList />
        </Combobox>
        <FieldError>Chọn một thành phố trong danh sách.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Thành phố (khoá)</FieldLabel>
        <Combobox items={CITIES} defaultValue="Huế" disabled>
          <ComboboxInput disabled />
          <CityList />
        </Combobox>
      </Field>
    </div>
  )
}

"use client"

import * as React from "react"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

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
  ComboboxFooter,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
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
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Link } from "@/registry/healing/ui/link"

const CITIES = [
  "Hà Nội",
  "Hải Phòng",
  "Huế",
  "Đà Nẵng",
  "Nha Trang",
  "Đà Lạt",
  "TP Hồ Chí Minh",
  "Cần Thơ",
  "Vũng Tàu",
  "Quy Nhơn",
]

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

const SIZES: ComboboxSize[] = ["xs", "sm", "md", "lg"]

export function SizesExample() {
  return (
    <div className="grid gap-4xl tablet:grid-cols-2">
      <div className="flex flex-col gap-xl">
        {SIZES.map((size) => (
          <Combobox key={size} items={CITIES} size={size}>
            <ComboboxInput
              placeholder={`Thành phố (${size})`}
              aria-label={`Thành phố cỡ ${size}`}
            />
            <CityList />
          </Combobox>
        ))}
      </div>
      <div className="flex flex-col gap-xl">
        {SIZES.map((size) => (
          <Combobox
            key={size}
            items={CITIES}
            size={size}
            multiple
            defaultValue={["Huế", "Đà Nẵng", "Đà Lạt"]}
          >
            <ComboboxTrigger aria-label={`Các thành phố cỡ ${size}`}>
              <ComboboxValue placeholder="Mọi thành phố" max={1} />
            </ComboboxTrigger>
            <ComboboxContent>
              <ComboboxInput placeholder="Tìm thành phố" />
              <ComboboxEmpty>Không có thành phố khớp.</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city} indicator="checkbox">
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        ))}
      </div>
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
        <ComboboxInput
          placeholder="Tìm người"
          shortcut={<Kbd mod>K</Kbd>}
          showClear
        />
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
      <FieldDescription>
        Chữ phụ (description) là email; nút X xoá giá trị.
      </FieldDescription>
    </Field>
  )
}

function PeopleField({
  label,
  description,
  className,
}: {
  label: string
  description: string
  className?: string
}) {
  const [value, setValue] = React.useState(PEOPLE.slice(0, 2))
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

type Country = { code: string; label: string; region: string }
const COUNTRIES: Country[] = [
  { code: "VN", label: "Việt Nam", region: "Đông Nam Á" },
  { code: "JP", label: "Nhật Bản", region: "Đông Á" },
  { code: "KR", label: "Hàn Quốc", region: "Đông Á" },
  { code: "SG", label: "Singapore", region: "Đông Nam Á" },
  { code: "TH", label: "Thái Lan", region: "Đông Nam Á" },
  { code: "AU", label: "Úc", region: "Châu Đại Dương" },
  { code: "FR", label: "Pháp", region: "Châu Âu" },
  { code: "DE", label: "Đức", region: "Châu Âu" },
  { code: "US", label: "Hoa Kỳ", region: "Bắc Mỹ" },
]

/** Chọn nhiều rồi mới áp dụng: sửa trên bản nháp, Huỷ, Esc hay bấm ra ngoài đều bỏ nháp. */
function CountriesField() {
  const [value, setValue] = React.useState<Country[]>(COUNTRIES.slice(0, 3))
  const [draft, setDraft] = React.useState(value)
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState(false)
  return (
    <Field>
      <FieldLabel>Quốc gia</FieldLabel>
      <Combobox
        items={COUNTRIES}
        multiple
        size="sm"
        value={open ? draft : value}
        onValueChange={setDraft}
        inputValue={query}
        onInputValueChange={setQuery}
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(value)
          setOpen(next)
        }}
      >
        <ComboboxTrigger>
          <ComboboxValue placeholder="Tất cả quốc gia" max={1} />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Tìm quốc gia" />
          <ComboboxEmpty>
            <EmptyState size="xs">
              <EmptyStateHeader>
                <EmptyStateMedia>
                  <FeaturedIcon size="sm" type="modern" color="gray">
                    <MagnifierIcon />
                  </FeaturedIcon>
                </EmptyStateMedia>
                <EmptyStateTitle as="p">Không có quốc gia khớp</EmptyStateTitle>
                <EmptyStateDescription>
                  Thử tên khác hoặc gõ ít chữ hơn.
                </EmptyStateDescription>
              </EmptyStateHeader>
              <EmptyStateContent>
                <Link size="xs" onClick={() => setQuery("")}>
                  Xoá chữ tìm
                </Link>
              </EmptyStateContent>
            </EmptyState>
          </ComboboxEmpty>
          <ComboboxList>
            {(country: Country) => (
              <ComboboxItem
                key={country.code}
                value={country}
                indicator="checkbox"
                description={country.region}
              >
                {country.label}
              </ComboboxItem>
            )}
          </ComboboxList>
          <ComboboxFooter>
            <Button
              size="xs"
              hierarchy="secondary"
              onClick={() => setOpen(false)}
            >
              Huỷ
            </Button>
            <Button
              size="xs"
              hierarchy="secondary"
              onClick={() => {
                setValue(draft)
                setOpen(false)
              }}
            >
              Áp dụng
            </Button>
          </ComboboxFooter>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>
        max gộp phần còn lại thành +2; trình đọc vẫn đọc đủ tên.
      </FieldDescription>
    </Field>
  )
}

function OwnerField() {
  return (
    <Field>
      <FieldLabel>Người phụ trách</FieldLabel>
      <Combobox
        items={PEOPLE}
        size="sm"
        itemToStringLabel={(p: Person) => p.name}
      >
        <ComboboxTrigger>
          <ComboboxValue placeholder="Chọn một người" />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Tìm người" />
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
      <FieldDescription>
        Chọn một: bấm dòng nào là đóng và dùng ngay dòng đó.
      </FieldDescription>
    </Field>
  )
}

export function TriggerExample() {
  return (
    <div className="grid gap-4xl tablet:grid-cols-2">
      <CountriesField />
      <OwnerField />
    </div>
  )
}

export function TriggerRenderExample() {
  return (
    <Combobox items={CITIES} size="sm">
      <ComboboxTrigger
        render={
          <Button size="sm" hierarchy="secondary" iconLeading={<PlusIcon />} />
        }
        aria-label="Thêm điểm dừng"
      >
        <ComboboxValue placeholder="Thêm điểm dừng" />
      </ComboboxTrigger>
      <ComboboxContent className="w-64">
        <ComboboxInput placeholder="Tìm thành phố" />
        <ComboboxEmpty>Không có thành phố khớp.</ComboboxEmpty>
        <ComboboxList>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const PROJECTS = ["Healing UI", "Healing Icons", "Trang tài liệu"]

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>
        Chia sẻ dự án
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Chia sẻ dự án</DialogTitle>
          <DialogDescription>
            Người được chọn nhận email mời xem dự án.
          </DialogDescription>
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
          <PeopleField
            label="Chia sẻ với"
            description="Esc lần đầu đóng danh sách, lần sau mới đóng hộp thoại."
          />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button hierarchy="secondary" />}>
            Huỷ
          </DialogClose>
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
      <FieldDescription>
        showTrigger thêm nút mũi tên để mở danh sách bằng chuột.
      </FieldDescription>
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
        filter={(item: string, q: string) =>
          item === CREATE || item.toLowerCase().includes(q.toLowerCase())
        }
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
      <FieldDescription>
        Figma showCreate: dòng Tạo ở cuối khi chữ gõ chưa có trong danh sách.
      </FieldDescription>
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

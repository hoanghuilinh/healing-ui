"use client"

import * as React from "react"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { SAMPLE } from "@/lib/color-samples"
import { ColorInput } from "@/registry/healing/ui/color-input"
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
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  InlineField,
  InlineFieldColor,
  InlineFieldInput,
  InlineFieldNumber,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/healing/ui/input-group"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import { NumberInput } from "@/registry/healing/ui/number-input"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  PropertyField,
  PropertyFieldInput,
  PropertyFieldValue,
} from "@/registry/healing/ui/property-field"
import { RichTextEditor } from "@/registry/healing/ui/rich-text-editor"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { TableBody, TableRow } from "@/registry/healing/ui/table"
import {
  TableCellInput,
  TableGrid,
} from "@/registry/healing/ui/table-cell-editor"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { Textarea } from "@/registry/healing/ui/textarea"
import { TimePicker } from "@/registry/healing/ui/time-picker"

// Trang thử của tests/typed-fields.spec.ts: mọi loại ô gõ được ở hai cỡ nhỏ (chữ 14 px trên máy tính). Trên máy cảm ứng chữ
// trong ô phải từ 16 px, chữ đứng cạnh trong cùng khung phải bằng chữ đang gõ, và không ô nào đổi chiều cao.

const CITIES = ["Hà Nội", "Huế", "Đà Nẵng", "Cần Thơ"]
// Đủ nhiều để ô gõ xuống hàng thứ hai.
const TAGS = ["Thiết kế", "Nghiên cứu", "Phỏng vấn", "Thử nghiệm"]
const SIZES = ["xs", "sm"] as const

function Currency({ size }: { size: (typeof SIZES)[number] }) {
  return (
    <Select items={{ USD: "USD", VND: "VND" }} defaultValue="VND" size={size}>
      <SelectTrigger aria-label="Đơn vị tiền">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="USD">USD</SelectItem>
        <SelectItem value="VND">VND</SelectItem>
      </SelectContent>
    </Select>
  )
}

function Cell() {
  const [name, setName] = React.useState("Thiết kế trang chủ")
  return (
    <TableGrid aria-label="Bảng sửa tại ô">
      <TableBody>
        <TableRow>
          <TableCellInput rowHeader value={name} onValueChange={setName} />
        </TableRow>
      </TableBody>
    </TableGrid>
  )
}

export default function TypedFieldsPage() {
  return (
    <div className="grid grid-cols-1 gap-6xl p-2xl tablet:grid-cols-2">
      <h1 className="col-span-full text-lg font-semibold">
        Ô gõ được ở cỡ nhỏ
      </h1>
      {SIZES.map((size) => (
        <section
          key={size}
          aria-label={`Cỡ ${size}`}
          className="flex max-w-80 min-w-0 flex-col gap-2xl"
        >
          <h2 className="text-md font-semibold">size {size}</h2>
          <Input size={size} aria-label="Tên" defaultValue="Nguyễn Ngọc Ẩn" />
          <InputGroup size={size}>
            <InputGroupAddon variant="segment">
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Trang web" defaultValue="healing.vn" />
          </InputGroup>
          <InputGroup size={size}>
            <InputGroupInput aria-label="Giá" defaultValue="250.000" />
            <InputGroupAddon align="inline-end">
              <Currency size={size} />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup size={size}>
            <InputGroupAddon>
              <MagnifierIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="Tìm" placeholder="Tìm đơn hàng" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>12 kết quả</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup size={size}>
            <InputGroupInput
              aria-label="Email"
              defaultValue="linh@healing.vn"
            />
            <InputGroupButton variant="segment">Mời</InputGroupButton>
          </InputGroup>
          <InputGroup size={size}>
            <InputGroupTextarea
              aria-label="Tin nhắn"
              defaultValue="Hẹn gặp lại lúc 9 giờ sáng mai nhé, mình sẽ gửi địa chỉ sau."
            />
          </InputGroup>
          <NumberInput size={size} aria-label="Số lượng" defaultValue={1200} />
          <NumberInput
            size={size}
            controls="vertical"
            aria-label="Số khách"
            defaultValue={12}
          />
          <PasswordInput
            size={size}
            aria-label="Mật khẩu"
            defaultValue="healing-ui"
          />
          <DateInput
            size={size}
            aria-label="Ngày"
            defaultValue={new Date(2026, 9, 8)}
          />
          <DateInput
            size={size}
            mode="range"
            aria-label="Từ ngày đến ngày"
            defaultValue={{
              from: new Date(2026, 9, 8),
              to: new Date(2026, 9, 14),
            }}
          />
          <TimePicker size={size} aria-label="Giờ" defaultValue="21:30" />
          <ColorInput size={size} aria-label="Màu" defaultValue={SAMPLE.blue} />
          <TagInput
            size={size}
            aria-label="Thẻ"
            defaultValue={TAGS}
            placeholder="Thêm thẻ"
          />
          <Combobox items={CITIES} size={size} defaultValue="Hà Nội">
            <ComboboxInput aria-label="Thành phố" />
            <ComboboxContent>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <Combobox items={CITIES} size={size} multiple defaultValue={CITIES}>
            <ComboboxChips>
              <ComboboxValue>
                {(value: string[]) =>
                  value.map((city) => (
                    <ComboboxChip key={city}>{city}</ComboboxChip>
                  ))
                }
              </ComboboxValue>
              <ComboboxChipsInput
                aria-label="Nhiều thành phố"
                placeholder="Thêm"
              />
            </ComboboxChips>
            <ComboboxContent>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <NativeSelect size={size} aria-label="Thành phố" defaultValue="hue">
            <option value="hn">Hà Nội</option>
            <option value="hue">Huế</option>
          </NativeSelect>
          <InlineField size={size} label="Tên lớp">
            <InlineFieldInput defaultValue="Nút chính" />
          </InlineField>
          <InlineField size={size} label="Độ mờ">
            <InlineFieldNumber defaultValue={100} min={0} max={100} />
          </InlineField>
          <InlineField size={size} label="Màu nền">
            <InlineFieldColor defaultValue={SAMPLE.blue} />
          </InlineField>
          <SliderField size={size} label="Cỡ chữ" defaultValue={40} />
          {size === "sm" && (
            <>
              <Textarea
                size="sm"
                aria-label="Ghi chú"
                defaultValue="Dòng một rất dài để chữ phải xuống dòng trong ô nhiều dòng."
              />
              <RichTextEditor
                size="sm"
                aria-label="Bài viết"
                defaultValue="<p>Đoạn văn <strong>đậm</strong> và <em>nghiêng</em>.</p>"
              />
              <PropertyField label="Hạn chót">
                <PropertyFieldInput defaultValue="20/12/2026" />
              </PropertyField>
              <PropertyField label="Người làm">
                <PropertyFieldValue>Nguyễn Lan</PropertyFieldValue>
              </PropertyField>
              <Cell />
              <label className="flex flex-col gap-sm text-sm">
                Ô viết bằng thẻ input, lấy cỡ chữ của khung
                <input className="rounded-md border border-primary px-xl py-md" />
              </label>
              <input
                aria-label="Ô tự đặt cỡ chữ nhỏ"
                className="rounded-md border border-primary px-xl py-md text-xs"
                defaultValue="text-xs"
              />
            </>
          )}
        </section>
      ))}
    </div>
  )
}

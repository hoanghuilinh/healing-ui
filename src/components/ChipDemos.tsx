"use client"

import * as React from "react"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import PenIcon from "@healing-icons/react/outline/pen"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import UserIcon from "@healing-icons/react/outline/user"

import { DropdownChip, SuggestionChip, type ChipSize } from "@/registry/healing/ui/chip"
import { Menu, MenuCheckboxItem, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/registry/healing/ui/menu"

const PROMPTS = [
  { icon: <PenIcon />, text: "Viết giúp email xin nghỉ" },
  { icon: <SparkleIcon />, text: "Tóm tắt tài liệu này" },
  { icon: <CalendarIcon />, text: "Lên lịch họp tuần sau" },
]

/** Suggestion chip: bấm là điền lời nhắc vào ô (ở đây báo qua vùng status). */
export function SuggestionChipDemo({ size = "xs", type = "gray" }: { size?: ChipSize; type?: "gray" | "white" }) {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col gap-md">
      <div role="group" aria-label={`Gợi ý (${size}, ${type})`} className="flex flex-wrap gap-md">
        {PROMPTS.map((p) => (
          <SuggestionChip key={p.text} size={size} type={type} icon={p.icon} onClick={() => setPicked(p.text)}>
            {p.text}
          </SuggestionChip>
        ))}
        <SuggestionChip size={size} type={type} disabled>
          Dịch sang tiếng Anh
        </SuggestionChip>
      </div>
      <p role="status" className="text-sm text-tertiary">
        {picked ? `Đã điền: ${picked}` : "Chưa chọn gợi ý"}
      </p>
    </div>
  )
}

const STATUSES = { open: "Đang mở", done: "Đã xong", closed: "Đã đóng" }
const PEOPLE = ["Linh", "An", "Bảo", "Chi"]
const SORTS = { newest: "Mới nhất", oldest: "Cũ nhất" }

/** Thanh lọc: mỗi Dropdown chip mở Menu; đã chọn thì hiện giá trị và nút xoá. */
export function DropdownChipDemo({ size = "xs" }: { size?: ChipSize }) {
  const [status, setStatus] = React.useState<string>("")
  const [people, setPeople] = React.useState<string[]>(["Linh", "An"])
  const [sort, setSort] = React.useState("newest")
  return (
    <div role="group" aria-label={`Bộ lọc (${size})`} className="flex flex-wrap gap-md">
      <Menu>
        <MenuTrigger
          render={
            <DropdownChip
              size={size}
              label="Trạng thái:"
              value={status ? STATUSES[status as keyof typeof STATUSES] : undefined}
              onClear={() => setStatus("")}
              clearLabel="Xoá lọc trạng thái"
            />
          }
        />
        <MenuContent>
          <MenuRadioGroup value={status} onValueChange={setStatus}>
            {Object.entries(STATUSES).map(([v, l]) => (
              <MenuRadioItem key={v} value={v} closeOnClick>
                {l}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger
          render={
            <DropdownChip
              size={size}
              icon={<UserIcon />}
              label="Phụ trách"
              count={people.length}
              onClear={() => setPeople([])}
              clearLabel="Xoá lọc phụ trách"
            />
          }
        />
        <MenuContent>
          {PEOPLE.map((p) => (
            <MenuCheckboxItem
              key={p}
              checked={people.includes(p)}
              onCheckedChange={(on) => setPeople((cur) => (on ? [...cur, p] : cur.filter((x) => x !== p)))}
            >
              {p}
            </MenuCheckboxItem>
          ))}
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<DropdownChip size={size} label="Sắp xếp:" value={SORTS[sort as keyof typeof SORTS]} />} />
        <MenuContent>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            {Object.entries(SORTS).map(([v, l]) => (
              <MenuRadioItem key={v} value={v} closeOnClick>
                {l}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <DropdownChip size={size} label="Nhãn" disabled />
    </div>
  )
}

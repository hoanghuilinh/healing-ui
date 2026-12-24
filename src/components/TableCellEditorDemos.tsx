"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeDuo } from "@/registry/healing/ui/badge-duo"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/registry/healing/ui/combobox"
import {
  InlineField,
  InlineFieldNumber,
} from "@/registry/healing/ui/inline-field"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSize,
} from "@/registry/healing/ui/table"
import {
  TableCellEditor,
  TableCellInput,
  TableCellTrigger,
  TableGrid,
  type TableCellInputVariant,
} from "@/registry/healing/ui/table-cell-editor"

const ROLES = [
  { value: "design", label: "Thiết kế" },
  { value: "code", label: "Phát triển" },
  { value: "research", label: "Nghiên cứu" },
]
const SKILLS = [
  "Giao diện",
  "Nghiên cứu",
  "Nguyên mẫu",
  "Hệ thống thiết kế",
  "React",
  "Kiểm thử",
]

type Person = {
  id: string
  name: string
  email: string
  role: string
  skills: string[]
  rate: string
}

const PEOPLE: Person[] = [
  {
    id: "an",
    name: "Nguyễn An",
    email: "an@healing.vn",
    role: "design",
    skills: ["Giao diện", "Nguyên mẫu", "Hệ thống thiết kế"],
    rate: "850000",
  },
  {
    id: "binh",
    name: "Trần Bình",
    email: "binh@healing.vn",
    role: "code",
    skills: ["React", "Kiểm thử"],
    rate: "920000",
  },
  {
    id: "chi",
    name: "Lê Chi",
    email: "chi@healing.vn",
    role: "research",
    skills: ["Nghiên cứu"],
    rate: "780000",
  },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

const money = (value: string) => `${Number(value).toLocaleString("vi-VN")} ₫`

const wholeNumber = (value: string) =>
  /^\d+$/.test(value) ? undefined : "Chỉ nhập số, không có dấu chấm."

function RoleSelect({
  value,
  onValueChange,
  label,
}: {
  value: string
  onValueChange: (value: string) => void
  label: string
}) {
  return (
    <Select
      items={ROLES}
      size="sm"
      value={value}
      onValueChange={(next) => next && onValueChange(next)}
    >
      <SelectTrigger aria-label={label} className="min-w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ROLES.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Ô nhiều nhãn: cả ô là một nút, mở danh sách có ô tìm và ô tick. */
function SkillsCell({
  value,
  onValueChange,
  label,
}: {
  value: string[]
  onValueChange: (value: string[]) => void
  label: string
}) {
  const more = value.slice(2)
  return (
    <TableCellEditor>
      <Combobox
        items={SKILLS}
        multiple
        size="sm"
        value={value}
        onValueChange={onValueChange}
      >
        <ComboboxTrigger aria-label={label} render={<TableCellTrigger />}>
          {value.length === 0 ? (
            <span className="text-placeholder">Thêm kỹ năng</span>
          ) : (
            value.slice(0, 2).map((skill) => (
              <Badge key={skill} size="sm" color="blue">
                {skill}
              </Badge>
            ))
          )}
          {more.length > 0 ? (
            <Badge size="sm">
              <span aria-hidden="true">+{more.length}</span>
              <span className="sr-only">{more.join(", ")}</span>
            </Badge>
          ) : null}
        </ComboboxTrigger>
        <ComboboxContent className="min-w-60">
          <ComboboxInput placeholder="Tìm kỹ năng" />
          <ComboboxEmpty>Không có kỹ năng này.</ComboboxEmpty>
          <ComboboxList>
            {(skill: string) => (
              <ComboboxItem key={skill} value={skill} indicator="checkbox">
                {skill}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </TableCellEditor>
  )
}

/** Bảng sửa đủ loại ô: chữ, danh sách chọn, nhiều nhãn, số tiền. */
export function EditableTeamDemo() {
  const [people, setPeople] = React.useState(PEOPLE)
  const [saved, setSaved] = React.useState("Chưa đổi gì.")
  const update = (id: string, patch: Partial<Person>, what: string) => {
    setPeople((all) =>
      all.map((person) => (person.id === id ? { ...person, ...patch } : person))
    )
    setSaved(`Đã lưu ${what}.`)
  }
  return (
    <div className="flex w-full flex-col gap-lg">
      <TableGrid aria-label="Nhóm dự án">
        <TableHeader>
          <TableRow>
            <TableHead>Tên</TableHead>
            <TableHead>Vai trò</TableHead>
            <TableHead>Kỹ năng</TableHead>
            <TableHead className="text-right">Đơn giá ngày</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map((person) => (
            <TableRow key={person.id}>
              <TableCellInput
                rowHeader
                value={person.name}
                description={person.email}
                leading={
                  <Avatar size="lg">
                    <AvatarFallback>{initials(person.name)}</AvatarFallback>
                  </Avatar>
                }
                validate={(value) => (value ? undefined : "Nhập tên.")}
                onValueChange={(name) =>
                  update(person.id, { name }, `tên ${name}`)
                }
              />
              <TableCellEditor>
                <RoleSelect
                  label={`Vai trò của ${person.name}`}
                  value={person.role}
                  onValueChange={(role) =>
                    update(person.id, { role }, `vai trò của ${person.name}`)
                  }
                />
              </TableCellEditor>
              <SkillsCell
                label={`Kỹ năng của ${person.name}`}
                value={person.skills}
                onValueChange={(skills) =>
                  update(person.id, { skills }, `kỹ năng của ${person.name}`)
                }
              />
              <TableCellInput
                className="text-right font-normal tabular-nums"
                value={person.rate}
                format={money}
                validate={wholeNumber}
                inputProps={{ inputMode: "numeric" }}
                onValueChange={(rate) =>
                  update(person.id, { rate }, `đơn giá của ${person.name}`)
                }
              />
            </TableRow>
          ))}
        </TableBody>
      </TableGrid>
      <p role="status" className="text-sm text-tertiary">
        {saved}
      </p>
    </div>
  )
}

const TASKS = [
  { name: "Vẽ luồng đăng ký", note: "Chờ duyệt màu", due: "12 thg 1" },
  { name: "Phỏng vấn năm người dùng", note: "", due: "15 thg 1" },
]

/** Hai cột chữ của một biến thể; ô trống có chữ mờ, cột Hạn chỉ xem. */
export function VariantDemo({
  variant,
  size,
  label,
}: {
  variant?: TableCellInputVariant
  size?: TableSize
  label: string
}) {
  const [tasks, setTasks] = React.useState(TASKS)
  const update = (index: number, patch: Partial<(typeof TASKS)[number]>) =>
    setTasks((all) =>
      all.map((task, i) => (i === index ? { ...task, ...patch } : task))
    )
  return (
    <TableGrid aria-label={label} size={size}>
      <TableHeader>
        <TableRow>
          <TableHead>Việc</TableHead>
          <TableHead>Ghi chú</TableHead>
          <TableHead>Hạn</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task, index) => (
          <TableRow key={index}>
            <TableCellInput
              rowHeader
              variant={variant}
              value={task.name}
              description="Dự án Thư viện"
              validate={(value) => (value ? undefined : "Nhập tên việc.")}
              onValueChange={(name) => update(index, { name })}
            />
            <TableCellInput
              className="font-normal"
              variant={variant}
              value={task.note}
              placeholder="Thêm ghi chú"
              onValueChange={(note) => update(index, { note })}
            />
            <TableCell className="text-tertiary">{task.due}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableGrid>
  )
}

const SHARES = [
  { key: "design", label: "Design" },
  { key: "code", label: "Code" },
  { key: "test", label: "Test" },
] as const
type Shares = Record<(typeof SHARES)[number]["key"], number>

/** Ô nhãn đôi: cả ô là một nút, mở bảng nhỏ sửa từng số. */
export function BadgeDuoDemo() {
  const [rows, setRows] = React.useState<{ name: string; shares: Shares }[]>([
    { name: "Trang chủ", shares: { design: 40, code: 50, test: 10 } },
    { name: "Thanh toán", shares: { design: 25, code: 45, test: 30 } },
  ])
  return (
    <TableGrid aria-label="Phân bổ công sức">
      <TableHeader>
        <TableRow>
          <TableHead>Phần việc</TableHead>
          <TableHead>Phân bổ</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, index) => (
          <TableRow key={row.name}>
            <TableCell rowHeader className="font-medium">
              {row.name}
            </TableCell>
            <TableCellEditor>
              <Popover>
                <PopoverTrigger render={<TableCellTrigger />}>
                  {SHARES.map(({ key, label }) => (
                    <BadgeDuo
                      key={key}
                      label={label}
                      value={`${row.shares[key]}%`}
                    />
                  ))}
                </PopoverTrigger>
                <PopoverContent align="start" className="w-64">
                  <PopoverTitle>Phân bổ cho {row.name}</PopoverTitle>
                  <div className="flex flex-col gap-md">
                    {SHARES.map(({ key, label }) => (
                      <InlineField key={key} label={`${label} (%)`}>
                        <InlineFieldNumber
                          min={0}
                          max={100}
                          step={5}
                          value={row.shares[key]}
                          onValueChange={(value) =>
                            setRows((all) =>
                              all.map((item, i) =>
                                i === index
                                  ? {
                                      ...item,
                                      shares: {
                                        ...item.shares,
                                        [key]: value ?? 0,
                                      },
                                    }
                                  : item
                              )
                            )
                          }
                        />
                      </InlineField>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </TableCellEditor>
          </TableRow>
        ))}
      </TableBody>
    </TableGrid>
  )
}

/** Trong Table thường: chỉ một cột sửa được, các hàng còn lại chỉ xem. */
export function PlainTableDemo() {
  const [prices, setPrices] = React.useState({
    basic: "190000",
    team: "490000",
    old: "90000",
  })
  const plans = [
    { id: "basic", name: "Cơ bản", locked: false },
    { id: "team", name: "Nhóm", locked: false },
    { id: "old", name: "Gói cũ (đã ngừng bán)", locked: true },
  ] as const
  return (
    <Table aria-label="Bảng giá">
      <TableHeader>
        <TableRow>
          <TableHead>Gói</TableHead>
          <TableHead className="text-right">Giá mỗi tháng</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {plans.map((plan) => (
          <TableRow key={plan.id}>
            <TableCell rowHeader className="font-medium">
              {plan.name}
            </TableCell>
            <TableCellInput
              className={cn(
                "text-right font-normal tabular-nums",
                plan.locked && "text-tertiary"
              )}
              value={prices[plan.id]}
              readOnly={plan.locked}
              format={money}
              validate={wholeNumber}
              inputProps={{ inputMode: "numeric" }}
              onValueChange={(price) =>
                setPrices((all) => ({ ...all, [plan.id]: price }))
              }
            />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

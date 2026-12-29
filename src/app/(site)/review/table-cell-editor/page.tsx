"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { SearchBar } from "@/registry/healing/ui/search-bar"
import { SliderField } from "@/registry/healing/ui/slider-field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSort,
} from "@/registry/healing/ui/table"
import {
  TableCellInput,
  TableGrid,
} from "@/registry/healing/ui/table-cell-editor"

// Trang chỉ để test (tests/table-cell-editor.spec.ts): bảng dài có chọn hàng, sắp xếp, hàng gộp cột, xoá hàng;
// hộp thoại có đủ các ô mà Esc chỉ huỷ sửa; bảng viết từ phải sang trái; ô có menu; ô sửa trong Table thường.
const START = Array.from({ length: 14 }, (_, i) => ({
  id: i + 1,
  name: `Hàng ${i + 1}`,
  note: i === 1 ? "" : `Ghi chú ${i + 1}`,
}))

function LongGrid() {
  const [rows, setRows] = React.useState(START)
  const [selected, setSelected] = React.useState<number[]>([])
  const [sort, setSort] = React.useState<TableSort>("none")
  const grid = React.useRef<HTMLTableElement>(null)
  const set = (id: number, patch: Partial<(typeof START)[number]>) =>
    setRows((all) =>
      all.map((row) => (row.id === id ? { ...row, ...patch } : row))
    )
  return (
    <TableGrid ref={grid} aria-label="Bảng dài" aria-multiselectable>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Chọn tất cả"
              checked={selected.length === rows.length}
              onCheckedChange={(on) =>
                setSelected(on ? rows.map((row) => row.id) : [])
              }
            />
          </TableHead>
          <TableHead
            sort={sort}
            onSort={() => {
              setSort(sort === "ascending" ? "descending" : "ascending")
              setRows((all) => [...all].reverse())
            }}
          >
            Tên
          </TableHead>
          <TableHead>Ghi chú</TableHead>
          <TableHead>Mã</TableHead>
          <TableHead>
            <span className="sr-only">Thao tác</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, index) => (
          <React.Fragment key={row.id}>
            <TableRow selected={selected.includes(row.id)}>
              <TableCell>
                <Checkbox
                  aria-label={`Chọn ${row.name}`}
                  checked={selected.includes(row.id)}
                  onCheckedChange={(on) =>
                    setSelected((all) =>
                      on ? [...all, row.id] : all.filter((id) => id !== row.id)
                    )
                  }
                />
              </TableCell>
              <TableCellInput
                rowHeader
                value={row.name}
                validate={(value) => (value ? undefined : "Nhập tên.")}
                onValueChange={(name) => set(row.id, { name })}
              />
              <TableCellInput
                value={row.note}
                onValueChange={(note) => set(row.id, { note })}
              />
              <TableCell>{`M${row.id}`}</TableCell>
              <TableCell>
                <Button size="xs" hierarchy="secondary">
                  Nhân đôi
                </Button>{" "}
                <Button
                  size="xs"
                  hierarchy="tertiary"
                  onClick={() =>
                    setRows((all) => all.filter((item) => item.id !== row.id))
                  }
                >
                  Xoá
                </Button>
              </TableCell>
            </TableRow>
            {index === 3 ? (
              <TableRow>
                <TableCell colSpan={5}>Hàng gộp cột</TableCell>
              </TableRow>
            ) : null}
          </React.Fragment>
        ))}
      </TableBody>
    </TableGrid>
  )
}

function SmallGrid({ label }: { label: string }) {
  const [value, setValue] = React.useState("An")
  return (
    <TableGrid aria-label={label}>
      <TableHeader>
        <TableRow>
          <TableHead>Tên</TableHead>
          <TableHead>Vai trò</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCellInput rowHeader value={value} onValueChange={setValue} />
          <TableCell>Thiết kế</TableCell>
        </TableRow>
      </TableBody>
    </TableGrid>
  )
}

function MenuGrid() {
  return (
    <TableGrid aria-label="Bảng có menu">
      <TableBody>
        {["An", "Bình", "Chi"].map((name) => (
          <TableRow key={name}>
            <TableCell>
              <Button size="xs" hierarchy="secondary">{`Mở ${name}`}</Button>{" "}
              <Menu>
                <MenuTrigger render={<Button size="xs" />}>
                  {`Menu ${name}`}
                </MenuTrigger>
                <MenuContent>
                  <MenuItem>Sửa</MenuItem>
                  <MenuItem>Gửi</MenuItem>
                </MenuContent>
              </Menu>{" "}
              <Button size="xs" hierarchy="secondary">{`Xoá ${name}`}</Button>
            </TableCell>
            <TableCell>
              <Button size="xs" hierarchy="secondary">{`Gọi ${name}`}</Button>{" "}
              <Popover>
                <PopoverTrigger render={<Button size="xs" />}>
                  {`Ghi chú ${name}`}
                </PopoverTrigger>
                <PopoverContent aria-label={`Ghi chú của ${name}`}>
                  <Button size="xs">Sửa ghi chú</Button>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableGrid>
  )
}

function PlainTable() {
  const [prices, setPrices] = React.useState(["100", "200"])
  /** Những gì nơi dùng nhận được, theo thứ tự. */
  const [calls, setCalls] = React.useState<string[]>([])
  const log = (call: string) => setCalls((all) => [...all, call])
  return (
    <>
      <Table aria-label="Bảng thường">
        <TableHeader>
          <TableRow>
            <TableHead>Gói</TableHead>
            <TableHead className="text-right">Giá</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {prices.map((price, index) => (
            <TableRow key={index}>
              <TableCell>{`Gói ${index + 1}`}</TableCell>
              <TableCellInput
                className="text-right"
                value={price}
                onValueChange={(next) => {
                  setPrices((all) =>
                    all.map((p, i) => (i === index ? next : p))
                  )
                  log(next)
                }}
                inputProps={{ onBlur: () => log("rời ô") }}
              />
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <output data-testid="calls" className="text-sm text-tertiary">
        {calls.join(", ")}
      </output>
    </>
  )
}

export default function TableCellEditorReview() {
  return (
    <div className="flex flex-col items-start gap-3xl p-3xl">
      <Button hierarchy="secondary">Trước bảng</Button>
      <LongGrid />
      <Button hierarchy="secondary">Sau bảng</Button>
      <Dialog>
        <DialogTrigger render={<Button />}>Mở hộp thoại</DialogTrigger>
        <DialogContent size="md">
          <DialogTitle>Sửa nhanh</DialogTitle>
          <EditableHeading aria-label="Tên phòng" defaultValue="Phòng 1" />
          <SliderField aria-label="Độ sáng" label="Độ sáng" defaultValue={40} />
          <SearchBar aria-label="Tìm phòng" defaultValue="phòng" />
          <SmallGrid label="Bảng trong hộp thoại" />
        </DialogContent>
      </Dialog>
      <div dir="rtl" className="w-full">
        <SmallGrid label="Bảng phải sang trái" />
      </div>
      <MenuGrid />
      <PlainTable />
    </div>
  )
}

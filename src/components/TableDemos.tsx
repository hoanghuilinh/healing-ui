"use client"

import * as React from "react"

import { Badge } from "@/registry/healing/ui/badge"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSort,
} from "@/registry/healing/ui/table"

const PEOPLE = [
  { id: "an", name: "Nguyễn An", email: "an@healing.vn", role: "Thiết kế", status: "Đang làm", tasks: 12 },
  { id: "binh", name: "Trần Bình", email: "binh@healing.vn", role: "Phát triển", status: "Nghỉ phép", tasks: 4 },
  { id: "chi", name: "Lê Chi", email: "chi@healing.vn", role: "Nghiên cứu", status: "Đang làm", tasks: 27 },
  { id: "dung", name: "Phạm Dũng", email: "dung@healing.vn", role: "Sản phẩm", status: "Đang làm", tasks: 9 },
]

/** Chọn hàng bằng checkbox (chọn tất cả ở tiêu đề) và sắp xếp cột Số việc. */
export function TableSelectableDemo() {
  const [selected, setSelected] = React.useState<string[]>(["chi"])
  const [sort, setSort] = React.useState<TableSort>("none")
  const rows = [...PEOPLE].sort((a, b) =>
    sort === "ascending" ? a.tasks - b.tasks : sort === "descending" ? b.tasks - a.tasks : 0
  )
  const all = selected.length === PEOPLE.length
  const some = selected.length > 0 && !all

  return (
    <Table aria-label="Thành viên nhóm">
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Chọn tất cả"
              checked={all}
              indeterminate={some}
              onCheckedChange={(v) => setSelected(v ? PEOPLE.map((p) => p.id) : [])}
            />
          </TableHead>
          <TableHead>Tên</TableHead>
          <TableHead>Vai trò</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead
            className="text-right"
            sort={sort}
            onSort={() => setSort((s) => (s === "descending" ? "ascending" : "descending"))}
          >
            Số việc
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((p) => {
          const on = selected.includes(p.id)
          return (
            <TableRow key={p.id} selected={on}>
              <TableCell>
                <Checkbox
                  aria-label={`Chọn ${p.name}`}
                  checked={on}
                  onCheckedChange={(v) => setSelected((s) => (v ? [...s, p.id] : s.filter((x) => x !== p.id)))}
                />
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{p.name}</span>
                  <span className="text-tertiary">{p.email}</span>
                </div>
              </TableCell>
              <TableCell className="text-tertiary">{p.role}</TableCell>
              <TableCell>
                <Badge size="sm" color={p.status === "Đang làm" ? "success" : "gray"} dot>
                  {p.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">{p.tasks}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

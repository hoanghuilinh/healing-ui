"use client"

import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  type TableSize,
} from "@/registry/healing/ui/table"

import spec from "../../../../../scripts/review/table-head.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/table-head.json.
// Biến thể gốc trong Figma nền bg-primary: dựng bằng rowStyle striped (kiểu divider tô tiêu đề bg-secondary).
export default function TableHeadReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v, i) => (
            <div key={i} className="w-fit">
              <Table
                framed={false}
                rowStyle="striped"
                size={v.size as TableSize}
                aria-label={`Header ${r.id} ${v.size}`}
              >
                <TableHeader>
                  <TableRow>
                    {v.checkbox === "true" && (
                      <TableHead>
                        <Checkbox aria-label="Select all" />
                      </TableHead>
                    )}
                    <TableHead
                      className={v.align === "right" ? "text-right" : undefined}
                    >
                      Label
                    </TableHead>
                  </TableRow>
                </TableHeader>
              </Table>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

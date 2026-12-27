"use client"

import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  type TableSize,
} from "@/registry/healing/ui/table"

import spec from "../../../../../scripts/review/table.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/table.json.
// Mỗi biến thể là một bảng một hàng không khung (framed=false) rộng bằng ô Figma: text 320, number 120.
export default function TableReview() {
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
            <div key={i} className={v.type === "number" ? "w-30" : "w-80"}>
              <Table
                framed={false}
                size={v.size as TableSize}
                aria-label={`Table ${r.id} ${v.size}`}
              >
                <TableBody>
                  <TableRow selected={v.selected === "true"}>
                    {v.type === "number" ? (
                      <TableCell className="text-right tabular-nums">
                        Text
                      </TableCell>
                    ) : (
                      <>
                        <TableCell>
                          <Checkbox
                            aria-label="Select row"
                            checked={v.selected === "true"}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">Text</span>
                            <span className="text-tertiary">Description</span>
                          </div>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

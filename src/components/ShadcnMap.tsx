// Bảng đổi từ shadcn sang Healing UI, đặt trong mục "Khác shadcn" của trang component (ComponentDoc prop shadcnDiff).
// Mỗi dòng: cách viết shadcn, cách viết Healing UI, ghi chú (lý do khác, hoặc component thay thế).
// Dữ liệu từng component để ở src/lib/shadcn-map.ts để trang docs và trang duyệt dùng chung.

import type { ShadcnMapRow } from "@/lib/shadcn-map"

export function ShadcnMap({
  caption,
  rows,
}: {
  caption: string
  rows: readonly ShadcnMapRow[]
}) {
  return (
    <div tabIndex={0} className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              shadcn
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              Healing UI
            </th>
            <th scope="col" className="py-sm font-medium">
              Ghi chú
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([from, to, note]) => (
            <tr key={from} className="border-b border-secondary align-top">
              <td className="py-sm pr-xl font-mono text-secondary">{from}</td>
              <td className="py-sm pr-xl font-mono text-primary">{to}</td>
              <td className="py-sm text-secondary">{note ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Bảng đổi từ shadcn sang Healing UI, đặt trong mục "Khác shadcn" của trang component (ComponentDoc prop shadcnDiff).
// Mỗi dòng: cách viết shadcn, cách viết Healing UI, ghi chú (lý do khác, hoặc component thay thế).
// Màn hẹp: cột giữ bề rộng tối thiểu và bảng cuộn trong khung của nó, chữ không bị ép thành cột vài ký tự.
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
    <div tabIndex={0} className="relative overflow-x-auto">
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
          {/* Nhiều dòng cùng ghi "(không có)" ở cột shadcn: khoá phải kèm cột Healing UI. */}
          {rows.map(([from, to, note]) => (
            <tr key={`${from} ${to}`} className="border-b border-secondary align-top">
              <td className="py-sm pr-xl font-mono text-secondary max-tablet:min-w-40">{from}</td>
              <td className="py-sm pr-xl font-mono text-primary max-tablet:min-w-40">{to}</td>
              <td className="py-sm text-secondary max-tablet:min-w-60">{note ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

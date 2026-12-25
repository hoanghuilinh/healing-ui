import { StackedTable } from "@/components/DocSection"
import { COMPONENT_LABELS } from "@/lib/generated/labels"

// Bảng chữ có sẵn của một component (src/lib/generated/labels.ts, sinh từ code): mục "Chữ có sẵn" ở trang component và trang Language.

const COLUMNS = [
  { head: "Khoá", className: "font-mono text-primary" },
  { head: "Tiếng Anh (mặc định)", lang: "en", className: "text-secondary" },
  { head: "Tiếng Việt", lang: "vi", className: "text-secondary" },
  { head: "Tiếng Nhật", lang: "ja", className: "text-secondary" },
]

export function LabelsTable({ component }: { component: string }) {
  return (
    <StackedTable
      caption={`Chữ có sẵn của ${component}`}
      columns={COLUMNS}
      rows={COMPONENT_LABELS[component].map((row) => [row[0], ...row])}
    />
  )
}

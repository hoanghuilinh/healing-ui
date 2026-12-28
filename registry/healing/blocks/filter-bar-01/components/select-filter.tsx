import { OneLine } from "@/registry/healing/lib/one-line"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Ô chọn một giá trị của thanh lọc (Figma Select sm), cùng props với MultiSelectFilter nên đổi qua lại được. Ngăn lọc chọn từ hai giá trị
// cho cùng trường thì ô ghi "Direct +1"; chọn lại trong ô thì chỉ còn giá trị mới.

type SelectFilterProps = {
  options: readonly string[]
  value: readonly string[]
  onValueChange: (value: string[]) => void
  /** Mục đầu danh sách, nghĩa là không lọc: "All channels". */
  placeholder: string
  icon?: React.ReactNode
}

export function SelectFilter({
  options,
  value,
  onValueChange,
  placeholder,
  icon,
}: SelectFilterProps) {
  const items = [
    { value: "", label: placeholder },
    ...options.map((option) => ({ value: option, label: option })),
  ]
  const [first = "", ...others] = value
  return (
    <Select
      size="sm"
      items={items}
      value={others.length > 0 ? null : first}
      onValueChange={(next) => onValueChange(next ? [next] : [])}
    >
      <SelectTrigger>
        {icon ? (
          <span
            aria-hidden
            className="shrink-0 text-fg-quaternary [&_svg]:size-4"
          >
            {icon}
          </span>
        ) : null}
        {others.length > 0 ? (
          <SelectValue className="data-placeholder:text-primary">
            <OneLine className="truncate">{first}</OneLine>
            <span aria-hidden className="shrink-0 font-normal text-tertiary">
              +{others.length}
            </span>
            <span className="sr-only">, {others.join(", ")}</span>
          </SelectValue>
        ) : (
          <SelectValue />
        )}
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

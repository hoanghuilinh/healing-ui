import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"

import type {
  DataTableState,
  SortState,
} from "@/registry/healing/blocks/data-table-01/components/use-data-table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Ô chọn cách sắp xếp, nói bằng lời thay cho mũi tên ở tên cột ("Newest first"). Chung trạng thái với hàng tiêu đề: bấm tên cột thì ô này
// đổi theo, nên options cần đủ hai chiều của mọi cột sắp được.

export type SortOption = SortState & { label: string }

type SortSelectProps<Row> = {
  table: DataTableState<Row>
  options: readonly SortOption[]
}

const toValue = ({ id, direction }: SortState) => `${id} ${direction}`

export function SortSelect<Row>({ table, options }: SortSelectProps<Row>) {
  const items = options.map((option) => ({
    value: toValue(option),
    label: option.label,
  }))
  return (
    <Select
      size="sm"
      items={items}
      value={toValue(table.sort)}
      onValueChange={(value) => {
        const option = options.find((other) => toValue(other) === value)
        if (option) table.setSort(option)
      }}
    >
      <SelectTrigger>
        <ChevronExpandYIcon
          aria-hidden
          className="size-4 shrink-0 text-fg-quaternary"
        />
        <SelectValue />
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

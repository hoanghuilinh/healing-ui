import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import RefreshIcon from "@healing-icons/react/outline/refresh"

import { PAGE_SIZES } from "@/registry/healing/blocks/data-table-01/components/table-pagination"
import type { DataTableState } from "@/registry/healing/blocks/data-table-01/components/use-data-table"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/healing/ui/menu"

// Menu ba chấm ở góc thẻ: ẩn hiện từng cột, tải lại. Màn hẹp có thêm số hàng mỗi trang vì chân bảng khi đó chỉ còn nút chuyển trang.

type TableMenuProps<Row> = {
  table: DataTableState<Row>
  onRefresh: () => void
}

export function TableMenu<Row>({ table, onRefresh }: TableMenuProps<Row>) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <ButtonUtility
            size="3xs"
            hierarchy="tertiary"
            icon={<DotsVerticalIcon />}
            accessibleLabel="Table options"
          />
        }
      />
      <MenuContent align="end" className="max-h-(--available-height)">
        <MenuGroup>
          <MenuLabel>Columns</MenuLabel>
          {/* Cột đầu là tên của hàng nên luôn hiện. */}
          {table.columns.slice(1).map((column) => (
            <MenuCheckboxItem
              key={column.id}
              checked={table.visibleColumns.includes(column)}
              onCheckedChange={(on) => table.setColumnVisible(column.id, on)}
            >
              {column.header}
            </MenuCheckboxItem>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup className="tablet:hidden">
          <MenuLabel>Rows per page</MenuLabel>
          <MenuRadioGroup
            value={table.pageSize}
            onValueChange={table.setPageSize}
          >
            {PAGE_SIZES.map((size) => (
              <MenuRadioItem key={size} value={size}>
                {size}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
          <MenuSeparator />
        </MenuGroup>
        <MenuItem onClick={onRefresh}>
          <RefreshIcon aria-hidden />
          Refresh
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

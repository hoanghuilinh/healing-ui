import {
  ChartLineIcon,
  DotsVerticalIcon,
  DownloadIcon,
  TrashIcon,
} from "@healing-icons/react"

import {
  ButtonUtility,
  type ButtonUtilitySize,
} from "@/registry/healing/ui/button-utility"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/healing/ui/menu"

// Menu ba chấm ở góc thẻ số liệu, thẻ biểu đồ.

type CardMenuProps = {
  /** Tên thẻ, nằm trong tên nút: "Revenue options". */
  name: string
  /** 3xs cho thẻ số liệu, xs cho thẻ biểu đồ. */
  size?: ButtonUtilitySize
}

export function CardMenu({ name, size = "3xs" }: CardMenuProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <ButtonUtility
            size={size}
            hierarchy="tertiary"
            icon={<DotsVerticalIcon />}
            accessibleLabel={`${name} options`}
          />
        }
      />
      <MenuContent align="end">
        <MenuItem>
          <ChartLineIcon aria-hidden />
          View report
        </MenuItem>
        <MenuItem>
          <DownloadIcon aria-hidden />
          Download CSV
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <TrashIcon aria-hidden />
          Remove card
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

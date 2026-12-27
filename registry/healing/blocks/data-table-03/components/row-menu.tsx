import * as React from "react"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Menu, MenuContent, MenuTrigger } from "@/registry/healing/ui/menu"

// Nút ba chấm cuối hàng (Figma Table cell action-dropdown-icon), mở menu thao tác của hàng.

type RowMenuProps = {
  /** Tên hàng: "Layers". Nút đọc là "Actions for Layers". */
  label: string
  /** Các MenuItem. */
  children: React.ReactNode
}

export function RowMenu({ label, children }: RowMenuProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <ButtonUtility
            size="3xs"
            hierarchy="tertiary"
            icon={<DotsVerticalIcon />}
            accessibleLabel={`Actions for ${label}`}
            tooltip="Actions"
          />
        }
      />
      <MenuContent align="end">{children}</MenuContent>
    </Menu>
  )
}

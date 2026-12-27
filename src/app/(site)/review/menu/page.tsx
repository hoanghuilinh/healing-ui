"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CubeIcon from "@healing-icons/react/outline/cube"
import PenWritingIcon from "@healing-icons/react/outline/pen-writing"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import StarIcon from "@healing-icons/react/outline/star"

import { Button } from "@/registry/healing/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
} from "@/registry/healing/ui/menu"

import spec from "../../../../../scripts/review/menu.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/menu.json.
// Figma: nút "Title" (secondary sm có chevron) nằm bên phải, menu canh phải với nút, dòng cỡ md.
// Hàng cao, rộng cố định như khung Figma (12 + nút 36 + 8 + menu + 12).

const ROW: Record<string, { w: number; h: number }> = {
  simple: { w: 240, h: 350 },
  advanced: { w: 264, h: 467 },
}

// Chấm API: Figma dùng .Dot base sm (6 px, fg-success-secondary), không phải Dot công khai.
// Khoảng trống 16 thay icon (Figma type spacer) để chữ thẳng hàng với dòng có icon.
function Spacer() {
  return <span aria-hidden="true" className="size-4 shrink-0" />
}

function SimpleItems() {
  return (
    <>
      <MenuItem>
        View profile<MenuShortcut>⇧⌘P</MenuShortcut>
      </MenuItem>
      <MenuItem>
        Settings<MenuShortcut>⌘,</MenuShortcut>
      </MenuItem>
      <MenuItem>
        Keyboard shortcuts<MenuShortcut>⌘K</MenuShortcut>
      </MenuItem>
      <MenuSeparator />
      <MenuItem>Team</MenuItem>
      <MenuItem>Invite colleagues</MenuItem>
      <MenuItem>Changelog</MenuItem>
      <MenuSeparator />
      <MenuSub>
        <MenuSubTrigger>Support</MenuSubTrigger>
      </MenuSub>
    </>
  )
}

function AdvancedItems() {
  return (
    <>
      <MenuItem>
        <ArrowLeftIcon />
        View profile
      </MenuItem>
      <MenuItem>
        <ArrowRightIcon />
        Settings
      </MenuItem>
      <MenuItem>
        <RefreshIcon />
        Keyboard shortcuts<MenuShortcut>⌘K</MenuShortcut>
      </MenuItem>
      <MenuItem>
        <PenWritingIcon />
        Company profile
      </MenuItem>
      <MenuItem>
        <StarIcon />
        Team
      </MenuItem>
      <MenuSeparator />
      <MenuItem>
        <CheckIcon className="text-fg-brand-primary" />
        Changelog
      </MenuItem>
      <MenuItem>
        <Spacer />
        Slack community
      </MenuItem>
      <MenuSeparator />
      <MenuItem>
        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
          <span className="size-1.5 rounded-full bg-fg-success-secondary" />
        </span>
        API
      </MenuItem>
      <MenuItem>
        <Spacer />
        Documentation
      </MenuItem>
      <MenuSeparator />
      <MenuSub>
        <MenuSubTrigger className="bg-primary-hover">
          <CubeIcon />
          Billing
        </MenuSubTrigger>
      </MenuSub>
    </>
  )
}

export default function MenuReview() {
  // Menu mở sẵn tính vị trí trước khi các hàng trên đủ cao: báo resize để Base UI đặt lại.
  React.useEffect(() => {
    const t = window.setTimeout(() => window.dispatchEvent(new Event("resize")), 300)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className="flex flex-col items-start gap-xl p-xl pb-[480px]">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="flex items-start justify-end bg-primary p-xl"
          style={{ width: ROW[r.id].w, height: ROW[r.id].h }}
        >
          <Menu open modal={false} size="md">
            <MenuTrigger
              render={<Button hierarchy="secondary" size="sm" iconTrailing={<ChevronDownIcon />} />}
            >
              Title
            </MenuTrigger>
            <MenuContent
              align="end"
              className={
                (r.id === "advanced" ? "w-60 " : "w-54 ") +
                "data-starting-style:scale-100 data-starting-style:opacity-100"
              }
            >
              {r.id === "advanced" ? <AdvancedItems /> : <SimpleItems />}
            </MenuContent>
          </Menu>
        </div>
      ))}
    </div>
  )
}

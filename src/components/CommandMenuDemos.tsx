"use client"

import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import FilePlusIcon from "@healing-icons/react/outline/file-plus"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import MoonIcon from "@healing-icons/react/outline/moon"
import UserIcon from "@healing-icons/react/outline/user"
import UserPlusIcon from "@healing-icons/react/outline/user-plus"

import { Button } from "@/registry/healing/ui/button"
import {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuFooter,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import { Kbd } from "@/registry/healing/ui/kbd"

type Command = { value: string; label: string; icon: React.ReactNode; shortcut?: string; description?: string }
type Group = { label: string; items: Command[] }

const GROUPS: Group[] = [
  {
    label: "Thao tác",
    items: [
      { value: "new-project", label: "Tạo dự án mới", icon: <FolderIcon /> },
      { value: "invite", label: "Mời thành viên", icon: <UserPlusIcon />, shortcut: "N" },
      { value: "new-file", label: "Tạo tệp", icon: <FilePlusIcon />, shortcut: "F" },
    ],
  },
  {
    label: "Cài đặt",
    items: [
      { value: "profile", label: "Hồ sơ", icon: <UserIcon />, shortcut: "P", description: "Tên, ảnh, email" },
      { value: "notifications", label: "Thông báo", icon: <BellIcon />, description: "Email và đẩy" },
      { value: "billing", label: "Thanh toán", icon: <CreditCardIcon />, shortcut: "B" },
      { value: "theme", label: "Đổi giao diện sáng tối", icon: <MoonIcon /> },
      { value: "settings", label: "Mở cài đặt", icon: <GearIcon />, shortcut: "," },
    ],
  },
]

function Commands({ onRun, stacked = false }: { onRun: (c: Command) => void; stacked?: boolean }) {
  return (
    <>
      <CommandMenuEmpty>Không tìm thấy lệnh nào.</CommandMenuEmpty>
      <CommandMenuList>
        {(group: Group) => (
          <CommandMenuGroup key={group.label} items={group.items} heading={group.label}>
            <CommandMenuCollection>
              {(c: Command) => (
                <CommandMenuItem
                  key={c.value}
                  value={c}
                  icon={c.icon}
                  description={c.description}
                  stacked={stacked}
                  onClick={() => onRun(c)}
                  shortcut={c.shortcut && <Kbd size="md" mod>{c.shortcut}</Kbd>}
                >
                  {c.label}
                </CommandMenuItem>
              )}
            </CommandMenuCollection>
          </CommandMenuGroup>
        )}
      </CommandMenuList>
    </>
  )
}

/** Bảng lệnh đặt thẳng trên trang (không hộp thoại): lọc theo chữ gõ, Enter chạy lệnh đang trỏ. */
export function CommandMenuInlineDemo({ stacked = false }: { stacked?: boolean }) {
  const [last, setLast] = React.useState<string | null>(null)
  return (
    <div className="flex w-full max-w-160 flex-col gap-md">
      <CommandMenu items={GROUPS} className="shadow-xs inset-ring inset-ring-(--color-border-secondary)">
        <CommandMenuInput aria-label={stacked ? "Tìm lệnh, chữ phụ dưới" : "Tìm lệnh"} placeholder="Tìm lệnh" />
        <Commands onRun={(c) => setLast(c.label)} stacked={stacked} />
      </CommandMenu>
      <p role="status" className="text-sm text-tertiary">
        {last ? `Đã chạy: ${last}` : ""}
      </p>
    </div>
  )
}

/** Bảng lệnh trong hộp thoại: nút mở hoặc ⌘K, Ctrl K; chạy lệnh thì đóng. */
export function CommandMenuDialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey) && e.shiftKey) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="flex flex-col items-start gap-md">
      <CommandMenuDialog
        open={open}
        onOpenChange={setOpen}
        trigger={<Button hierarchy="secondary">Mở bảng lệnh</Button>}
      >
        <CommandMenu items={GROUPS}>
          <CommandMenuInput aria-label="Tìm lệnh" placeholder="Tìm lệnh" />
          <Commands
            onRun={(c) => {
              setLast(c.label)
              setOpen(false)
            }}
          />
          <CommandMenuFooter>
            <span className="flex items-center gap-xs">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> di chuyển
            </span>
            <span className="flex items-center gap-xs">
              <Kbd>↵</Kbd> chọn
            </span>
            <span className="flex items-center gap-xs">
              <Kbd>Esc</Kbd> đóng
            </span>
          </CommandMenuFooter>
        </CommandMenu>
      </CommandMenuDialog>
      <p className="text-sm text-tertiary">
        Phím tắt trong ví dụ: <Kbd mod>⇧K</Kbd> (⌘K của trang docs đã dành cho ô Search).
      </p>
      <p role="status" className="text-sm text-tertiary">
        {last ? `Đã chạy: ${last}` : ""}
      </p>
    </div>
  )
}

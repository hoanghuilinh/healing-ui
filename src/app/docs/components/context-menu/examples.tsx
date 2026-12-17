"use client"

import * as React from "react"
import { CopyIcon, DownloadIcon, PencilIcon, ShareRightIcon, TrashIcon } from "@healing-icons/react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/healing/ui/context-menu"

// Vùng mẫu: khung viền đứt, bấm chuột phải (hoặc focus rồi Shift+F10) để mở.
const AREA =
  "flex h-40 w-full max-w-96 items-center justify-center rounded-xl border border-dashed border-(--color-border-primary) text-sm text-tertiary outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)"

export function BasicExample() {
  return (
    <ContextMenu size="md">
      <ContextMenuTrigger className={AREA} tabIndex={0}>
        Bấm chuột phải vào đây
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <PencilIcon />
          Đổi tên
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Nhân bản
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <DownloadIcon />
          Tải về
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <ShareRightIcon />
            Chia sẻ
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Sao chép link</ContextMenuItem>
            <ContextMenuItem>Gửi email</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <TrashIcon />
          Xoá
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function CheckboxRadioExample() {
  const [grid, setGrid] = React.useState(true)
  const [ruler, setRuler] = React.useState(false)
  const [zoom, setZoom] = React.useState("100")
  return (
    <ContextMenu>
      <ContextMenuTrigger className={AREA} tabIndex={0}>
        Bảng vẽ (size sm)
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Hiển thị</ContextMenuLabel>
          <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
            Lưới
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={ruler} onCheckedChange={setRuler}>
            Thước
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Thu phóng</ContextMenuLabel>
          <ContextMenuRadioGroup value={zoom} onValueChange={setZoom}>
            <ContextMenuRadioItem value="50">50%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

/** Kiểu iOS (Figma Mobile context menu): size mobile, rộng 250, dòng 44, icon 20 ở cuối dòng; nhấn giữ trên màn cảm ứng. */
export function MobileExample() {
  return (
    <ContextMenu size="mobile">
      <ContextMenuTrigger className={AREA} tabIndex={0}>
        Nhấn giữ (hoặc chuột phải) vào ảnh
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Copy
          <CopyIcon className="ml-auto" />
        </ContextMenuItem>
        <ContextMenuItem>
          Share
          <ShareRightIcon className="ml-auto" />
        </ContextMenuItem>
        <ContextMenuItem>
          Edit
          <PencilIcon className="ml-auto" />
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          Delete
          <TrashIcon className="ml-auto" />
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

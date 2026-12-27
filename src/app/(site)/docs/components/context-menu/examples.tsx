"use client"

import * as React from "react"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsIcon from "@healing-icons/react/outline/dots"
import DownloadIcon from "@healing-icons/react/outline/download"
import PencilIcon from "@healing-icons/react/outline/pencil"
import ShareRightIcon from "@healing-icons/react/outline/share-right"
import TrashIcon from "@healing-icons/react/outline/trash"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPreview,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/healing/ui/context-menu"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Menu, MenuContent, MenuTrigger } from "@/registry/healing/ui/menu"

// Vùng mẫu: khung viền đứt, bấm chuột phải (hoặc focus rồi Shift+F10) để mở.
const AREA =
  "flex h-40 w-full max-w-96 items-center justify-center rounded-xl border border-dashed border-(--color-border-primary) text-sm text-tertiary"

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
            <ShareRightIcon className="rtl:-scale-x-100" />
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
          <CopyIcon className="ms-auto" />
        </ContextMenuItem>
        <ContextMenuItem>
          Share
          <ShareRightIcon className="ms-auto rtl:-scale-x-100" />
        </ContextMenuItem>
        <ContextMenuItem>
          Edit
          <PencilIcon className="ms-auto" />
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          Delete
          <TrashIcon className="ms-auto" />
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

/** Các lệnh của một ảnh, dùng chung cho menu nhấn giữ và menu của nút ba chấm. */
function PhotoActions() {
  return (
    <>
      <ContextMenuItem>
        Sao chép
        <CopyIcon className="ms-auto" />
      </ContextMenuItem>
      <ContextMenuItem>
        Chia sẻ
        <ShareRightIcon className="ms-auto rtl:-scale-x-100" />
      </ContextMenuItem>
      <ContextMenuItem>
        Tải về
        <DownloadIcon className="ms-auto" />
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem tone="danger">
        Xoá
        <TrashIcon className="ms-auto" />
      </ContextMenuItem>
    </>
  )
}

/** Thẻ xem trước (Figma showPreview) và nền kính (material glass); nút ba chấm mở cùng các lệnh cho người không nhấn giữ. */
export function PreviewExample() {
  return (
    <div className="flex flex-wrap gap-2xl">
      {(["solid", "glass"] as const).map((material) => (
        <figure key={material} className="flex flex-col gap-sm">
          <div className="relative">
            <ContextMenu size="mobile">
              <ContextMenuTrigger className="rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/examples/landscape.svg" alt="Đồi xanh dưới mặt trời" className="size-32 rounded-lg object-cover" draggable={false} />
              </ContextMenuTrigger>
              <ContextMenuContent
                material={material}
                preview={
                  <ContextMenuPreview>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/examples/landscape.svg" alt="" />
                  </ContextMenuPreview>
                }
              >
                <PhotoActions />
              </ContextMenuContent>
            </ContextMenu>
            <Menu size="mobile">
              <MenuTrigger
                render={
                  <IconButton
                    icon={<DotsIcon />}
                    accessibleLabel={`Lệnh của ảnh ${material}`}
                    hierarchy="overlay"
                    size="2xs"
                    className="absolute top-md end-md"
                  />
                }
              />
              <MenuContent>
                <PhotoActions />
              </MenuContent>
            </Menu>
          </div>
          <figcaption className="text-sm text-tertiary">{material}</figcaption>
        </figure>
      ))}
    </div>
  )
}

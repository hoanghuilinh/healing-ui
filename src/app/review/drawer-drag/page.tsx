"use client"

import PinTack2Icon from "@healing-icons/react/outline/pin-tack-2"
import TrashIcon from "@healing-icons/react/outline/trash"

import { Button } from "@/registry/healing/ui/button"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemTitle,
  ListSwipeAction,
} from "@/registry/healing/ui/list"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/healing/ui/resizable"
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

// Trang thử của tests/drawer-drag.spec.ts: mọi thứ kéo được bằng ngón tay, đặt trong ngăn kéo cũng kéo được để đóng.
// Kéo thanh trượt mà ngăn chạy theo, hoặc núm dừng giữa chừng, là lỗi. Component kéo được mới thì thêm vào đây.

const ignore = () => {}

function Draggables() {
  return (
    <DrawerBody className="gap-3xl pb-4xl">
      <Slider defaultValue={50} aria-label="Âm lượng" />
      <SliderField label="Độ mờ" defaultValue={50} />
      <List size="cell" aria-label="Tin nhắn">
        <ListItem
          leadingActions={
            <ListSwipeAction icon={<PinTack2Icon />} label="Ghim" />
          }
          trailingActions={
            <ListSwipeAction tone="danger" icon={<TrashIcon />} label="Xoá" />
          }
        >
          <ListItemContent>
            <ListItemTitle>Lịch họp tuần này</ListItemTitle>
          </ListItemContent>
        </ListItem>
      </List>
      <ResizablePanelGroup className="h-24 shrink-0 rounded-lg border border-secondary">
        <ResizablePanel />
        <ResizableHandle withHandle aria-label="Đổi bề rộng" />
        <ResizablePanel />
      </ResizablePanelGroup>
      <ColorPicker bare className="w-full shrink-0" />
      <GradientPicker bare className="w-full shrink-0" />
      <ImageFillPicker
        bare
        className="w-full shrink-0"
        defaultValue={{ src: "/examples/landscape.svg" }}
      />
      <TreeView aria-label="Mục lục" onMove={ignore} className="shrink-0">
        <TreeViewItem value="1" label="Bắt đầu" />
        <TreeViewItem value="2" label="Chính sách" />
        <TreeViewItem value="3" label="Câu hỏi thường gặp" />
      </TreeView>
    </DrawerBody>
  )
}

export default function DrawerDragReview() {
  return (
    <div className="flex flex-wrap gap-xl p-xl">
      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Từ dưới
        </DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader>
            <DrawerTitle>Từ dưới</DrawerTitle>
          </DrawerHeader>
          <Draggables />
        </DrawerContent>
      </Drawer>
      <Drawer>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Từ phải
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Từ phải</DrawerTitle>
          </DrawerHeader>
          <Draggables />
        </DrawerContent>
      </Drawer>
    </div>
  )
}

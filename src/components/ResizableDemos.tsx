"use client"

import * as React from "react"
import SidebarLeftHideIcon from "@healing-icons/react/outline/sidebar-left-hide"
import SidebarLeftShowIcon from "@healing-icons/react/outline/sidebar-left-show"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/healing/ui/resizable"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

const PAGES = [
  {
    value: "start",
    label: "Bắt đầu",
    pages: [
      {
        value: "first-day",
        label: "Ngày đầu tiên",
        text: "Nhận thẻ ra vào ở quầy lễ tân, gặp người hướng dẫn lúc 9 giờ và ăn trưa cùng cả nhóm.",
      },
      {
        value: "tools",
        label: "Tài khoản và công cụ",
        text: "Hộp thư, lịch và kho tài liệu đã được mở sẵn. Đổi mật khẩu trong lần đăng nhập đầu tiên.",
      },
    ],
  },
  {
    value: "policy",
    label: "Chính sách",
    pages: [
      {
        value: "leave",
        label: "Nghỉ phép",
        text: "Mỗi năm có 14 ngày phép. Báo trước ít nhất ba ngày làm việc để nhóm sắp xếp người thay.",
      },
      {
        value: "remote",
        label: "Làm việc từ xa",
        text: "Tối đa hai ngày một tuần, trừ ngày họp nhóm. Ghi vào lịch chung trước chiều thứ sáu.",
      },
    ],
  },
]
const ALL = PAGES.flatMap(({ pages }) => pages)

/** Sổ tay: mục lục đặt theo px, ẩn hiện bằng nút trên trang hoặc bằng tay nắm. */
export function HandbookPanels() {
  const [collapsed, setCollapsed] = React.useState(false)
  const [selected, setSelected] = React.useState(["leave"])
  const page = ALL.find(({ value }) => value === selected[0]) ?? ALL[0]
  return (
    <ResizablePanelGroup className="h-80 rounded-xl border border-secondary">
      <ResizablePanel
        id="contents"
        defaultSize="240px"
        minSize="180px"
        maxSize="320px"
        collapsible
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        className="py-md ps-md"
      >
        <TreeView
          aria-label="Mục lục sổ tay"
          defaultExpanded={["start", "policy"]}
          selected={selected}
          onSelectedChange={setSelected}
        >
          {PAGES.map(({ value, label, pages }) => (
            <TreeViewItem key={value} value={value} label={label}>
              {pages.map((page) => (
                <TreeViewItem key={page.value} {...page} />
              ))}
            </TreeViewItem>
          ))}
        </TreeView>
      </ResizablePanel>
      <ResizableHandle aria-label="Đổi rộng mục lục" />
      <ResizablePanel id="page" minSize="200px" className="py-md pe-xl">
        <div className="flex flex-col gap-md">
          <ButtonUtility
            size="xs"
            hierarchy="tertiary"
            className="-ms-sm"
            icon={
              collapsed ? (
                <SidebarLeftShowIcon
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                />
              ) : (
                <SidebarLeftHideIcon
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                />
              )
            }
            accessibleLabel={collapsed ? "Hiện mục lục" : "Ẩn mục lục"}
            onClick={() => setCollapsed(!collapsed)}
          />
          <p className="text-md font-semibold text-primary">{page.label}</p>
          <p className="text-sm text-secondary">{page.text}</p>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

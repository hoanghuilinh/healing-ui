"use client"

import * as React from "react"
import FileIcon from "@healing-icons/react/fill/file"
import FolderIcon from "@healing-icons/react/fill/folder"

import { moveTreeItem } from "@/registry/healing/lib/tree"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

type Doc = { value: string; label: string; children?: readonly Doc[] }

const HANDBOOK: readonly Doc[] = [
  {
    value: "start",
    label: "Bắt đầu",
    children: [
      { value: "first-day", label: "Ngày đầu tiên" },
      { value: "tools", label: "Tài khoản và công cụ" },
    ],
  },
  {
    value: "policy",
    label: "Chính sách",
    children: [
      { value: "leave", label: "Nghỉ phép" },
      { value: "remote", label: "Làm việc từ xa" },
      { value: "expense", label: "Công tác phí" },
    ],
  },
  {
    value: "archive",
    label: "Lưu trữ",
    children: [{ value: "2025", label: "Sổ tay 2025" }],
  },
  { value: "faq", label: "Câu hỏi thường gặp" },
]
const FOLDERS = new Set(["start", "policy", "archive"])

const item = (doc: Doc): React.ReactNode => (
  <TreeViewItem
    key={doc.value}
    value={doc.value}
    label={doc.label}
    icon={FOLDERS.has(doc.value) ? <FolderIcon /> : <FileIcon />}
  >
    {doc.children?.map(item)}
  </TreeViewItem>
)

/** Mục lục sổ tay: sắp xếp bằng tay kéo, bàn phím hoặc menu của tay kéo; không đặt được gì vào trong một trang. */
export function HandbookTree() {
  const [docs, setDocs] = React.useState(HANDBOOK)
  return (
    <TreeView
      className="max-w-70"
      aria-label="Sổ tay nhân viên"
      defaultExpanded={["start", "policy"]}
      defaultSelected={["remote"]}
      onMove={(move) => setDocs((now) => moveTreeItem(now, move))}
      canMove={({ target, position }) =>
        position !== "inside" || FOLDERS.has(target)
      }
    >
      {docs.map(item)}
    </TreeView>
  )
}

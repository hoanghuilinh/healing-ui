"use client"

import * as React from "react"

import { EditableHeading } from "@/registry/healing/ui/editable-heading"

/** Tiêu đề task sửa tại chỗ: Enter lưu, Esc huỷ, xoá trống rồi rời ô thì giữ tên cũ. */
export function TaskTitleDemo() {
  const [title, setTitle] = React.useState("Thiết kế lại trang thanh toán")
  const [note, setNote] = React.useState("Bấm vào tiêu đề để sửa.")
  return (
    <div className="flex w-full max-w-120 flex-col gap-xs">
      <EditableHeading
        level={4}
        aria-label="Tên task"
        value={title}
        onValueChange={(v) => {
          setTitle(v)
          setNote(`Đã lưu: ${v}`)
        }}
        onCancel={() => setNote("Đã huỷ, giữ tên cũ.")}
      />
      <p className="px-md text-sm text-tertiary" role="status" data-testid="title-note">
        {note}
      </p>
    </div>
  )
}

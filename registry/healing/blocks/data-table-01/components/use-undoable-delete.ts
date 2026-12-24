"use client"

import * as React from "react"

import { toast } from "@/registry/healing/ui/toast"

// Xoá ngay, cho hoàn tác thay vì hỏi trước: hàng biến mất, thông báo có nút Undo ở lại tới khi đóng hoặc có lần xoá mới. Chỉ nhớ id đã
// xoá nên hoàn tác là hàng về đúng chỗ cũ. Dữ liệu thật: gọi máy chủ xoá khi thông báo đóng mà không bấm Undo (onDismiss), không gọi ngay.

export function useUndoableDelete() {
  const [deletedIds, setDeletedIds] = React.useState<ReadonlySet<string>>(
    new Set()
  )

  /** message: "Phoenix Baker was removed". */
  function remove(ids: readonly string[], message: string) {
    setDeletedIds((all) => new Set([...all, ...ids]))
    toast(message, {
      id: "undo-delete",
      variant: "dark",
      icon: false,
      action: {
        label: "Undo",
        onClick: () =>
          setDeletedIds(
            (all) => new Set([...all].filter((id) => !ids.includes(id)))
          ),
      },
    })
  }

  return { deletedIds, remove }
}

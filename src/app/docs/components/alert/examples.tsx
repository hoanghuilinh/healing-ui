"use client"

import * as React from "react"

import { Alert, AlertActions, AlertDescription, AlertText, AlertTitle, type AlertIntent } from "@/registry/healing/ui/alert"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"

/** Alert có nút X và Dismiss: bấm thì ẩn, nút "Hiện lại" để xem lại. */
export function DismissibleAlert({ intent = "information" }: { intent?: AlertIntent }) {
  const [open, setOpen] = React.useState(true)
  if (!open) {
    return (
      <Button hierarchy="secondary" size="sm" onClick={() => setOpen(true)}>
        Hiện lại
      </Button>
    )
  }
  return (
    <Alert intent={intent} onClose={() => setOpen(false)}>
      <AlertText>
        <AlertTitle>Có phiên bản mới của bộ icon</AlertTitle>
        <AlertDescription>Healing Icons 2.4 thêm 120 icon và sửa nét ở cỡ 16 px.</AlertDescription>
      </AlertText>
      <AlertActions>
        <Link hierarchy="gray" onClick={() => setOpen(false)}>
          Bỏ qua
        </Link>
        <Link href="/docs/components">Xem chi tiết</Link>
      </AlertActions>
    </Alert>
  )
}

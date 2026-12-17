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

const BANNER_VARIANTS = ["filled", "dark", "light", "lighter", "stroke"] as const

/** layout="banner" (Figma System banner): năm variant, nút X ẩn dải; size sm là dải mảnh. */
export function BannerExamples() {
  const [hidden, setHidden] = React.useState<string[]>([])
  const hide = (k: string) => () => setHidden((h) => [...h, k])
  return (
    <div className="flex w-full flex-col gap-xl">
      {BANNER_VARIANTS.map((v, i) =>
        hidden.includes(v) ? null : (
          <Alert
            key={v}
            layout="banner"
            variant={v}
            intent={(["error", "neutral", "warning", "information", "success"] as const)[i]}
            onClose={hide(v)}
            closeLabel={`Đóng thông báo (${v})`}
          >
            <AlertText>
              <AlertTitle>Bảo trì theo lịch</AlertTitle>
              <AlertDescription>Healing UI tạm dừng lúc 22:00 ngày 8/10/2026.</AlertDescription>
            </AlertText>
            <AlertActions>
              <Link hierarchy={v === "filled" || v === "dark" ? "white" : "gray"} href="/docs/components/alert">
                Xem thêm
              </Link>
            </AlertActions>
          </Alert>
        )
      )}
      <Alert layout="banner" size="sm" variant="dark" intent="information" role="none">
        <AlertText>
          <AlertTitle>Môi trường thử nghiệm</AlertTitle>
          <AlertDescription>Dữ liệu ở đây sẽ được xoá mỗi tuần.</AlertDescription>
        </AlertText>
      </Alert>
      {hidden.length > 0 ? (
        <Button hierarchy="secondary" size="sm" className="self-start" onClick={() => setHidden([])}>
          Hiện lại
        </Button>
      ) : null}
    </div>
  )
}

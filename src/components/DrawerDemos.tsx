"use client"

import * as React from "react"
import { BellIcon } from "@healing-icons/react"
import { CircleInfoIcon } from "@healing-icons/react/fill"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Drawer,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerBody,
  DrawerCancel,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerFooterLeading,
  DrawerHeader,
  DrawerHeaderIcon,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Label } from "@/registry/healing/ui/label"
import { Link } from "@/registry/healing/ui/link"

const STEPS = [
  ["Thông tin dự án", "Tên và mô tả ngắn."],
  ["Thành viên", "Ai được tham gia?"],
  ["Xác nhận", "Kiểm tra lại trước khi tạo."],
] as const

/** Ngăn nhiều bước: nút quay lại (onBack), chấm bước ở phần trái chân (Figma Drawer footer stepper). */
export function DrawerStepsDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === STEPS.length - 1
  return (
    <Drawer onOpenChange={(open) => open && setStep(0)}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>Tạo dự án</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader onBack={step > 0 ? () => setStep(step - 1) : undefined} backLabel="Bước trước">
          <DrawerTitle>{STEPS[step][0]}</DrawerTitle>
          <DrawerDescription>{STEPS[step][1]}</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="text-secondary">Nội dung bước {step + 1}.</DrawerBody>
        <DrawerFooter layout="end">
          <DrawerFooterLeading>
            <span role="img" aria-label={`Bước ${step + 1} trên ${STEPS.length}`} className="flex items-center gap-xl">
              {STEPS.map((_, i) => (
                <span key={i} className={i === step ? "h-1.5 w-3 rounded-full bg-brand-solid" : "size-1.5 rounded-full bg-quaternary"} />
              ))}
            </span>
          </DrawerFooterLeading>
          {last ? (
            <DrawerClose render={<Button />}>Tạo dự án</DrawerClose>
          ) : (
            <Button onClick={() => setStep(step + 1)}>Tiếp</Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/** Header có icon, số đếm, hành động (Figma left-icon, showNumber, showButton); chân có Checkbox bên trái. */
export function DrawerHeaderExtrasDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>Thông báo</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader
          icon={
            <DrawerHeaderIcon>
              <BellIcon />
            </DrawerHeaderIcon>
          }
          actions={
            <Link hierarchy="gray" href="#">
              Đánh dấu đã đọc
            </Link>
          }
        >
          <DrawerTitle badge={<Badge size="sm">12</Badge>}>Thông báo</DrawerTitle>
          <DrawerDescription>12 thông báo chưa đọc.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="text-secondary">Danh sách thông báo.</DrawerBody>
        <DrawerFooter layout="end">
          <DrawerFooterLeading>
            <Checkbox id="drawer-mute" />
            <Label htmlFor="drawer-mute">Tắt tiếng 1 giờ</Label>
          </DrawerFooterLeading>
          <DrawerClose render={<Button />}>Xong</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/** Figma type=inline: DrawerPanel bên cạnh nội dung, không lớp phủ; nút X ẩn khung. Dưới 768 px không đủ chỗ cho hai cột: khung chiếm hết, nội dung hiện lại khi đóng. */
export function DrawerPanelDemo() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="flex h-[420px] w-full overflow-hidden rounded-xl border border-secondary">
      <div className={cn("flex min-w-0 flex-1 flex-col items-start gap-md p-2xl text-secondary", open && "max-tablet:hidden")}>
        Nội dung trang.
        {open ? null : (
          <Button hierarchy="secondary" size="sm" onClick={() => setOpen(true)}>
            Mở chi tiết
          </Button>
        )}
      </div>
      {open ? (
        <DrawerPanel size="sm" className="max-tablet:w-full max-tablet:border-l-0" onClose={() => setOpen(false)} closeLabel="Đóng chi tiết">
          <DrawerHeader>
            <DrawerTitle>Chi tiết</DrawerTitle>
            <DrawerDescription>Đơn hàng số 1024</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Field>
              <FieldLabel>Ghi chú</FieldLabel>
              <Input defaultValue="Giao buổi sáng" />
            </Field>
          </DrawerBody>
          <DrawerFooter layout="end">
            <DrawerFooterLeading>
              <CircleInfoIcon />
              Tự lưu
            </DrawerFooterLeading>
            <Button>Lưu</Button>
          </DrawerFooter>
        </DrawerPanel>
      ) : null}
    </div>
  )
}

/** Bottom sheet (Figma Bottom sheet): side bottom, type sheet; fit cao theo nội dung, large gần hết màn hình. */
export function DrawerSheetDemo({ detent = "fit", label }: { detent?: "fit" | "large"; label: string }) {
  return (
    <Drawer side="bottom">
      <DrawerTrigger render={<Button hierarchy="secondary" />}>{label}</DrawerTrigger>
      <DrawerContent type="sheet" detent={detent}>
        <DrawerHeader>
          <DrawerTitle>Chia sẻ album</DrawerTitle>
          <DrawerDescription>Người nhận xem được mọi ảnh trong album.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <Field>
            <FieldLabel>Email người nhận</FieldLabel>
            <Input type="email" placeholder="ten@vidu.com" />
          </Field>
          <div className="flex items-center gap-md">
            <Checkbox id="sheet-edit" />
            <Label htmlFor="sheet-edit">Cho phép thêm ảnh</Label>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button size="lg" />}>Gửi lời mời</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/** Action sheet (Figma Action sheet): thẻ hành động và nút Cancel tách rời; mục cuối tone danger. */
export function DrawerActionSheetDemo() {
  const [last, setLast] = React.useState<string | null>(null)
  const act = (name: string) => () => setLast(name)
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Tuỳ chọn dự án</DrawerTrigger>
        <DrawerContent type="action-sheet">
          <DrawerActionGroup title="Project options" description="Choose what to do with this project.">
            <DrawerActionItem onClick={act("Share")}>Share</DrawerActionItem>
            <DrawerActionItem onClick={act("Duplicate")}>Duplicate</DrawerActionItem>
            <DrawerActionItem onClick={act("Move to folder")}>Move to folder</DrawerActionItem>
            <DrawerActionItem tone="danger" onClick={act("Delete project")}>
              Delete project
            </DrawerActionItem>
          </DrawerActionGroup>
          <DrawerCancel />
        </DrawerContent>
      </Drawer>
      <p className="text-sm text-tertiary" aria-live="polite">
        {last ? `Đã chọn: ${last}` : "Chưa chọn hành động"}
      </p>
    </div>
  )
}

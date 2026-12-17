"use client"

import * as React from "react"
import { UsersIcon } from "@healing-icons/react"
import { CircleInfoIcon } from "@healing-icons/react/fill"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogFooterLeading,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

const STEPS = [
  ["Chọn nhóm", "Ai được xem dự án này?"],
  ["Quyền sửa", "Thành viên được sửa những gì?"],
  ["Xác nhận", "Kiểm tra lại trước khi mời."],
] as const

/** Hộp thoại nhiều bước: nút quay lại ở header (onBack), số bước ở phần trái footer. */
export function DialogStepsDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === STEPS.length - 1
  return (
    <Dialog onOpenChange={(open) => open && setStep(0)}>
      <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Mời thành viên</DialogTrigger>
      <DialogContent>
        <DialogHeader
          alignment="inline"
          icon={
            <FeaturedIcon color="gray" type="modern">
              <UsersIcon />
            </FeaturedIcon>
          }
          onBack={step > 0 ? () => setStep(step - 1) : undefined}
          backLabel="Bước trước"
        >
          <DialogTitle>{STEPS[step][0]}</DialogTitle>
          <DialogDescription>{STEPS[step][1]}</DialogDescription>
        </DialogHeader>
        <DialogBody className="text-secondary">Nội dung bước {step + 1}.</DialogBody>
        <DialogFooter>
          <DialogFooterLeading className="text-tertiary">
            Bước {step + 1} trên {STEPS.length}
          </DialogFooterLeading>
          {last ? (
            <DialogClose render={<Button />}>Gửi lời mời</DialogClose>
          ) : (
            <Button onClick={() => setStep(step + 1)}>Tiếp</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Footer có ô "Không hỏi lại" (Figma type checkbox) và chữ gợi ý kèm icon (type information). */
export function DialogFooterLeadingDemo() {
  return (
    <div className="flex flex-wrap gap-lg">
      <Dialog>
        <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Rời trang</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rời trang khi chưa lưu?</DialogTitle>
            <DialogDescription>Thay đổi trong biểu mẫu sẽ mất.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogFooterLeading>
              <label className="flex items-center gap-md">
                <Checkbox />
                Không hỏi lại
              </label>
            </DialogFooterLeading>
            <DialogClose render={<Button hierarchy="secondary" />}>Ở lại</DialogClose>
            <DialogClose render={<Button />}>Rời trang</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Đổi gói</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Đổi sang gói Business</DialogTitle>
            <DialogDescription>Phí mới tính từ kỳ thanh toán sau.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogFooterLeading>
              <CircleInfoIcon />
              Huỷ bất cứ lúc nào
            </DialogFooterLeading>
            <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
            <DialogClose render={<Button />}>Đổi gói</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

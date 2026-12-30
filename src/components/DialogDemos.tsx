"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"
import UsersIcon from "@healing-icons/react/outline/users"
import CircleInfoIcon from "@healing-icons/react/fill/circle-info"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Dialog,
  DialogAside,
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
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"
import { Step, Steps } from "@/registry/healing/ui/steps"

const ROLES = { admin: "Quản trị", editor: "Biên tập", viewer: "Chỉ xem" }

/** Form bọc cả phần đầu, thân và chân. Còn ô sai thì hộp thoại ở lại, gửi được mới đóng. */
export function DialogFormDemo() {
  const [open, setOpen] = React.useState(false)
  const [invited, setInvited] = React.useState("")
  return (
    <div className="flex flex-wrap items-center gap-lg">
      <Dialog open={open} onOpenChange={setOpen} disablePointerDismissal>
        <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Mời bằng email</DialogTrigger>
        <DialogContent>
          <Form<{ email: string; role: string }>
            onFormSubmit={({ email }) => {
              setInvited(email)
              setOpen(false)
            }}
            className="flex min-h-0 flex-col"
          >
            <DialogHeader>
              <DialogTitle>Mời vào nhóm</DialogTitle>
              <DialogDescription>Người được mời nhận email có đường dẫn tham gia.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <FieldGroup>
                <Field name="email">
                  <FieldLabel required>Email</FieldLabel>
                  <Input type="email" required autoComplete="off" placeholder="ten@vidu.com" />
                  <FieldError match="valueMissing">Nhập email.</FieldError>
                  <FieldError match="typeMismatch">Email có dạng ten@vidu.com.</FieldError>
                </Field>
                <Field name="role">
                  <FieldLabel>Vai trò</FieldLabel>
                  <Select items={ROLES} defaultValue="viewer">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ROLES).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
              <Button type="submit">Gửi lời mời</Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-tertiary">
        {invited && `Đã gửi lời mời tới ${invited}.`}
      </p>
    </div>
  )
}

const STEPS = [
  ["Chọn nhóm", "Ai được xem dự án này?"],
  ["Quyền sửa", "Thành viên được sửa những gì?"],
  ["Xác nhận", "Kiểm tra lại trước khi mời."],
] as const

/** Hộp thoại nhiều bước: nút quay lại ở header (onBack), số bước ở phần trái footer. */
export function DialogStepsDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === STEPS.length - 1
  const [title, question] = STEPS[step]!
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
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{question}</DialogDescription>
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

const PROJECT_STEPS = [
  ["Thông tin", "Tên và mô tả ngắn"],
  ["Thành viên", "Ai cùng làm với bạn"],
  ["Xác nhận", "Xem lại rồi tạo"],
] as const

/** Cột phụ bên trái (Figma showAside): các bước của quy trình ở size xl, ảnh giới thiệu ở size lg. */
export function DialogAsideDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === PROJECT_STEPS.length - 1
  const [title, about] = PROJECT_STEPS[step]!
  return (
    <div className="flex flex-wrap gap-lg">
      <Dialog onOpenChange={(open) => open && setStep(0)}>
        <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Tạo dự án</DialogTrigger>
        <DialogContent
          size="xl"
          aside={
            <DialogAside>
              <p className="text-md font-semibold">Tạo dự án</p>
              {/* Điện thoại: rút còn một dòng để nhường chỗ cho phần nhập liệu. */}
              <p className="text-tertiary @lg:hidden">
                Bước {step + 1} trên {PROJECT_STEPS.length}
              </p>
              <Steps layout="vertical" current={step} aria-label="Các bước tạo dự án" className="@max-lg:hidden">
                {PROJECT_STEPS.map(([name, description]) => (
                  <Step key={name} title={name} description={description} />
                ))}
              </Steps>
            </DialogAside>
          }
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{about}.</DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-2xl @lg:basis-48">
            {step === 0 ? (
              <>
                <Field>
                  <FieldLabel>Tên dự án</FieldLabel>
                  <Input placeholder="Ví dụ: Ứng dụng đặt lịch" />
                </Field>
                <Field>
                  <FieldLabel>Mô tả</FieldLabel>
                  <Input placeholder="Một câu là đủ" />
                </Field>
              </>
            ) : step === 1 ? (
              <Field>
                <FieldLabel>Email thành viên</FieldLabel>
                <Input type="email" multiple placeholder="ten@vidu.com" />
                <FieldDescription>Nhiều người thì cách nhau bằng dấu phẩy.</FieldDescription>
              </Field>
            ) : (
              <p className="text-secondary">Dự án mới ở chế độ riêng tư. Bạn đổi được trong phần Cài đặt bất cứ lúc nào.</p>
            )}
          </DialogBody>
          <DialogFooter>
            <Button hierarchy="secondary" disabled={step === 0} focusableWhenDisabled onClick={() => setStep(step - 1)}>
              Quay lại
            </Button>
            {last ? <DialogClose render={<Button />}>Tạo dự án</DialogClose> : <Button onClick={() => setStep(step + 1)}>Tiếp</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Có gì mới</DialogTrigger>
        <DialogContent
          size="lg"
          aside={
            <DialogAside>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/examples/landscape.svg" alt="" />
            </DialogAside>
          }
        >
          <DialogHeader>
            <DialogTitle>Album chung</DialogTitle>
            <DialogDescription>Cả nhóm cùng thêm ảnh vào một chỗ.</DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-lg text-secondary">
            <p>Mời bằng email hoặc đường dẫn. Mỗi người thấy ảnh mới ngay khi được thêm.</p>
            <p>Bạn là chủ album: đổi quyền, gỡ ảnh hoặc đóng album lúc nào cũng được.</p>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button hierarchy="secondary" />}>Để sau</DialogClose>
            <DialogClose render={<Button />}>Tạo album</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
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

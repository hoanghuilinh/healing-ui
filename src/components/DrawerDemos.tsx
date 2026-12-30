"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import BellIcon from "@healing-icons/react/outline/bell"
import CheckIcon from "@healing-icons/react/outline/check"
import FolderIcon from "@healing-icons/react/outline/folder"
import SortVerticalIcon from "@healing-icons/react/outline/sort-vertical"
import ImageIcon from "@healing-icons/react/outline/image"
import CircleInfoIcon from "@healing-icons/react/fill/circle-info"

import { smoothScroll, useMediaQuery } from "@/registry/healing/lib/media-query"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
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
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Label } from "@/registry/healing/ui/label"
import { Link } from "@/registry/healing/ui/link"
import { SearchBar } from "@/registry/healing/ui/search-bar"

const STEPS = [
  ["Thông tin dự án", "Tên và mô tả ngắn."],
  ["Thành viên", "Ai được tham gia?"],
  ["Xác nhận", "Kiểm tra lại trước khi tạo."],
] as const

/** Ngăn nhiều bước: nút quay lại (onBack), chấm bước ở phần trái chân (Figma Drawer footer stepper). */
export function DrawerStepsDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === STEPS.length - 1
  const [title, about] = STEPS[step]!
  return (
    <Drawer onOpenChange={(open) => open && setStep(0)}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>Tạo dự án</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader onBack={step > 0 ? () => setStep(step - 1) : undefined} backLabel="Bước trước">
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{about}</DrawerDescription>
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
    <div className="print-frame flex h-[420px] w-full overflow-hidden rounded-xl border border-secondary">
      <div className={cn("flex min-w-0 flex-1 flex-col items-start gap-md p-2xl text-secondary", open && "max-tablet:hidden")}>
        Nội dung trang.
        {open ? null : (
          <Button hierarchy="secondary" size="sm" onClick={() => setOpen(true)}>
            Mở chi tiết
          </Button>
        )}
      </div>
      {open ? (
        <DrawerPanel size="sm" className="max-tablet:w-full max-tablet:after:hidden" onClose={() => setOpen(false)} closeLabel="Đóng chi tiết">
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

const FOLDERS = [
  ["Ảnh gia đình", 128],
  ["Bản vẽ", 36],
  ["Biên lai", 214],
  ["Chuyến đi", 62],
  ["Công thức nấu ăn", 19],
  ["Ghi chú", 47],
  ["Hợp đồng", 8],
  ["Màn hình", 305],
  ["Sách", 24],
] as const

/** Bốn bố cục phần đầu còn lại của Bottom sheet (Figma .Bottom sheet header type). */
export function DrawerSheetHeadersDemo() {
  const [query, setQuery] = React.useState("")
  const [folder, setFolder] = React.useState<string>("Chuyến đi")
  const found = FOLDERS.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="flex flex-wrap gap-md">
      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Tiêu đề giữa</DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader
            type="centered"
            leading={<DrawerClose render={<Button size="sm" hierarchy="tertiary" />}>Huỷ</DrawerClose>}
            actions={<DrawerClose render={<Button size="sm" hierarchy="tertiary" />}>Xong</DrawerClose>}
          >
            <DrawerTitle>Đổi tên album</DrawerTitle>
            <DrawerDescription>Người xem thấy tên mới ngay</DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="pb-3xl">
            <Field>
              <FieldLabel>Tên album</FieldLabel>
              <Input defaultValue="Đà Lạt tháng 12" />
            </Field>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Icon ở giữa</DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader
            type="featured"
            icon={
              <FeaturedIcon color="success">
                <CheckIcon />
              </FeaturedIcon>
            }
          >
            <DrawerTitle>Đã gửi lời mời</DrawerTitle>
            <DrawerDescription>Người nhận có 7 ngày để mở album từ email.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose render={<Button size="lg" />}>Xong</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom" onOpenChange={(open) => open && setQuery("")}>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Tiêu đề lớn</DrawerTrigger>
        <DrawerContent type="sheet" detent="large">
          <DrawerHeader type="large-title">
            <DrawerTitle>Chuyển tới thư mục</DrawerTitle>
            <DrawerDescription>Đang ở: {folder}</DrawerDescription>
          </DrawerHeader>
          <SearchBar value={query} onValueChange={setQuery} placeholder="Tìm thư mục" />
          <DrawerBody>
            {found.length > 0 ? (
              <DrawerActionGroup variant="plain">
                {found.map(([name, count]) => (
                  <DrawerActionItem key={name} selected={name === folder} description={`${count} mục`} onClick={() => setFolder(name)}>
                    <FolderIcon />
                    {name}
                  </DrawerActionItem>
                ))}
              </DrawerActionGroup>
            ) : (
              <p className="py-3xl text-center text-sm text-tertiary">Không có thư mục nào tên như vậy.</p>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Có ảnh</DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader
            type="media"
            // eslint-disable-next-line @next/next/no-img-element
            media={<img src="/examples/landscape.svg" alt="" />}
          >
            <DrawerTitle>Đà Lạt tháng 12</DrawerTitle>
            <DrawerDescription>62 ảnh, 5 người cùng thêm</DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="text-secondary">
            Album mở tới hết tháng 1. Sau ngày đó người được mời vẫn xem được nhưng không thêm ảnh nữa.
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button size="lg" />}>Mở album</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

const SORTS = [
  ["new", "Mới nhất", "Ảnh vừa thêm nằm trên cùng"],
  ["old", "Cũ nhất", "Ảnh thêm đầu tiên nằm trên cùng"],
  ["name", "Theo tên", "A đến Z"],
] as const
const SIZES = [
  ["small", "Nhỏ"],
  ["medium", "Vừa"],
  ["large", "Lớn"],
] as const

/** Sheet danh sách (Figma Bottom sheet type=list): chạm mục là chọn rồi đóng, không có chân; mục có mũi tên mở bước sau. */
export function DrawerSheetListDemo() {
  const [sort, setSort] = React.useState<string>("new")
  const [size, setSize] = React.useState<string>("medium")
  const [step, setStep] = React.useState<"menu" | "sort" | "size">("menu")
  const [from, setFrom] = React.useState<"sort" | "size" | null>(null)
  const sortName = SORTS.find(([value]) => value === sort)![1]
  const sizeName = SIZES.find(([value]) => value === size)![1]
  const back = () => {
    setFrom(step === "menu" ? null : step)
    setStep("menu")
  }
  const sortItems = SORTS.map(([value, label, description]) => (
    <DrawerActionItem key={value} selected={value === sort} description={description} layout="stacked" onClick={() => setSort(value)}>
      {label}
    </DrawerActionItem>
  ))
  return (
    <div className="flex flex-wrap items-center gap-md">
      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Sắp xếp</DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader>
            <DrawerTitle>Sắp xếp ảnh</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <DrawerActionGroup variant="plain">{sortItems}</DrawerActionGroup>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Drawer
        side="bottom"
        onOpenChange={(open) => {
          if (!open) return
          setStep("menu")
          setFrom(null)
        }}
      >
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Cách hiển thị</DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader onBack={step === "menu" ? undefined : back} backLabel="Quay lại">
            <DrawerTitle>{step === "menu" ? "Cách hiển thị" : step === "sort" ? "Sắp xếp ảnh" : "Cỡ ảnh"}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {step === "menu" ? (
              <DrawerActionGroup key="menu" variant="plain">
                <DrawerActionItem chevron autoFocus={from === "sort"} description={sortName} onClick={() => setStep("sort")}>
                  <SortVerticalIcon className="rtl:-scale-x-100" />
                  Sắp xếp
                </DrawerActionItem>
                <DrawerActionItem chevron autoFocus={from === "size"} description={sizeName} onClick={() => setStep("size")}>
                  <ImageIcon />
                  Cỡ ảnh
                </DrawerActionItem>
              </DrawerActionGroup>
            ) : (
              <DrawerActionGroup key={step} variant="plain">
                {step === "sort"
                  ? sortItems
                  : SIZES.map(([value, label]) => (
                      <DrawerActionItem key={value} selected={value === size} onClick={() => setSize(value)}>
                        {label}
                      </DrawerActionItem>
                    ))}
              </DrawerActionGroup>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <p className="text-sm text-tertiary" aria-live="polite">
        {sortName}, ảnh cỡ {sizeName.toLowerCase()}
      </p>
    </div>
  )
}

const COMMENTS = [
  { id: 6, initials: "MA", name: "Mai Anh", text: "Ảnh số 3 đẹp quá, cho mình xin bản gốc nhé." },
  { id: 5, initials: "QT", name: "Quốc Trung", text: "Sáng hôm đó 6 giờ đã có sương rồi, ai đi sau nhớ dậy sớm." },
  { id: 4, initials: "BN", name: "Bảo Ngọc", text: "Quán cà phê ở ảnh 7 tên gì vậy bạn?" },
  { id: 3, initials: "HL", name: "Hoàng Linh", text: "Quán trên đường Triệu Việt Vương, mở từ 7 giờ." },
  { id: 2, initials: "TV", name: "Thu Vân", text: "Mình vừa thêm 12 ảnh chụp buổi tối ở chợ." },
  { id: 1, initials: "ĐK", name: "Đăng Khoa", text: "Cuối tháng cả nhóm đi lại lần nữa đi." },
]

/** Nhiều nấc cao (snapPoints): mở thấp để còn thấy trang phía sau, kéo lên hoặc bấm tay nắm để đọc tiếp; chân luôn ở đáy màn hình. */
export function DrawerSnapPointsDemo() {
  const [comments, setComments] = React.useState(COMMENTS)
  const body = React.useRef<HTMLDivElement>(null)
  return (
    <Drawer side="bottom" snapPoints={["24rem", 1]}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>{comments.length} bình luận</DrawerTrigger>
      <DrawerContent type="sheet">
        <DrawerHeader>
          <DrawerTitle>{comments.length} bình luận</DrawerTitle>
        </DrawerHeader>
        <DrawerBody ref={body}>
          <ul aria-label="Bình luận, mới nhất trước" aria-live="polite" className="flex flex-col gap-2xl">
            {comments.map(({ id, initials, name, text }) => (
              <li key={id} className="flex gap-xl">
                <Avatar size="md">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{name}</p>
                  <p className="text-secondary">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </DrawerBody>
        <DrawerFooter>
          <form
            className="flex gap-md"
            onSubmit={(event) => {
              event.preventDefault()
              const form = event.currentTarget
              const text = String(new FormData(form).get("comment")).trim()
              if (!text) return
              // Vẽ bình luận mới xong rồi mới cuộn: có dòng chen vào phía trên thì Safari bỏ luôn cú cuộn êm đang chạy.
              flushSync(() => setComments([{ id: comments.length + 1, initials: "B", name: "Bạn", text }, ...comments]))
              form.reset()
              body.current?.scrollTo({ top: 0, behavior: smoothScroll() })
            }}
          >
            <Input name="comment" aria-label="Bình luận của bạn" placeholder="Viết bình luận" autoComplete="off" className="flex-1" />
            <Button type="submit">Gửi</Button>
          </form>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/**
 * Không chặn trang (modal={false}): vừa đọc hướng dẫn vừa điền form phía sau. Màn rộng thì ngăn đứng bên phải; điện thoại không đủ chỗ
 * nên là sheet thấp ở đáy, kéo lên khi cần đọc hết.
 */
export function DrawerNonModalDemo() {
  const wide = useMediaQuery("(min-width: 768px)")
  return (
    <div className="flex w-full max-w-80 flex-col items-start gap-2xl">
      <Field>
        <FieldLabel>Mã số thuế công ty</FieldLabel>
        <Input inputMode="numeric" autoComplete="off" />
      </Field>
      <Field>
        <FieldLabel>Mã bưu chính</FieldLabel>
        <Input inputMode="numeric" autoComplete="off" />
      </Field>
      <Drawer modal={false} disablePointerDismissal side={wide ? "inline-end" : "bottom"} snapPoints={["14rem", 1]}>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>Cách điền</DrawerTrigger>
        <DrawerContent size="sm" type={wide ? "default" : "sheet"}>
          <DrawerHeader>
            <DrawerTitle>Cách điền</DrawerTitle>
            <DrawerDescription>Để ngăn này mở trong lúc điền.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <section>
              <h3 className="font-semibold">Mã số thuế công ty</h3>
              <p className="text-secondary">Có 10 số, hoặc 13 số với chi nhánh. Xem trên giấy đăng ký doanh nghiệp.</p>
            </section>
            <section>
              <h3 className="font-semibold">Mã bưu chính</h3>
              <p className="text-secondary">Có 5 số, theo nơi nhận thư. Không nhớ thì để trống.</p>
            </section>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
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

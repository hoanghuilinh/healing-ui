"use client"

import * as React from "react"

import { DEFAULT_COLOR } from "@/registry/healing/lib/color"
import {
  type Fill,
  fillToCss,
  type Gradient,
  gradientFrom,
  type ImageFill,
  stopsToCss,
} from "@/registry/healing/lib/fill"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import {
  ColorPicker,
  type ColorPickerProps,
  type PickerFormProps,
  PickerFrame,
  PICKER_FIT_SCREEN,
} from "@/registry/healing/ui/color-picker"
import {
  PickerPopover,
  type PickerPopoverProps,
} from "@/registry/healing/ui/color-picker-popover"
import {
  GradientPicker,
  type GradientPickerProps,
} from "@/registry/healing/ui/gradient-picker"
import {
  ImageFillPicker,
  type ImageFillPickerProps,
  useLatest,
} from "@/registry/healing/ui/image-fill-picker"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

// Fill picker theo Figma Color picker 12423:52680 với showTabs (docs/mapping/color-picker.md): ba tab Solid, Gradient, Image.
// Mỗi tab nhớ giá trị riêng: qua tab khác rồi quay lại vẫn còn. Sang tab nào thì phát ra kiểu tô của tab đó ngay,
// trừ Image: chỉ phát ra khi đã có ảnh.

type FillType = Fill["type"]
type FillPickerLabels = {
  /** Tên hàng tab. */
  types: string
  solid: string
  gradient: string
  image: string
  /** Nhãn mặc định của nút mở (FillPickerPopover). */
  fill: string
}

const LABELS: FillPickerLabels = {
  types: "Fill type",
  solid: "Solid",
  gradient: "Gradient",
  image: "Image",
  fill: "Fill",
}

const TYPES: readonly FillType[] = ["solid", "gradient", "image"]

/** Thuộc tính mà Fill picker tự đặt cho bảng của từng tab. */
type Owned = "value" | "defaultValue" | "onValueChange" | keyof PickerFormProps

type FillPickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> &
  PickerFormProps & {
    value?: Fill
    defaultValue?: Fill
    onValueChange?: (value: Fill) => void
    /** Các tab, theo thứ tự hiện. Mặc định cả ba: solid, gradient, image. */
    types?: readonly FillType[]
    /** Có hàm này thì góc trên có nút X (Figma), ví dụ để đóng popover. */
    onClose?: () => void
    /** Prop chuyển cho ColorPicker của tab Solid, ví dụ { swatches, formats }. */
    solidProps?: Omit<ColorPickerProps, Owned>
    /** Prop chuyển cho GradientPicker của tab Gradient. Bảng màu của từng điểm dùng chung màu đã lưu của tab Solid. */
    gradientProps?: Omit<GradientPickerProps, Owned>
    /** Prop chuyển cho ImageFillPicker của tab Image, ví dụ { upload }. */
    imageProps?: Omit<ImageFillPickerProps, Owned | "required">
    labels?: Partial<FillPickerLabels>
    /** Bỏ khung (đặt trong Drawer hoặc popover có khung riêng). Mặc định false. */
    bare?: boolean
  }

/** Giá trị nhớ của từng tab; tab chưa dùng lần nào thì chưa có. */
type Kept = { solid?: string; gradient?: Gradient; image?: ImageFill }

function keep(fill: Fill, before?: Kept): Kept {
  if (fill.type === "solid") return { ...before, solid: fill.color }
  if (fill.type === "gradient") return { ...before, gradient: fill.gradient }
  return { ...before, image: fill.image }
}

/** Tab chưa dùng lấy màu đang có ở tab kia: màu đầu của gradient, hoặc gradient dựng từ màu đang chọn. */
const solidOf = (kept: Kept) =>
  kept.solid ?? kept.gradient?.stops[0]?.color ?? DEFAULT_COLOR
const gradientOf = (kept: Kept) => kept.gradient ?? gradientFrom(solidOf(kept))

const toFill = (type: FillType, kept: Kept): Fill | null => {
  if (type === "solid") return { type, color: solidOf(kept) }
  if (type === "gradient") return { type, gradient: gradientOf(kept) }
  return kept.image ? { type, image: kept.image } : null
}

/** Bảng chọn kiểu tô: một màu, gradient hoặc ảnh (Figma Color picker có tab). Rộng 320, đệm 20. */
function FillPicker({
  value: valueProp,
  defaultValue = { type: "solid", color: DEFAULT_COLOR },
  onValueChange,
  types = TYPES,
  onClose,
  solidProps,
  gradientProps,
  imageProps,
  labels: labelsProp,
  bare = false,
  className,
  ref,
  ...props
}: FillPickerProps) {
  const labels = useLabels("fill-picker", LABELS, labelsProp)
  const initial = valueProp ?? defaultValue
  const [picked, setTab] = React.useState<FillType>(initial.type)
  const [kept, setKept] = React.useState(() => keep(initial))
  // Kiểu tô phát ra gần nhất: tab Image chưa có ảnh thì vẫn là của tab trước.
  const [sent, setSent] = React.useState(initial)
  // Giá trị thuộc kiểu không có trong types thì mở ở tab đầu tiên.
  const tab = types.includes(picked) ? picked : (types[0] ?? "solid")

  // Giá trị từ ngoài đổi (không phải do chính picker phát ra): nhận giá trị và sang đúng tab.
  const external = valueProp ? JSON.stringify(valueProp) : null
  const [prevExternal, setPrevExternal] = React.useState(external)
  if (external !== prevExternal) {
    setPrevExternal(external)
    if (valueProp && external !== JSON.stringify(toFill(picked, kept))) {
      setKept((before) => keep(valueProp, before))
      setTab(valueProp.type)
    }
  }

  const own = useFormReset(
    ref,
    () => {
      if (valueProp) return
      setTab(defaultValue.type)
      setKept(keep(defaultValue))
      setSent(defaultValue)
    },
    valueProp
  )

  const latest = useLatest({ tab, onValueChange })
  const change = (fill: Fill) => {
    setKept((before) => keep(fill, before))
    setSent(fill)
    latest.current.onValueChange?.(fill)
  }
  const changeTab = (next: FillType) => {
    setTab(next)
    const fill = toFill(next, kept)
    if (fill) change(fill)
  }

  const fill = valueProp ?? sent
  return (
    <PickerFrame
      data-slot="fill-picker"
      value={JSON.stringify(fill)}
      text={
        fill.type === "solid"
          ? fill.color
          : fill.type === "gradient"
            ? stopsToCss(fill.gradient.stops)
            : labels.image
      }
      className={cn(
        "relative flex w-80 max-w-full flex-col text-sm",
        !bare &&
          "rounded-2xl bg-primary p-3xl shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
        className
      )}
      {...props}
      ref={own}
    >
      <Tabs
        value={tab}
        onValueChange={(next) => changeTab(next as FillType)}
        className="gap-xl"
      >
        <TabsList type="line" size="md" aria-label={labels.types}>
          {types.map((type) => (
            <TabsTrigger key={type} value={type}>
              {labels[type]}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* Nội dung đã có điểm dừng Tab: khung tab không cần nhận focus. */}
        <TabsContent value="solid" tabIndex={-1}>
          <ColorPicker
            bare
            {...solidProps}
            className={cn("w-full", solidProps?.className)}
            value={solidOf(kept)}
            onValueChange={(color) => change({ type: "solid", color })}
          />
        </TabsContent>
        <TabsContent value="gradient" tabIndex={-1}>
          <GradientPicker
            bare
            colorSwatches={solidProps?.swatches}
            {...gradientProps}
            className={cn("w-full", gradientProps?.className)}
            value={gradientOf(kept)}
            onValueChange={(gradient) => change({ type: "gradient", gradient })}
          />
        </TabsContent>
        <TabsContent value="image" tabIndex={-1}>
          <ImageFillPicker
            bare
            {...imageProps}
            className={cn("w-full", imageProps?.className)}
            value={kept.image ?? null}
            onValueChange={(image) => {
              const fill: Fill = { type: "image", image }
              // Ảnh tải lên xong khi người dùng đã sang tab khác: chỉ nhớ cho tab Image, không đổi kiểu tô đang chọn.
              if (latest.current.tab === "image") change(fill)
              else setKept((before) => keep(fill, before))
            }}
          />
        </TabsContent>
      </Tabs>
      {onClose ? (
        <CloseButton
          size="sm"
          className={cn("absolute", bare ? "-end-xl -top-xl" : "end-md top-md")}
          onClick={onClose}
        />
      ) : null}
    </PickerFrame>
  )
}

type FillPickerPopoverProps = PickerPopoverProps &
  Pick<
    FillPickerProps,
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "types"
    | "solidProps"
    | "gradientProps"
    | "imageProps"
    | "labels"
  > & {
    /** Nhãn: chữ trên nút (button, link), nhãn trên ô (select), phần đầu tên đọc của mọi kiểu. Mặc định "Fill". */
    label?: string
    /** Chữ của giá trị trong ô select và tên đọc. Mặc định là mã màu, "Gradient" hoặc "Image". */
    valueLabel?: (fill: Fill) => string
  }

/** Nút mở Fill picker dạng thả xuống (Figma Color picker dropdown có tab). */
function FillPickerPopover({
  value: valueProp,
  defaultValue = { type: "solid", color: DEFAULT_COLOR },
  onValueChange,
  label,
  valueLabel,
  labels: labelsProp,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  align,
  id,
  name,
  className,
  ref,
  onBlur,
  types,
  solidProps,
  gradientProps,
  imageProps,
}: FillPickerPopoverProps) {
  const labels = useLabels("fill-picker", LABELS, labelsProp)
  const [state, setState] = React.useState(defaultValue)
  const value = valueProp ?? state
  const button = useFormReset(ref, () => setState(defaultValue), valueProp)
  const latest = useLatest(onValueChange)
  return (
    <PickerPopover
      {...{
        trigger,
        open,
        defaultOpen,
        onOpenChange,
        disabled,
        align,
        id,
        name,
        className,
        ref: button,
        onBlur,
      }}
      value={JSON.stringify(value)}
      label={label ?? labels.fill}
      shown={
        valueLabel?.(value) ??
        (value.type === "solid" ? value.color : labels[value.type])
      }
      swatch={fillToCss(value)}
    >
      {(close) => (
        <FillPicker
          {...{ types, solidProps, gradientProps, imageProps }}
          value={value}
          onValueChange={(next) => {
            setState(next)
            latest.current?.(next)
          }}
          onClose={close}
          labels={labelsProp}
          className={PICKER_FIT_SCREEN}
        />
      )}
    </PickerPopover>
  )
}

export { FillPicker, FillPickerPopover }
export type { FillPickerLabels, FillPickerPopoverProps, FillPickerProps }

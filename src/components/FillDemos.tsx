"use client"

import * as React from "react"
import PlusIcon from "@healing-icons/react/outline/plus"

import {
  BRAND_COLORS,
  GRAY_COLORS,
  SAVED_COLORS,
  SAVED_GRADIENTS,
  TEXT_COLORS,
} from "@/lib/color-samples"
import {
  DEFAULT_GRADIENT,
  type Fill,
  type Gradient,
  gradientToCss,
  type ImageFill,
} from "@/registry/healing/lib/fill"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/registry/healing/ui/card"
import {
  ColorPicker,
  type ColorPickerVariant,
  ColorSwatchAction,
  ColorSwatchRow,
} from "@/registry/healing/ui/color-picker"
import {
  FillPicker,
  FillPickerPopover,
} from "@/registry/healing/ui/fill-picker"
import { FillView } from "@/registry/healing/ui/fill-view"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import { Link } from "@/registry/healing/ui/link"

const LANDSCAPE: ImageFill = { src: "/examples/landscape.svg" }

function describe(fill: Fill) {
  if (fill.type === "solid") return `Màu ${fill.color}`
  if (fill.type === "gradient")
    return `Gradient ${fill.gradient.stops.length} điểm màu`
  return "Ảnh"
}

/** Thẻ dự án có phần bìa là kiểu tô đang chọn. */
function CoverPreview({ fill }: { fill: Fill }) {
  return (
    <Card className="w-64 gap-0 overflow-hidden p-0">
      <FillView fill={fill} className="h-36" />
      <CardContent className="flex flex-col gap-xs p-2xl">
        <CardTitle>Trang giới thiệu</CardTitle>
        <CardDescription data-testid="fill-value">
          {describe(fill)}
        </CardDescription>
      </CardContent>
    </Card>
  )
}

/** Ba tab Solid, Gradient, Image; đổi gì thì bìa bên cạnh đổi theo. */
export function FillPickerDemo() {
  const [fill, setFill] = React.useState<Fill>({
    type: "gradient",
    gradient: DEFAULT_GRADIENT,
  })
  return (
    <div className="flex flex-wrap items-start gap-4xl">
      <FillPicker
        aria-label="Bìa dự án"
        value={fill}
        onValueChange={setFill}
        solidProps={{ swatches: SAVED_COLORS }}
        gradientProps={{ swatches: SAVED_GRADIENTS }}
      />
      <CoverPreview fill={fill} />
    </div>
  )
}

/** Dạng thả xuống, đủ các kiểu nút mở như Color picker dropdown. */
export function FillPickerPopoverDemo() {
  const [fill, setFill] = React.useState<Fill>({
    type: "gradient",
    gradient: SAVED_GRADIENTS[0]!.gradient,
  })
  const shared = {
    value: fill,
    onValueChange: setFill,
    solidProps: { swatches: SAVED_COLORS },
    gradientProps: { swatches: SAVED_GRADIENTS },
  }
  return (
    <div className="flex flex-wrap items-start gap-4xl">
      <div className="flex w-80 max-w-full flex-col gap-3xl">
        <div className="flex flex-wrap items-center gap-3xl">
          <FillPickerPopover {...shared} trigger="swatch-sm" label="Bìa" />
          <FillPickerPopover {...shared} trigger="swatch-md" label="Bìa" />
          <FillPickerPopover {...shared} trigger="button" label="Bìa" />
          <FillPickerPopover {...shared} trigger="link" label="Bìa" />
        </div>
        <FillPickerPopover {...shared} trigger="select" label="Bìa dự án" />
      </div>
      <CoverPreview fill={fill} />
    </div>
  )
}

/** Gradient kèm hàng đã lưu: bấm Add để lưu gradient đang chỉnh. */
export function GradientPickerDemo() {
  const [gradient, setGradient] = React.useState<Gradient>(DEFAULT_GRADIENT)
  const [saved, setSaved] = React.useState(SAVED_GRADIENTS)
  return (
    <div className="flex flex-col items-start gap-xl">
      <GradientPicker
        aria-label="Gradient nền"
        value={gradient}
        onValueChange={setGradient}
        colorSwatches={SAVED_COLORS}
        swatches={saved}
        swatchesAction={
          <Link
            size="xs"
            hierarchy="gray"
            iconLeading={<PlusIcon />}
            aria-label="Add to saved"
            onClick={() =>
              setSaved((before) => [
                ...before,
                { name: `Mẫu ${before.length + 1}`, gradient },
              ])
            }
          >
            Add
          </Link>
        }
      />
      <p className="text-sm text-tertiary" data-testid="gradient-value">
        CSS:{" "}
        <code className="font-medium break-words text-primary">
          {gradientToCss(gradient)}
        </code>
      </p>
    </div>
  )
}

/** Đã có ảnh (chỉnh nhẹ) và chưa có ảnh. */
export function ImageFillPickerDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4xl">
      <ImageFillPicker
        aria-label="Ảnh bìa"
        defaultValue={{
          ...LANDSCAPE,
          adjustments: { exposure: 10, saturation: 30, temperature: 20 },
        }}
      />
      <ImageFillPicker aria-label="Ảnh nền" />
    </div>
  )
}

/** Kiểu, chú thích, bỏ bớt mấy màu xám đầu cho vừa số hàng. */
const COMPACT: readonly [ColorPickerVariant, string, number][] = [
  ["swatches", "swatches, rộng 248", 0],
  ["swatches-sm", "swatches-sm, rộng 208", 2],
  ["preview", "preview, rộng 220", 4],
]

/** Các kiểu nhỏ cho thanh công cụ và popover hẹp. */
export function ColorPickerCompactDemo() {
  const [value, setValue] = React.useState(BRAND_COLORS[6]!.color)
  const [saved, setSaved] = React.useState(TEXT_COLORS)
  const shared = { value, onValueChange: setValue }
  const save = () =>
    setSaved((before) => [
      ...before,
      { name: `Màu ${before.length + 1}`, color: value },
    ])
  // Kiểu có hàng tiêu đề thì nút lưu là chữ, kiểu preview thì là dấu cộng ở cuối hàng ô màu.
  const actions: Partial<Record<ColorPickerVariant, React.ReactNode>> = {
    swatches: (
      <Link
        size="xs"
        hierarchy="gray"
        iconLeading={<PlusIcon />}
        aria-label="Add to saved"
        onClick={save}
      >
        Add
      </Link>
    ),
    preview: <ColorSwatchAction onClick={save} />,
  }
  return (
    <div className="flex flex-col gap-4xl">
      <div className="flex flex-wrap items-start gap-4xl">
        {COMPACT.map(([variant, caption, from]) => (
          <div key={variant} className="flex flex-col gap-lg">
            <p className="text-sm text-tertiary">{caption}</p>
            <ColorPicker
              {...shared}
              variant={variant}
              swatches={saved.slice(from)}
              swatchesAction={actions[variant]}
              aria-label={`Màu chữ, kiểu ${variant}`}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-start gap-4xl">
        <div className="flex max-w-full flex-col gap-lg">
          <p className="text-sm text-tertiary">hue, rộng 312</p>
          <ColorPicker {...shared} variant="hue" aria-label="Sắc của màu chữ" />
        </div>
        <div className="flex max-w-full flex-col gap-lg">
          <p className="text-sm text-tertiary">alpha, rộng 312</p>
          <ColorPicker
            {...shared}
            variant="alpha"
            aria-label="Độ trong của màu chữ"
          />
        </div>
      </div>
    </div>
  )
}

const SETS = [
  { title: "Brand", items: BRAND_COLORS, initial: "Blue" },
  { title: "Gray", items: GRAY_COLORS, initial: "Neutral" },
]

/** Chọn bộ màu chủ đề: ghép từ ColorSwatchRow và hai Link, tên màu đang chọn hiện cạnh tiêu đề. */
export function SwatchSetsDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4xl">
      {SETS.map((set) => (
        <SwatchSet key={set.title} {...set} />
      ))}
    </div>
  )
}

function SwatchSet({ title, items, initial }: (typeof SETS)[number]) {
  const [name, setName] = React.useState(initial)
  return (
    <div className="flex w-69 max-w-full flex-col gap-2xl rounded-xl bg-primary p-2xl shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)">
      <ColorSwatchRow
        title={<span className="text-primary">{title}</span>}
        action={<span className="text-sm text-quaternary">{name}</span>}
        items={items.map((item) => ({ ...item, value: item.name }))}
        value={name}
        onValueChange={setName}
      />
      <div className="flex justify-between">
        <Link size="xs" hierarchy="gray" href="/docs/colors">
          Docs
        </Link>
        <Link size="xs" hierarchy="gray" onClick={() => setName(initial)}>
          Reset
        </Link>
      </div>
    </div>
  )
}

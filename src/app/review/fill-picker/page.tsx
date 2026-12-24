"use client"

import * as React from "react"

import { REVIEW_GRADIENT, SAVED_COLORS } from "@/lib/color-samples"
import type { Fill, Gradient } from "@/registry/healing/lib/fill"
import { Button } from "@/registry/healing/ui/button"
import { FillPicker } from "@/registry/healing/ui/fill-picker"
import { FillView } from "@/registry/healing/ui/fill-view"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"

// Trang thử Fill picker cho các tình huống trang docs không có: ảnh tải lên máy chủ chậm hoặc lỗi, giá trị đổi từ bên ngoài,
// chỉ hai tab, ảnh nền là nội dung (tests/fill-picker.spec.ts).

const LANDSCAPE = "/examples/landscape.svg"

/** Tải lên chỉ xong hoặc lỗi khi bấm nút, để test làm được việc khác trong lúc chờ. */
function SlowUpload() {
  const job = React.useRef<{ done: () => void; fail: () => void } | null>(null)
  const [fill, setFill] = React.useState<Fill>({
    type: "solid",
    color: SAVED_COLORS[1].color,
  })
  const [calls, setCalls] = React.useState(0)
  return (
    <section id="upload" className="flex flex-col items-start gap-xl">
      <FillPicker
        aria-label="Tải ảnh lên máy chủ"
        value={fill}
        onValueChange={(next) => {
          setFill(next)
          setCalls((n) => n + 1)
        }}
        imageProps={{
          upload: () =>
            new Promise((resolve, reject) => {
              job.current = {
                done: () => resolve(LANDSCAPE),
                fail: () => reject(new Error("server")),
              }
            }),
        }}
      />
      <div className="flex gap-md">
        <Button size="sm" onClick={() => job.current?.done()}>
          Tải xong
        </Button>
        <Button size="sm" onClick={() => job.current?.fail()}>
          Tải lỗi
        </Button>
      </div>
      <output className="text-sm text-secondary" data-testid="upload-value">
        {calls} lần, {JSON.stringify(fill)}
      </output>
    </section>
  )
}

/** Nơi dùng đổi giá trị (hoàn tác, chọn mẫu): bảng theo ngay và không báo ngược lại. */
function Outside() {
  const [gradient, setGradient] = React.useState<Gradient | undefined>()
  const [calls, setCalls] = React.useState(0)
  return (
    <section id="outside" className="flex flex-col items-start gap-xl">
      <GradientPicker
        aria-label="Đổi từ ngoài"
        value={gradient}
        onValueChange={(next) => {
          setGradient(next)
          setCalls((n) => n + 1)
        }}
      />
      <Button size="sm" onClick={() => setGradient(REVIEW_GRADIENT)}>
        Đặt mẫu
      </Button>
      <output className="text-sm text-secondary" data-testid="outside-calls">
        {calls} lần
      </output>
    </section>
  )
}

export default function FillPickerReview() {
  return (
    <main className="flex flex-wrap items-start gap-6xl p-3xl">
      <SlowUpload />
      <Outside />
      <section id="two-tabs">
        {/* Giá trị là ảnh nhưng chỗ này không cho chọn ảnh: mở ở tab đầu tiên. */}
        <FillPicker
          aria-label="Chỉ màu và gradient"
          types={["solid", "gradient"]}
          defaultValue={{ type: "image", image: { src: LANDSCAPE } }}
        />
      </section>
      <section id="accept">
        {/* Hộp chọn tệp tự lọc theo accept, còn kéo thả thì picker phải tự kiểm. */}
        <ImageFillPicker
          aria-label="Chỉ nhận PNG"
          accept="image/png, .webp"
          adjustments={["exposure"]}
        />
      </section>
      <section id="view" className="flex gap-xl">
        <span className="relative h-40 w-80">
          <FillView
            alt="Đồi xanh"
            fill={{ type: "image", image: { src: LANDSCAPE, rotation: 90 } }}
          />
        </span>
        <span className="relative h-40 w-80">
          <FillView fill={{ type: "gradient", gradient: REVIEW_GRADIENT }} />
        </span>
      </section>
    </main>
  )
}

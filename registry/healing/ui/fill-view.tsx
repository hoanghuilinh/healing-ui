import * as React from "react"

import {
  cssUrl,
  type Fill,
  fillToCss,
  type ImageFill,
  imageFilter,
} from "@/registry/healing/lib/fill"
import { cn } from "@/registry/healing/lib/utils"

// Vẽ một kiểu tô (giá trị của Fill picker) làm nền: một màu, gradient, hoặc ảnh có xoay và chỉnh màu.
// Không dùng trạng thái nên đặt được trong Server Component. docs/mapping/color-picker.md.

type FillViewProps = Omit<React.ComponentProps<"span">, "children"> & {
  fill: Fill
  /** Mô tả khi nền là nội dung, ví dụ ảnh bìa. Không có thì trình đọc màn hình bỏ qua. */
  alt?: string
}

/** Lớp nền theo một kiểu tô. Mặc định phủ kín phần tử cha; làm nền sau nội dung thì thêm absolute inset-0. */
function FillView({ fill, alt, className, style, ...props }: FillViewProps) {
  return (
    <span
      data-slot="fill-view"
      role={alt ? "img" : undefined}
      aria-label={alt === "" ? undefined : alt}
      aria-hidden={alt ? undefined : true}
      className={cn(
        // Khung đo (container) để ảnh xoay 90 độ đổi được chiều rộng và cao. Tương phản cao: giữ màu, vì màu là nội dung.
        "[container-type:size] relative block size-full overflow-hidden forced-color-adjust-none",
        className
      )}
      style={
        fill.type === "image"
          ? style
          : { background: fillToCss(fill), ...style }
      }
      {...props}
    >
      {fill.type === "image" ? <ImageLayer {...fill.image} /> : null}
    </span>
  )
}

const SIZE = { fill: "cover", fit: "contain", tile: "25cqw auto" } as const

function ImageLayer({
  src,
  fit = "fill",
  rotation = 0,
  adjustments,
}: ImageFill) {
  const id = React.useId()
  const filter = imageFilter(adjustments)
  // Xoay ngang thì bề rộng của ảnh là chiều cao của khung.
  const turned = rotation % 180 !== 0
  return (
    <>
      {filter ? (
        <svg aria-hidden="true" className="absolute size-0">
          <filter id={id} colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="table" tableValues={filter.red} />
              <feFuncG type="table" tableValues={filter.green} />
              <feFuncB type="table" tableValues={filter.blue} />
            </feComponentTransfer>
            <feColorMatrix type="saturate" values={String(filter.saturate)} />
          </filter>
        </svg>
      ) : null}
      <span
        data-slot="fill-view-image"
        className="absolute"
        // Vị trí theo trái, phải thật của khung: ảnh xoay quanh tâm ở cả hai chiều viết.
        style={{
          top: "50%",
          left: "50%",
          width: turned ? "100cqh" : "100cqw",
          height: turned ? "100cqw" : "100cqh",
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          backgroundImage: cssUrl(src),
          backgroundSize: SIZE[fit],
          backgroundRepeat: fit === "tile" ? "repeat" : "no-repeat",
          backgroundPosition: fit === "tile" ? "0 0" : "center",
          filter: filter ? `url(#${id})` : undefined,
        }}
      />
    </>
  )
}

export { FillView }
export type { FillViewProps }

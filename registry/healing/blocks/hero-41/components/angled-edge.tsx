import { cn } from "@/registry/healing/lib/utils"

// Mép dưới góc cạnh (Figma Background pattern của Hero header section abstract-angles và Pricing page header abstract-angles):
// nền chéo utility-brand-50-alt và 5 dải xiên 100, 200, 400-alt tràn xuống phần dưới, nằm sau nội dung.

const BAND = "M0 58.35L466.67 0V71.11L0 129.46Z"
const BAND_WIDE = "M0 85.34L680 0V71.11L0 156.45Z"
const BAND_SM = "M0 28.46L227.64 0V34.69L0 63.15Z"
const BAND_SM_WIDE = "M0 41.63L331.71 0V34.69L0 76.32Z"

/** Mép dưới góc cạnh của phần trên (Figma Background pattern), vẽ theo toạ độ khung 64 của Figma; dùng ở hero-41 đến 44, pricing-13. */
export function AngledEdge({ className }: { className?: string }) {
  const fill = (n: number) => `var(--color-utility-brand-${n}-alt)`
  return (
    <div
      aria-hidden
      className={cn("relative h-16 rtl:-scale-x-100", className)}
    >
      <svg
        viewBox="-480 0 2400 430"
        fill="none"
        className="absolute top-0 left-1/2 hidden w-[2400px] -translate-x-1/2 desktop:block"
      >
        <path d="M-480 0H1920V87.56L-480 387.56Z" fill={fill(50)} />
        <path d={BAND} fill={fill(100)} transform="translate(1320 104)" />
        <path d={BAND_WIDE} fill={fill(200)} transform="translate(840 66)" />
        <path d={BAND} fill={fill(400)} transform="translate(1018 0)" />
        <path d={BAND} fill={fill(100)} transform="translate(-80 208)" />
        <path d={BAND} fill={fill(400)} transform="translate(-249 300)" />
      </svg>
      <svg
        // Khung nhìn đối xứng quanh giữa trang (x = 196.5), nên chỉ cần canh giữa.
        viewBox="-405 0 1203 300"
        fill="none"
        className="absolute top-0 left-1/2 w-[1203px] -translate-x-1/2 desktop:hidden"
      >
        <path d="M-405 0H765.73V146.71L-405 293.05Z" fill={fill(50)} />
        <path d={BAND_SM} fill={fill(100)} transform="translate(397 164)" />
        <path
          d={BAND_SM_WIDE}
          fill={fill(200)}
          transform="translate(246 135)"
        />
        <path d={BAND_SM} fill={fill(400)} transform="translate(332 103)" />
        <path d={BAND_SM} fill={fill(100)} transform="translate(-99 192)" />
        <path d={BAND_SM} fill={fill(400)} transform="translate(-182 236)" />
      </svg>
    </div>
  )
}

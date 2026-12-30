import ArrowTrendUpIcon from "@healing-icons/react/outline/arrow-trend-up"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"

import { cn } from "@/registry/healing/lib/utils"
import { LineChartPlot } from "@/registry/healing/blocks/features-22/components/chart-mockup"
import { BrandCarousel } from "@/registry/healing/blocks/log-in-14/components/login-split-media"

// Nửa nền brand của sign-up-12 (Figma Sign up page type split-carousel). Hình minh hoạ: khung kính 464 x 304 bo 24 có thẻ biểu đồ
// 416 x 256 ở giữa, thẻ Sales account 280 x 148 chờm góc trên trái, thẻ doanh thu 216 x 106 chờm góc dưới phải và ba ô kính vuông.
// Figma phủ ảnh hạt nhiễu lên các mảng kính; ở đây chỉ dùng màu. Hình tĩnh, ẩn khỏi trình đọc màn hình.

const SLIDES = [
  {
    title: "Introducing AutoReports 2.0",
    description:
      "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users.",
  },
  {
    title: "Track users over time",
    description: "See how your audience grows, week by week.",
  },
  {
    title: "Know who is active",
    description: "Active users at a glance, updated in real time.",
  },
  {
    title: "Share reports in one click",
    description: "Send a live link to your team or clients.",
  },
  {
    title: "Set goals that matter",
    description: "Pick a target and watch your progress.",
  },
  {
    title: "Stay on top of changes",
    description: "Get notified when something needs attention.",
  },
]

// Vành 80 dày 10: điểm đầu và phần trăm của từng mảng, tính từ đỉnh theo chiều kim đồng hồ.
const SHARES = [
  { from: 0, value: 20, className: "stroke-(--color-chart-1)" },
  { from: 20, value: 35, className: "stroke-(--color-chart-2)" },
  { from: 55, value: 10, className: "stroke-(--color-chart-3)" },
  { from: 65, value: 12, className: "stroke-(--color-chart-4)" },
  { from: 77, value: 18, className: "stroke-(--color-chart-5)" },
  { from: 95, value: 5, className: "stroke-(--color-utility-neutral-200)" },
]

function Donut() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="size-20 shrink-0 -rotate-90"
      fill="none"
    >
      {/* Mỗi mảng bớt 0,6% để hở một khe 1,3 px. */}
      {SHARES.map((share) => (
        <circle
          key={share.from}
          cx="40"
          cy="40"
          r="35"
          strokeWidth="9"
          pathLength="100"
          strokeDasharray={`${share.value - 0.6} 100`}
          strokeDashoffset={-share.from - 0.3}
          className={share.className}
        />
      ))}
    </svg>
  )
}

/** Mũi tên tăng theo chiều của biểu đồ, số giữ thứ tự: cả hai không lật khi trang viết từ phải sang trái. */
function Trend({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-xs text-success-primary">
      <ArrowTrendUpIcon className="size-4 shrink-0 text-fg-success-secondary" />
      <span dir="ltr">{children}</span>
    </span>
  )
}

const CARD =
  "absolute flex flex-col gap-xl rounded-xl bg-(--color-alpha-white-90) p-2xl forced-edge backdrop-blur-md"
const PANE =
  "absolute bg-(--color-alpha-white-20) inset-ring inset-ring-(--color-alpha-white-30) backdrop-blur-lg"

/** Hình rộng 576 kể cả các thẻ chờm ra; nửa trang hẹp hơn thì thu nhỏ cả hình. */
function ReportsMockup() {
  return (
    <div aria-hidden className="@container flex w-full justify-center">
      <div className="relative h-[304px] w-[464px] shrink-0 scale-75 rounded-4xl bg-(--color-alpha-white-10) inset-ring inset-ring-(--color-alpha-white-20) @min-[540px]:scale-90 @min-[600px]:scale-100 print:break-inside-avoid">
        <div className="absolute inset-4xl rounded-2xl bg-primary p-3xl forced-edge">
          <LineChartPlot className="h-[216px]" />
        </div>
        <span className={cn(PANE, "start-[428px] top-[-19px] size-[72px]")} />
        <span className={cn(PANE, "start-[476px] top-[37px] size-8")} />
        <div
          className={cn(CARD, "start-[-48px] top-[-48px] w-[280px] shadow-2xl")}
        >
          <div className="flex items-start justify-between gap-md">
            <p className="text-md font-semibold text-primary">Sales account</p>
            <DotsVerticalIcon className="m-xs size-4 shrink-0 text-fg-quaternary" />
          </div>
          <div className="flex items-end justify-between gap-2xl">
            <div className="flex flex-col gap-2xl">
              <p className="text-display-sm font-semibold text-primary">
                $288k
              </p>
              <p className="flex gap-md text-sm font-medium text-tertiary">
                <Trend>20%</Trend>
                vs last month
              </p>
            </div>
            <Donut />
          </div>
        </div>
        <div
          className={cn(CARD, "start-[312px] top-[246px] w-[216px] shadow-3xl")}
        >
          <div className="flex flex-col gap-2xl">
            <p className="text-display-sm font-semibold text-primary">
              $58,144.00
            </p>
            <p className="text-sm font-medium">
              <Trend>$2,264.00 (+14%)</Trend>
            </p>
          </div>
        </div>
        <span className={cn(PANE, "start-[-40px] top-[248px] size-20")} />
      </div>
    </div>
  )
}

export function ReportsCarousel() {
  return <BrandCarousel size="lg" slides={SLIDES} media={<ReportsMockup />} />
}

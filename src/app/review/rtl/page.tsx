import type { ComponentProps } from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { Button } from "@/registry/healing/ui/button"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

import { ChatCases, NameCases } from "./cases"
import { ChartLabelCases } from "./charts"
import { NumberCases } from "./numbers"
import { ScheduleNameCases } from "./schedules"

// Trang thử của tests/rtl.spec.ts: tên dài, tin nhắn, nhãn biểu đồ đọc theo chiều của chính nó, số và mã giữ thứ tự, icon theo dir gần nhất khi hai
// chiều lồng nhau.

const TEXTS = [
  "+5",
  "99+",
  "−27%",
  "+12.5%",
  "16 / 9",
  "+84 912 345 678",
  "(555) 000-0000",
  "4242 4242 4242 4242",
  "@olivia",
  "#general",
  "/pricing",
  "+3 more",
  "-50.000 đ",
  "10:30",
  "$10",
  "72%",
  "°C",
  "24 °C",
  "10:30 – 11:30",
  "Team plan",
  "Chọn một kênh.",
]

const Arrow = () => (
  <ArrowRightIcon data-testid="arrow" className="size-5 rtl:-scale-x-100" />
)

/** Khung nổi gắn vào cuối trang: chiều chữ lấy từ DirectionProvider gần nhất, không phải từ dir của khung đang mở nó. */
const Opener = ({ name }: { name: string }) => (
  <Popover>
    <PopoverTrigger
      render={
        <Button size="sm" hierarchy="secondary">
          {name}
        </Button>
      }
    />
    <PopoverContent>
      <PopoverTitle>{name}</PopoverTitle>
    </PopoverContent>
  </Popover>
)

const Area = ({
  dir,
  children,
}: Pick<ComponentProps<"div">, "children"> & { dir: "ltr" | "rtl" }) => (
  <DirectionProvider direction={dir}>
    <div dir={dir} className={BOX}>
      {children}
    </div>
  </DirectionProvider>
)

const BOX =
  "flex items-center gap-lg rounded-lg border border-secondary p-lg text-sm"

export default function RtlReview() {
  return (
    <div className="flex flex-col gap-6xl p-6xl">
      <NameCases />

      <ScheduleNameCases />

      <ChartLabelCases />

      <ChatCases />

      <section aria-label="Số và mã" dir="rtl">
        <table className="text-sm">
          <thead>
            <tr>
              <th className="px-lg py-xs text-start">asWritten</th>
              <th className="px-lg py-xs text-start">Trình duyệt tự xếp</th>
            </tr>
          </thead>
          <tbody>
            {TEXTS.map((text) => (
              <tr key={text} data-text={text}>
                <td className="px-lg py-xs">{asWritten(text)}</td>
                <td className="px-lg py-xs text-tertiary">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <NumberCases />

      <section aria-label="Hai chiều lồng nhau" className={BOX}>
        <Arrow />
        <div dir="rtl" className={BOX}>
          <Arrow />
          <div dir="ltr" className={BOX}>
            <Arrow />
            <div dir="rtl" className={BOX}>
              <Arrow />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Khung nổi trong hai chiều lồng nhau">
        <Opener name="Không có provider" />
        <Area dir="rtl">
          <Opener name="Phải sang trái" />
          <Area dir="ltr">
            <Opener name="Trái sang phải" />
          </Area>
        </Area>
      </section>
    </div>
  )
}

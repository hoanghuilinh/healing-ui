import { ArrowRightIcon } from "@healing-icons/react"

import { asWritten } from "@/registry/healing/lib/inline-text"

import { ChatCases, NameCases } from "./cases"
import { NumberCases } from "./numbers"

// Trang thử của tests/rtl.spec.ts: tên dài và tin nhắn đọc theo chiều của chính nó, số và mã giữ thứ tự, icon theo dir gần nhất khi hai chiều lồng nhau.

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
]

const Arrow = () => (
  <ArrowRightIcon data-testid="arrow" className="size-5 rtl:-scale-x-100" />
)

const BOX =
  "flex items-center gap-lg rounded-lg border border-secondary p-lg text-sm"

export default function RtlReview() {
  return (
    <div className="flex flex-col gap-6xl p-6xl">
      <NameCases />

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
    </div>
  )
}

import { LabelsProvider } from "@/registry/healing/lib/labels"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { DirectionProvider } from "@/registry/healing/ui/direction"

import { NumberCases } from "./cases"

/**
 * Số do component tự viết (phần trăm, số đếm, số bước, giờ phát) theo ngôn ngữ của trang. Trang chạy ở máy chủ, vì Count badge
 * phải đúng cả khi đặt trong Server Component. Dùng cho tests/locale-numbers.spec.ts.
 */
const LOCALES = [
  ["en-US", "ltr"],
  ["vi-VN", "ltr"],
  ["fr-FR", "ltr"],
  ["ar-EG", "rtl"],
  ["ar-EG-u-nu-latn", "rtl"],
  ["fa-IR", "rtl"],
  // Máy chủ có dữ liệu tiếng Nepal, Chrome thì không: hai bên viết số khác nhau.
  ["ne-NP", "ltr"],
] as const

export default function LocaleNumbersReview() {
  return (
    <div className="grid gap-6xl p-3xl desktop:grid-cols-2">
      {LOCALES.map(([locale, direction]) => (
        <section
          key={locale}
          aria-label={locale}
          data-locale={locale}
          lang={locale}
          dir={direction}
          className="flex min-w-0 flex-col gap-2xl"
        >
          <DirectionProvider direction={direction}>
            <LabelsProvider locale={locale}>
              <div className="flex gap-md">
                <CountBadge data-case="count" count={5} />
                <CountBadge data-case="count over" count={128} />
              </div>
              <NumberCases />
            </LabelsProvider>
          </DirectionProvider>
        </section>
      ))}
    </div>
  )
}

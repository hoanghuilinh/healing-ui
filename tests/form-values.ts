import type { Locator } from "@playwright/test"

/** Những gì người dùng thấy (hay nghe) trong ô: chữ, tên của từng phần, chữ trong ô gõ, phần đang chọn. */
export const shown = (box: Locator) =>
  box
    .locator("[data-slot=field]")
    .first()
    .evaluate((field: HTMLElement) => {
      const all = (selector: string) => [
        ...field.querySelectorAll<HTMLInputElement>(selector),
      ]
      return JSON.stringify([
        field.innerText,
        all("[aria-label]").map((part) => part.ariaLabel),
        all(
          "input:not([aria-hidden=true], [type=hidden]), textarea:not([aria-hidden=true]), select"
        ).map((input) => input.value),
        all(
          "[aria-checked], [aria-pressed], [aria-selected], [aria-valuenow]"
        ).map(
          (part) =>
            part.ariaChecked ??
            part.ariaPressed ??
            part.ariaSelected ??
            part.ariaValueNow
        ),
      ])
    })

/** Những gì form sẽ gửi. */
export const data = (box: Locator) =>
  box.evaluate((el) =>
    JSON.stringify([
      ...new FormData(el.closest("form") ?? el.querySelector("form")!),
    ])
  )

/** Như ReadableForm ở trang docs Forms: ô nào đang đỏ vì chữ gõ không đọc được thì đưa con trỏ về đó. */
export const findUnreadable = (box: Locator) =>
  box.evaluate((el) => {
    const wrong = Array.from(
      el.querySelectorAll<HTMLInputElement>("input[aria-invalid=true]")
    ).find((input) => input.validity.customError)
    wrong?.focus()
    return !!wrong
  })

/** Ô gõ chữ rồi mới đọc ra giá trị: chữ không đọc được, câu lỗi có sẵn của ô, chữ đúng, giá trị form nhận. */
export const TYPED: Record<string, [string, string, string, string]> = {
  "color-input": [
    "zzz",
    "Enter a color code like #2970FF",
    "1570ef",
    "#1570EF",
  ],
  "date-input": ["99", "Enter a date as MM/DD/YYYY", "10092026", "2026-10-09"],
  "date-input-time": [
    "99",
    "Enter a date as MM/DD/YYYY",
    "10092026",
    "2026-10-09T09:30",
  ],
  "time-picker": ["zz", "Enter a time like 09:30 AM", "8:15 am", "08:15"],
}

import type { DateRange } from "@/registry/healing/ui/calendar"

/**
 * Ngày "hôm nay" của dữ liệu mẫu. Dữ liệu thật thì lấy bằng useToday() của lib/today: ngày trên máy người xem, không phải ngày của máy
 * chủ.
 */
export const TODAY = new Date(2026, 0, 6)

/** n ngày gần nhất, tính cả hôm nay. */
export function lastDays(days: number): DateRange {
  return {
    from: new Date(
      TODAY.getFullYear(),
      TODAY.getMonth(),
      TODAY.getDate() - (days - 1)
    ),
    to: TODAY,
  }
}

export function sameRange(a: DateRange, b: DateRange) {
  return (
    a.from?.getTime() === b.from?.getTime() &&
    a.to?.getTime() === b.to?.getTime()
  )
}

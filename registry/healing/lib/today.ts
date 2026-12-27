import * as React from "react"

// Hôm nay và giờ hiện tại theo máy của người xem. Máy chủ không biết hai thứ đó: trang tĩnh có thể dựng từ hôm trước, máy chủ
// ở múi giờ khác. Nên trong HTML từ máy chủ chúng là null: component vẽ đủ phần đã biết, phần theo hôm nay hiện khi trang
// chạy. Đọc giờ máy chủ thay cho null thì sai ngày với người ở múi giờ khác, và Next (Cache Components) không dựng tĩnh được.

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** Hôm nay, đọc ngay lúc gọi: dùng khi xử lý sự kiện. */
export const readToday = () => startOfDay(new Date())

/** Ngày nào cũng được: để vẽ khung đúng cỡ khi chưa biết ngày, và để viết tên tháng, thứ, giờ. 1/1/2026 là Thứ năm. */
export const ANY_DAY = new Date(2026, 0, 1)

const redraws = new Set<() => void>()
const tick = () => redraws.forEach((redraw) => redraw())
let timer: ReturnType<typeof setInterval> | undefined

/** Cả trang một đồng hồ. Quay lại thẻ trình duyệt để lâu thì xem giờ ngay, không chờ nhịp sau. */
function subscribe(redraw: () => void) {
  if (!redraws.size) {
    timer = setInterval(tick, 30_000)
    document.addEventListener("visibilitychange", tick)
  }
  redraws.add(redraw)
  return () => {
    redraws.delete(redraw)
    if (redraws.size) return
    clearInterval(timer)
    document.removeEventListener("visibilitychange", tick)
  }
}

const unknown = () => null
const never = () => () => undefined

/** `read` trả về mili giây và chỉ đổi khi cần vẽ lại. Có `given` thì dùng nó, không xem đồng hồ. */
function useClock(read: () => number, given?: number) {
  const fixed = given !== undefined
  const live = React.useSyncExternalStore(
    fixed ? never : subscribe,
    fixed ? unknown : read,
    unknown
  )
  const time = given ?? live
  return React.useMemo(() => (time === null ? null : new Date(time)), [time])
}

const readMinute = () => Math.floor(Date.now() / 60_000) * 60_000
const readDay = () => readToday().getTime()

/** Giờ hiện tại, đổi mỗi phút; null trong HTML từ máy chủ. `given`: giờ cố định để demo, test. */
export const useNow = (given?: Date) => useClock(readMinute, given?.getTime())

/** Hôm nay lúc 0 giờ, qua nửa đêm thì đổi; null trong HTML từ máy chủ. `given`: ngày cố định, bỏ phần giờ. */
export const useToday = (given?: Date) =>
  useClock(readDay, given && startOfDay(given).getTime())

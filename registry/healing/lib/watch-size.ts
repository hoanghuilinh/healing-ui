/**
 * Gọi `read` mỗi lần một trong các phần tử đổi cỡ, và một lần khi bắt đầu theo dõi. Trả về hàm thôi theo dõi.
 * `ResizeObserver` không có trong jsdom: test của nơi dùng vẫn chạy, chỉ là không ai đổi cỡ.
 */
export function watchSize(read: () => void, elements: Iterable<Element>) {
  const watch =
    typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(read)
  for (const element of elements) watch?.observe(element)
  return () => watch?.disconnect()
}

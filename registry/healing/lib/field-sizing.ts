import * as React from "react"

/**
 * Ô cao theo chữ thì trình duyệt bỏ qua thuộc tính rows. Hàm này đưa rows vào biến --rows để class min-h-… của ô tính
 * chiều cao tối thiểu: số dòng nhân 1lh, cộng đệm trên dưới.
 */
export const rowsStyle = (
  rows: number | undefined,
  style: React.CSSProperties | undefined
) => (rows ? ({ "--rows": rows, ...style } as React.CSSProperties) : style)

/**
 * Textarea cao theo chữ. Class `field-sizing-content` tự lo việc này; Safari trước 26.2 và Firefox trước 152 chưa có thì
 * đo bằng JavaScript. Dùng cả hai: <textarea ref={useFieldSizing(ref)} className="field-sizing-content" />.
 */
export function useFieldSizing(
  ref: React.Ref<HTMLTextAreaElement> | undefined
) {
  const own = React.useRef<HTMLTextAreaElement>(null)
  const fit = React.useRef<() => void>(undefined)
  React.useImperativeHandle(ref, () => own.current!, [])

  React.useLayoutEffect(() => {
    const box = own.current
    if (!box || CSS.supports("field-sizing", "content")) return
    /** Chiều cao đã đặt. */
    let height = ""
    let width = 0
    let frame = 0
    const measure = () => {
      // Đang ẩn thì chưa đo được. Chiều cao khác đi là nơi dùng đặt sẵn, hoặc người dùng vừa kéo góc ô: để nguyên.
      if (!box.clientWidth || box.style.height !== height) return
      // Đo trên bản sao: thu ô thật lại để đo thì trang ngắn đi trong chốc lát, chỗ đang cuộn bị nhảy.
      const copy = box.cloneNode() as HTMLTextAreaElement
      copy.value = box.value || box.placeholder
      Object.assign(copy.style, {
        position: "absolute",
        visibility: "hidden",
        overflow: "hidden",
        width: getComputedStyle(box).width,
        height: "0",
        minHeight: "0",
      })
      box.after(copy)
      box.style.height = `${copy.scrollHeight + box.offsetHeight - box.clientHeight}px`
      copy.remove()
      height = box.style.height
    }
    fit.current = measure
    box.addEventListener("input", measure)
    // Font tới sau thì chữ xuống dòng khác đi (chữ Việt nằm ở tệp font riêng, chỉ tải khi trang có chữ Việt).
    document.fonts.addEventListener("loadingdone", measure)
    // Khung đổi bề rộng, hoặc vừa hiện ra.
    const watch = new ResizeObserver(() => {
      if (box.clientWidth === width) return
      width = box.clientWidth
      // Đổi chiều cao ngay trong lúc quan sát thì trình duyệt báo lỗi "ResizeObserver loop": ngừng quan sát một khung hình.
      watch.unobserve(box)
      measure()
      frame = requestAnimationFrame(() => watch.observe(box))
    })
    watch.observe(box)
    return () => {
      box.removeEventListener("input", measure)
      document.fonts.removeEventListener("loadingdone", measure)
      cancelAnimationFrame(frame)
      watch.disconnect()
      if (box.style.height === height) box.style.height = ""
    }
  }, [])

  // Giá trị do nơi dùng đặt (gửi xong thì xoá chữ) không phát sự kiện input: đo lại sau mỗi lần vẽ.
  React.useLayoutEffect(() => fit.current?.())

  return own
}

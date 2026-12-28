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
 * đo bằng JavaScript. Safari có rồi thì vẫn phải đo chữ gợi ý: trình duyệt này quên cộng đệm của ô, dòng cuối bị cắt.
 * Dùng cả hai: <textarea ref={useFieldSizing(ref)} className="field-sizing-content" />.
 */
export function useFieldSizing(
  ref: React.Ref<HTMLTextAreaElement> | undefined
) {
  const own = React.useRef<HTMLTextAreaElement>(null)
  const fit = React.useRef<() => void>(undefined)
  React.useImperativeHandle(ref, () => own.current!, [])

  React.useLayoutEffect(() => {
    const box = own.current
    // Không có document.fonts là đang chạy test trong jsdom: ở đó không có dàn trang để đo.
    if (!box || !document.fonts) return
    const native = CSS.supports("field-sizing", "content")
    // Chỉ máy dựng trang của Safari còn giữ tên có tiền tố này.
    if (native && !CSS.supports("-webkit-backdrop-filter", "none")) return
    /** Chiều cao đã đặt. */
    let height = ""
    let width = 0
    let live = true
    let frame = 0
    const measure = () => {
      // Đang ẩn thì chưa đo được. Chiều cao khác đi là nơi dùng đặt sẵn, hoặc người dùng vừa kéo góc ô: để nguyên.
      if (!live || !box.clientWidth || box.style.height !== height) return
      if (native && box.value) {
        box.style.height = height = ""
        return
      }
      // Đo trên bản sao: thu ô thật lại để đo thì trang ngắn đi trong chốc lát, chỗ đang cuộn bị nhảy.
      const copy = box.cloneNode() as HTMLTextAreaElement
      copy.value = box.value || box.placeholder
      copy.rows = 9999
      Object.assign(copy.style, {
        position: "absolute",
        visibility: "hidden",
        overflow: "hidden",
        fieldSizing: "fixed",
        width: getComputedStyle(box).width,
        height: "",
        minHeight: "0",
        maxHeight: "none",
      })
      box.after(copy)
      // Thêm dòng mà bản sao không cao lên: nơi dùng đặt chiều cao bằng class (h-40), để nguyên.
      const isFree = copy.offsetHeight > 9999
      copy.style.height = "0"
      const needed = copy.scrollHeight
      // Safari tự tính được khi chữ gợi ý ngắn hơn ô.
      const isEnough = native && !height && needed <= box.clientHeight
      if (isFree && !isEnough)
        box.style.height = `${needed + box.offsetHeight - box.clientHeight}px`
      copy.remove()
      height = box.style.height
    }
    fit.current = measure
    box.addEventListener("input", measure)
    // form.reset() (React tự gọi khi action của form chạy xong) xoá chữ sau sự kiện này và không báo gì thêm.
    const onReset = () => requestAnimationFrame(measure)
    document.addEventListener("reset", onReset)
    // Font tới sau thì chữ xuống dòng khác đi (chữ Việt nằm ở tệp font riêng, chỉ tải khi trang có chữ Việt).
    // Safari không có sự kiện loadingdone, chỉ có lời hứa ready; mỗi lần có font bắt đầu tải thì lời hứa đó mới lại.
    const onFonts = () => void document.fonts.ready.then(measure)
    document.fonts.addEventListener("loading", onFonts)
    onFonts()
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
      live = false
      box.removeEventListener("input", measure)
      document.removeEventListener("reset", onReset)
      document.fonts.removeEventListener("loading", onFonts)
      cancelAnimationFrame(frame)
      watch.disconnect()
      if (box.style.height === height) box.style.height = ""
    }
  }, [])

  // Giá trị do nơi dùng đặt (gửi xong thì xoá chữ) không phát sự kiện input: đo lại sau mỗi lần vẽ.
  React.useLayoutEffect(() => fit.current?.())

  return own
}

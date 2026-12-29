import * as React from "react"

/**
 * Vùng cuộn (có class print-frame-body) in ra đúng phần đang thấy, kể cả khi khung vắt qua hai tờ. Chrome xé nội dung theo từng tờ rồi mới trừ
 * phần đã cuộn, nên khung vắt qua hai tờ in ra trống, hoặc rơi chữ ra ngoài khung. Hàm này ghi lại phần đã cuộn ngay trước khi in;
 * print-frame-body (tokens) bỏ cuộn trên giấy và kéo nội dung lên đúng bằng phần đó. Trên màn hình không đổi gì.
 */
export function usePrintScroll(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const note = () => {
      const el = ref.current
      if (!el) return
      // Đang cuộn ngang thì để nguyên là khung cuộn: Chrome in đúng chỗ khi khung nằm trọn một tờ, còn kéo lên chỉ bù được chiều dọc.
      if (el.scrollLeft) el.style.removeProperty("--print-scroll")
      else el.style.setProperty("--print-scroll", `${-el.scrollTop}px`)
      // Khung có data-print-fit (lịch) lúc cao theo nội dung thì không giấu gì: trên giấy cho nó cao thêm, chia sang nhiều tờ.
      el.closest("[data-print-fit]")?.setAttribute(
        "data-print-fit",
        String(el.scrollHeight - el.clientHeight < 2)
      )
    }
    window.addEventListener("beforeprint", note)
    return () => window.removeEventListener("beforeprint", note)
  }, [ref])
}

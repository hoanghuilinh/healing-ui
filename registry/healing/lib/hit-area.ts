const OPEN_TRIGGER = "[aria-haspopup][data-popup-open]"

/**
 * Nhấn vào nút mở Menu, Select, Combobox rồi kéo ra ngoài mới nhả là đổi ý:
 * Base UI đóng lại (reason "cancel-open"). Nhưng nó coi vùng bấm nới bằng
 * ::before, ::after luôn cân hai bên nút. Nút nhỏ ở góc thẻ mà vùng bấm phủ cả
 * thẻ thì nhả ngay chỗ vừa nhấn cũng bị tính là ở ngoài, danh sách vừa mở đã tắt.
 *
 * Trả về true khi chỗ nhả vẫn nằm trên vùng bấm thật của nút: gọi
 * details.cancel() để danh sách ở lại.
 */
export function releasedOnTrigger(details: { reason: string; event: Event }) {
  const { reason, event } = details
  if (reason !== "cancel-open" || !(event instanceof MouseEvent)) return false
  // Lớp chặn trang của Base UI nằm trên cùng, nên hỏi mọi phần tử dưới con trỏ.
  const under = document.elementsFromPoint?.(event.clientX, event.clientY)
  return Boolean(under?.some((el) => el.closest(OPEN_TRIGGER)))
}

/** Cuộn khung tới dòng cho sẵn, đưa vào giữa. Dòng đã thấy trọn thì khung đứng yên. */
export function showRow(frame: Element, row: Element) {
  const box = frame.getBoundingClientRect()
  const { top, bottom, height } = row.getBoundingClientRect()
  if (top < box.top || bottom > box.bottom)
    frame.scrollTop += top - box.top - (box.height - height) / 2
}

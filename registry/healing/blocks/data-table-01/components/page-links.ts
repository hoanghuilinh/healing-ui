/** Số trang hiện ở chân bảng; null là dấu ba chấm. Nhiều trang thì luôn đủ bảy ô, để các nút không xê dịch lúc chuyển trang. */
export function pageLinks(page: number, pages: number): (number | null)[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  if (page === 3) return [1, 2, 3, 4, null, pages - 1, pages]
  if (page === pages - 2) return [1, 2, null, page - 1, page, page + 1, pages]
  if (page < 3 || page > pages - 2)
    return [1, 2, 3, null, pages - 2, pages - 1, pages]
  return [1, null, page - 1, page, page + 1, null, pages]
}

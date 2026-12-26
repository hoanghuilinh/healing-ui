// Câu dùng chung ở mục Accessibility và Khác Figma của các trang trong cụm Charts.

/** Biểu đồ có trục, dựng trên Recharts. */
export function AxisChartNotes() {
  return (
    <>
      <li>
        Vùng vẽ là một điểm dừng Tab: mũi tên trái, phải đưa tooltip qua từng
        điểm, Esc đóng tooltip.
      </li>
      <DataTableNote />
    </>
  )
}

/** Biểu đồ dựng bằng HTML, SVG (chart-marks). */
export function MarksChartNotes() {
  return (
    <>
      <li>
        Cả biểu đồ là một điểm dừng Tab: phím mũi tên đi qua từng hình và đọc số
        liệu, Home, End tới đầu, cuối, Esc đóng tooltip.
      </li>
      <DataTableNote />
    </>
  )
}

function DataTableNote() {
  return (
    <li>
      Kèm bảng số liệu ẩn cho trình đọc màn hình. label là tên của biểu đồ, nên
      nêu ý chính thay vì chỉ ghi chủ đề.
    </li>
  )
}

/** Mốc trục do niceAxis (chart-base) tính. */
export function AxisTicksNote() {
  return (
    <li>
      Mốc trục tính theo dữ liệu và luôn là số tròn: số liệu toàn số nguyên (đơn
      hàng, người dùng) thì mốc cũng nguyên, toàn số 0 thì trục từ 0 đến 1.
    </li>
  )
}

/** Trạng thái không nằm trong biểu đồ (mọi set biểu đồ trong Figma ghi như vậy). */
export function ChartStateNote() {
  return (
    <li>
      Đang tải, rỗng, lỗi, lọc không ra kết quả nằm ở Chart card, không nằm
      trong biểu đồ.
    </li>
  )
}

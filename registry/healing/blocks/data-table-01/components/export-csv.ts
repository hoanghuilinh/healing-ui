// Tải các hàng về máy thành tệp CSV mở được bằng Excel, Google Sheets, Numbers. Tên cột lấy từ tên thuộc tính.

type CsvValue = string | number | Date

const isoDay = new Intl.DateTimeFormat("sv-SE") // 2026-01-06, theo giờ máy

function toCell(value: CsvValue) {
  let text = value instanceof Date ? isoDay.format(value) : String(value)
  // Chữ bắt đầu bằng = + - @ bị bảng tính hiểu là công thức: thêm dấu nháy để nó chỉ là chữ.
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function exportCsv(
  fileName: string,
  records: readonly Record<string, CsvValue>[]
) {
  const lines = [
    Object.keys(records[0] ?? {}),
    ...records.map((record) => Object.values(record)),
  ]
  const csv = lines.map((line) => line.map(toCell).join(",")).join("\r\n")
  // Ký tự đầu tệp (BOM) để Excel đọc đúng tiếng Việt, tiếng Nhật.
  const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = fileName
  link.click()
  URL.revokeObjectURL(link.href)
}

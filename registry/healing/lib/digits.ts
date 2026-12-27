/**
 * Chữ số gõ hay dán từ bàn phím khác thành 0 đến 9: ٠ đến ٩ (Ả Rập), ۰ đến ۹ (Ba Tư, Urdu), chữ số toàn khổ (bộ gõ tiếng Nhật, Trung).
 * Cũng đổi dấu thập phân ٫ và dấu trừ − thành . và -, bỏ dấu phân nhóm ٬ và ký tự ẩn báo hướng chữ (chép số từ trang tiếng Ả Rập).
 * Ô nào tự đọc số thì đổi trước rồi mới lọc: \d chỉ là 0 đến 9, nên không đổi thì gõ gì cũng mất.
 */
export const plainDigits = (text: string) =>
  text
    .normalize("NFKC")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) =>
      String(digit.charCodeAt(0) & 15)
    )
    .replace(/\u066b/g, ".")
    .replace(/\u2212/g, "-")
    .replace(/[\u066c\u200e\u200f\u061c]/g, "")

const formats = new Map<string, Intl.NumberFormat>()

/**
 * Số nguyên bằng chữ số của ngôn ngữ, không phân nhóm: 25 là ٢٥ (ar-EG), ۲۵ (fa-IR). Đứng cạnh tên tháng, giờ viết bằng Intl thì
 * dùng hàm này để cả khung một kiểu chữ số; muốn 0 đến 9 thì locale là "ar-EG-u-nu-latn".
 */
export function localeDigits(value: number, locale: string) {
  let format = formats.get(locale)
  if (!format) {
    format = new Intl.NumberFormat(locale, { useGrouping: false })
    formats.set(locale, format)
  }
  return format.format(value)
}

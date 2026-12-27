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

/*
 * Số viết bằng các hàm dưới đây có thể khác nhau giữa máy chủ và trình duyệt: Chrome không có dữ liệu của khoảng 180 ngôn ngữ mà Node
 * có (Nepal, Miến Điện, Pashto, Kurd…) và viết 0 đến 9 thay vào. React coi chữ khác nhau là lỗi rồi dựng lại cả trang, nên
 * phần tử chứa số mang suppressHydrationWarning: số của máy chủ ở lại cho tới lần đổi sau.
 */
const formats = new Map<string, Intl.NumberFormat>()

/** Tạo một Intl.NumberFormat tốn thời gian, nên mỗi cách viết chỉ tạo một lần. */
function write(
  value: number,
  locale: string,
  name: "plain" | "signed" | "percent"
) {
  const key = `${name} ${locale}`
  let format = formats.get(key)
  if (!format) {
    format = new Intl.NumberFormat(
      locale,
      name === "percent"
        ? { style: "percent" }
        : {
            useGrouping: false,
            signDisplay: name === "signed" ? "always" : "auto",
          }
    )
    formats.set(key, format)
  }
  return format.format(value)
}

/**
 * Số bằng chữ số của ngôn ngữ, không phân nhóm: 25 là ٢٥ (ar-EG), ۲۵ (fa-IR); 1.5 là 1,5 (vi-VN). Đứng cạnh tên tháng, giờ viết
 * bằng Intl thì dùng hàm này để cả khung một kiểu chữ số; muốn 0 đến 9 thì locale là "ar-EG-u-nu-latn".
 */
export const localeDigits = (value: number, locale: string) =>
  write(value, locale, "plain")

/** Như localeDigits, luôn có dấu: +5. */
export const localeSigned = (value: number, locale: string) =>
  write(value, locale, "signed")

/** Phần trăm theo cách viết của ngôn ngữ, value từ 0 đến 100: 72% (Anh, Việt, Nhật), 72 % (Đức, Pháp), ٧٢٪ (ar-EG). */
export const localePercent = (value: number, locale: string) =>
  write(Math.round(value) / 100, locale, "percent")

/** Đổi chữ số 0 đến 9 trong một chuỗi ghép sẵn (99+, 2/5, 1:05) sang chữ số của ngôn ngữ, phần khác giữ nguyên. */
export const withLocaleDigits = (text: string, locale: string) =>
  text.replace(/\d/g, (digit) => localeDigits(Number(digit), locale))

import { plainDigits } from "@/registry/healing/lib/digits"

// Điều kiện lọc dùng chung cho Filter menu, Filter drawer và thanh lọc nâng cao: kiểu dữ liệu và phép so, không có giao diện.
// Dùng cho bảng của bạn: khai lại các trường (xem ORDER_FIELDS trong orders.ts); lọc ở máy chủ thì gửi rules đi thay cho matchesRules.

export type FilterField = {
  /** Tên cột của dòng dữ liệu. */
  id: string
  label: string
  type: "text" | "number" | "options"
  /** type options: các giá trị chọn được. */
  options?: readonly string[]
  /** type number: chữ đứng trước ô nhập, ví dụ "$". */
  prefix?: string
}

export type FilterRule = {
  id: number
  field: string | null
  operator: string
  /** text, number: một phần tử. options: các giá trị đã chọn. */
  values: readonly string[]
}

export const OPERATORS: Record<
  FilterField["type"],
  readonly [string, ...string[]]
> = {
  text: ["contains", "excludes"],
  number: ["at least", "at most"],
  options: ["is any of", "is none of"],
}

/** Thêm một điều kiện vào cuối danh sách, mặc định còn trống. */
export function addRule(
  rules: readonly FilterRule[],
  rule: Partial<Omit<FilterRule, "id">> = {}
): FilterRule[] {
  const id = Math.max(0, ...rules.map((r) => r.id)) + 1
  return [
    ...rules,
    { field: null, operator: OPERATORS.text[0], values: [], ...rule, id },
  ]
}

/** Đủ trường và giá trị thì mới tính là đang lọc. */
export function isComplete(rule: FilterRule) {
  return rule.field !== null && rule.values.some((v) => v.trim() !== "")
}

export function countRules(rules: readonly FilterRule[]) {
  return rules.filter(isComplete).length
}

/** Dòng dữ liệu khớp mọi điều kiện đã điền đủ. Cột nhiều giá trị (các nhóm, các nhãn) khớp khi có một giá trị khớp. */
export function matchesRules(
  row: Record<string, unknown>,
  rules: readonly FilterRule[]
) {
  return rules.filter(isComplete).every(({ field, operator, values }) => {
    const cell = [row[field as string]].flat().map(String)
    const value = values[0]!.trim()
    const amount = Number(plainDigits(value).replace(/,/g, ""))
    const contains = (text: string) =>
      text.toLowerCase().includes(value.toLowerCase())
    const chosen = (text: string) => values.includes(text)
    switch (operator) {
      case "contains":
        return cell.some(contains)
      case "excludes":
        return !cell.some(contains)
      case "at least":
        return Number(cell[0]) >= amount
      case "at most":
        return Number(cell[0]) <= amount
      case "is none of":
        return !cell.some(chosen)
      default:
        return cell.some(chosen)
    }
  })
}

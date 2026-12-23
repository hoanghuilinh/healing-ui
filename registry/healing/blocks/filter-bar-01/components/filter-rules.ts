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

export const OPERATORS: Record<FilterField["type"], readonly string[]> = {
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

/** Dòng dữ liệu khớp mọi điều kiện đã điền đủ. */
export function matchesRules(
  row: Record<string, unknown>,
  rules: readonly FilterRule[]
) {
  return rules.filter(isComplete).every(({ field, operator, values }) => {
    const actual = String(row[field as string])
    const value = values[0].trim()
    const amount = Number(value.replace(/,/g, ""))
    switch (operator) {
      case "contains":
        return actual.toLowerCase().includes(value.toLowerCase())
      case "excludes":
        return !actual.toLowerCase().includes(value.toLowerCase())
      case "at least":
        return Number(actual) >= amount
      case "at most":
        return Number(actual) <= amount
      case "is none of":
        return !values.includes(actual)
      default:
        return values.includes(actual)
    }
  })
}

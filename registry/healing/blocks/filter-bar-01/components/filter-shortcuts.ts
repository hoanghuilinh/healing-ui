import {
  addRule,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"

// Ô chọn nhanh trên thanh lọc (Channel, Status, Country) chỉ là lối tắt của điều kiện "is any of". Mọi bộ lọc nằm chung trong rules, nên
// màn hẹp, nơi các ô này ẩn đi, vẫn thấy và sửa được chúng trong ngăn lọc.

const ANY = "is any of"

export function filterShortcuts(
  rules: readonly FilterRule[],
  onRulesChange: (rules: readonly FilterRule[]) => void,
  /** Các trường có ô chọn nhanh trên thanh. */
  fields: readonly string[]
) {
  const own = (field: string) =>
    rules.find((r) => r.field === field && r.operator === ANY)
  const shown = fields.flatMap((field) => own(field) ?? [])
  return {
    /** value, onValueChange của ô chọn nhanh cho một trường. */
    of: (field: string) => ({
      value: own(field)?.values ?? [],
      onValueChange(values: readonly string[]) {
        const others = rules.filter((r) => r !== own(field))
        onRulesChange(
          values.length > 0
            ? addRule(others, { field, operator: ANY, values })
            : others
        )
      },
    }),
    /** rules, onRulesChange của ngăn lọc đứng cạnh các ô chọn nhanh: chỉ gồm điều kiện chưa thấy trên thanh. */
    rest: {
      rules: rules.filter((r) => !shown.includes(r)),
      onRulesChange: (next: readonly FilterRule[]) =>
        onRulesChange(next.reduce((all, rule) => addRule(all, rule), shown)),
    },
  }
}

"use client"

import {
  OPERATORS,
  type FilterField,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Một điều kiện lọc: trường, phép so, giá trị, nút gỡ (Figma Filter row). Giá trị đổi theo kiểu của trường: chữ, số tiền hoặc chọn nhiều.

// Rộng theo Figma: menu 160, 160, 208; thanh lọc 112, 112, 168 (chọn nhiều 208); ngăn lọc chia đôi rồi giá trị xuống dòng dưới.
const LAYOUT = {
  menu: { select: "w-40", value: "w-52" },
  bar: { select: "w-28", value: "w-42" },
  drawer: { select: "flex-1 basis-1/3", value: "flex-1" },
}

type FilterRuleFieldsProps = {
  rule: FilterRule
  /** Thứ tự trong danh sách, đếm từ 1: tên của nhóm và nút gỡ. */
  position: number
  fields: readonly FilterField[]
  onChange: (rule: FilterRule) => void
  onRemove: () => void
  layout?: keyof typeof LAYOUT
  /** Điều kiện vừa thêm: focus vào ô trường. */
  autoFocus?: boolean
}

export function FilterRuleFields({
  rule,
  position,
  fields,
  onChange,
  onRemove,
  layout = "menu",
  autoFocus,
}: FilterRuleFieldsProps) {
  const field = fields.find((f) => f.id === rule.field)
  const type = field?.type ?? "text"
  const width = LAYOUT[layout]
  const text = rule.values[0] ?? ""
  const setText = (value: string) => onChange({ ...rule, values: [value] })

  return (
    <div
      role="group"
      aria-label={`Filter ${position}`}
      className={cn(
        "flex min-w-0 items-center gap-xl",
        layout === "drawer" && "flex-wrap"
      )}
    >
      <Select
        size="sm"
        items={fields.map((f) => ({ value: f.id, label: f.label }))}
        value={rule.field}
        onValueChange={(id) => {
          const next = fields.find((f) => f.id === id)?.type ?? "text"
          onChange({
            ...rule,
            field: id,
            // Đổi sang trường khác kiểu thì phép so và giá trị cũ không còn nghĩa.
            operator: next === type ? rule.operator : OPERATORS[next][0],
            values: next === type && next !== "options" ? rule.values : [],
          })
        }}
      >
        <SelectTrigger
          aria-label="Field"
          autoFocus={autoFocus}
          className={width.select}
        >
          <SelectValue placeholder="Field" />
        </SelectTrigger>
        <SelectContent>
          {fields.map((f) => (
            <SelectItem key={f.id} value={f.id}>
              {f.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        size="sm"
        value={rule.operator}
        onValueChange={(operator) =>
          onChange({ ...rule, operator: operator ?? rule.operator })
        }
      >
        <SelectTrigger aria-label="Condition" className={width.select}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {OPERATORS[type].map((operator) => (
            <SelectItem key={operator} value={operator}>
              {operator}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div
        className={cn(
          "flex min-w-0 items-center gap-xs",
          layout === "drawer" && "w-full"
        )}
      >
        {type === "options" ? (
          <MultiSelectFilter
            aria-label="Value"
            options={field?.options ?? []}
            value={rule.values}
            onValueChange={(values) => onChange({ ...rule, values })}
            placeholder="Select"
            className={layout === "bar" ? "w-52" : width.value}
          />
        ) : type === "number" ? (
          <InputGroup size="sm" className={width.value}>
            {field?.prefix ? (
              <InputGroupAddon>
                <InputGroupText>{field.prefix}</InputGroupText>
              </InputGroupAddon>
            ) : null}
            <InputGroupInput
              aria-label="Value"
              inputMode="decimal"
              placeholder="0"
              value={text}
              onValueChange={setText}
            />
          </InputGroup>
        ) : (
          <Input
            size="sm"
            aria-label="Value"
            placeholder="Value"
            value={text}
            onValueChange={setText}
            className={width.value}
          />
        )}
        <CloseButton
          size="sm"
          accessibleLabel={`Remove filter ${position}`}
          onClick={onRemove}
          className="shrink-0"
        />
      </div>
    </div>
  )
}

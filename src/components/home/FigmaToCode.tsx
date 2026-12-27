"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"

// Ba thuộc tính trùng cả tên lẫn giá trị ở hai nơi (docs/mapping/button.md).
const HIERARCHIES = ["primary", "secondary", "tertiary"] as const
const TONES = ["default", "danger"] as const
const SIZES = ["sm", "md", "lg"] as const

/** Một dòng của bảng thuộc tính trong Figma. Tên và giá trị giữ nguyên chữ, vì đó cũng là tên prop. */
function Property<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-col gap-sm">
      <p aria-hidden className="font-mono text-sm text-secondary">
        {name}
      </p>
      <SegmentedControl
        size="xs"
        aria-label={name}
        value={value}
        onValueChange={(next) => onChange(next as T)}
      >
        {options.map((option) => (
          <SegmentedControlItem key={option} value={option}>
            {option}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}

/** Chọn thuộc tính như trong Figma, nút và đoạn mã đổi theo: hai nơi dùng chung một bộ tên. */
export function FigmaToCode() {
  const [hierarchy, setHierarchy] =
    React.useState<(typeof HIERARCHIES)[number]>("primary")
  const [tone, setTone] = React.useState<(typeof TONES)[number]>("default")
  const [size, setSize] = React.useState<(typeof SIZES)[number]>("md")

  return (
    <div className="grid overflow-hidden rounded-3xl border border-secondary desktop:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-3xl bg-secondary p-xl max-desktop:border-b max-desktop:border-secondary tablet:p-3xl desktop:border-e desktop:border-secondary">
        <h3 className="text-sm font-semibold text-tertiary">
          Thuộc tính trong Figma
        </h3>
        <Property
          name="hierarchy"
          options={HIERARCHIES}
          value={hierarchy}
          onChange={setHierarchy}
        />
        <Property name="tone" options={TONES} value={tone} onChange={setTone} />
        <Property name="size" options={SIZES} value={size} onChange={setSize} />
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex min-h-40 flex-1 items-center justify-center p-3xl">
          <Button hierarchy={hierarchy} tone={tone} size={size}>
            Xác nhận
          </Button>
        </div>
        <div className="flex flex-col gap-md border-t border-secondary p-xl tablet:p-3xl">
          <h3 className="text-sm font-semibold text-tertiary">
            Mã trong dự án
          </h3>
          {/* Mỗi thuộc tính một dòng như bảng bên cạnh, nên vừa cả màn hình 320 px. */}
          <pre
            dir="ltr"
            className="font-mono text-sm whitespace-pre-wrap text-secondary"
          >
            <code>
              {"<Button\n"}
              {Object.entries({ hierarchy, tone, size }).map(
                ([name, value]) => (
                  <React.Fragment key={name}>
                    {`  ${name}=`}
                    <span className="font-semibold text-brand-secondary">
                      &quot;{value}&quot;
                    </span>
                    {"\n"}
                  </React.Fragment>
                )
              )}
              {">\n  Xác nhận\n</Button>"}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}

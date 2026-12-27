"use client"

import ArrowsExpandDiagonalIcon from "@healing-icons/react/outline/arrows-expand-diagonal"

import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"
import { IconButton } from "@/registry/healing/ui/icon-button"

import spec from "../../../../../scripts/review/code-block.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/code-block.json.
// Mã và chữ "Show more" như Figma; khung rộng 720. Nút phóng to là actions (Figma có sẵn, code để người dùng thêm).
const HORIZONTAL = `// Imports
import mongoose, { Schema } from 'healing-ui'

// Collection name
export const collection = 'Design'|

// Schema
const schema = new Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  }
}, {timestamps: true})

// Model
export default healing-ui.model(collection, schema, collection)


`

const COLORS = `export const colors = {
    current: "currentColor",
    transparent: "transparent",
    white: "rgb(var(--colors-white) / <alpha-value>)",
    black: "rgb(var(--colors-black) / <alpha-value>)",

    // These will be inverted in dark mode.
    "alpha-white": "rgb(var(--colors-alpha-white) / <alpha-value>)",
    "alpha-black": "rgb(var(--colors-alpha-black) / <alpha-value>)",
    brand: {
${[25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
  .map((n) => `        ${n}: "rgb(var(--colors-brand-${n}) / <alpha-value>)",`)
  .join("\n")}
    }`

const expand = (
  <IconButton
    size="2xs"
    hierarchy="tertiary"
    icon={<ArrowsExpandDiagonalIcon />}
    accessibleLabel="Expand"
  />
)

export default function CodeBlockReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          <div className="w-180">
            {r.id === "horizontal" && (
              <CodeBlock code={HORIZONTAL} language="ts" actions={expand} />
            )}
            {r.id === "tabs" && (
              <CodeBlockTabs
                items={["npm", "yarn", "bun"].map((v) => ({
                  value: v,
                  label: v,
                  code: COLORS,
                  language: "ts",
                }))}
                collapsible
                collapsedHeight={460}
                expandLabel="Show more"
              />
            )}
            {r.id === "vertical" && (
              <CodeBlock
                variant="vertical"
                code={COLORS}
                language="ts"
                actions={expand}
                collapsible
                collapsedHeight={496}
                expandLabel="Show more"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

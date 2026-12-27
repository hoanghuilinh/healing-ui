"use client"

import FileContentIcon from "@healing-icons/react/outline/file-content"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Các dòng của Code block: số dòng, dòng thêm, bớt, nổi bật, tiêu đề; khi xuống dòng, khi có chiều cao tối đa, khi dòng dài chạy
// dưới nút chép, khi thu gọn, trong trang viết từ phải sang trái. Test: tests/code-lines.spec.ts.
const LOG = [
  "09:41:02 ready on http://localhost:3000",
  "09:41:07 error: could not reach the billing service after three attempts, retrying in 30 seconds",
  "",
  "09:41:37 connected",
].join("\n")

const STEPS = Array.from(
  { length: 24 },
  (_, i) =>
    `export const step${i + 1} = { id: ${i + 1}, label: "Step ${i + 1}" }`
).join("\n")

// Dòng nào cũng dài hơn khung: cuộn dọc tới đâu thì chữ cũng chạy dưới nút nổi.
const WIDE = STEPS.replaceAll(
  " }",
  ', note: "Longer than the frame on any screen" }'
)

const FORM = `/* Sends the form,
   then clears it. */
const response = await fetch("/api/contact")
const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) })

if (!response.ok) throw new Error(\`Request failed
with status \${response.status}\`)
form.reset()`

const SHORT = `import { Button } from "@/components/ui/button"

export function Save() {
  return <Button type="submit">Save</Button>
}`

// Bốn dòng, dòng nào cũng dài: chỉ khi xuống dòng mới cao hơn khung thu gọn.
const LONG = Array.from(
  { length: 4 },
  (_, i) =>
    `${i + 1} ${"the billing service did not answer in time and will be asked again ".repeat(8)}`
).join("\n")

// Sáu dòng gần 80 chữ: chỉ trong khung hẹp mới xuống nhiều dòng tới mức cao hơn khung thu gọn.
const NOTES = Array.from(
  { length: 6 },
  (_, i) =>
    `${i + 1} the billing service did not answer in time and will be asked again soon`
).join("\n")

/** Mã dài dần (câu trả lời đang chảy ra): tới lúc cao hơn khung thu gọn mới có nút Show more. */
function Growing() {
  const [count, setCount] = React.useState(3)
  return (
    <>
      <CodeBlock
        code={STEPS.split("\n").slice(0, count).join("\n")}
        language="ts"
        collapsible
      />
      <Button size="sm" onClick={() => setCount(count + 10)}>
        Add lines
      </Button>
    </>
  )
}

const more = (
  <IconButton
    size="2xs"
    hierarchy="tertiary"
    icon={<RefreshIcon />}
    accessibleLabel="Run again"
  />
)

const FILE = (
  <>
    <FileContentIcon />
    src/components/save-button.tsx
  </>
)

const CASES: Record<string, React.ReactNode> = {
  wrap: <CodeBlock code={LOG} wrap highlightedLines={[2]} />,
  "max height": <CodeBlock code={STEPS} language="ts" maxHeight={160} />,
  "max height wide": <CodeBlock code={WIDE} language="ts" maxHeight={160} />,
  diff: (
    <CodeBlock
      code={FORM}
      language="ts"
      removedLines={[3]}
      addedLines={[4]}
      highlightedLines={[8]}
      title="contact-form.ts"
    />
  ),
  "diff vertical": (
    <CodeBlock
      code={FORM}
      language="ts"
      variant="vertical"
      removedLines={[3]}
      addedLines={[4]}
      highlightedLines={[8]}
    />
  ),
  "first line": (
    <CodeBlock
      code={FORM.split("\n").slice(3).join("\n")}
      language="ts"
      addedLines={[1]}
      actions={more}
    />
  ),
  "start line": (
    <CodeBlock
      code={SHORT}
      language="tsx"
      startLine={98}
      highlightedLines={[101]}
    />
  ),
  // Một dòng có trong nhiều danh sách: bớt thắng thêm, thêm thắng nổi bật.
  "start diff": (
    <CodeBlock
      code={SHORT}
      language="tsx"
      startLine={40}
      removedLines={[40]}
      addedLines={[40, 42]}
      highlightedLines={[40, 42, 43]}
    />
  ),
  title: <CodeBlock code={SHORT} language="tsx" title={FILE} actions={more} />,
  "title vertical": (
    <CodeBlock code={SHORT} language="tsx" title={FILE} variant="vertical" />
  ),
  "title alone": (
    <CodeBlock
      code={SHORT}
      language="tsx"
      title="save-button.tsx"
      copyButton={false}
      showLineNumbers={false}
    />
  ),
  small: (
    <CodeBlock
      code={LOG}
      size="sm"
      highlightedLines={[2]}
      showLineNumbers
      wrap
    />
  ),
  "small diff": (
    <CodeBlock
      code={FORM}
      size="sm"
      language="ts"
      title="contact-form.ts"
      removedLines={[3]}
      addedLines={[4]}
    />
  ),
  "small plain": <CodeBlock code={LOG} size="sm" />,
  "blank end": <CodeBlock code={`${SHORT}\n\n`} language="tsx" />,
  plain: <CodeBlock code={FORM} language="ts" showLineNumbers={false} />,
  "blank end marked": (
    <CodeBlock
      code={"const total = 3\n\n"}
      language="ts"
      showLineNumbers={false}
      addedLines={[1]}
    />
  ),
  collapsible: (
    <CodeBlock code={STEPS} language="ts" collapsible title="steps.ts" />
  ),
  "collapsible wrap": <CodeBlock code={LONG} wrap collapsible />,
  "collapsible short": <CodeBlock code={LOG} wrap collapsible />,
  "collapsible narrow": (
    <div className="w-60">
      <CodeBlock code={NOTES} wrap collapsible />
    </div>
  ),
  growing: <Growing />,
  named: <CodeBlock code={SHORT} language="tsx" aria-label="Save button" />,
  tabs: (
    <CodeBlockTabs
      items={[
        {
          value: "app",
          label: "app.tsx",
          code: SHORT,
          language: "tsx",
          startLine: 12,
          highlightedLines: [15],
        },
        {
          value: "form",
          label: "form.ts",
          code: FORM,
          language: "ts",
          showLineNumbers: true,
          removedLines: [3],
          addedLines: [4],
        },
      ]}
    />
  ),
  rtl: (
    <div dir="rtl">
      <CodeBlock
        code={SHORT}
        language="tsx"
        title="زر الحفظ"
        highlightedLines={[4]}
      />
    </div>
  ),
}

export default function CodeLinesReview() {
  return (
    <div className="flex max-w-144 flex-col gap-3xl p-xl">
      {Object.entries(CASES).map(([name, node]) => (
        <section key={name} data-case={name} className="flex flex-col gap-md">
          <h2 className="text-sm font-medium">{name}</h2>
          {node}
        </section>
      ))}
    </div>
  )
}

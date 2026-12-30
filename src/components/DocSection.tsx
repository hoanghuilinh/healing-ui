// Khối dùng chung cho trang docs component: mục có tiêu đề, khối code, bảng props.

import { Activity } from "react"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import Link from "next/link"

import { CopyButton } from "@/components/CopyButton"
import { ExampleBody } from "@/components/ExamplesSection"
import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

// Nút, link đặt thẳng trong mục (ví dụ nút mở Dialog) ôm chữ, không giãn hết khung.
const STACK = "flex flex-col gap-xl [&>a]:self-start [&>button]:self-start"

export function Section({
  id,
  title,
  count,
  note,
  level = 2,
  code,
  children,
}: {
  id: string
  title: string
  /** Số mục bên trong, hiện nhỏ sau tiêu đề. */
  count?: number
  note?: React.ReactNode
  /** 3: mục con trong Examples của trang component (ComponentDoc). */
  level?: 2 | 3
  /** Mã của ví dụ, sau nút "Xem mã". ComponentDoc tự gắn, trang docs không phải truyền. */
  code?: string
  children: React.ReactNode
}) {
  const H = level === 2 ? "h2" : "h3"
  return (
    <section
      className={cn(
        STACK,
        // Phần hình của ví dụ không bị chia đôi giữa hai tờ giấy. Xếp khối trên giấy: ở cột flex có khoảng cách, Firefox làm mất phần
        // sau tờ đầu của ví dụ cao hơn một tờ khi nó rơi đúng mép tờ.
        level === 3 &&
          "print:block print:space-y-xl print:[&>*:not(details)]:break-inside-avoid"
      )}
      aria-labelledby={id}
    >
      <div className="flex flex-col gap-xs print:break-inside-avoid print:break-after-avoid">
        <H
          id={id}
          className={cn(
            "scroll-mt-xl font-semibold",
            level === 2 ? "text-lg" : "text-md"
          )}
        >
          {title}
          {count !== undefined && (
            <span className="text-sm font-normal text-tertiary">
              {" "}
              ({count})
            </span>
          )}
        </H>
        {note ? <p className="text-sm text-tertiary">{note}</p> : null}
      </div>
      {/* Trang có hàng chục ví dụ: Activity để React gắn sự kiện từng mục một, không khoá cả trang trong một nhịp dài. */}
      <Activity>
        {level === 3 ? (
          <ExampleBody className={STACK}>{children}</ExampleBody>
        ) : (
          children
        )}
        {code && <ExampleCode title={title} code={code} />}
      </Activity>
    </section>
  )
}

/** Đóng sẵn. Thẻ details mở được khi chưa có JavaScript, và trình duyệt tự mở khi tìm thấy chữ bên trong (Ctrl+F). */
function ExampleCode({ title, code }: { title: string; code: string }) {
  return (
    <details data-example-code className="group/code print:not-open:hidden">
      {/* Lùi trái bằng đệm của nút, để mũi tên thẳng mép với ví dụ. */}
      <summary
        className={cn(
          buttonVariants({ hierarchy: "tertiary", size: "xs" }),
          "-ml-(--button-padding-x-xs) [&::-webkit-details-marker]:hidden"
        )}
      >
        <ChevronRightIcon
          data-slot="button-icon"
          aria-hidden="true"
          className="transition-transform group-open/code:rotate-90 motion-reduce:transition-none"
        />
        Xem mã<span className="sr-only">: {title}</span>
      </summary>
      <div className="pt-md [&_pre]:max-h-[min(36rem,70svh)] print:[&_pre]:max-h-[none]">
        <CodeBlock code={code} />
      </div>
    </details>
  )
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <div dir="ltr" className="relative">
      <pre
        tabIndex={0}
        className="overflow-auto rounded-lg bg-secondary p-xl pr-5xl font-mono text-sm text-secondary forced-edge print:overflow-visible print:pr-xl print:wrap-anywhere print:whitespace-pre-wrap"
      >
        <code>{code}</code>
      </pre>
      {/* Nền phủ kín góc, đúng hai dòng chữ: dòng dài chạy qua dưới nút không ló ra bên cạnh, không bị cắt nửa chữ. Góc dưới chỉ bo khi
          khối có một dòng: từ hai dòng trở lên góc đó nằm giữa mép phải, bo thì chữ ló ra. */}
      <div
        className={cn(
          "absolute top-0 right-0 h-13 max-h-full rounded-tr-lg bg-secondary p-md print:hidden forced-colors:top-px forced-colors:right-px forced-colors:max-h-[calc(100%-2px)]",
          !code.includes("\n") && "rounded-br-lg"
        )}
      >
        <CopyButton text={code} />
      </div>
    </div>
  )
}

/** Câu nhắc cạnh lệnh add: người vào thẳng trang này từ ô tìm kiếm có thể chưa cài Healing UI vào dự án. */
export function InstallFirst() {
  return (
    <p className="text-sm text-tertiary">
      Dự án chưa có Healing UI? Làm theo trang{" "}
      <Link
        href="/docs/installation"
        className="text-brand-secondary underline underline-offset-2"
      >
        Installation
      </Link>{" "}
      trước, chỉ một lệnh.
    </p>
  )
}

type Column = { head: string; className: string; lang?: string }

/**
 * Bảng nhiều cột của docs. Màn hẹp: mỗi hàng xếp dọc, vì cuộn ngang thì cột cuối (lý do khác, giá trị mặc định) nằm khuất mà không
 * có dấu hiệu gì. Đổi display làm vài trình duyệt quên đây là bảng, nên ghi role rõ ràng.
 */
export function StackedTable({
  caption,
  columns,
  rows,
  rowClassName,
}: {
  caption: string
  columns: readonly Column[]
  /** Khoá của hàng, rồi nội dung từng cột; cột đầu là tên của hàng. */
  rows: readonly (readonly [key: string, ...cells: React.ReactNode[]])[]
  /** Cách xếp một hàng ở màn hẹp khi không muốn các ô chồng lên nhau. */
  rowClassName?: string
}) {
  return (
    <div
      tabIndex={0}
      className="relative overflow-x-auto print:overflow-visible"
    >
      <table role="table" className="w-full text-left text-sm max-tablet:block">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="text-tertiary max-tablet:sr-only">
          <tr role="row" className="border-b border-secondary">
            {columns.map(({ head }) => (
              <th
                key={head}
                role="columnheader"
                scope="col"
                className="py-sm pr-xl font-medium last:pr-0"
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-tablet:block">
          {rows.map(([key, ...cells]) => (
            <tr
              key={key}
              role="row"
              className={cn(
                "border-b border-secondary align-top max-tablet:flex max-tablet:flex-col max-tablet:gap-xs max-tablet:py-md print:break-inside-avoid",
                rowClassName
              )}
            >
              {cells.map((cell, i) => {
                const Cell = i === 0 ? "th" : "td"
                return (
                  <Cell
                    key={columns[i].head}
                    role={i === 0 ? "rowheader" : "cell"}
                    scope={i === 0 ? "row" : undefined}
                    lang={columns[i].lang}
                    className={cn(
                      "py-sm pr-xl font-normal last:pr-0 max-tablet:p-0 max-tablet:empty:hidden",
                      columns[i].className
                    )}
                  >
                    {cell}
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const PROPS_COLUMNS = [
  { head: "Prop", className: "font-mono text-primary" },
  { head: "Giá trị", className: "text-secondary" },
  {
    head: "Mặc định",
    className:
      "font-mono text-secondary max-tablet:before:font-body max-tablet:before:text-tertiary max-tablet:before:content-['Mặc_định:_']",
  },
]

export function PropsTable({
  caption,
  rows,
  heads,
  prose = false,
}: {
  caption: string
  rows: readonly (readonly [string, React.ReactNode, string])[]
  /** Hai cột tự đặt tên thay cho Prop, Giá trị, Mặc định. */
  heads?: readonly [string, string]
  /** Cột đầu là chữ thường, không phải tên trong code. */
  prose?: boolean
}) {
  if (!heads)
    return (
      <StackedTable
        caption={caption}
        columns={PROPS_COLUMNS}
        rows={rows.map((row, i) => [`${i}-${row[0]}`, ...row])}
      />
    )
  return (
    <div
      tabIndex={0}
      className="relative overflow-x-auto print:overflow-visible"
    >
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            {heads.map((head) => (
              <th key={head} scope="col" className="py-sm pr-xl font-medium">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, text], i) => (
            <tr
              key={`${i}-${name}`}
              className="border-b border-secondary align-top print:break-inside-avoid"
            >
              <th
                scope="row"
                className={cn(
                  "py-sm pr-xl text-primary",
                  prose ? "font-medium" : "font-mono font-normal"
                )}
              >
                {name}
              </th>
              <td className="py-sm pr-xl text-secondary">{text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

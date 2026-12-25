// Khối dùng chung cho trang docs component: mục có tiêu đề, khối code, bảng props.

import { CopyButton } from "@/components/CopyButton"

export function Section({
  id,
  title,
  count,
  note,
  level = 2,
  children,
}: {
  id: string
  title: string
  /** Số mục bên trong, hiện nhỏ sau tiêu đề. */
  count?: number
  note?: React.ReactNode
  /** 3: mục con trong Examples của trang component (ComponentDoc). */
  level?: 2 | 3
  children: React.ReactNode
}) {
  const H = level === 2 ? "h2" : "h3"
  return (
    // Nút, link đặt thẳng trong mục (ví dụ nút mở Dialog) ôm chữ, không giãn hết khung.
    <section
      className="flex scroll-mt-xl flex-col gap-xl [&>a]:self-start [&>button]:self-start"
      aria-labelledby={id}
    >
      <div className="flex flex-col gap-xs">
        <H
          id={id}
          className={
            level === 2 ? "text-lg font-semibold" : "text-md font-semibold"
          }
        >
          {title}
          {count !== undefined && (
            <span className="text-sm font-normal text-tertiary"> ({count})</span>
          )}
        </H>
        {note ? <p className="text-sm text-tertiary">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre
        tabIndex={0}
        className="overflow-x-auto rounded-lg bg-secondary p-xl pr-5xl font-mono text-sm text-secondary forced-edge"
      >
        <code>{code}</code>
      </pre>
      {/* Nền phủ kín góc, đúng hai dòng chữ: dòng dài chạy qua dưới nút không ló ra bên cạnh, không bị cắt nửa chữ. */}
      <div className="absolute top-0 right-0 h-13 max-h-full rounded-r-lg bg-secondary p-md forced-colors:top-px forced-colors:right-px forced-colors:max-h-[calc(100%-2px)]">
        <CopyButton text={code} />
      </div>
    </div>
  )
}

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
  return (
    <div tabIndex={0} className="relative overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              {heads?.[0] ?? "Prop"}
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              {heads?.[1] ?? "Giá trị"}
            </th>
            {!heads && (
              <th scope="col" className="py-sm font-medium">
                Mặc định
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, values, def], i) => (
            <tr key={`${i}-${name}`} className="border-b border-secondary align-top">
              <td className={prose ? "py-sm pr-xl font-medium text-primary" : "py-sm pr-xl font-mono text-primary"}>{name}</td>
              <td className={heads ? "py-sm pr-xl text-secondary" : "py-sm pr-xl text-secondary max-tablet:min-w-60"}>{values}</td>
              {!heads && (
                <td className="py-sm font-mono text-secondary max-tablet:min-w-32">{def}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

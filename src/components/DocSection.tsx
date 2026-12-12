// Khối dùng chung cho trang docs component: mục có tiêu đề, khối code, bảng props.

export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby={id}>
      <div className="flex flex-col gap-xs">
        <h2 id={id} className="text-lg font-semibold">
          {title}
        </h2>
        {note ? <p className="text-sm text-tertiary">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      tabIndex={0}
      className="overflow-x-auto rounded-lg bg-secondary p-xl font-mono text-sm text-secondary"
    >
      <code>{code}</code>
    </pre>
  )
}

export function PropsTable({
  caption,
  rows,
}: {
  caption: string
  rows: readonly (readonly [string, string, string])[]
}) {
  return (
    <div tabIndex={0} className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              Prop
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              Giá trị
            </th>
            <th scope="col" className="py-sm font-medium">
              Mặc định
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, values, def]) => (
            <tr key={name} className="border-b border-secondary align-top">
              <td className="py-sm pr-xl font-mono text-primary">{name}</td>
              <td className="py-sm pr-xl text-secondary">{values}</td>
              <td className="py-sm font-mono text-secondary">{def}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

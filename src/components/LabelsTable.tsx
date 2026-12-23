import { COMPONENT_LABELS } from "@/lib/generated/labels"

// Bảng chữ có sẵn của một component (src/lib/generated/labels.ts, sinh từ code): mục "Chữ có sẵn" ở trang component và trang Language.

const HEADS = [
  ["Tiếng Anh (mặc định)", "en"],
  ["Tiếng Việt", "vi"],
  ["Tiếng Nhật", "ja"],
] as const

export function LabelsTable({ component }: { component: string }) {
  return (
    <div tabIndex={0} className="relative overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Chữ có sẵn của {component}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              Khoá
            </th>
            {HEADS.map(([head]) => (
              <th
                key={head}
                scope="col"
                className="py-sm pr-xl font-medium last:pr-0"
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPONENT_LABELS[component].map(([key, ...texts]) => (
            <tr key={key} className="border-b border-secondary align-top">
              <th
                scope="row"
                className="py-sm pr-xl font-mono font-normal text-primary"
              >
                {key}
              </th>
              {texts.map((text, i) => (
                <td
                  key={HEADS[i][1]}
                  lang={HEADS[i][1]}
                  className="py-sm pr-xl text-secondary last:pr-0 max-tablet:min-w-40"
                >
                  {text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import CopyIcon from "@healing-icons/react/outline/copy"
import CurrencyDollarIcon from "@healing-icons/react/outline/currency-dollar"
import EyeIcon from "@healing-icons/react/outline/eye"
import FiltersIcon from "@healing-icons/react/outline/filters"
import MenuIcon from "@healing-icons/react/outline/menu"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"

// Màn hình mẫu đặt trong khung iPhone (Figma để ảnh "REPLACE FILL": một dashboard doanh thu). Dựng bằng HTML thu nhỏ để
// theo theme sáng, tối và không cần file ảnh; thay bằng <img> ảnh chụp app thật khi dùng. Chỉ là hình minh hoạ (khung đã aria-hidden).

const STATS = [
  { icon: CurrencyDollarIcon, label: "All revenue", value: "$8,746.22" },
  { icon: EyeIcon, label: "Page views", value: "12,483" },
]

function Change() {
  return (
    <span className="inline-flex items-center gap-[2px] rounded-sm px-[4px] py-px text-[9px] font-medium text-success-primary ring-1 ring-(--color-border-primary) ring-inset">
      <ArrowUpIcon className="size-[9px]" />
      2.4%
    </span>
  )
}

export function MockupDashboard() {
  return (
    <div className="flex h-full flex-col text-primary">
      <div className="flex items-center justify-between border-b border-secondary px-[16px] py-[10px]">
        <span className="flex items-center gap-[6px] text-[11px] font-semibold">
          <span className="size-[16px] rounded-[5px] bg-brand-solid" />
          Healing UI
        </span>
        <MenuIcon className="size-[16px] text-tertiary" />
      </div>
      <div className="flex flex-col gap-[16px] px-[16px] py-[16px]">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[13px] font-semibold">My dashboard</p>
          <div className="flex gap-[6px] text-[9px] font-semibold text-secondary">
            <span className="flex items-center gap-[4px] rounded-md px-[8px] py-[5px] ring-1 ring-(--color-border-primary) ring-inset">
              <CopyIcon className="size-[11px]" />
              Copy link
            </span>
            <span className="flex items-center gap-[4px] rounded-md px-[8px] py-[5px] ring-1 ring-(--color-border-primary) ring-inset">
              Visit store
              <ShareUpRightIcon className="size-[11px]" />
            </span>
          </div>
        </div>
        <div className="-me-[16px] flex gap-[10px] overflow-hidden">
          {STATS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex w-[150px] shrink-0 flex-col gap-[8px] rounded-lg p-[10px] ring-1 ring-(--color-border-secondary) ring-inset"
            >
              <span className="flex size-[24px] items-center justify-center rounded-md ring-1 ring-(--color-border-primary) ring-inset">
                <Icon className="size-[13px] text-secondary" />
              </span>
              <div className="flex flex-col gap-[4px]">
                <span className="text-[9px] font-medium text-tertiary">
                  {label}
                </span>
                <span className="flex items-center justify-between gap-[4px]">
                  <span className="text-[17px] font-semibold">{value}</span>
                  <Change />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-[8px]">
          <span className="text-[9px] font-medium text-tertiary">
            Net revenue
          </span>
          <span className="flex items-center gap-[6px]">
            <span className="text-[17px] font-semibold">$7,804.16</span>
            <Change />
          </span>
          <div className="flex items-center justify-between text-[9px] font-semibold text-secondary">
            <span className="flex overflow-hidden rounded-md ring-1 ring-(--color-border-primary) ring-inset">
              {["12m", "30d", "7d", "24h"].map((p, i) => (
                <span
                  key={p}
                  className={
                    i === 0
                      ? "bg-secondary px-[7px] py-[5px] text-primary"
                      : "px-[7px] py-[5px]"
                  }
                >
                  {p}
                </span>
              ))}
            </span>
            <span className="flex items-center gap-[4px] rounded-md px-[8px] py-[5px] ring-1 ring-(--color-border-primary) ring-inset">
              <FiltersIcon className="size-[11px]" />
              Filters
            </span>
          </div>
          <svg
            viewBox="0 0 240 90"
            className="mt-[6px] w-full overflow-visible"
            fill="none"
          >
            <path
              d="M0 70 L20 64 L40 68 L60 55 L80 60 L100 48 L120 52 L140 40 L160 44 L180 30 L200 36 L220 18 L240 22"
              className="stroke-(--color-fg-brand-primary)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M0 70 L20 64 L40 68 L60 55 L80 60 L100 48 L120 52 L140 40 L160 44 L180 30 L200 36 L220 18 L240 22 L240 90 L0 90 Z"
              className="fill-(--color-bg-brand-primary)"
            />
            <path
              d="M0 89.5 H240"
              className="stroke-(--color-border-secondary)"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

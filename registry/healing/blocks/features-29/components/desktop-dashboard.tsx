import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CopyIcon from "@healing-icons/react/outline/copy"
import CurrencyDollarIcon from "@healing-icons/react/outline/currency-dollar"
import EyeIcon from "@healing-icons/react/outline/eye"
import FiltersIcon from "@healing-icons/react/outline/filters"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import Grid2x2Icon from "@healing-icons/react/outline/grid-2x2"
import HouseIcon from "@healing-icons/react/outline/house"
import LifeRingIcon from "@healing-icons/react/outline/life-ring"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import TaskIcon from "@healing-icons/react/outline/task"
import UserIcon from "@healing-icons/react/outline/user"
import UsersIcon from "@healing-icons/react/outline/users"
import Window2Icon from "@healing-icons/react/outline/window-2"

import { cn } from "@/registry/healing/lib/utils"

// Màn hình máy tính mẫu đặt trong khung màn hình (Figma để ảnh "REPLACE": một dashboard có thanh bên). Dựng bằng HTML ở cỡ thật
// 1200x800 rồi để khung thu nhỏ, nên theo theme sáng, tối và không cần file ảnh; thay bằng <img> ảnh chụp app thật khi dùng.
// Chỉ là hình minh hoạ (khung đã aria-hidden).

const NAV = [
  { icon: HouseIcon, label: "Home" },
  { icon: Grid2x2Icon, label: "Dashboard", active: true },
  { icon: FolderIcon, label: "Projects" },
  { icon: TaskIcon, label: "Tasks", count: 8 },
  { icon: ChartPieIcon, label: "Reporting" },
  { icon: UsersIcon, label: "Users" },
]
const STATS = [
  {
    icon: CurrencyDollarIcon,
    label: "All revenue",
    value: "$8,746.22",
    change: "2.4%",
  },
  { icon: EyeIcon, label: "Page views", value: "12,440", change: "6.2%" },
  { icon: UserIcon, label: "Active now", value: "96", change: "0.8%" },
]
const CUSTOMERS = [
  {
    initials: "LC",
    name: "Lily-Rose Chedjou",
    handle: "@lilyrose",
    email: "lilyrose@example.com",
    date: "Jan 16, 2027",
  },
  {
    initials: "CK",
    name: "Caitlyn King",
    handle: "@caitlynk",
    email: "hi@caitlynking.example",
    date: "Jan 16, 2027",
  },
  {
    initials: "FC",
    name: "Fleur Cook",
    handle: "@fleur_cook",
    email: "fleurcook@example.com",
    date: "Jan 15, 2027",
  },
  {
    initials: "MK",
    name: "Marco Kelly",
    handle: "@marcokelly",
    email: "marco@example.com",
    date: "Jan 14, 2027",
  },
]
const LINE =
  "M0 150 L60 148 L120 140 L180 142 L240 130 L300 118 L360 124 L420 120 L480 112 L540 116 L600 100 L660 104 L720 92 L780 96 L840 74 L860 70"
const LINE2 =
  "M0 178 L60 176 L120 172 L180 170 L240 164 L300 162 L360 160 L420 158 L480 150 L540 148 L600 140 L660 138 L720 130 L780 128 L840 118 L860 116"

function Change({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-xxs rounded-sm px-sm py-xxs text-xs font-medium text-success-primary ring-1 ring-(--color-border-primary) ring-inset">
      <ArrowUpIcon className="size-3" />
      {value}
    </span>
  )
}

function Chip({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-xs rounded-md px-lg py-sm text-sm font-semibold text-secondary ring-1 ring-(--color-border-primary) ring-inset",
        className
      )}
    >
      {children}
    </span>
  )
}

export function MockupDesktopDashboard() {
  return (
    <div className="flex h-[800px] w-[1200px] bg-primary text-primary">
      <aside className="flex w-[280px] shrink-0 flex-col justify-between border-e border-secondary px-2xl py-3xl">
        <div className="flex flex-col gap-3xl">
          <span className="flex items-center gap-md px-md text-md font-semibold">
            <span className="size-6 rounded-md bg-brand-solid" />
            Healing UI
          </span>
          <span className="flex items-center gap-md rounded-md px-lg py-md text-md text-placeholder ring-1 ring-(--color-border-primary) ring-inset">
            <MagnifierIcon className="size-4" />
            Search
            <span className="ms-auto rounded-xs px-xs text-xs text-quaternary ring-1 ring-(--color-border-secondary) ring-inset">
              ⌘K
            </span>
          </span>
          <ul className="flex flex-col gap-xxs">
            {NAV.map(({ icon: Icon, label, active, count }) => (
              <li
                key={label}
                className={cn(
                  "flex items-center gap-xl rounded-md px-xl py-md text-md font-semibold text-secondary",
                  active && "bg-secondary text-primary"
                )}
              >
                <Icon className="size-5 text-quaternary" />
                {label}
                {count && (
                  <span className="ms-auto rounded-full bg-tertiary px-md text-xs font-medium">
                    {count}
                  </span>
                )}
                <ChevronDownIcon
                  className={cn("size-4 text-quaternary", !count && "ms-auto")}
                />
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex flex-col gap-xxs text-md font-semibold text-secondary">
          <li className="flex items-center gap-xl px-xl py-md">
            <GearIcon className="size-5 text-quaternary" />
            Settings
          </li>
          <li className="flex items-center gap-xl px-xl py-md">
            <LifeRingIcon className="size-5 text-quaternary" />
            Support
            <span className="ms-auto flex items-center gap-xs rounded-full px-md text-xs font-medium ring-1 ring-(--color-border-primary) ring-inset">
              <span className="size-1.5 rounded-full bg-success-solid" />
              Online
            </span>
          </li>
          <li className="flex items-center gap-xl px-xl py-md">
            <Window2Icon className="size-5 text-quaternary" />
            Open in browser
          </li>
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-4xl px-5xl py-4xl">
        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold">My dashboard</p>
          <div className="flex gap-xl">
            <Chip>
              <SparkleIcon className="size-4" />
              What’s new?
            </Chip>
            <Chip>
              <CopyIcon className="size-4" />
              Copy link
            </Chip>
            <Chip>
              Visit store
              <ShareUpRightIcon className="size-4" />
            </Chip>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3xl">
          {STATS.map(({ icon: Icon, label, value, change }) => (
            <div
              key={label}
              className="flex gap-xl rounded-xl p-3xl ring-1 ring-(--color-border-secondary) ring-inset"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md ring-1 ring-(--color-border-primary) ring-inset">
                <Icon className="size-5 text-secondary" />
              </span>
              <div className="flex flex-1 flex-col gap-xs">
                <span className="text-sm font-medium text-tertiary">
                  {label}
                </span>
                <span className="flex items-center justify-between">
                  <span className="text-display-xs font-semibold">{value}</span>
                  <Change value={change} />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-xl">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-xs">
              <span className="flex items-center gap-xs text-sm font-medium text-tertiary">
                Net revenue
                <ChevronDownIcon className="size-4" />
              </span>
              <span className="flex items-center gap-md">
                <span className="text-display-xs font-semibold">$7,804.16</span>
                <Change value="2.4%" />
              </span>
            </div>
            <div className="flex gap-xl">
              <span className="flex overflow-hidden rounded-md text-sm font-semibold text-secondary ring-1 ring-(--color-border-primary) ring-inset">
                {["12 months", "30 days", "7 days", "24 hours"].map((p, i) => (
                  <span
                    key={p}
                    className={cn(
                      "px-xl py-sm",
                      i === 0 && "bg-secondary text-primary"
                    )}
                  >
                    {p}
                  </span>
                ))}
              </span>
              <Chip>
                <FiltersIcon className="size-4" />
                Filters
              </Chip>
            </div>
          </div>
          <svg
            viewBox="0 0 860 200"
            className="h-[200px] w-full"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d={LINE + " L860 200 L0 200 Z"}
              className="fill-(--color-bg-brand-primary)"
            />
            <path
              d={LINE}
              className="stroke-(--color-fg-brand-primary)"
              strokeWidth="2"
            />
            <path
              d={LINE2}
              className="stroke-(--color-fg-brand-secondary)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path
              d="M0 199.5 H860"
              className="stroke-(--color-border-secondary)"
            />
          </svg>
        </div>
        <div className="flex flex-col gap-xl">
          <p className="text-lg font-semibold">Customers</p>
          <div className="overflow-hidden rounded-xl text-sm ring-1 ring-(--color-border-secondary) ring-inset">
            <div className="grid grid-cols-[2fr_2fr_1fr] bg-secondary px-3xl py-lg text-xs font-medium text-tertiary">
              <span>Customer</span>
              <span>Email</span>
              <span>Date</span>
            </div>
            {CUSTOMERS.map((c) => (
              <div
                key={c.name}
                className="grid grid-cols-[2fr_2fr_1fr] items-center border-t border-secondary px-3xl py-xl text-tertiary"
              >
                <span className="flex items-center gap-xl">
                  <span className="flex size-10 items-center justify-center rounded-full bg-tertiary text-sm font-medium text-tertiary">
                    {c.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium text-primary">{c.name}</span>
                    {c.handle}
                  </span>
                </span>
                <span>{c.email}</span>
                <span>{c.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

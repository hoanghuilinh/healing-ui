"use client"

import * as React from "react"
import MapPinIcon from "@healing-icons/react/outline/map-pin"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"

// Block contact-17 (Figma Contact section 1438:267698, type tabs-map-01): phần đầu căn giữa có Badge, bản đồ, hàng tab cửa hàng.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Badge lg (điện thoại md) outline-pill gray cách tiêu đề 16, tiêu đề Display md,
// mô tả Text xl (mobile lg) cách 20 (mobile 16). Đầu cách bản đồ 64 (mobile 48); bản đồ cao 480 (mobile 240), cách hàng tab 80
// (mobile 48). Tab (Feature tab vertical): viền trên 4 (đang chọn border-brand, còn lại border-tertiary), đệm trên 20, chữ giữa:
// tên Text lg Semibold, địa chỉ Text md hai dòng cách 4. Desktop 3 tab chia đều, mobile xếp dọc cách 40.
// Tab theo mẫu APG (tablist, aria-selected, aria-controls); bản đồ là tabpanel đổi nhãn theo cửa hàng.
// Bản đồ: Figma dùng ảnh chụp có logo nhà cung cấp; code là ô role="img" có nhãn. Figma chỉ có theme default.

type Store = { city: string; street: string; locality: string }

const STORES: Store[] = [
  {
    city: "Melbourne",
    street: "100 Flinders Street",
    locality: "Melbourne VIC 3000 AU",
  },
  {
    city: "Sydney",
    street: "100 George Street",
    locality: "Sydney NSW 2000 AU",
  },
  {
    city: "Byron Bay",
    street: "100 Jonson Street",
    locality: "Byron Bay NSW 2481 AU",
  },
]

// Tab theo mẫu APG: mũi tên trái phải (và lên xuống) chuyển tab, Home, End về đầu cuối; chỉ tab đang chọn nhận Tab.
function useStoreTabs(count: number) {
  const [active, setActive] = React.useState(0)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    }
    const to = keys[event.key]
    if (to === undefined) return
    event.preventDefault()
    const next = (to + count) % count
    setActive(next)
    refs.current[next]?.focus()
  }
  return { active, setActive, refs, onKeyDown }
}

type ContactStoreTabsProps = Omit<React.ComponentProps<"section">, "title"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  stores?: Store[]
}

export function ContactStoreTabs({
  badge = "Stores",
  title = "Our locations",
  description = "Say hello to our friendly team at one of these locations.",
  stores = STORES,
  className,
  ...props
}: ContactStoreTabsProps) {
  const id = React.useId()
  const { active, setActive, refs, onKeyDown } = useStoreTabs(stores.length)
  const store = stores[active]!
  return (
    <section
      className={cn(
        "bg-primary py-8xl tablet:py-10xl desktop:print:py-7xl",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col px-2xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
            <Badge type="outline-pill" color="gray" className="tablet:hidden">
              {badge}
            </Badge>
            <Badge
              type="outline-pill"
              size="lg"
              color="gray"
              className="hidden tablet:inline-flex"
            >
              {badge}
            </Badge>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
          className="mt-7xl tablet:mt-8xl"
        >
          <div
            role="img"
            aria-label={`Map showing our store in ${store.city}`}
            className="flex h-[240px] items-center justify-center bg-tertiary tablet:h-[480px] print:break-inside-avoid"
          >
            <MapPinIcon aria-hidden className="size-8 text-fg-brand-primary" />
          </div>
        </div>
        <div
          role="tablist"
          aria-label="Stores"
          onKeyDown={onKeyDown}
          className="mt-7xl flex flex-col gap-6xl tablet:mt-9xl tablet:flex-row tablet:gap-0"
        >
          {stores.map((s, i) => (
            <button
              key={s.city}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex flex-1 cursor-pointer flex-col gap-xs border-t-4 px-0 pt-3xl text-center transition-colors outline-none focus-visible:shadow-focus-ring tablet:px-2xl print:break-inside-avoid max-tablet:print:basis-auto",
                i === active
                  ? "border-brand"
                  : "border-tertiary hover:border-primary"
              )}
            >
              <span className="text-lg font-semibold text-primary">
                {s.city}
              </span>
              <span className="text-md text-tertiary">
                <span className="block">{s.street}</span>
                <span className="block">{s.locality}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

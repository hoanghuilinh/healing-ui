"use client"

import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import MapPinIcon from "@healing-icons/react/outline/map-pin"

import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"

// Block contact-18 (Figma Contact section 1438:267698, type tabs-map-02): phần đầu căn trái, cột tab cửa hàng dọc và bản đồ.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Desktop: cột tab rộng 320 cách bản đồ 64,
// bản đồ cao 456; mobile tab trên, bản đồ cao 240 dưới. Tab (Feature tab horizontal): viền trái 4 (đang chọn border-brand, còn lại
// border-tertiary), đệm 16 trên dưới, chữ cách mép trái 24 kể cả viền; tên Text lg Semibold, địa chỉ Text md hai dòng cách 4.
// Dưới mỗi cửa hàng là Link md "View store" cách chữ 16. Link không được nằm trong tab nên tablist dùng display: contents trong một
// grid, Link ở ngoài tablist và grid xếp ngay dưới tab của nó. Tab theo mẫu APG; bản đồ là tabpanel đổi nhãn theo cửa hàng.
// Bản đồ: ô role="img" có nhãn. Figma chỉ có theme default.

type Store = { city: string; street: string; locality: string; href?: string }

const STORES: Store[] = [
  {
    city: "Melbourne",
    street: "100 Flinders Street",
    locality: "Melbourne VIC 3000 AU",
    href: "#melbourne",
  },
  {
    city: "Sydney",
    street: "100 George Street",
    locality: "Sydney NSW 2000 AU",
    href: "#sydney",
  },
  {
    city: "Byron Bay",
    street: "100 Jonson Street",
    locality: "Byron Bay NSW 2481 AU",
    href: "#byron-bay",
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

type ContactStoreListProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  stores?: Store[]
}

export function ContactStoreList({
  subheading = "Our locations",
  title = "Visit our stores",
  description = "Say hello to our friendly team at one of these locations.",
  stores = STORES,
  className,
  ...props
}: ContactStoreListProps) {
  const id = React.useId()
  const { active, setActive, refs, onKeyDown } = useStoreTabs(stores.length)
  const store = stores[active]!
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:gap-8xl">
          <div className="grid content-start desktop:w-[320px] desktop:shrink-0">
            <div
              role="tablist"
              aria-label="Stores"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="contents"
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
                  style={{ gridRow: i * 2 + 1 }}
                  className={cn(
                    "flex cursor-pointer flex-col gap-xs border-s-4 ps-3xl pt-2xl text-start transition-colors outline-none focus-visible:shadow-focus-ring",
                    i === active ? "border-brand" : "border-tertiary"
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
            {stores.map((s, i) => (
              <div
                key={s.city}
                style={{ gridRow: i * 2 + 2 }}
                className={cn(
                  "border-s-4 py-2xl ps-3xl transition-colors",
                  i === active ? "border-brand" : "border-tertiary"
                )}
              >
                <Link
                  href={s.href ?? "#"}
                  size="md"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                >
                  View store<span className="sr-only"> in {s.city}</span>
                </Link>
              </div>
            ))}
          </div>
          <div
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${active}`}
            className="desktop:flex-1"
          >
            <div
              role="img"
              aria-label={`Map showing our store in ${store.city}`}
              className="flex h-[240px] items-center justify-center bg-tertiary desktop:h-[456px] print:break-inside-avoid"
            >
              <MapPinIcon
                aria-hidden
                className="size-8 text-fg-brand-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

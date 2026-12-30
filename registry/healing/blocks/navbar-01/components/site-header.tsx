"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import BookIcon from "@healing-icons/react/outline/book"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import LifeRingIcon from "@healing-icons/react/outline/life-ring"
import MenuIcon from "@healing-icons/react/outline/menu"
import Sparkle2Icon from "@healing-icons/react/outline/sparkle-2"
import SquareCodeIcon from "@healing-icons/react/outline/square-code"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/healing/ui/collapsible"
import { Link } from "@/registry/healing/ui/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

// Block navbar-01 (Figma Dropdown header navigation 1288:26576, type simple). Desktop cao 72: khung 1280 lề 20, logo cách
// menu 20, menu NavigationMenu variant website (mục cách 2; Products, Services, Resources mở panel Nav menu item rộng 320),
// bên phải hai nút sm Log in, Sign up cách 12. Dưới desktop (Figma: tablet dùng bản mobile) cao 64, lề 16 trái 12 phải, nút menu
// 40 (icon 24) mở khung menu ngay dưới header: danh sách mục cao 44 (mục có menu con là Collapsible), đệm trên dưới 20, viền
// dưới; chân khung đệm 24 16: hai cột link sm gray cách 24, link cách 12; hai nút md rộng đầy cách 12 (Sign up lên trên), cách 32.
// Nút menu là disclosure (aria-expanded, aria-controls); Esc đóng khung và trả focus về nút.
// fullWidth (Full-width header navigation, navbar-11 đến 20): panel neo vào cả header, rộng bằng màn hình, sát đáy thanh,
// không bo góc, không viền, bóng lg (floating: panel tự vẽ thẻ 1240 bo 16 cách thanh 12). Mobile: panel nằm thẳng trong danh
// sách (không bọc thẻ viền).
// Logo: logomark tạm (khối brand có AsteriskIcon) và chữ, như footer-01: thay bằng logo thật của sản phẩm.

type NavLeaf = {
  title: string
  description: string
  href: string
  icon: React.ReactNode
}
type NavEntry = {
  label: string
  href?: string
  items?: NavLeaf[]
  /** Panel tự dựng thay cho danh sách items (navbar-02 đến 10): mobile=false trong menu thả xuống, true trong khung menu mobile. */
  panel?: (mobile: boolean) => React.ReactNode
}

const RESOURCES: NavLeaf[] = [
  {
    title: "Blogs",
    description:
      "The latest industry news and guides curated by our expert team.",
    href: "#blog",
    icon: <BookIcon />,
  },
  {
    title: "Customer stories",
    description:
      "Learn how our customers are using Healing UI to 10x their growth.",
    href: "#stories",
    icon: <Sparkle2Icon />,
  },
  {
    title: "Video tutorials",
    description:
      "Get up and running on our newest features and in-depth guides.",
    href: "#videos",
    icon: <CirclePlayIcon />,
  },
  {
    title: "Documentation",
    description:
      "In-depth articles on our tools and technologies to empower teams.",
    href: "#docs",
    icon: <SquareCodeIcon />,
  },
  {
    title: "Help and support",
    description:
      "Need help with something? Our expert team is here to help 24/7.",
    href: "#support",
    icon: <LifeRingIcon />,
  },
]

const NAV: NavEntry[] = [
  {
    label: "Products",
    items: RESOURCES.map((r) => ({ ...r, href: `${r.href}-products` })),
  },
  {
    label: "Services",
    items: RESOURCES.map((r) => ({ ...r, href: `${r.href}-services` })),
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", items: RESOURCES },
  { label: "About", href: "#about" },
]

const FOOTER_LINKS = [
  ["About us", "Press", "Careers", "Legal"],
  ["Support", "Contact", "Sitemap", "Cookie settings"],
]

function Logo() {
  return (
    <a
      href="#home"
      className="flex w-fit shrink-0 items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
    >
      <span
        aria-hidden
        className="flex size-7 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-[18px]" />
      </span>
      <span className="text-lg font-semibold text-primary">Healing UI</span>
    </a>
  )
}

type SiteHeaderProps = React.ComponentProps<"header"> & {
  nav?: NavEntry[]
  /** Figma floating-*: thanh nổi bo góc có viền, cách đỉnh 12 (desktop cao 76, mobile 64). */
  floating?: boolean
  /** Vị trí panel so với mục: start (simple) hoặc center (các type có panel tự dựng). */
  align?: "start" | "center"
  /** Figma Full-width header navigation: panel rộng bằng header (panel tự đặt bề rộng nội dung 1280). */
  fullWidth?: boolean
}

export type { NavEntry, NavLeaf }

export function SiteHeader({
  nav = NAV,
  floating = false,
  align = "start",
  fullWidth = false,
  className,
  ref,
  ...props
}: SiteHeaderProps) {
  const [open, setOpen] = React.useState(false)
  const headerRef = React.useRef<HTMLElement>(null)
  React.useImperativeHandle(ref, () => headerRef.current!, [])
  const menuId = React.useId()
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      ref={headerRef}
      data-slot="site-header"
      className={cn(
        "relative z-10 bg-primary",
        floating && "py-xl desktop:bg-transparent desktop:pb-0",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1280px] items-center justify-between",
          floating
            ? "h-10 ps-2xl pe-xl desktop:h-16 desktop:w-[calc(100%-2.5rem)] desktop:max-w-[1240px] desktop:gap-2xl desktop:rounded-[22px] desktop:border desktop:border-secondary-alt desktop:bg-primary desktop:py-xl desktop:ps-2xl desktop:pe-xl desktop:shadow-xs"
            : "h-16 ps-2xl pe-xl desktop:h-[72px] desktop:gap-2xl desktop:px-3xl"
        )}
      >
        <div className="flex items-center gap-3xl">
          <Logo />
          <NavigationMenu
            variant="website"
            align={fullWidth ? "start" : align}
            {...(fullWidth && {
              anchor: headerRef,
              sideOffset: 0,
              collisionPadding: 0,
              popupClassName: floating
                ? "rounded-none border-0 bg-transparent shadow-none"
                : "rounded-none border-0 shadow-lg forced-colors:border-b",
            })}
            aria-label="Main"
            className="hidden desktop:flex"
          >
            <NavigationMenuList>
              {nav.map((entry) => (
                <NavigationMenuItem key={entry.label}>
                  {entry.panel ? (
                    <>
                      <NavigationMenuTrigger>
                        {entry.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent
                        className={cn(
                          "gap-0 p-0",
                          fullWidth && "w-(--anchor-width) max-w-[none]"
                        )}
                      >
                        {entry.panel(false)}
                      </NavigationMenuContent>
                    </>
                  ) : entry.items ? (
                    <>
                      <NavigationMenuTrigger>
                        {entry.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        {entry.items.map((leaf) => (
                          <NavigationMenuLink
                            key={leaf.href}
                            href={leaf.href}
                            icon={leaf.icon}
                            description={leaf.description}
                          >
                            {leaf.title}
                          </NavigationMenuLink>
                        ))}
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink href={entry.href}>
                      {entry.label}
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="hidden items-center gap-xl desktop:flex">
          <Button size="sm" hierarchy="secondary" render={<a href="#login" />}>
            Log in
          </Button>
          <Button size="sm" render={<a href="#signup" />}>
            Sign up
          </Button>
        </div>
        <button
          ref={buttonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-md text-fg-secondary transition-colors outline-none hover:bg-primary-hover hover:text-fg-secondary-hover focus-visible:shadow-focus-ring desktop:hidden"
        >
          {open ? (
            <XmarkIcon aria-hidden className="size-6" />
          ) : (
            <MenuIcon aria-hidden className="size-6" />
          )}
        </button>
      </div>
      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-primary shadow-lg desktop:hidden forced-colors:border-b"
      >
        <nav
          aria-label="Main"
          className="py-3xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
        >
          <ul className="flex flex-col gap-xxs">
            {nav.map((entry) => (
              <li key={entry.label}>
                {entry.items || entry.panel ? (
                  <Collapsible>
                    <CollapsibleTrigger className="group/sub flex w-full items-center justify-between gap-xl px-2xl py-xl text-sm font-semibold text-primary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring">
                      {entry.label}
                      <ChevronDownIcon
                        aria-hidden
                        className="size-4 shrink-0 text-fg-quaternary transition-transform duration-200 group-data-panel-open/sub:rotate-180 motion-reduce:transition-none"
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      {entry.panel && fullWidth ? (
                        entry.panel(true)
                      ) : entry.panel ? (
                        <div className="mx-xl mb-xl overflow-hidden rounded-xl border border-secondary bg-primary">
                          {entry.panel(true)}
                        </div>
                      ) : (
                        <ul className="flex flex-col gap-xxs px-xl py-xs">
                          {(entry.items ?? []).map((leaf) => (
                            <li key={leaf.href}>
                              <a
                                href={leaf.href}
                                className="flex items-start gap-xl rounded-md p-xl text-sm outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-fg-quaternary"
                              >
                                {leaf.icon}
                                <span className="flex min-w-0 flex-col gap-xs">
                                  <span className="font-semibold text-primary">
                                    {leaf.title}
                                  </span>
                                  <span className="text-tertiary">
                                    {leaf.description}
                                  </span>
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <a
                    href={entry.href}
                    className="flex px-2xl py-xl text-sm font-semibold text-primary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring"
                  >
                    {entry.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-5xl px-2xl py-4xl">
          <div className="grid grid-cols-2 gap-4xl">
            {FOOTER_LINKS.map((col, i) => (
              <ul key={i} className="flex flex-col gap-xl">
                {col.map((label) => (
                  <li key={label} className="flex">
                    <Link
                      href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                      size="sm"
                      hierarchy="gray"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="flex flex-col gap-xl">
            <Button size="md" render={<a href="#signup" />}>
              Sign up
            </Button>
            <Button
              size="md"
              hierarchy="secondary"
              render={<a href="#login" />}
            >
              Log in
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

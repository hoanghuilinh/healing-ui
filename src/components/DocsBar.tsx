"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import MenuIcon from "@healing-icons/react/outline/menu"

import type {
  DocsPanel,
  DocsPanels,
  PageSection,
} from "@/components/DocsPanels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

let panels:
  Promise<typeof import("@/components/DocsPanels") | undefined> | undefined
/** Tải hai ngăn. Hỏng thì trả về undefined, lần gọi sau tải lại. */
const loadPanels = () =>
  (panels ??= import("@/components/DocsPanels").catch(() => {
    panels = undefined
    return undefined
  }))

/*
 * Trang chừa 48 px ở đầu cho thanh này (scroll-padding-top, globals.css), nên trình duyệt tưởng nút nằm trong thanh đang bị che và cuộn
 * trang đi khi focus vào nút. Dời vùng tính của nút xuống đúng 48 px thì trang đứng yên.
 */
const BUTTON = "-scroll-mt-12 scroll-mb-12 pointer-coarse:min-h-11"

/** Mục lục chung và danh sách mục của trang, ở màn hẹp hơn mốc desktop: nơi đó không đủ chỗ cho mục lục bên trái. */
export function DocsBar() {
  const router = useRouter()
  const bar = React.useRef<HTMLDivElement>(null)
  const menuButton = React.useRef<HTMLButtonElement>(null)
  const sectionsButton = React.useRef<HTMLButtonElement>(null)
  const [open, setOpen] = React.useState<DocsPanel>()
  const [sections, setSections] = React.useState<readonly PageSection[]>([])
  const [Panels, setPanels] = React.useState<typeof DocsPanels>()

  // Người đọc bắt đầu cuộn hay chạm thì tải sẵn hai ngăn, để bấm nút là mở ngay. Màn rộng không có thanh này nên không tải.
  React.useEffect(() => {
    if (!bar.current?.offsetHeight) return
    const options = { once: true, passive: true }
    window.addEventListener("scroll", loadPanels, options)
    window.addEventListener("pointerdown", loadPanels, options)
    return () => {
      window.removeEventListener("scroll", loadPanels)
      window.removeEventListener("pointerdown", loadPanels)
    }
  }, [])

  async function show(panel: DocsPanel) {
    const loaded = await loadPanels()
    if (!loaded) {
      // Còn mạng mà không tải được: website vừa lên bản mới. Sang trang liệt kê mọi component, ở đó cũng đủ link.
      if (panel === "menu" && navigator.onLine) router.push("/docs/components")
      return
    }
    if (panel === "sections")
      setSections(loaded.readSections(bar.current?.offsetHeight ?? 0))
    setPanels(() => loaded.DocsPanels)
    setOpen(panel)
  }

  return (
    <div
      ref={bar}
      data-docs-bar=""
      className="sticky top-0 z-40 -mx-(--container-padding) flex min-h-12 items-center justify-between border-b border-secondary bg-primary px-(--container-padding) desktop:hidden print:hidden noscript:hidden"
    >
      <Button
        ref={menuButton}
        hierarchy="tertiary"
        size="sm"
        iconLeading={<MenuIcon />}
        aria-haspopup="dialog"
        aria-expanded={open === "menu"}
        onFocus={loadPanels}
        onClick={() => show("menu")}
        className={cn(BUTTON, "-ms-(--button-padding-x-sm)")}
      >
        Mục lục
      </Button>
      <Button
        ref={sectionsButton}
        hierarchy="tertiary"
        size="sm"
        iconTrailing={<ChevronDownIcon />}
        aria-haspopup="dialog"
        aria-expanded={open === "sections"}
        onFocus={loadPanels}
        onClick={() => show("sections")}
        className={cn(BUTTON, "-me-(--button-padding-x-sm)")}
      >
        Trên trang này
      </Button>
      {Panels && (
        <Panels
          open={open}
          onOpenChange={setOpen}
          sections={sections}
          menuButton={menuButton}
          sectionsButton={sectionsButton}
        />
      )}
    </div>
  )
}

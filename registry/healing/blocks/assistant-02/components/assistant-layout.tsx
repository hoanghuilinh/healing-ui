"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Sparkle3Icon } from "@healing-icons/react"

import { hasHover } from "@/registry/healing/blocks/assistant-01/components/has-hover"
import { useAssistant } from "@/registry/healing/blocks/assistant-01/components/use-assistant"
import { AssistantPanel } from "@/registry/healing/blocks/assistant-02/components/assistant-panel"
import { LAUNCH } from "@/registry/healing/blocks/assistant-02/components/launch"
import { answerAboutPage } from "@/registry/healing/blocks/assistant-02/components/page-answers"
import { EMPTY_DRAFT } from "@/registry/healing/blocks/chat-01/components/picked-files"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { Button } from "@/registry/healing/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerPanel,
} from "@/registry/healing/ui/drawer"

// Trợ lý AI cạnh trang: từ 1024 px là bảng bên phải, trang vẫn dùng được; hẹp hơn là ngăn kéo phủ lên trang.
// Hội thoại và chữ đang gõ còn nguyên khi đóng, mở lại hay đổi cỡ màn hình.

const WIDE = "(min-width: 1024px)"

function useWide() {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(WIDE)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(WIDE).matches,
    () => true
  )
}

type AssistantLayoutProps = {
  /** Bảng bên phải mở sẵn khi vào trang; ngăn kéo thì luôn đợi bấm. */
  defaultOpen?: boolean
  children: React.ReactNode
}

export function AssistantLayout({
  defaultOpen = true,
  children,
}: AssistantLayoutProps) {
  const wide = useWide()
  const assistant = useAssistant(answerAboutPage)
  const [draft, setDraft] = React.useState(EMPTY_DRAFT)
  const [panelOpen, setPanelOpen] = React.useState(defaultOpen)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const promptRef = React.useRef<HTMLTextAreaElement>(null)
  const panelId = React.useId()
  const open = wide ? panelOpen : drawerOpen

  const panel = (
    <AssistantPanel
      ref={promptRef}
      assistant={assistant}
      draft={draft}
      onDraftChange={setDraft}
    />
  )

  return (
    <div className="flex items-start bg-primary">
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex h-17 items-center gap-xl border-b border-secondary bg-primary px-2xl tablet:px-4xl">
          <Breadcrumb className="min-w-0 flex-1">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{LAUNCH.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Button
            ref={triggerRef}
            size="xs"
            hierarchy="secondary"
            iconLeading={<Sparkle3Icon />}
            aria-haspopup={wide ? undefined : "dialog"}
            aria-expanded={open}
            aria-controls={wide && open ? panelId : undefined}
            onClick={() => {
              if (!wide) return setDrawerOpen(true)
              flushSync(() => setPanelOpen(!open))
              promptRef.current?.focus()
            }}
          >
            Ask AI
          </Button>
        </header>
        {children}
      </div>
      {wide ? (
        panelOpen ? (
          <DrawerPanel
            id={panelId}
            size="sm"
            closeLabel="Close assistant"
            onClose={() => {
              setPanelOpen(false)
              triggerRef.current?.focus()
            }}
            // Máy chủ chưa biết cỡ màn hình: màn hẹp thì ẩn ngay từ đầu.
            className="sticky top-0 h-dvh shrink-0 max-desktop:hidden"
          >
            {panel}
          </DrawerPanel>
        ) : null
      ) : (
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerContent
            size="sm"
            closeLabel="Close assistant"
            initialFocus={() => (hasHover() ? promptRef.current : true)}
          >
            {panel}
          </DrawerContent>
        </Drawer>
      )}
    </div>
  )
}

"use client"

import { useSyncExternalStore, type ReactNode } from "react"

import { DirectionProvider } from "@/registry/healing/ui/direction"

const read = () =>
  document.documentElement.dir === "rtl" ? ("rtl" as const) : ("ltr" as const)
const readOnServer = () => "ltr" as const
const watch = (changed: () => void) => {
  const observer = new MutationObserver(changed)
  observer.observe(document.documentElement, { attributeFilter: ["dir"] })
  return () => observer.disconnect()
}

/** Trang xem block: menu, hộp thoại, thanh kéo theo dir của thẻ html. Khung xem ở /blocks đổi dir đó, hoặc mở thẳng link có ?dir=rtl. */
export function PageDirection({ children }: { children: ReactNode }) {
  const direction = useSyncExternalStore(watch, read, readOnServer)
  return <DirectionProvider direction={direction}>{children}</DirectionProvider>
}

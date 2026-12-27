"use client"

import MonitorIcon from "@healing-icons/react/outline/monitor"
import MoonIcon from "@healing-icons/react/outline/moon"
import SunIcon from "@healing-icons/react/outline/sun"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

const ORDER = ["system", "light", "dark"] as const
type ThemeName = (typeof ORDER)[number]

const LABEL: Record<ThemeName, string> = {
  system: "Theo hệ thống",
  light: "Sáng",
  dark: "Tối",
}

const subscribe = () => () => {}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  // Theme chỉ biết được ở trình duyệt; trước khi hydrate thì hiện trạng thái "system".
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  const current: ThemeName =
    mounted && ORDER.includes(theme as ThemeName)
      ? (theme as ThemeName)
      : "system"
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]
  const Icon =
    current === "light" ? SunIcon : current === "dark" ? MoonIcon : MonitorIcon

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Giao diện: ${LABEL[current]}. Bấm để chuyển sang ${LABEL[next]}`}
      className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <Icon size={18} />
    </button>
  )
}

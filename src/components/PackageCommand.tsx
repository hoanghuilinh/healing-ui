"use client"

import { Tabs } from "@base-ui/react/tabs"
import { useSyncExternalStore } from "react"

import { CodeBlock } from "@/components/DocSection"

// Lệnh chạy gói (shadcn CLI) hoặc thêm gói vào dự án, theo trình quản lý gói: pnpm, npm, yarn, bun.
// Chọn một lần là mọi khối trên site đổi theo (lưu localStorage hui:pm).

const MANAGERS = ["pnpm", "npm", "yarn", "bun"] as const
type Manager = (typeof MANAGERS)[number]

const RUNNER: Record<Manager, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
}

const ADD: Record<Manager, string> = {
  pnpm: "pnpm add",
  npm: "npm install",
  yarn: "yarn add",
  bun: "bun add",
}

const KEY = "hui:pm"
const EVENT = "hui:pm-change"

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener("storage", cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener("storage", cb)
  }
}

function read(): Manager {
  const v = localStorage.getItem(KEY)
  return MANAGERS.includes(v as Manager) ? (v as Manager) : "pnpm"
}

type PackageCommandProps =
  /** Phần sau trình chạy, ví dụ "shadcn@latest add @healing/button". */
  | { command: string; packages?: undefined }
  /** Tên các gói cần thêm, ví dụ "react-hook-form zod". */
  | { packages: string; command?: undefined }

export function PackageCommand({ command, packages }: PackageCommandProps) {
  const pm = useSyncExternalStore(subscribe, read, () => "pnpm" as Manager)

  function choose(v: unknown) {
    if (!MANAGERS.includes(v as Manager)) return
    localStorage.setItem(KEY, v as string)
    window.dispatchEvent(new Event(EVENT))
  }

  return (
    <Tabs.Root
      value={pm}
      onValueChange={choose}
      className="flex flex-col gap-xs"
    >
      <Tabs.List aria-label="Trình quản lý gói" className="flex gap-xs text-sm">
        {MANAGERS.map((m) => (
          <Tabs.Tab
            key={m}
            value={m}
            className="rounded-md px-md py-xs font-mono text-tertiary hover:text-primary focus-visible:shadow-focus-ring focus-visible:outline-none data-active:bg-secondary data-active:text-primary"
          >
            {m}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {MANAGERS.map((m) => (
        <Tabs.Panel key={m} value={m}>
          <CodeBlock
            code={
              packages ? `${ADD[m]} ${packages}` : `${RUNNER[m]} ${command}`
            }
          />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}

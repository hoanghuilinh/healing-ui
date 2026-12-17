"use client"

import * as React from "react"

import { SearchBar } from "@/registry/healing/ui/search-bar"

const FRUITS = ["Apple", "Banana", "Cherry", "Durian", "Mango", "Orange", "Papaya"]

/** Gõ để lọc; Cancel hoặc mũi tên xoá chữ. */
export function FilterDemo({ platform }: { platform: "ios" | "android" }) {
  const [q, setQ] = React.useState("")
  const items = FRUITS.filter((f) => f.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="w-full max-w-(--width-sm) overflow-hidden rounded-xl inset-ring inset-ring-(--color-border-secondary)">
      <SearchBar platform={platform} value={q} onValueChange={setQ} onVoiceInput={() => {}} searchLabel={`Tìm trái cây (${platform})`} />
      <ul className="flex flex-col px-2xl pb-xl text-md text-secondary" aria-live="polite">
        {items.map((f) => (
          <li key={f} className="py-md">
            {f}
          </li>
        ))}
        {items.length === 0 ? <li className="py-md text-tertiary">Không có kết quả</li> : null}
      </ul>
    </div>
  )
}

/** Ba trạng thái Figma đặt tĩnh bằng prop active. */
export function StatesDemo() {
  return (
    <div className="grid w-full gap-xl desktop:grid-cols-2">
      {(["ios", "android"] as const).map((platform) => (
        <div key={platform} className="flex flex-col gap-md">
          <SearchBar platform={platform} onVoiceInput={() => {}} searchLabel={`${platform} placeholder`} />
          <SearchBar platform={platform} defaultValue="Value" onVoiceInput={() => {}} searchLabel={`${platform} filled`} />
          <SearchBar platform={platform} defaultValue="Value" active searchLabel={`${platform} focused`} />
        </div>
      ))}
    </div>
  )
}

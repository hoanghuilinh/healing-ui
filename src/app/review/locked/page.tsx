"use client"

import * as React from "react"

import { CASES, PARTS } from "./cases"
import { POPUPS } from "./popups"

// Trang thử của tests/locked.spec.ts: mỗi component nhận `disabled` được vẽ hai bản, bản thường và bản khoá, để đo bốn điều:
// khoá thì trông khác bản thường, chữ bên trong không mờ hai lần, trỏ hay nhấn vào không đổi gì, và nút đang giữ focus lúc bị
// khoá trông y như nút khoá.

function Pair({ name }: { name: string }) {
  const [locked, setLocked] = React.useState(false)
  const draw = CASES[name]
  if (!draw) return null
  return (
    <section aria-label={name} className="flex min-w-0 flex-col gap-md">
      <h2 className="text-xs text-tertiary">{name}</h2>
      <div className="grid grid-cols-2 gap-xl">
        {/* Test gửi "lock" vào đây để khoá đúng lúc người dùng đang đứng ở nút. */}
        <div
          data-free={name}
          data-part={PARTS[name]}
          className="min-w-0"
          ref={(box) => {
            const lock = () => setLocked(true)
            box?.addEventListener("lock", lock)
            return () => box?.removeEventListener("lock", lock)
          }}
        >
          {draw(locked)}
        </div>
        <div data-locked={name} data-part={PARTS[name]} className="min-w-0">
          {draw(true)}
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      <div className="flex flex-wrap gap-xl">
        {Object.entries(POPUPS).map(([name, node]) => (
          <div key={name} data-popup={name}>
            {node}
          </div>
        ))}
      </div>
      <div className="grid gap-4xl desktop:grid-cols-2">
        {Object.keys(CASES).map((name) => (
          <Pair key={name} name={name} />
        ))}
      </div>
    </div>
  )
}

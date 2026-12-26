"use client"

import * as React from "react"

import type { Cases } from "./cases"
import { CHARTS } from "./charts"
import { DATES } from "./dates"
import { LISTS } from "./lists"

// Trang thử của tests/empty-data.spec.ts: component nhận danh sách lúc chưa có gì, có một phần tử, toàn số 0, ô trống. Dữ liệu
// thật hay ở đúng lúc này: đang tải, vừa tạo tài khoản, lọc không ra kết quả.

/** Giữ lỗi của từng ca ở trong ca đó, để một component hỏng không che các component khác. */
class Guard extends React.Component<
  { children: React.ReactNode },
  { error?: Error }
> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    return this.state.error ? (
      <pre data-crashed className="text-sm whitespace-pre-wrap">
        {String(this.state.error.stack)}
      </pre>
    ) : (
      <React.Suspense fallback={null}>{this.props.children}</React.Suspense>
    )
  }
}

const ALL: Cases = { ...CHARTS, ...LISTS, ...DATES }

export default function Page() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      {Object.entries(ALL).map(([component, cases]) => (
        <section
          key={component}
          aria-label={component}
          className="flex flex-col gap-xl border-t border-secondary pt-xl"
        >
          <h2 className="text-sm font-semibold">{component}</h2>
          <div className="grid gap-4xl tablet:grid-cols-2 desktop:grid-cols-4">
            {Object.entries(cases).map(([name, node]) => (
              <div key={name} className="flex min-w-0 flex-col gap-md">
                <p className="text-xs text-tertiary">{name}</p>
                <div data-case={`${component} · ${name}`} className="min-w-0">
                  <Guard>{node}</Guard>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

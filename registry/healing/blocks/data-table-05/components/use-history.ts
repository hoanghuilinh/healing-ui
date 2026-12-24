"use client"

import * as React from "react"

// Nhớ từng lần đổi để hoàn tác và làm lại. message báo việc vừa xảy ra, đặt trong một vùng role="status" cho trình đọc màn hình.

type Step<T> = { value: T; what: string }
type State<T> = {
  past: readonly Step<T>[]
  value: T
  future: readonly Step<T>[]
  message: string
}

/** Số lần đổi nhớ được. */
const LIMIT = 100

export type History<T> = ReturnType<typeof useHistory<T>>

export function useHistory<T>(initial: T) {
  const [{ past, value, future, message }, setState] = React.useState<State<T>>(
    { past: [], value: initial, future: [], message: "All changes saved" }
  )

  /** what: việc vừa làm, ví dụ "price of Oak lounge chair". */
  function change(update: (value: T) => T, what: string) {
    setState(({ past, value }) => ({
      past: [...past, { value, what }].slice(-LIMIT),
      value: update(value),
      future: [],
      message: `Saved: ${what}`,
    }))
  }

  function undo() {
    setState((state) => {
      const step = state.past.at(-1)
      if (!step) return state
      return {
        past: state.past.slice(0, -1),
        value: step.value,
        future: [{ ...step, value: state.value }, ...state.future],
        message: `Undone: ${step.what}`,
      }
    })
  }

  function redo() {
    setState((state) => {
      const [step, ...future] = state.future
      if (!step) return state
      return {
        past: [...state.past, { ...step, value: state.value }],
        value: step.value,
        future,
        message: `Redone: ${step.what}`,
      }
    })
  }

  return {
    value,
    message,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    change,
    undo,
    redo,
  }
}

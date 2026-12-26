"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  toast,
  Toaster,
  ToastView,
  type ToastPromiseOptions,
} from "@/registry/healing/ui/toast"

/** Trang thử toast.loading, toast.promise: việc chạy xong lúc nào do hai nút Finish, Fail quyết. */

let job: { resolve: (value: unknown) => void; reject: (e: Error) => void }
let held: string | number

const start = () =>
  new Promise<unknown>((resolve, reject) => {
    job = { resolve, reject }
  })
const hold = () => {
  held = toast.loading("Uploading…")
}
const nextFrame = (run: () => unknown) => requestAnimationFrame(() => run())

const SIZES = ["sm", "md", "lg"] as const

export default function ToastPromiseReview() {
  const [result, setResult] = React.useState("")

  const save = (options?: Partial<ToastPromiseOptions<unknown>>) =>
    toast.promise(start(), {
      loading: "Saving…",
      success: (value) => `Saved ${value}`,
      error: (reason) => ({
        title: `Not saved: ${(reason as Error).message}`,
        action: { label: "Retry", onClick: () => save() },
      }),
      ...options,
    })

  const cases: Record<string, () => unknown> = {
    Save: () => save(),
    "Save and wait": async () => {
      try {
        setResult(`value ${await save()}`)
      } catch (reason) {
        setResult(`caught ${(reason as Error).message}`)
      }
    },
    "Save quietly": () => save({ success: undefined }),
    "Save with one id": () => save({ id: "save" }),
    "Dismiss that id": () => toast.dismiss("save"),
    "Dismiss all": () => toast.dismiss(),
    "Dismiss that id, save again": () => {
      toast.dismiss("save")
      nextFrame(() => save({ id: "save" }))
    },
    "Dismiss all, save again": () => {
      toast.dismiss()
      nextFrame(() => save({ id: "save" }))
    },
    "Save with elements": () =>
      save({ loading: <b>Saving…</b>, success: <b>Saved</b> }),
    "Save large": () =>
      save({
        size: "lg",
        variant: "stroke",
        duration: 9000,
        loading: { title: "Saving…", description: "About ten seconds left." },
        success: { title: "Saved", description: "Everyone can see it now." },
      }),
    "Save some": () =>
      save({ success: { title: "Saved 2 of 3", intent: "warning" } }),
    "Throw at once": () =>
      toast.promise(
        () => {
          throw new Error("no file")
        },
        {
          loading: "Reading…",
          error: (reason) => `Can't read: ${(reason as Error).message}`,
        }
      ),
    "Server error": () =>
      toast.promise(
        () => Promise.resolve(new Response(null, { status: 500 })),
        {
          loading: "Sending…",
          success: "Sent",
          error: (reason) => `Server said ${(reason as Response).status}`,
        }
      ),
    "Start by hand": hold,
    "End by hand": () => toast.success("Uploaded", { id: held }),
    "Plain toast": () => {
      const id = toast("Copied", {
        onDismiss: (item) => setResult(`closed ${item.id === id}`),
        onAutoClose: (item) => setResult(`hidden ${item.id === id}`),
      })
    },
  }

  return (
    <div className="flex flex-col gap-4xl p-4xl">
      <Toaster />
      <h1 className="text-lg font-semibold text-primary">Toast: loading</h1>
      <div className="flex flex-wrap gap-md">
        {Object.entries(cases).map(([name, run]) => (
          <Button key={name} hierarchy="secondary" onClick={() => void run()}>
            {name}
          </Button>
        ))}
      </div>
      <div className="flex gap-md">
        <Button onClick={() => job.resolve(3)}>Finish</Button>
        <Button
          hierarchy="secondary-brand"
          onClick={() => job.reject(new Error("offline"))}
        >
          Fail
        </Button>
      </div>
      <output className="text-sm text-secondary">{result}</output>
      <div
        data-case="views"
        className="grid grid-cols-1 gap-xl tablet:grid-cols-2 desktop:grid-cols-4"
      >
        {(["filled", "dark", "light", "stroke"] as const).map((variant) => (
          <div key={variant} className="flex flex-col gap-md">
            {SIZES.map((size) => (
              <ToastView
                key={size}
                loading
                variant={variant}
                size={size}
                title="Saving…"
                description="About ten seconds left."
                onClose={() => {}}
              />
            ))}
          </div>
        ))}
      </div>
      <div data-case="no icon" className="max-w-100">
        <ToastView loading icon={false} title="Saving…" />
      </div>
    </div>
  )
}

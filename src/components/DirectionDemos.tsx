"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  DirectionProvider,
  useDirection,
} from "@/registry/healing/ui/direction"
import { Slider } from "@/registry/healing/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

function Readout() {
  const direction = useDirection()
  return (
    <p className="text-sm text-tertiary" data-testid="direction-readout">
      useDirection(): {direction}
    </p>
  )
}

/** Đổi ltr, rtl: mũi tên của Tabs và Slider đổi chiều theo hướng chữ. */
export function DirectionDemo() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("rtl")
  return (
    <div className="flex flex-col gap-2xl">
      <Button
        size="sm"
        hierarchy="secondary"
        className="self-start"
        onClick={() => setDir(dir === "rtl" ? "ltr" : "rtl")}
      >
        Switch to {dir === "rtl" ? "ltr" : "rtl"}
      </Button>
      <DirectionProvider direction={dir}>
        <div
          dir={dir}
          data-testid="direction-demo"
          className="flex max-w-96 flex-col gap-2xl"
        >
          <Tabs defaultValue="overview">
            <TabsList aria-label="Sections">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
            </TabsList>
          </Tabs>
          <Slider defaultValue={40} aria-label="Volume" />
          <Readout />
        </div>
      </DirectionProvider>
    </div>
  )
}

"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Slider } from "@/registry/healing/ui/slider"

/** Trang thử của tests/slider-vertical.spec.ts: thanh trượt dọc. */

const CASES: Record<string, React.ReactNode> = {
  sm: <Slider orientation="vertical" defaultValue={25} aria-label="Volume" />,
  md: (
    <Slider
      orientation="vertical"
      size="md"
      thumbStyle="dot"
      defaultValue={75}
      aria-label="Volume"
    />
  ),
  tall: (
    <Slider
      orientation="vertical"
      className="h-64"
      defaultValue={50}
      aria-label="Volume"
    />
  ),
  range: (
    <Slider
      orientation="vertical"
      defaultValue={[25, 75]}
      valueLabel="bottom"
      thumbLabels={["Lowest", "Highest"]}
    />
  ),
  ticks: (
    <Slider
      orientation="vertical"
      ticks
      step={25}
      size="md"
      tone="neutral"
      defaultValue={50}
      aria-label="Level"
    />
  ),
  text: (
    <Slider
      orientation="vertical"
      valueLabel="bottom"
      min={0}
      max={1000}
      defaultValue={1000}
      aria-label="Visits"
    />
  ),
  "text min": (
    <Slider
      orientation="vertical"
      valueLabel="bottom"
      min={-1000}
      max={0}
      defaultValue={-1000}
      aria-label="Depth"
    />
  ),
  bubble: (
    <Slider
      orientation="vertical"
      valueLabel="top-floating"
      size="md"
      min={0}
      max={1000}
      defaultValue={1000}
      formatValueLabel={(text) => `${text} visits`}
      aria-label="Visits"
    />
  ),
  disabled: (
    <Slider
      orientation="vertical"
      disabled
      defaultValue={40}
      aria-label="Volume"
    />
  ),
  empty: <Slider orientation="vertical" min={5} max={5} aria-label="Price" />,
  field: (
    <Field className="w-full">
      <FieldLabel>Brightness</FieldLabel>
      <Slider orientation="vertical" defaultValue={60} />
      <FieldDescription>For this room only.</FieldDescription>
    </Field>
  ),
}

export default function SliderVerticalReview() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      <h1 className="text-lg font-semibold text-primary">Slider: vertical</h1>
      {(["ltr", "rtl"] as const).map((dir) => (
        <div key={dir} dir={dir} className="flex flex-wrap gap-4xl">
          {Object.entries(CASES).map(([name, slider]) => (
            <figure
              key={name}
              data-case={dir === "ltr" ? name : `${name} rtl`}
              className={cn(
                "flex flex-col gap-2xl rounded-lg p-2xl inset-ring inset-ring-(--color-border-secondary)",
                name === "field" && "w-60"
              )}
            >
              {slider}
              <figcaption className="text-xs text-tertiary">{name}</figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  )
}

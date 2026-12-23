"use client"

import * as React from "react"

import type { MediaItem } from "@/registry/healing/blocks/chat-01/components/conversations"
import { MediaThumbnail } from "@/registry/healing/blocks/chat-01/components/message-media-grid"
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/registry/healing/ui/dialog"

// Xem lần lượt mọi ảnh, video của một tin, mở ngay ở ảnh vừa bấm.

export type MediaSelection = {
  title: string
  items: readonly MediaItem[]
  index: number
}

type MediaViewerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  selection: MediaSelection | null
}

export function MediaViewer({
  open,
  onOpenChange,
  selection,
}: MediaViewerProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="xl">
        {selection ? <Slides {...selection} /> : null}
      </DialogContent>
    </Dialog>
  )
}

function Slides({ title, items, index }: MediaSelection) {
  const [current, setCurrent] = React.useState(index)
  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      <DialogBody className="flex flex-col gap-xl p-2xl tablet:p-3xl">
        <Carousel
          aria-label={title}
          startIndex={index}
          onSelect={setCurrent}
          className="gap-y-xl"
        >
          <CarouselContent>
            {items.map((item, i) => (
              <CarouselItem key={i} className="aspect-4/3 max-h-[70dvh]">
                {item.kind === "video" && item.src ? (
                  <video
                    src={item.src}
                    aria-label={item.alt}
                    controls
                    playsInline
                    className="size-full"
                  />
                ) : (
                  <MediaThumbnail item={item} className="object-contain" />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          {items.length > 1 ? (
            <>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators />
            </>
          ) : null}
        </Carousel>
        {/* Chữ này đã là tên của ảnh. */}
        <p aria-hidden className="text-center text-sm text-tertiary">
          {items[current]?.alt}
        </p>
      </DialogBody>
    </>
  )
}

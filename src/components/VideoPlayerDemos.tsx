"use client"

import { VideoPlayer, type VideoPlayerSize } from "@/registry/healing/ui/video-player"

/** Video mẫu 12 giây (một ngày trên đồi, nhạc nền nhỏ) kèm phụ đề tiếng Việt. */
export function VideoDemo({
  size = "md",
  label = `Video mẫu, cỡ ${size}`,
  captions = true,
  thumbnails = false,
}: {
  size?: VideoPlayerSize
  label?: string
  captions?: boolean
  thumbnails?: boolean
}) {
  return (
    <VideoPlayer
      size={size}
      label={label}
      src="/examples/sample-video.webm"
      poster="/examples/sample-video-poster.jpg"
      preload="metadata"
      thumbnails={thumbnails ? "/examples/sample-video-thumbnails.vtt" : undefined}
    >
      {captions ? <track kind="captions" src="/examples/sample-video.vtt" srcLang="vi" label="Tiếng Việt" /> : null}
    </VideoPlayer>
  )
}

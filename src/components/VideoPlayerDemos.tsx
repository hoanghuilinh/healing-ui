"use client"

import { VideoPlayer, type VideoPlayerSize } from "@/registry/healing/ui/video-player"

/** Video mẫu 12 giây (dải màu, tiếng nền nhỏ) kèm phụ đề tiếng Việt. */
export function VideoDemo({ size = "md", captions = true }: { size?: VideoPlayerSize; captions?: boolean }) {
  return (
    <VideoPlayer
      size={size}
      label={`Video mẫu, cỡ ${size}`}
      src="/examples/sample-video.webm"
      poster="/examples/sample-video-poster.jpg"
      preload="metadata"
    >
      {captions ? <track kind="captions" src="/examples/sample-video.vtt" srcLang="vi" label="Tiếng Việt" /> : null}
    </VideoPlayer>
  )
}

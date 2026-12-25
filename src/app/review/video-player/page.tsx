"use client"

import {
  VideoPlayer,
  type VideoPlayerProps,
} from "@/registry/healing/ui/video-player"

/**
 * Video player ở các trường hợp trang docs không có: ảnh xem trước tính bằng hàm, ảnh hỏng, khung hẹp, không phụ đề.
 * tests/video-player.spec.ts chạy trên trang này.
 */
const VIDEO = {
  src: "/examples/sample-video.webm",
  poster: "/examples/sample-video-poster.jpg",
  preload: "metadata",
} as const

/** Ô của giây đó trong ảnh ghép 4 cột. */
const tile = (seconds: number) =>
  `/examples/sample-video-thumbnails.jpg#xywh=${(seconds % 4) * 320},${Math.floor(seconds / 4) * 180},320,180`

function Player({
  captions = true,
  ...props
}: Omit<VideoPlayerProps, "src" | "poster" | "preload"> & {
  captions?: boolean
}) {
  return (
    <VideoPlayer {...VIDEO} {...props}>
      {captions ? (
        <track
          kind="captions"
          src="/examples/sample-video.vtt"
          srcLang="vi"
          label="Tiếng Việt"
        />
      ) : null}
    </VideoPlayer>
  )
}

export default function VideoPlayerReview() {
  return (
    <main className="flex flex-col items-start gap-4xl p-4xl">
      <h1 className="text-lg font-semibold">Video player</h1>
      <Player label="Lớn" size="lg" thumbnails={tile} />
      <Player
        label="Từng ảnh"
        thumbnails={(seconds) =>
          seconds < 6 ? "/examples/sample-video-poster.jpg" : undefined
        }
      />
      <Player
        label="Ảnh hỏng"
        thumbnails={() => "/examples/khong-co.jpg#xywh=0,0,160,90"}
      />
      <Player label="Không có ảnh" />
      <div className="w-full max-w-[300px]">
        <Player label="Hẹp" thumbnails={tile} captions={false} />
      </div>
      <Player label="Nhỏ" size="sm" />
      <Player label="Không thanh" showActionsBar={false} />
    </main>
  )
}

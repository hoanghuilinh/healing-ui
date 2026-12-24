"use client"

import * as React from "react"
import {
  AirplayIcon,
  ArrowsExpandDiagonalIcon,
  ArrowsReduceDiagonalIcon,
  ClosedCaptionsIcon,
  MediaPauseIcon,
  MediaPlayIcon,
  VolumeDownIcon,
  VolumeUpIcon,
  VolumeXmarkIcon,
} from "@healing-icons/react/fill"
import { ClosedCaptionsIcon as ClosedCaptionsOutlineIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import { Slider } from "@/registry/healing/ui/slider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Video player 9264:576771, Video action 13400:687, .Video action button, .Video actions bar (docs/mapping/video-player.md).
// Hành vi: thẻ video gốc, điều khiển tự dựng (không thêm thư viện); Space hoặc K phát, dừng; M tắt tiếng;
// F toàn màn hình; mũi tên trái, phải tua 5 giây khi focus ở thanh tiến độ.

type VideoPlayerSize = "sm" | "md" | "lg"

const WIDTH: Record<VideoPlayerSize, string> = {
  sm: "max-w-[320px]",
  md: "max-w-[560px]",
  lg: "max-w-[720px]",
}

// Thanh điều khiển: lề theo size (Figma .Video actions bar), nền gradient overlay-scrim: chữ và nút nằm ở nửa dưới,
// chỗ lớp phủ đã đen ít nhất 60%, nên vẫn đọc được khi video có cảnh trắng.
// Tương phản cao: nền Canvas đặc nên lề trên bằng lề dưới, không che video.
// Khung hẹp (điện thoại): md dưới 448, lg dưới 512 bớt lề để thanh tiến độ còn chỗ.
const BAR: Record<VideoPlayerSize, string> = {
  sm: "gap-xxs px-xs pt-4xl pb-xs forced-colors:pt-xs",
  md: "gap-xxs px-3xl pt-6xl pb-2xl @max-md:px-xl @max-md:pb-xl forced-colors:pt-2xl forced-colors:@max-md:pt-xl",
  lg: "gap-xs px-5xl pt-7xl pb-4xl @max-lg:gap-xxs @max-lg:px-xl @max-lg:pt-6xl @max-lg:pb-xl forced-colors:pt-4xl forced-colors:@max-lg:pt-xl",
}

const SPEEDS = [1, 1.25, 1.5, 2, 0.5] as const

function formatTime(seconds: number) {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`
}

type VideoActionButtonProps = React.ComponentProps<"button"> & {
  /** Tên đọc và chữ tooltip. */
  label: string
  /** Phím tắt hiện trong tooltip (Figma .Video action tooltip badge), ví dụ "Space". */
  shortcut?: string
}

/** Nút 32 trên video (Figma .Video action button): icon 16 trắng, hover nền overlay-ghost, focus vòng inverse, tooltip kính tối ở trên. */
function VideoActionButton({ label, shortcut, className, children, ...props }: VideoActionButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={label}
            aria-keyshortcuts={shortcut === "Space" ? "Space k" : shortcut?.toLowerCase()}
            className={cn(
              "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm p-md text-xs font-semibold text-fg-white outline-none",
              "hover:bg-overlay-ghost-hover hover:backdrop-blur-sm focus-visible:shadow-focus-ring-inverse [&>svg]:size-4",
              className
            )}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent variant="overlay" shortcut={shortcut}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

type VideoPlayerProps = Omit<React.ComponentProps<"video">, "controls" | "children" | "className"> & {
  className?: string
  /** Tên của trình phát (nhóm điều khiển), ví dụ tiêu đề video. */
  label: string
  /** sm 320 · md 560 · lg 720 (16:9, co theo khung cha). Mặc định md. sm chỉ có phát và âm lượng; lg thêm thanh âm lượng (khung từ 512 px), tốc độ. */
  size?: VideoPlayerSize
  /** Nút phát giữa khung khi đang dừng (Figma showOverlayAction). Mặc định true. */
  showOverlayAction?: boolean
  /** Thanh điều khiển dưới (Figma showActionsBar). Mặc định true. */
  showActionsBar?: boolean
  /** Phụ đề, chú thích: thẻ track (WCAG 1.2.2). Có track kind captions hoặc subtitles thì hiện nút CC. */
  children?: React.ReactNode
  /** Tên đọc các nút, cho bản dịch. */
  labels?: Partial<Record<"play" | "pause" | "mute" | "unmute" | "volume" | "seek" | "speed" | "airplay" | "fullscreen" | "exitFullscreen" | "captionsOn" | "captionsOff", string>>
}

const LABELS = {
  play: "Play",
  pause: "Pause",
  mute: "Mute",
  unmute: "Unmute",
  volume: "Volume",
  seek: "Seek",
  speed: "Playback speed",
  airplay: "AirPlay",
  fullscreen: "Full screen",
  exitFullscreen: "Exit full screen",
  captionsOn: "Turn on captions",
  captionsOff: "Turn off captions",
}

/**
 * Trình phát video (Figma Video player): khung 16:9 bo 12, viền mảnh, nút phát giữa khi dừng, thanh điều khiển dưới
 * (phát, âm lượng, thời gian, thanh tiến độ, thời gian còn lại, tốc độ, AirPlay khi trình duyệt hỗ trợ, toàn màn hình).
 */
function VideoPlayer({
  className,
  label,
  size = "md",
  showOverlayAction = true,
  showActionsBar = true,
  children,
  labels: labelsProp,
  muted: mutedProp,
  onClick,
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate,
  onLoadedMetadata,
  onDurationChange,
  onVolumeChange,
  ref,
  ...props
}: VideoPlayerProps) {
  const labels = useLabels("video-player", LABELS, labelsProp)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const videoRef = React.useRef<HTMLVideoElement>(null)
  React.useImperativeHandle(ref, () => videoRef.current!, [])
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [volume, setVolume] = React.useState(1)
  const [muted, setMuted] = React.useState(Boolean(mutedProp))
  const [speed, setSpeed] = React.useState<number>(1)
  const [fullscreen, setFullscreen] = React.useState(false)
  const [captions, setCaptions] = React.useState(false)
  const [hasCaptions, setHasCaptions] = React.useState(false)
  const [airplay, setAirplay] = React.useState(false)

  React.useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const tracks = Array.from(v.textTracks).filter((t) => t.kind === "captions" || t.kind === "subtitles")
    setHasCaptions(tracks.length > 0)
    setCaptions(tracks.some((t) => t.mode === "showing"))
    setAirplay("webkitShowPlaybackTargetPicker" in v)
    // Metadata có thể đã nạp trước khi React gắn sự kiện (trang dựng sẵn): đọc lại trạng thái hiện tại.
    if (v.readyState >= 1) setDuration(v.duration)
    setVolume(v.volume)
    setMuted(v.muted)
    setPlaying(!v.paused && !v.ended)
    const onFs = () => setFullscreen(document.fullscreenElement === rootRef.current)
    document.addEventListener("fullscreenchange", onFs)
    return () => document.removeEventListener("fullscreenchange", onFs)
  }, [])

  const toggle = React.useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) void v.play().catch(() => {})
    else v.pause()
  }, [])
  const toggleMute = React.useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted && v.volume === 0) v.volume = 0.5
  }, [])
  const toggleFullscreen = React.useCallback(() => {
    const el = rootRef.current
    if (!el) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void el.requestFullscreen?.().catch(() => {})
  }, [])
  const toggleCaptions = () => {
    const v = videoRef.current
    if (!v) return
    const next = !captions
    const tracks = Array.from(v.textTracks).filter((t) => t.kind === "captions" || t.kind === "subtitles")
    tracks.forEach((t, i) => (t.mode = next && i === 0 ? "showing" : "disabled"))
    setCaptions(next)
  }
  const cycleSpeed = () => {
    const v = videoRef.current
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length]
    if (v) v.playbackRate = next
    setSpeed(next)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    // Phím trên nút, thanh trượt để chúng tự xử lý (Space bấm nút, mũi tên đổi giá trị).
    if (target.closest("button, [role=slider], input")) return
    const key = event.key.toLowerCase()
    if (key === " " || key === "k") {
      event.preventDefault()
      toggle()
    } else if (key === "m") toggleMute()
    else if (key === "f") toggleFullscreen()
  }

  const remaining = Math.max(0, duration - time)
  const volumeIcon = muted || volume === 0 ? <VolumeXmarkIcon /> : volume < 0.5 ? <VolumeDownIcon /> : <VolumeUpIcon />

  return (
    <div
      ref={rootRef}
      data-slot="video-player"
      data-size={size}
      data-playing={playing || undefined}
      role="group"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "group/video relative aspect-video w-full overflow-hidden rounded-xl bg-(--color-black) text-fg-white",
        // Viền mảnh vẽ đè (Figma stroke hairline alpha-black-10).
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-(length:--border-width-hairline) after:border-(--color-alpha-black-10)",
        "[&:fullscreen]:max-w-[none] [&:fullscreen]:rounded-none",
        WIDTH[size],
        className
      )}
    >
      <video
        ref={videoRef}
        playsInline
        muted={mutedProp}
        className="size-full object-cover"
        onClick={(e) => {
          onClick?.(e)
          if (!e.defaultPrevented) toggle()
        }}
        onPlay={(e) => {
          setPlaying(true)
          onPlay?.(e)
        }}
        onPause={(e) => {
          setPlaying(false)
          onPause?.(e)
        }}
        onEnded={(e) => {
          setPlaying(false)
          onEnded?.(e)
        }}
        onTimeUpdate={(e) => {
          setTime(e.currentTarget.currentTime)
          onTimeUpdate?.(e)
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration)
          onLoadedMetadata?.(e)
        }}
        onDurationChange={(e) => {
          setDuration(e.currentTarget.duration)
          onDurationChange?.(e)
        }}
        onVolumeChange={(e) => {
          setVolume(e.currentTarget.volume)
          setMuted(e.currentTarget.muted)
          onVolumeChange?.(e)
        }}
        {...props}
      >
        {children}
      </video>

      {showOverlayAction && !playing ? (
        // Figma .Video overlay action: phủ overlay-veil (đen 10%), nút tròn 64 kiểu overlay như Button.
        // Lớp phủ không nhận chuột: bấm vào đâu trên hình cũng là bấm vào video, như lúc đang phát.
        <div data-slot="video-overlay" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-overlay-veil">
          <button
            type="button"
            aria-label={labels.play}
            onClick={toggle}
            className={cn(buttonVariants({ hierarchy: "overlay", size: null }), "pointer-events-auto size-16 rounded-full [&>svg]:size-5")}
          >
            <MediaPlayIcon aria-hidden />
          </button>
        </div>
      ) : null}

      {showActionsBar ? (
        <div className="@container absolute inset-x-0 bottom-0">
          <div
            data-slot="video-actions-bar"
            className={cn(
              "flex items-center bg-(image:--gradient-overlay-scrim) forced-colors:bg-[Canvas]",
              "transition-opacity duration-200 motion-reduce:transition-none",
              // Đang phát: ẩn khi không rê chuột, hiện lại khi rê hoặc focus vào trong (Figma A11y: điều khiển hiện khi focus).
              playing && "opacity-0 group-hover/video:opacity-100 group-focus-within/video:opacity-100",
              BAR[size]
            )}
          >
            <VideoActionButton label={playing ? labels.pause : labels.play} shortcut="Space" onClick={toggle}>
              {playing ? <MediaPauseIcon aria-hidden /> : <MediaPlayIcon aria-hidden />}
            </VideoActionButton>
            {size === "lg" ? (
              <div data-slot="video-volume" className="flex shrink-0 items-center rounded-sm pr-md @max-lg:pr-0">
                <VideoActionButton label={muted ? labels.unmute : labels.mute} shortcut="M" onClick={toggleMute}>
                  {React.cloneElement(volumeIcon, { "aria-hidden": true })}
                </VideoActionButton>
                <Slider
                  tone="overlay"
                  thumbAlignment="edge-client-only"
                  aria-label={labels.volume}
                  className="w-11 @max-lg:hidden"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  getValueText={(_, v) => `${Math.round(v * 100)}%`}
                  onValueChange={(v) => {
                    const el = videoRef.current
                    if (!el) return
                    el.volume = v as number
                    el.muted = (v as number) === 0
                  }}
                />
              </div>
            ) : (
              <VideoActionButton label={muted ? labels.unmute : labels.mute} shortcut="M" onClick={toggleMute}>
                {React.cloneElement(volumeIcon, { "aria-hidden": true })}
              </VideoActionButton>
            )}
            {size === "sm" ? (
              <span className="flex-1" />
            ) : (
              <div data-slot="video-progress" className={cn("flex min-w-0 flex-1 items-center gap-md", size === "lg" ? "px-md @max-lg:px-xs" : "px-xs")}>
                <span data-slot="video-time" className="shrink-0 text-xs font-semibold tabular-nums">
                  {formatTime(time)}
                </span>
                {/* Núm nằm gọn trong rãnh ở hai đầu, nên lúc 00:00 núm không chạm vào chữ số. */}
                <Slider
                  tone="overlay"
                  thumbAlignment="edge-client-only"
                  aria-label={labels.seek}
                  className="min-w-0 flex-1"
                  min={0}
                  max={duration || 1}
                  step={1}
                  largeStep={5}
                  value={Math.min(time, duration || 0)}
                  getValueText={() => `${formatTime(time)} / ${formatTime(duration)}`}
                  onValueChange={(v) => {
                    const el = videoRef.current
                    if (el) el.currentTime = v as number
                    setTime(v as number)
                  }}
                />
                <span data-slot="video-remaining" className="shrink-0 text-xs font-semibold tabular-nums @max-xs:hidden">
                  -{formatTime(remaining)}
                </span>
              </div>
            )}
            {size === "lg" ? (
              <VideoActionButton label={`${labels.speed} ${speed}×`} onClick={cycleSpeed}>
                <span aria-hidden>{speed}×</span>
              </VideoActionButton>
            ) : null}
            {hasCaptions && size !== "sm" ? (
              <VideoActionButton label={captions ? labels.captionsOff : labels.captionsOn} shortcut="C" aria-pressed={captions} onClick={toggleCaptions}>
                {captions ? <ClosedCaptionsIcon aria-hidden /> : <ClosedCaptionsOutlineIcon aria-hidden />}
              </VideoActionButton>
            ) : null}
            {airplay && size === "lg" ? (
              <VideoActionButton
                label={labels.airplay}
                onClick={() => (videoRef.current as HTMLVideoElement & { webkitShowPlaybackTargetPicker?: () => void })?.webkitShowPlaybackTargetPicker?.()}
              >
                <AirplayIcon aria-hidden />
              </VideoActionButton>
            ) : null}
            <VideoActionButton label={fullscreen ? labels.exitFullscreen : labels.fullscreen} shortcut="F" onClick={toggleFullscreen}>
              {fullscreen ? <ArrowsReduceDiagonalIcon aria-hidden /> : <ArrowsExpandDiagonalIcon aria-hidden />}
            </VideoActionButton>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { VideoActionButton, VideoPlayer, formatTime }
export type { VideoActionButtonProps, VideoPlayerProps, VideoPlayerSize }

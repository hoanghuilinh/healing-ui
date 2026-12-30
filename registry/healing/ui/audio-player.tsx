"use client"

import * as React from "react"
import MediaPauseIcon from "@healing-icons/react/fill/media-pause"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"
import VolumeUpIcon from "@healing-icons/react/fill/volume-up"
import VolumeXmarkIcon from "@healing-icons/react/fill/volume-xmark"

import { localeDigits, withLocaleDigits } from "@/registry/healing/lib/digits"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Slider } from "@/registry/healing/ui/slider"

// Audio player (docs/mapping/audio-player.md).
// Figma chỉ có Audio waveform 15448:12426 (dạng sóng cao 32, vạch 2 cách 2, màu fg-brand-primary_alt); phần còn lại dựng
// từ component có sẵn theo mô tả của set đó: thẻ audio gốc, nút phát, thanh tua có aria-valuetext "0:42 of 1:30".
// Dạng sóng vẽ từ peaks thật; không có peaks thì là Slider, không vẽ sóng giả.

const SPEEDS = [1, 1.25, 1.5, 2, 0.5] as const
/** Vạch 2 và khe 2 (Figma Audio waveform). */
const PITCH = 4

function formatTime(seconds: number, locale: string) {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return withLocaleDigits(
    h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`,
    locale
  )
}

/** Gộp hoặc giãn peaks về đúng số vạch: lấy đỉnh lớn nhất của mỗi đoạn. */
function resample(peaks: readonly number[], count: number) {
  return Array.from({ length: count }, (_, i) => {
    const from = Math.floor((i * peaks.length) / count)
    const to = Math.max(from + 1, Math.floor(((i + 1) * peaks.length) / count))
    return Math.max(...peaks.slice(from, to))
  })
}

/**
 * Đọc đỉnh sóng 0 đến 1 từ tệp âm thanh (Web Audio) ở trình duyệt. Tệp dài nên tính sẵn ở máy chủ rồi truyền peaks.
 */
async function getAudioPeaks(src: string | Blob, count = 200) {
  const data = await (typeof src === "string"
    ? (await fetch(src)).arrayBuffer()
    : src.arrayBuffer())
  const audio = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(data)
  const samples = audio.getChannelData(0)
  const size = Math.max(1, Math.floor(samples.length / count))
  const peaks = Array.from({ length: count }, (_, i) => {
    let max = 0
    for (let k = i * size; k < Math.min((i + 1) * size, samples.length); k++) {
      const v = Math.abs(samples[k]!)
      if (v > max) max = v
    }
    return max
  })
  const top = Math.max(...peaks) || 1
  return peaks.map((p) => p / top)
}

type AudioWaveformProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Đỉnh sóng từ 0 đến 1, số lượng bất kỳ (tự gộp theo bề ngang). */
  peaks: readonly number[]
  /** Phần đã phát, 0 đến 1: vạch màu brand. Mặc định 1. */
  progress?: number
}

/** Dạng sóng (Figma Audio waveform): cao 32, vạch 2 cách 2, co theo bề ngang. Hình trang trí. */
function AudioWaveform({
  peaks,
  progress = 1,
  className,
  ref,
  ...props
}: AudioWaveformProps) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const [count, setCount] = React.useState(48)
  React.useEffect(() => {
    const el = own.current
    if (!el) return
    const measure = () =>
      setCount(Math.max(1, Math.floor((el.clientWidth + 2) / PITCH)))
    measure()
    return watchSize(measure, [el])
  }, [])
  const bars = React.useMemo(
    () => (peaks.length ? resample(peaks, count) : []),
    [peaks, count]
  )
  return (
    <div
      ref={own}
      data-slot="audio-waveform"
      dir="ltr"
      aria-hidden
      className={cn(
        "flex h-8 w-full min-w-0 items-center justify-between overflow-hidden",
        className
      )}
      {...props}
    >
      {bars.map((peak, i) => (
        <span
          key={i}
          data-played={i < progress * bars.length || undefined}
          className="w-0.5 shrink-0 rounded-full bg-(--color-border-primary) data-played:bg-(--color-fg-brand-primary-alt) forced-colors:bg-[CanvasText] forced-colors:data-played:bg-[Highlight]"
          style={{ height: `${Math.max(12, Math.min(1, peak) * 100)}%` }}
        />
      ))}
    </div>
  )
}

type AudioPlayerLabels = {
  play: string
  pause: string
  seek: string
  speed: string
  mute: string
  unmute: string
  /** Chữ đọc của thanh tua, ví dụ "0:42 of 1:30". */
  position: (time: string, duration: string) => string
}

const LABELS: AudioPlayerLabels = {
  play: "Play",
  pause: "Pause",
  seek: "Seek",
  speed: "Playback speed",
  mute: "Mute",
  unmute: "Unmute",
  position: (time, duration) => `${time} of ${duration}`,
}

type AudioPlayerProps = Omit<
  React.ComponentProps<"audio">,
  "controls" | "className" | "children"
> & {
  className?: string
  /** Tên của trình phát, ví dụ tiêu đề bản ghi. */
  label: string
  /** Đỉnh sóng 0 đến 1; có thì thanh tua là dạng sóng, không có thì là Slider. */
  peaks?: readonly number[]
  /** Thời lượng (giây) khi đã biết trước, để hiện ngay mà chưa cần tải tệp. */
  duration?: number
  /** sm: nút phát 32 (tin nhắn thoại) · md: nút phát 40. Mặc định md. */
  size?: "sm" | "md"
  /** card: nền, viền, đệm 12 · plain: trần, đặt trong khung có sẵn. Mặc định card. */
  variant?: "card" | "plain"
  /** Nút đổi tốc độ. Mặc định true. */
  showSpeed?: boolean
  /** Nút tắt tiếng. Mặc định false. */
  showMute?: boolean
  /** Nút thêm ở cuối, ví dụ tải xuống. */
  actions?: React.ReactNode
  /** Thẻ track nếu có. Lời thoại nên có bản chữ đặt cạnh trình phát (WCAG 1.2.1). */
  children?: React.ReactNode
  labels?: Partial<AudioPlayerLabels>
}

/** Trình đang phát: bật một trình thì trình khác dừng. */
let current: HTMLAudioElement | null = null

/** Trình phát âm thanh, tin nhắn thoại, podcast. */
function AudioPlayer({
  label,
  peaks,
  duration: durationProp = 0,
  size = "md",
  variant = "card",
  showSpeed = true,
  showMute = false,
  actions,
  labels: labelsProp,
  className,
  children,
  muted: mutedProp,
  preload = "metadata",
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate,
  onDurationChange,
  onVolumeChange,
  onError,
  onEmptied,
  ref,
  ...props
}: AudioPlayerProps) {
  const labels = useLabels("audio-player", LABELS, labelsProp)
  const locale = useLocale()
  const audioRef = React.useRef<HTMLAudioElement>(null)
  /** Hết bài vì đã phát tới cuối. Tua tới cuối lúc đang dừng thì Firefox cũng báo ended, nhưng chỗ vừa chọn phải đứng yên. */
  const ran = React.useRef(false)
  React.useImperativeHandle(ref, () => audioRef.current!, [])
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [loaded, setLoaded] = React.useState(0)
  const [muted, setMuted] = React.useState(Boolean(mutedProp))
  const [speed, setSpeed] = React.useState<number>(1)
  const duration = loaded || durationProp

  React.useEffect(() => {
    const el = audioRef.current
    if (!el) return
    // Metadata có thể đã tải trước khi React gắn sự kiện.
    if (el.readyState >= 1 && Number.isFinite(el.duration))
      setLoaded(el.duration)
    return () => {
      if (current === el) current = null
    }
  }, [])

  // Đang phát: cập nhật theo khung hình để sóng chạy mượt (timeupdate chỉ khoảng 4 lần mỗi giây).
  React.useEffect(() => {
    if (!playing) return
    let frame = requestAnimationFrame(function tick() {
      if (audioRef.current) setTime(audioRef.current.currentTime)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const toggle = () => {
    const el = audioRef.current
    if (!el) return
    if (el.paused || el.ended) void el.play()?.catch(() => setPlaying(false))
    else el.pause()
  }
  const seek = (next: number) => {
    const el = audioRef.current
    if (el) {
      // Máy bận thì sự kiện pause tới sau cả cú tua này: hỏi thẳng xem có đang dừng không.
      if (el.paused) ran.current = false
      el.currentTime = next
    }
    setTime(next)
  }
  const cycleSpeed = () => {
    const at = SPEEDS.indexOf(speed as (typeof SPEEDS)[number])
    const next = SPEEDS[(at + 1) % SPEEDS.length]!
    if (audioRef.current) {
      audioRef.current.playbackRate = next
      // Đổi src thì trình duyệt lấy lại defaultPlaybackRate: đặt cả hai để tốc độ đã chọn còn nguyên.
      audioRef.current.defaultPlaybackRate = next
    }
    setSpeed(next)
  }

  const at = Math.min(time, duration || time)
  const valueText = labels.position(
    formatTime(at, locale),
    formatTime(duration, locale)
  )
  const small = size === "sm"
  const rate = `${localeDigits(speed, locale)}×`

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="audio-player"
      // Âm thanh chạy từ trái sang phải ở mọi ngôn ngữ, nút phát đứng đầu: cả hàng giữ nguyên trong trang viết từ phải sang trái.
      dir="ltr"
      data-size={size}
      data-playing={playing || undefined}
      className={cn(
        "flex w-full min-w-0 items-center print:break-inside-avoid",
        small ? "gap-md" : "gap-xl",
        variant === "card" &&
          "rounded-xl bg-primary p-xl shadow-xs inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
    >
      <audio
        ref={audioRef}
        preload={preload}
        muted={mutedProp}
        onPlay={(e) => {
          if (current && current !== e.currentTarget) current.pause()
          current = e.currentTarget
          // Máy bận thì sự kiện play có thể tới lúc đã dừng, thậm chí sau cả cú tua: hỏi thẳng thẻ audio.
          ran.current = !e.currentTarget.paused
          setPlaying(true)
          onPlay?.(e)
        }}
        onPause={(e) => {
          if (!e.currentTarget.ended) ran.current = false
          setPlaying(false)
          onPause?.(e)
        }}
        onEnded={(e) => {
          setPlaying(false)
          if (ran.current) seek(0)
          ran.current = false
          onEnded?.(e)
        }}
        onTimeUpdate={(e) => {
          const { currentTime, paused, ended } = e.currentTarget
          setTime(currentTime)
          // Máy không có loa: Firefox báo error rồi vẫn chạy tiếp, nút phải là nút dừng.
          setPlaying(!paused && !ended)
          onTimeUpdate?.(e)
        }}
        onDurationChange={(e) => {
          if (Number.isFinite(e.currentTarget.duration))
            setLoaded(e.currentTarget.duration)
          onDurationChange?.(e)
        }}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted)
          onVolumeChange?.(e)
        }}
        onEmptied={(e) => {
          // Đổi src khi đang phát: trình duyệt dừng mà không báo pause.
          ran.current = false
          setPlaying(false)
          setTime(0)
          setLoaded(0)
          onEmptied?.(e)
        }}
        onError={(e) => {
          setPlaying(false)
          onError?.(e)
        }}
        {...props}
      >
        {children}
      </audio>

      <IconButton
        hierarchy="primary"
        size={small ? "xs" : "md"}
        icon={playing ? <MediaPauseIcon /> : <MediaPlayIcon />}
        accessibleLabel={playing ? labels.pause : labels.play}
        onClick={toggle}
        className="rounded-full [&_svg]:text-fg-white"
      />

      {peaks?.length ? (
        // Thẻ range trong suốt phủ lên sóng: đủ phím và cử chỉ của trình duyệt.
        <div className="relative min-w-0 flex-1 rounded-xs has-focus-visible:shadow-focus-ring">
          <AudioWaveform
            peaks={peaks}
            progress={duration ? at / duration : 0}
          />
          <input
            type="range"
            suppressHydrationWarning
            min={0}
            max={duration || 1}
            step={0.1}
            value={at}
            aria-label={labels.seek}
            aria-valuetext={valueText}
            onChange={(e) => seek(Number(e.target.value))}
            onKeyDown={(e) => {
              // Bước 0,1 giây để kéo mượt; phím đi 5 giây, Page Up Down 15 giây.
              const step = {
                ArrowRight: 5,
                ArrowUp: 5,
                ArrowLeft: -5,
                ArrowDown: -5,
                PageUp: 15,
                PageDown: -15,
              }[e.key]
              if (!step) return
              e.preventDefault()
              seek(Math.min(duration, Math.max(0, at + step)))
            }}
            className="absolute inset-0 m-0 size-full cursor-pointer opacity-0"
          />
        </div>
      ) : (
        <Slider
          dir="ltr"
          aria-label={labels.seek}
          className="mx-sm min-w-0 flex-1"
          min={0}
          max={duration || 1}
          step={1}
          largeStep={15}
          value={at}
          getValueText={() => valueText}
          onValueChange={seek}
        />
      )}

      <span
        suppressHydrationWarning
        data-slot="audio-time"
        className={cn(
          "shrink-0 text-tertiary tabular-nums",
          small ? "text-xs" : "text-sm"
        )}
      >
        {/* Chưa phát: thời lượng; đang phát hoặc đã tua: thời gian hiện tại. */}
        {formatTime(at > 0 ? at : duration, locale)}
      </span>

      {showSpeed ? (
        <button
          type="button"
          suppressHydrationWarning
          aria-label={`${labels.speed} ${rate}`}
          onClick={cycleSpeed}
          className={cn(
            "inline-flex h-7 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md px-sm text-xs font-semibold text-tertiary tabular-nums outline-none",
            "bg-secondary forced-edge hover:bg-secondary-hover hover:text-tertiary-hover focus-visible:shadow-focus-ring"
          )}
        >
          {rate}
        </button>
      ) : null}
      {showMute ? (
        <IconButton
          hierarchy="tertiary"
          size="xs"
          icon={muted ? <VolumeXmarkIcon /> : <VolumeUpIcon />}
          accessibleLabel={muted ? labels.unmute : labels.mute}
          onClick={() => {
            if (audioRef.current)
              audioRef.current.muted = !audioRef.current.muted
          }}
        />
      ) : null}
      {actions}
    </div>
  )
}

export { AudioPlayer, AudioWaveform, getAudioPeaks }
export type { AudioPlayerLabels, AudioPlayerProps, AudioWaveformProps }

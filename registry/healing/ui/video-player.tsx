"use client"

import * as React from "react"
import AirplayIcon from "@healing-icons/react/fill/airplay"
import ArrowsExpandDiagonalIcon from "@healing-icons/react/fill/arrows-expand-diagonal"
import ArrowsReduceDiagonalIcon from "@healing-icons/react/fill/arrows-reduce-diagonal"
import ClosedCaptionsIcon from "@healing-icons/react/fill/closed-captions"
import MediaPauseIcon from "@healing-icons/react/fill/media-pause"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"
import VolumeDownIcon from "@healing-icons/react/fill/volume-down"
import VolumeUpIcon from "@healing-icons/react/fill/volume-up"
import VolumeXmarkIcon from "@healing-icons/react/fill/volume-xmark"
import ClosedCaptionsOutlineIcon from "@healing-icons/react/outline/closed-captions"

import { localeDigits, localePercent, withLocaleDigits } from "@/registry/healing/lib/digits"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import { Slider } from "@/registry/healing/ui/slider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Video player 9264:576771, Video action 13400:687, .Video action button, .Video actions bar, .Video timestamp indicator
// (docs/mapping/video-player.md). Hành vi: thẻ video gốc, điều khiển tự dựng (không thêm thư viện).
// Phím, ở bất kỳ đâu trong trình phát: Space hoặc K phát, dừng; M tắt tiếng; C phụ đề; F toàn màn hình; ← → tua 5 giây.
// Trên thanh trượt thì mũi tên đổi giá trị của thanh, trên nút thì Space bấm nút đó.

type VideoPlayerSize = "sm" | "md" | "lg"

/** Địa chỉ tệp WebVTT, hoặc hàm nhận giây (số nguyên) và trả về địa chỉ ảnh. Thêm #xywh=x,y,rộng,cao để lấy một ô của ảnh ghép. */
type VideoThumbnails = string | ((seconds: number) => string | undefined)

/** Bề rộng tối đa và bo góc theo size (Figma). */
const FRAME: Record<VideoPlayerSize, string> = {
  sm: "max-w-[320px] rounded-md",
  md: "max-w-[560px] rounded-md",
  lg: "max-w-[720px] rounded-xl",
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

// Phụ đề do trình duyệt vẽ dính mép dưới hình: chừa 3% chiều cao, thanh đang hiện thì nâng lên trên hàng nút.
// Vẫn để trình duyệt vẽ (không tự vẽ lại) nên cỡ chữ, màu phụ đề người dùng đặt trong máy được giữ nguyên.
const LIFT: Record<VideoPlayerSize, string> = {
  sm: "[--video-lift:40px] forced-colors:[--video-lift:44px]",
  md: "[--video-lift:56px] forced-colors:[--video-lift:68px]",
  lg: "[--video-lift:64px] forced-colors:[--video-lift:84px]",
}

/** Một hình chứa khoảng 18 dòng phụ đề (chuẩn WebVTT: mỗi dòng cao 5,33% hình). */
const CUE_LINES = 18

/** Chỗ ghi trong tệp phụ đề của những câu đã bị placeCue đổi chỗ. */
const authored = new WeakMap<TextTrackCue, Pick<VTTCue, "line" | "snapToLines" | "lineAlign">>()

/** Phụ đề viết dọc, hoặc đặt ở nửa trên để né chữ có sẵn trong phim: thanh điều khiển không che, nâng lên lại đẩy nó ra khỏi hình. */
const isClearOfBar = (cue: TextTrackCue) => {
  const { line, snapToLines } = authored.get(cue) ?? (cue as VTTCue)
  if ((cue as VTTCue).vertical) return true
  if (typeof line !== "number") return false
  // Không theo dòng thì line là phần trăm chiều cao; theo dòng thì số âm đếm từ dưới lên.
  if (!snapToLines) return line < 50
  return (line < 0 ? line + CUE_LINES : line) < CUE_LINES / 2
}

/** Chrome, Safari: cả khung phụ đề dời được bằng CSS. Firefox thì không. */
const canMoveCaptions = () => CSS.supports("selector(::-webkit-media-text-track-container)")

/**
 * Firefox: đặt lại chỗ từng câu ở đáy hình, cách đáy hoặc cách thanh điều khiển 3% chiều cao. lift là phần trăm chiều cao thanh đang
 * chiếm; thanh ẩn thì để trống, câu có chỗ ghi sẵn trong tệp về lại chỗ đó.
 */
function placeCue(cue: VTTCue, lift?: number) {
  const own = authored.get(cue) ?? { line: cue.line, snapToLines: cue.snapToLines, lineAlign: cue.lineAlign }
  authored.set(cue, own)
  if (isClearOfBar(cue)) return
  const next =
    lift === undefined && own.line !== "auto"
      ? own
      : // Firefox (tới bản 162) hiểu ngược hai giá trị canh: center mới là đáy câu nằm ở line. Bản sau có sửa thì câu chỉ thấp xuống nửa
        // chiều cao của nó, vẫn trong phần lề 3%.
        { line: Math.max(0, 97 - (lift ?? 0)), snapToLines: false, lineAlign: "center" as const }
  if (cue.line !== next.line || cue.snapToLines !== next.snapToLines) Object.assign(cue, next)
}

/** Đang phát mà không ai động tới trong khoảng này (ms) thì thanh điều khiển tự ẩn. */
const IDLE = 3000

/** Nửa núm 16 px: ở hai đầu, núm nằm gọn trong rãnh. */
const HALF = 8

// Vùng nhấn của thanh trượt cao bằng hàng nút (32), rãnh vẫn 4.
const REACH =
  "[&_[data-slot=slider-control]]:before:absolute [&_[data-slot=slider-control]]:before:inset-x-0 [&_[data-slot=slider-control]]:before:-inset-y-md"

const SPEEDS = [1, 1.25, 1.5, 2, 0.5] as const

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** Giây thành 01:05 hoặc 1:01:05, bằng chữ số của locale. */
function formatTime(seconds: number, locale = "en-US") {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return withLocaleDigits(h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`, locale)
}

/** Khung trình phát khi đang toàn màn hình: lúc đó chỉ thứ nằm trong khung mới hiện, nên tooltip mở ở đây thay vì cuối trang. */
const ScreenContext = React.createContext<HTMLElement | null>(null)

type VideoActionButtonProps = React.ComponentProps<"button"> & {
  /** Tên đọc và chữ tooltip. */
  label: string
  /** Phím tắt hiện trong tooltip (Figma .Video action tooltip badge), ví dụ "Space". */
  shortcut?: string
}

/** Nút 32 trên video (Figma .Video action button): icon 16 trắng, hover nền overlay-ghost, focus vòng inverse, tooltip kính tối ở trên. */
function VideoActionButton({ label, shortcut, className, children, ...props }: VideoActionButtonProps) {
  const screen = React.useContext(ScreenContext)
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
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:backdrop-blur-none",
              className
            )}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent variant="overlay" shortcut={shortcut} container={screen ?? undefined}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

/** Ảnh xem trước: ô 16:9 viền trắng 2 px. Ảnh ghép thì thu nhỏ rồi dời cho đúng ô nằm giữa khung. */
function VideoThumbnail({ address, width, onError }: { address: string; width: number; onError: () => void }) {
  const [src, area] = address.split("#xywh=")
  const [x = 0, y = 0, w = 0, h = 0] = area ? area.replace("pixel:", "").split(",").map(Number) : []
  const height = (width * 9) / 16
  const scale = w && h ? Math.max(width / w, height / h) : 0
  return (
    <span
      data-slot="video-preview-image"
      className="relative block overflow-hidden rounded-md bg-(--color-black) shadow-xl ring-2 ring-(--color-fg-white) after:absolute after:inset-0 after:rounded-[inherit] after:border-(length:--border-width-hairline) after:border-(--color-alpha-black-10)"
      style={{ width, height }}
    >
      {/* Ảnh ghép của nơi dùng, cắt theo ô nên không qua next/image. */}
      <picture className="contents">
        <img
          alt=""
          src={src}
          draggable={false}
          onError={onError}
          className={scale ? "absolute top-1/2 left-1/2 max-w-[none] origin-[0_0]" : "size-full object-cover"}
          style={scale ? { transform: `scale(${scale}) translate(${-x - w / 2}px, ${-y - h / 2}px)` } : undefined}
        />
      </picture>
    </span>
  )
}

/** Thanh tua: đoạn đã xem, đoạn đã tải sẵn; trỏ hoặc kéo tới đâu thì hiện ảnh và giờ ở đó (Figma .Video timestamp indicator). */
function VideoSeek({
  videoRef,
  sheetRef,
  heldRef,
  size,
  label,
  time,
  duration,
  thumbnails,
  onPreview,
  onSeek,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>
  /** Thẻ track chứa danh sách ảnh xem trước. */
  sheetRef: React.RefObject<HTMLTrackElement | null>
  /** Giây đang giữ bằng con trỏ, null khi không kéo. */
  heldRef: React.RefObject<number | null>
  size: VideoPlayerSize
  label: string
  time: number
  duration: number
  thumbnails?: VideoThumbnails
  /** Sắp cần ảnh xem trước. */
  onPreview: () => void
  onSeek: (seconds: number) => void
}) {
  const locale = useLocale()
  const ownRef = React.useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = React.useState(0)
  const [sheet, setSheet] = React.useState<{ of?: VideoThumbnails; list: { start: number; address: string }[] }>({ list: [] })
  const [broken, setBroken] = React.useState<string>()
  const [at, setAt] = React.useState<{ x: number; center: number; width: number; seconds: number } | null>(null)

  React.useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const read = () => {
      const { buffered, currentTime } = video
      // Tua qua lại thì có nhiều đoạn rời nhau: chỉ vẽ đoạn chứa chỗ đang xem.
      let end = 0
      for (let i = 0; i < (buffered?.length ?? 0); i++)
        if (buffered.start(i) - 0.25 <= currentTime && currentTime <= buffered.end(i) + 0.25) end = buffered.end(i)
      setLoaded(end)
    }
    const events = ["progress", "timeupdate", "seeked", "emptied"] as const
    for (const type of events) video.addEventListener(type, read)
    return () => {
      for (const type of events) video.removeEventListener(type, read)
    }
  }, [videoRef])

  React.useEffect(() => {
    const track = sheetRef.current
    if (!track) return
    const read = () =>
      setSheet({
        of: thumbnails,
        // Địa chỉ ảnh trong tệp tính theo chỗ đặt tệp, không theo trang.
        list: Array.from(track.track.cues ?? [], (cue) => ({
          start: cue.startTime,
          address: new URL((cue as VTTCue).text.split("\n")[0]!.trim(), track.src).href,
        })),
      })
    if (track.track.cues?.length) read()
    track.addEventListener("load", read)
    return () => track.removeEventListener("load", read)
  }, [sheetRef, thumbnails])

  /** Con trỏ ở x là giây bao nhiêu. Khung xem trước đứng giữa chỗ đó, nhưng không ra ngoài khung hình. */
  function aim(clientX: number) {
    const own = ownRef.current!.getBoundingClientRect()
    const frame = videoRef.current!.getBoundingClientRect()
    const run = own.width - HALF * 2
    const ratio = clamp((clientX - own.left - HALF) / run, 0, 1)
    const x = HALF + ratio * run
    // Khung hẹp hơn 320 không đủ cao cho ảnh: chỉ hiện giờ.
    const width = !thumbnails || frame.width < 320 ? 0 : size === "lg" && frame.width >= 512 ? 160 : 128
    const half = Math.max(width, duration < 3600 ? 88 : 116) / 2 + 8
    const center = clamp(own.left + x, frame.left + half, frame.right - half) - own.left
    setAt({ x, center, width, seconds: ratio * duration })
    onPreview()
    return ratio * duration
  }

  let image: string | undefined
  if (at?.width)
    image =
      typeof thumbnails === "function"
        ? thumbnails(Math.floor(at.seconds))
        : sheet.of === thumbnails
          ? sheet.list.filter((cue) => cue.start <= at.seconds).at(-1)?.address
          : undefined
  const file = image?.split("#")[0]

  return (
    <div
      ref={ownRef}
      data-slot="video-seek"
      className={cn("relative min-w-0 flex-1", duration > 0 && "cursor-grab active:cursor-grabbing", REACH)}
      // Slider giữ con trỏ (pointer capture) suốt lần kéo nên mọi sự kiện đều đi qua đây, kể cả khi con trỏ đã ra ngoài.
      onPointerDown={(e) => {
        if (e.button !== 0 || !duration) return
        heldRef.current = aim(e.clientX)
        onSeek(heldRef.current)
      }}
      onPointerMove={(e) => {
        if (!duration) return
        const seconds = aim(e.clientX)
        if (heldRef.current === null) return
        heldRef.current = seconds
        onSeek(seconds)
      }}
      onPointerLeave={(e) => {
        // Ngón tay: khung mất lúc nhấc tay (bên dưới).
        if (heldRef.current === null && e.pointerType !== "touch") setAt(null)
      }}
      onLostPointerCapture={(e) => {
        const last = heldRef.current
        heldRef.current = null
        // Giữ yên một lúc thì video vẫn chạy tiếp: thả ở đâu, phát từ đó.
        if (last !== null) onSeek(last)
        if (e.pointerType === "touch") setAt(null)
      }}
    >
      {/* Figma Buffering progress: trắng 30% nằm dưới rãnh trắng 30%. Chưa phát lần nào thì chưa vẽ. */}
      {time > 0 && loaded > 0 ? (
        <span
          aria-hidden
          data-slot="video-buffered"
          className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full bg-overlay-track forced-colors:hidden"
          style={{ width: loaded > duration - 0.5 ? "100%" : `calc(${HALF}px + (100% - ${HALF * 2}px) * ${loaded / duration})` }}
        />
      ) : null}
      {/* Núm nằm gọn trong rãnh ở hai đầu, nên lúc 00:00 núm không chạm vào chữ số. */}
      <Slider
        dir="ltr"
        tone="overlay"
        thumbAlignment="edge-client-only"
        aria-label={label}
        // Chưa biết dài bao nhiêu (chưa tải, hoặc phát trực tiếp) thì chưa tua được.
        disabled={!duration}
        min={0}
        max={duration || 1}
        step={1}
        largeStep={5}
        value={Math.min(time, duration)}
        getValueText={() => `${formatTime(time, locale)} / ${formatTime(duration, locale)}`}
        onValueChange={(value, { reason }) => {
          // Con trỏ: tính ở trên, đúng tới từng px thay vì nhảy từng giây. Ở đây chỉ còn phím và công cụ hỗ trợ.
          if (reason !== "drag" && reason !== "track-press") onSeek(value)
        }}
      />
      {at && duration > 0 ? (
        <div aria-hidden data-slot="video-preview" className="pointer-events-none absolute inset-0">
          <span
            data-slot="video-preview-line"
            className="absolute top-1/2 h-8 w-px -translate-1/2 bg-(--color-fg-white) opacity-30 forced-colors:bg-[CanvasText]"
            style={{ left: at.x }}
          />
          <span
            className="absolute bottom-[calc(50%+24px)] flex -translate-x-1/2 flex-col items-center gap-md"
            style={{ left: at.center }}
          >
            {image && file !== broken ? <VideoThumbnail address={image} width={at.width} onError={() => setBroken(file)} /> : null}
            <span
              data-slot="video-preview-time"
              className="flex h-4 items-center gap-xs rounded-xs bg-overlay-control px-xs text-xs font-semibold whitespace-nowrap tabular-nums backdrop-blur-lg forced-edge"
            >
              {formatTime(at.seconds, locale)}
              <span className="h-3 w-px bg-(--color-fg-white) opacity-30 forced-colors:bg-[CanvasText]" />
              <span className="opacity-85">{formatTime(duration, locale)}</span>
            </span>
          </span>
        </div>
      ) : null}
    </div>
  )
}

type VideoPlayerProps = Omit<React.ComponentProps<"video">, "controls" | "children" | "className"> & {
  className?: string
  /** Tên của trình phát (nhóm điều khiển), ví dụ tiêu đề video. */
  label: string
  /** sm 320 · md 560 · lg 720 (16:9, co theo khung cha). Mặc định md. sm chỉ có phát và âm lượng; lg thêm thanh âm lượng (khung từ 512 px), tốc độ. Toàn màn hình thì cỡ nào cũng đủ nút như lg. */
  size?: VideoPlayerSize
  /** Nút phát giữa khung khi đang dừng (Figma showOverlayAction). Mặc định true. */
  showOverlayAction?: boolean
  /** Thanh điều khiển dưới (Figma showActionsBar): đang phát mà 3 giây không động tới thì ẩn. Mặc định true. */
  showActionsBar?: boolean
  /**
   * Ảnh xem trước khi trỏ hoặc kéo trên thanh tiến độ (Figma showVideoPreview): địa chỉ tệp WebVTT, mỗi dòng là một ảnh
   * hoặc một ô của ảnh ghép (canh-phim.jpg#xywh=160,0,160,90); hoặc hàm nhận giây, trả về địa chỉ ảnh. Không truyền thì chỉ hiện giờ.
   */
  thumbnails?: VideoThumbnails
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

/** Phần chỉ có ở Safari. */
type SafariVideo = HTMLVideoElement & { webkitShowPlaybackTargetPicker?: () => void; webkitEnterFullscreen?: () => void }

const captionTracks = (video: HTMLVideoElement) =>
  Array.from(video.textTracks ?? []).filter((track) => track.kind === "captions" || track.kind === "subtitles")

/**
 * Trình phát video (Figma Video player): khung 16:9 bo 8 (lg 12), viền mảnh, nút phát giữa khi dừng, thanh điều khiển dưới
 * (phát, âm lượng, thời gian, thanh tiến độ, thời gian còn lại, tốc độ, AirPlay khi trình duyệt hỗ trợ, toàn màn hình).
 */
function VideoPlayer({
  className,
  label,
  size = "md",
  showOverlayAction = true,
  showActionsBar = true,
  thumbnails,
  children,
  labels: labelsProp,
  muted: mutedProp,
  onClick,
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate,
  onSeeked,
  onLoadedMetadata,
  onDurationChange,
  onVolumeChange,
  onRateChange,
  onEmptied,
  ref,
  ...props
}: VideoPlayerProps) {
  const labels = useLabels("video-player", LABELS, labelsProp)
  const locale = useLocale()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const videoRef = React.useRef<SafariVideo>(null)
  const barRef = React.useRef<HTMLDivElement>(null)
  const playRef = React.useRef<HTMLButtonElement>(null)
  const sheetRef = React.useRef<HTMLTrackElement>(null)
  /** Giây đang giữ trên thanh tua, null khi không kéo. */
  const heldRef = React.useRef<number | null>(null)
  /** Đang kéo mà chặng trước chưa tua xong: giây sẽ tới sau đó, null là không có. */
  const nextRef = React.useRef<number | null>(null)
  /** Ngón tay chạm lúc thanh điều khiển đang ẩn: lần chạm này chỉ để gọi thanh hiện lại. */
  const callRef = React.useRef(false)
  const idleTimer = React.useRef<number | undefined>(undefined)
  React.useImperativeHandle(ref, () => videoRef.current!, [])
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [volume, setVolume] = React.useState(1)
  const [muted, setMuted] = React.useState(Boolean(mutedProp))
  const [speed, setSpeed] = React.useState<number>(1)
  const [screen, setScreen] = React.useState<HTMLElement | null>(null)
  const [captions, setCaptions] = React.useState(false)
  const [hasCaptions, setHasCaptions] = React.useState(false)
  /** Phụ đề đang hiện không nằm ở đáy hình: để nguyên chỗ trình duyệt vẽ. */
  const [cueClear, setCueClear] = React.useState(false)
  const [awake, setAwake] = React.useState(false)
  /** Những việc máy đang dùng làm được: nút của việc không làm được thì không hiện. */
  const [can, setCan] = React.useState({ airplay: false, fullscreen: true, volume: true })

  React.useEffect(() => {
    const v = videoRef.current
    if (!v) return
    // iPhone, iPad: âm lượng chỉ chỉnh bằng nút của máy, gán volume không đổi gì.
    const probe = document.createElement("video")
    probe.volume = 0.5
    setCan({
      airplay: "webkitShowPlaybackTargetPicker" in v,
      fullscreen: document.fullscreenEnabled || "webkitEnterFullscreen" in v,
      volume: probe.volume === 0.5,
    })
    // Metadata có thể đã nạp trước khi React gắn sự kiện (trang dựng sẵn): đọc lại trạng thái hiện tại.
    if (v.readyState >= 1) setDuration(v.duration)
    setVolume(v.volume)
    setMuted(v.muted)
    setPlaying(!v.paused && !v.ended)
    const readScreen = () => setScreen(document.fullscreenElement === rootRef.current ? rootRef.current : null)
    document.addEventListener("fullscreenchange", readScreen)
    const readCues = () => {
      const showing = captionTracks(v).filter((track) => track.mode === "showing")
      setCueClear(showing.some((track) => Array.from(track.activeCues ?? []).some(isClearOfBar)))
    }
    // Phụ đề có thể đến sau (phát theo luồng), hoặc bị bật tắt ở chỗ khác (trình phát của máy).
    const readCaptions = () => {
      const tracks = captionTracks(v)
      setHasCaptions(tracks.length > 0)
      setCaptions(tracks.some((track) => track.mode === "showing"))
      for (const track of tracks) track.addEventListener("cuechange", readCues)
      readCues()
    }
    readCaptions()
    const events = ["addtrack", "removetrack", "change"] as const
    for (const type of events) v.textTracks?.addEventListener?.(type, readCaptions)
    return () => {
      document.removeEventListener("fullscreenchange", readScreen)
      for (const type of events) v.textTracks?.removeEventListener?.(type, readCaptions)
      for (const track of captionTracks(v)) track.removeEventListener("cuechange", readCues)
      window.clearTimeout(idleTimer.current)
    }
  }, [])

  // Phát trực tiếp thì độ dài là vô hạn: không có gì để tua.
  const length = Number.isFinite(duration) ? duration : 0
  const fullscreen = screen !== null
  // Toàn màn hình thì cỡ nào cũng rộng như nhau: dùng đủ thanh điều khiển của lg, để size sm vẫn tua được.
  const bar: VideoPlayerSize = fullscreen ? "lg" : size
  const idle = playing && !awake

  React.useEffect(() => {
    const v = videoRef.current
    if (!v || !captions || canMoveCaptions()) return
    const place = () => {
      const covered = showActionsBar && (!idle || rootRef.current!.matches(":has(:focus-visible)"))
      const lift = parseFloat(getComputedStyle(v).getPropertyValue("--video-lift"))
      for (const track of captionTracks(v))
        if (track.mode === "showing")
          for (const cue of Array.from(track.cues ?? []))
            placeCue(cue as VTTCue, covered ? (lift / v.clientHeight) * 100 : undefined)
    }
    const stop = watchSize(place, [v])
    // Phụ đề phát theo luồng: câu mới thêm chưa có chỗ.
    const tracks = captionTracks(v)
    for (const track of tracks) track.addEventListener("cuechange", place)
    return () => {
      stop()
      for (const track of tracks) track.removeEventListener("cuechange", place)
    }
  }, [captions, idle, bar, showActionsBar])

  function toggle() {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) void v.play()?.catch(() => undefined)
    else v.pause()
  }
  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted && v.volume === 0) v.volume = 0.5
  }
  function toggleFullscreen() {
    const root = rootRef.current
    if (!root) return
    if (document.fullscreenElement === root) void document.exitFullscreen()
    else if (root.requestFullscreen) void root.requestFullscreen().catch(() => undefined)
    // iPhone chỉ cho mở toàn màn hình bằng trình phát của máy.
    else videoRef.current?.webkitEnterFullscreen?.()
  }
  function toggleCaptions() {
    const v = videoRef.current
    if (!v) return
    captionTracks(v).forEach((track, i) => (track.mode = !captions && i === 0 ? "showing" : "disabled"))
  }
  function cycleSpeed() {
    const v = videoRef.current
    if (v) v.playbackRate = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length]!
  }
  function seek(seconds: number) {
    const v = videoRef.current
    if (!v) return
    // Có chỗ mới thì trình duyệt bỏ dở chặng đang tua: kéo nhanh thì không hình nào kịp hiện. Nên còn kéo thì xong chặng này
    // mới tới chỗ con trỏ đang đứng (onSeeked); thả ra thì tới thẳng.
    nextRef.current = heldRef.current !== null && v.seeking ? seconds : null
    if (nextRef.current === null && Math.abs(v.currentTime - seconds) > 0.01) v.currentTime = seconds
    setTime(seconds)
  }

  /** Hiện thanh điều khiển, rồi hẹn giờ ẩn. */
  function wake() {
    setAwake(true)
    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => setAwake(false), IDLE)
  }
  function onPointer(e: React.PointerEvent) {
    if (e.type === "pointerdown") callRef.current = e.pointerType !== "mouse" && idle && showActionsBar
    // Chờ hết lần chạm (onClick) mới hiện: hiện ngay thì cú bấm rơi trúng nút vừa hiện ra dưới ngón tay.
    if (callRef.current) return
    wake()
    // Chuột còn ở trên thanh, hoặc ngón tay còn giữ thanh: chưa hẹn giờ ẩn.
    if (barRef.current?.contains(e.target as Node) && (e.pointerType === "mouse" || e.buttons > 0)) window.clearTimeout(idleTimer.current)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // Có phím phụ là phím tắt của trình duyệt (Ctrl F tìm, Ctrl C chép).
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    const target = event.target as HTMLElement
    const key = event.key.toLowerCase()
    // Space trên nút là bấm nút đó, mũi tên trên nút là cuộn trang. Thanh trượt tự giữ phím mũi tên của nó.
    if ((key === " " || key.startsWith("arrow")) && target.closest("button")) return
    const run = {
      " ": toggle,
      k: toggle,
      m: toggleMute,
      c: hasCaptions ? toggleCaptions : undefined,
      f: can.fullscreen ? toggleFullscreen : undefined,
      arrowleft: length ? () => seek(clamp(time - 5, 0, length)) : undefined,
      arrowright: length ? () => seek(clamp(time + 5, 0, length)) : undefined,
    }[key]
    if (!run) return
    event.preventDefault()
    // Giữ phím thì chỉ tua là lặp lại, không bật tắt liên tục.
    if (event.repeat && !key.startsWith("arrow")) return
    run()
    wake()
  }

  // Cùng làm tròn xuống giây: đã xem và còn lại cộng đúng bằng độ dài.
  const remaining = Math.max(0, Math.floor(length) - Math.floor(time))
  const VolumeIcon = muted || volume === 0 ? VolumeXmarkIcon : volume < 0.5 ? VolumeDownIcon : VolumeUpIcon

  const player = (
    <div
      ref={rootRef}
      data-slot="video-player"
      data-size={size}
      data-playing={playing || undefined}
      data-idle={idle || undefined}
      role="group"
      aria-label={label}
      // Bấm vào hình thì khung nhận focus, để phím tắt chạy ngay sau đó. Không thêm chỗ dừng cho phím Tab.
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onPointerDown={onPointer}
      onPointerMove={onPointer}
      onPointerUp={onPointer}
      onPointerCancel={onPointer}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setAwake(false)
      }}
      onClick={() => {
        if (callRef.current) wake()
      }}
      className={cn(
        "group/video relative aspect-video w-full overflow-hidden bg-(--color-black) text-fg-white outline-none print:break-inside-avoid",
        // Viền focus của khung ẩn cùng thanh điều khiển, để không viền sáng quanh hình suốt lúc xem.
        !idle && "focus-visible:shadow-focus-ring",
        // Viền mảnh vẽ đè (Figma stroke hairline alpha-black-10).
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-(length:--border-width-hairline) after:border-(--color-alpha-black-10)",
        "[&:fullscreen]:max-w-[none] [&:fullscreen]:rounded-none",
        fullscreen && idle && "cursor-none",
        FRAME[size],
        className
      )}
    >
      <video
        ref={videoRef}
        playsInline
        muted={mutedProp}
        className={cn(
          "size-full object-cover [&::-webkit-media-text-track-container]:transition-transform [&::-webkit-media-text-track-container]:duration-200 motion-reduce:[&::-webkit-media-text-track-container]:transition-none [&::cue]:font-sans",
          // Toàn màn hình: thấy trọn hình, màn không phải 16:9 thì chừa dải đen.
          fullscreen && "object-contain",
          LIFT[bar],
          !cueClear && [
            "[&::-webkit-media-text-track-container]:-translate-y-[3%]",
            showActionsBar &&
              (idle
                ? "group-has-focus-visible/video:[&::-webkit-media-text-track-container]:-translate-y-(--video-lift)"
                : "[&::-webkit-media-text-track-container]:-translate-y-(--video-lift)"),
          ]
        )}
        onClick={(e) => {
          onClick?.(e)
          // Chạm lúc thanh đang ẩn thì chưa dừng: chạm nữa mới dừng.
          if (!e.defaultPrevented && !callRef.current) toggle()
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
        onEmptied={(e) => {
          // Đổi src giữa lúc phát: trình duyệt dừng mà không báo pause.
          setPlaying(false)
          onEmptied?.(e)
        }}
        onTimeUpdate={(e) => {
          // Đang giữ thanh tua thì núm đứng ở con trỏ, dù video vẫn chạy.
          if (heldRef.current === null) setTime(e.currentTarget.currentTime)
          onTimeUpdate?.(e)
        }}
        onSeeked={(e) => {
          if (nextRef.current !== null) seek(nextRef.current)
          onSeeked?.(e)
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
        onRateChange={(e) => {
          setSpeed(e.currentTarget.playbackRate)
          onRateChange?.(e)
        }}
        {...props}
      >
        {children}
        {typeof thumbnails === "string" ? <track key={thumbnails} ref={sheetRef} kind="metadata" src={thumbnails} /> : null}
      </video>

      {showOverlayAction && !playing ? (
        // Figma .Video overlay action: phủ overlay-veil (đen 10%), nút tròn 64 kiểu overlay như Button.
        // Lớp phủ không nhận chuột: bấm vào đâu trên hình cũng là bấm vào video, như lúc đang phát.
        <div data-slot="video-overlay" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-overlay-veil">
          <button
            type="button"
            aria-label={labels.play}
            onClick={(e) => {
              toggle()
              wake()
              // Phát rồi thì nút này mất đi: bấm bằng phím thì sang nút Pause của thanh, bằng chuột thì về khung.
              const next = e.detail === 0 ? playRef.current : null
              ;(next ?? rootRef.current)?.focus({ preventScroll: true, focusVisible: e.detail === 0 } as FocusOptions)
            }}
            className={cn(buttonVariants({ hierarchy: "overlay", size: null }), "pointer-events-auto size-16 rounded-full [&>svg]:size-5")}
          >
            <MediaPlayIcon aria-hidden />
          </button>
        </div>
      ) : null}

      {showActionsBar ? (
        // Hàng nút và thanh tua đi từ trái sang phải ở mọi ngôn ngữ, như chiều chạy của hình.
        <div dir="ltr" className="@container absolute inset-x-0 bottom-0">
          <div
            ref={barRef}
            data-slot="video-actions-bar"
            className={cn(
              "flex items-center bg-(image:--gradient-overlay-scrim) forced-colors:bg-[Canvas]",
              "transition-opacity duration-200 motion-reduce:transition-none",
              // Ẩn thì cũng không nhận chạm, để ngón tay không bấm trúng nút không thấy. Dùng phím tới nút nào thì
              // thanh luôn hiện (Figma A11y: điều khiển hiện khi focus).
              idle &&
                "pointer-events-none opacity-0 group-has-focus-visible/video:pointer-events-auto group-has-focus-visible/video:opacity-100",
              BAR[bar]
            )}
          >
            <VideoActionButton ref={playRef} label={playing ? labels.pause : labels.play} shortcut="Space" onClick={toggle}>
              {playing ? <MediaPauseIcon aria-hidden /> : <MediaPlayIcon aria-hidden />}
            </VideoActionButton>
            {/* Khung bọc có ở mọi cỡ: vào, ra toàn màn hình mà focus đang ở nút tắt tiếng thì nút không bị dựng lại, focus còn nguyên. */}
            <div data-slot="video-volume" className={cn("flex shrink-0 items-center rounded-sm", bar === "lg" && ["pr-md @max-lg:pr-0", REACH])}>
              <VideoActionButton label={muted ? labels.unmute : labels.mute} shortcut="M" onClick={toggleMute}>
                <VolumeIcon aria-hidden />
              </VideoActionButton>
              {bar === "lg" && can.volume ? (
                <Slider
                  dir="ltr"
                  tone="overlay"
                  thumbAlignment="edge-client-only"
                  aria-label={labels.volume}
                  className="w-11 @max-lg:hidden"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  getValueText={(_, v) => localePercent(v * 100, locale)}
                  onValueChange={(v) => {
                    const el = videoRef.current
                    if (!el) return
                    el.volume = v
                    el.muted = v === 0
                  }}
                />
              ) : null}
            </div>
            {bar === "sm" ? (
              <span className="flex-1" />
            ) : (
              <div data-slot="video-progress" className={cn("flex min-w-0 flex-1 items-center gap-md", bar === "lg" ? "px-md @max-lg:px-xs" : "px-xs")}>
                <span suppressHydrationWarning data-slot="video-time" className="shrink-0 text-xs font-semibold tabular-nums">
                  {formatTime(time, locale)}
                </span>
                <VideoSeek
                  videoRef={videoRef}
                  sheetRef={sheetRef}
                  heldRef={heldRef}
                  size={bar}
                  label={labels.seek}
                  time={time}
                  duration={length}
                  thumbnails={thumbnails}
                  onPreview={() => {
                    // Lần đầu dùng tới mới tải danh sách ảnh.
                    const list = sheetRef.current?.track
                    if (list?.mode === "disabled") list.mode = "hidden"
                  }}
                  onSeek={seek}
                />
                <span suppressHydrationWarning data-slot="video-remaining" className="shrink-0 text-xs font-semibold tabular-nums @max-xs:hidden">
                  -{formatTime(remaining, locale)}
                </span>
              </div>
            )}
            {bar === "lg" ? (
              <VideoActionButton suppressHydrationWarning label={`${labels.speed} ${localeDigits(speed, locale)}×`} onClick={cycleSpeed}>
                <span aria-hidden suppressHydrationWarning>{localeDigits(speed, locale)}×</span>
              </VideoActionButton>
            ) : null}
            {hasCaptions && bar !== "sm" ? (
              <VideoActionButton label={captions ? labels.captionsOff : labels.captionsOn} shortcut="C" aria-pressed={captions} onClick={toggleCaptions}>
                {captions ? <ClosedCaptionsIcon aria-hidden /> : <ClosedCaptionsOutlineIcon aria-hidden />}
              </VideoActionButton>
            ) : null}
            {can.airplay && bar === "lg" ? (
              <VideoActionButton
                label={labels.airplay}
                onClick={() => videoRef.current?.webkitShowPlaybackTargetPicker?.()}
              >
                <AirplayIcon aria-hidden />
              </VideoActionButton>
            ) : null}
            {can.fullscreen ? (
              <VideoActionButton label={fullscreen ? labels.exitFullscreen : labels.fullscreen} shortcut="F" onClick={toggleFullscreen}>
                {fullscreen ? <ArrowsReduceDiagonalIcon aria-hidden /> : <ArrowsExpandDiagonalIcon aria-hidden />}
              </VideoActionButton>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )

  return <ScreenContext.Provider value={screen}>{player}</ScreenContext.Provider>
}

export { VideoActionButton, VideoPlayer, formatTime }
export type { VideoActionButtonProps, VideoPlayerProps, VideoPlayerSize, VideoThumbnails }

import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { VideoDemo } from "@/components/VideoPlayerDemos"
import { VIDEO_PLAYER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Video player" }

const PROPS = [
  ["label", "tên nhóm điều khiển (bắt buộc), ví dụ tiêu đề video", ""],
  ["size", "sm 320 (phát, âm lượng, toàn màn hình) · md 560 (thêm thời gian, thanh tiến độ) · lg 720 (thêm thanh âm lượng, tốc độ, AirPlay); 16:9, co theo khung cha; khung hẹp thì ẩn thanh âm lượng, rồi giờ còn lại", "md"],
  ["showOverlayAction", "nút phát 64 giữa khung khi đang dừng", "true"],
  ["showActionsBar", "thanh điều khiển dưới; đang phát thì ẩn tới khi rê chuột hoặc focus", "true"],
  ["children", "thẻ track (captions, subtitles): có thì hiện nút CC", ""],
  ["labels", "tên đọc các nút (play, pause, mute, seek, speed, fullscreen…) cho riêng video này", "theo LabelsProvider, rồi tiếng Anh"],
  ["src, poster, preload, muted…", "thuộc tính của thẻ video (trừ controls)", ""],
] as const
const PARTS = [
  ["VideoActionButton", "nút 32 trên nền tối: label (tên và tooltip), shortcut (phím tắt trong tooltip)", ""],
  ["formatTime(seconds)", "định dạng 00:00 hoặc 1:00:00", ""],
] as const

const CODE = `import { VideoPlayer } from "@/components/ui/video-player"

<VideoPlayer label="Giới thiệu sản phẩm" src="/intro.webm" poster="/intro.jpg" size="md">
  <track kind="captions" src="/intro.vtt" srcLang="vi" label="Tiếng Việt" />
</VideoPlayer>`

const COMPOSITION = `VideoPlayer (group có tên)
├── video (thẻ gốc, track phụ đề)
├── nút phát giữa (khi dừng)
└── thanh điều khiển
    ├── VideoActionButton (phát, âm lượng, tốc độ, CC, AirPlay, toàn màn hình)
    ├── Slider tone overlay (âm lượng, tiến độ)
    └── thời gian đã xem, thời gian còn lại`

const COMPARE: readonly ComparisonItem[] = [
  ["video-player", "phát video có điều khiển theo giao diện Healing."],
  ["carousel", "lướt nhiều ảnh, thẻ; không phát media."],
  ["aspect-ratio", "khung tỉ lệ cho ảnh, video nhúng (iframe) khi không cần điều khiển riêng."],
]

export default function VideoPlayerPage() {
  return (
    <ComponentDoc
      slug="video-player"
      status="Stable"
      figmaNodeId="9264-576771"
      description={
        <p>
          Trình phát video: khung 16:9 bo 12, nút phát giữa khung khi dừng, thanh điều khiển dưới (phát, âm lượng, thời gian, tiến
          độ, tốc độ, phụ đề, toàn màn hình). Dùng thẻ video gốc, không thêm thư viện.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Không tự phát có tiếng (2.2.2); có phụ đề thì thêm track captions (1.2.2), nút CC bật, tắt.</li>
          <li>Phím khi focus trong trình phát: Space hoặc K phát, dừng; M tắt tiếng; F toàn màn hình. Thanh tiến độ là slider: mũi tên tua 1 giây, PageUp, PageDown tua 5 giây; aria-valuetext đọc 00:42 / 01:30.</li>
          <li>Mỗi nút có tên đổi theo trạng thái (Play, Pause; Mute, Unmute) và tooltip kèm phím tắt. Nút trên nền tối dùng vòng focus inverse.</li>
          <li>Đang phát, thanh điều khiển ẩn khi không rê chuột nhưng hiện lại khi focus vào trong (Figma A11y).</li>
        </>
      }
      comparison={<ComparisonList current="video-player" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="sm chỉ có phát, âm lượng, toàn màn hình; md thêm thời gian và thanh tiến độ; lg thêm thanh âm lượng, tốc độ (và AirPlay trên Safari).">
            <div className="flex w-full flex-col items-start gap-4xl">
              <VideoDemo size="sm" captions={false} />
              <VideoDemo size="md" />
              <VideoDemo size="lg" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "VideoPlayer", rows: PROPS },
        { name: "Phần con khác", rows: PARTS },
      ]}
      shadcnMap={VIDEO_PLAYER_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có. Riêng Healing theo Figma.</li>}
      figmaDiff={
        <>
          <li>Figma playing là trạng thái, không phải prop: code tự đổi theo video.</li>
          <li>Ảnh xem trước khi kéo thanh tiến độ (Figma playing=true) chưa làm: cần ảnh thumbnail theo từng giây từ máy chủ.</li>
          <li>Nút AirPlay chỉ hiện trên trình duyệt hỗ trợ (Safari); nút CC chỉ hiện khi video có phụ đề.</li>
          <li>Các nút tua (fast-forward, skip), expand, collapse của .Video action button chưa đặt vào thanh: dùng VideoActionButton khi cần.</li>
        </>
      }
    />
  )
}

import {
  AudioPlayerDemo,
  AudioPlayerFileDemo,
  AudioPlayerSliderDemo,
  AudioPlayerVoiceDemo,
} from "@/components/AudioPlayerDemos"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { AUDIO_PLAYER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/audio-player")

const PROPS = [
  ["label", "tên trình phát (bắt buộc)", ""],
  ["src, preload, loop, muted…", "như thẻ audio", "preload metadata"],
  ["peaks", "đỉnh sóng 0 đến 1; không có thì là Slider", ""],
  ["duration", "thời lượng (giây) biết trước", "đọc từ tệp"],
  ["size", "sm (nút 32) · md (nút 40)", "md"],
  ["variant", "card (nền, viền, đệm 12) · plain", "card"],
  ["showSpeed", "nút tốc độ 1×, 1.25×, 1.5×, 2×, 0.5×", "true"],
  ["showMute", "nút tắt tiếng", "false"],
  ["actions", "nút thêm ở cuối", ""],
  ["children", "thẻ track (phụ đề) nếu có", ""],
  ["labels", "tên đọc các nút, chữ vị trí", "tiếng Anh"],
] as const

const PROPS_WAVE = [
  ["peaks", "đỉnh sóng 0 đến 1", ""],
  ["progress", "phần đã phát, 0 đến 1", "1"],
] as const

const CODE = `import { AudioPlayer } from "@/components/ui/audio-player"

// peaks: đỉnh sóng từ 0 đến 1, tính sẵn ở máy chủ. Không truyền thì hiện thanh trượt.
<AudioPlayer
  label="Weekly update"
  src="/audio/weekly-update.mp3"
  peaks={[0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 1, 0.8, 0.4, 0.6, 0.3, 0.1]}
  duration={84}
/>`

const COMPOSITION = `AudioPlayer (role group, có tên)
├── audio
├── IconButton phát, dừng
├── AudioWaveform + thanh tua (không có peaks: Slider)
├── thời gian
├── nút tốc độ · nút tắt tiếng
└── actions`

const COMPARE: readonly ComparisonItem[] = [
  ["audio-player", "âm thanh: tin nhắn thoại, bản ghi, podcast."],
  ["video-player", "video có hình, phụ đề."],
  ["slider", "chỉ cần thanh kéo một giá trị."],
]

export default function AudioPlayerPage() {
  return (
    <ComponentDoc
      slug="audio-player"
      status="Stable"
      figmaNodeId="15448:12426"
      description={
        <p>
          Trình phát cho tin nhắn thoại, bản ghi, podcast: nút phát, dạng sóng
          tua được, thời gian, tốc độ. Chạy trên thẻ audio gốc.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Thanh tua là slider có aria-valuetext &quot;0:42 of 1:30&quot;; mũi
            tên đi 5 giây, Page Up Down 15 giây, Home End đầu cuối.
          </li>
          <li>Dạng sóng là hình trang trí (aria-hidden).</li>
          <li>
            Tên nút phát đổi Play, Pause theo trạng thái; không tự phát khi mở
            trang.
          </li>
          <li>
            Nội dung lời nói cần bản chữ đặt cạnh trình phát (WCAG 1.2.1).
          </li>
          <li>Phát một trình thì trình khác trên trang tự dừng.</li>
        </>
      }
      comparison={<ComparisonList current="audio-player" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="waveform"
            title="Dạng sóng"
            note="peaks là đỉnh sóng 0 đến 1, tự gộp theo bề ngang."
          >
            <AudioPlayerDemo />
          </Section>
          <Section
            level={3}
            id="slider"
            title="Thanh trượt"
            note="Không có peaks: Slider thường."
          >
            <AudioPlayerSliderDemo />
          </Section>
          <Section
            level={3}
            id="voice"
            title="Tin nhắn thoại"
            note="size sm, variant plain đặt trong khung tin nhắn."
          >
            <AudioPlayerVoiceDemo />
          </Section>
          <Section
            level={3}
            id="file"
            title="Đọc sóng từ tệp"
            note="getAudioPeaks tính đỉnh sóng ở trình duyệt khi người dùng chọn tệp."
          >
            <AudioPlayerFileDemo />
          </Section>
        </>
      }
      api={[
        { name: "AudioPlayer", rows: PROPS },
        { name: "AudioWaveform", rows: PROPS_WAVE },
      ]}
      shadcnMap={AUDIO_PLAYER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Audio player.</li>
          <li>
            Ở trang viết từ phải sang trái, hàng nút, dạng sóng và thanh tua vẫn
            chạy từ trái sang phải như mọi trình phát; tên bài theo trang.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Figma chỉ có dạng sóng (Audio waveform); nút phát, thời gian, tốc độ
            dựng từ component có sẵn.
          </li>
          <li>
            Dạng sóng vẽ từ dữ liệu thật thay cho hình tĩnh; vạch chưa phát là
            border-primary.
          </li>
        </>
      }
    />
  )
}

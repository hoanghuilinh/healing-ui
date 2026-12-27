import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { VideoDemo } from "@/components/VideoPlayerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { VIDEO_PLAYER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/video-player")

const PROPS = [
  ["label", "tên nhóm điều khiển (bắt buộc), ví dụ tiêu đề video", ""],
  ["size", "sm 320 (phát, âm lượng, toàn màn hình) · md 560 (thêm thời gian, thanh tiến độ) · lg 720 (thêm thanh âm lượng, tốc độ, AirPlay); 16:9, co theo khung cha; khung hẹp thì ẩn thanh âm lượng, rồi giờ còn lại. Toàn màn hình thì mọi cỡ đều đủ nút như lg", "md"],
  ["showOverlayAction", "nút phát 64 giữa khung khi đang dừng", "true"],
  ["showActionsBar", "thanh điều khiển dưới; đang phát mà 3 giây không động tới thì ẩn", "true"],
  ["thumbnails", "ảnh xem trước khi trỏ hoặc kéo trên thanh tiến độ: địa chỉ tệp WebVTT (ảnh riêng hoặc ô của ảnh ghép #xywh=x,y,rộng,cao), hoặc hàm (seconds) => địa chỉ ảnh. Không có thì chỉ hiện giờ", ""],
  ["children", "thẻ track (captions, subtitles): có thì hiện nút CC", ""],
  ["labels", "tên đọc các nút (play, pause, mute, seek, speed, fullscreen…) cho riêng video này", "theo LabelsProvider, rồi tiếng Anh"],
  ["src, poster, preload, muted…", "thuộc tính của thẻ video (trừ controls). Phụ đề, tệp ảnh xem trước ở tên miền khác thì cần crossOrigin", ""],
] as const
const PARTS = [
  ["VideoActionButton", "nút 32 trên nền tối: label (tên và tooltip), shortcut (phím tắt trong tooltip)", ""],
  ["formatTime(seconds, locale?)", "định dạng 00:00 hoặc 1:00:00; locale đổi chữ số, ví dụ ar-EG", ""],
] as const

const CODE = `import { VideoPlayer } from "@/components/ui/video-player"

<VideoPlayer
  label="Giới thiệu sản phẩm"
  src="/intro.webm"
  poster="/intro.jpg"
  thumbnails="/intro-thumbnails.vtt"
>
  <track kind="captions" src="/intro.vtt" srcLang="vi" label="Tiếng Việt" />
</VideoPlayer>

// intro-thumbnails.vtt: mỗi đoạn một ô của ảnh ghép
// WEBVTT
//
// 00:00.000 --> 00:05.000
// intro-thumbnails.jpg#xywh=0,0,320,180
//
// 00:05.000 --> 00:10.000
// intro-thumbnails.jpg#xywh=320,0,320,180`

const COMPOSITION = `VideoPlayer (group có tên)
├── video (thẻ gốc, track phụ đề)
├── nút phát giữa (khi dừng)
└── thanh điều khiển
    ├── VideoActionButton (phát, âm lượng, tốc độ, CC, AirPlay, toàn màn hình)
    ├── Slider tone overlay (âm lượng, tiến độ kèm ảnh xem trước)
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
          Trình phát video: khung 16:9, nút phát giữa khung khi dừng, thanh điều khiển dưới (phát, âm lượng, thời gian, tiến
          độ, tốc độ, phụ đề, toàn màn hình). Dùng thẻ video gốc, không thêm thư viện.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Không tự phát có tiếng (WCAG 1.4.2). Video có lời thì cần phụ đề (WCAG 1.2.2): thêm track captions, nút CC hoặc phím C bật, tắt. Phụ đề do trình duyệt vẽ nên theo cỡ chữ, màu người dùng đặt trong máy.</li>
          <li>Phím tắt chạy khi focus ở bất kỳ đâu trong trình phát: Space hoặc K phát, dừng; M tắt tiếng; F toàn màn hình; ← → tua 5 giây. Trừ Space trên một nút (bấm nút đó) và mũi tên trên thanh trượt.</li>
          <li>Thanh tiến độ là slider: mũi tên tua 1 giây, PageUp, PageDown tua 5 giây; aria-valuetext đọc 00:42 / 01:30. Vùng nhấn cao 32. Ảnh xem trước chỉ để nhìn, trình đọc bỏ qua.</li>
          <li>Mỗi nút có tên đổi theo trạng thái (Play, Pause; Mute, Unmute) và tooltip kèm phím tắt.</li>
          <li>Đang phát, thanh điều khiển ẩn sau 3 giây không động tới. Dùng bàn phím tới nút nào thì thanh luôn hiện. Trên màn hình chạm, lần chạm đầu chỉ gọi thanh hiện lại, không bấm trúng nút không thấy.</li>
        </>
      }
      comparison={<ComparisonList current="video-player" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="sm chỉ có phát, âm lượng, toàn màn hình; md thêm thời gian và thanh tiến độ; lg thêm thanh âm lượng, tốc độ (và AirPlay trên Safari). Bật toàn màn hình thì cỡ nào cũng đủ nút như lg.">
            <div className="flex w-full flex-col items-start gap-4xl">
              <VideoDemo size="sm" captions={false} />
              <VideoDemo size="md" />
              <VideoDemo size="lg" />
            </div>
          </Section>
          <Section level={3} id="thumbnails" title="Ảnh xem trước khi tua" note="Truyền thumbnails, rồi trỏ hoặc kéo trên thanh tiến độ.">
            <VideoDemo label="Một ngày trên đồi" thumbnails />
          </Section>
        </>
      }
      api={[
        { name: "VideoPlayer", rows: PROPS },
        { name: "Phần con khác", rows: PARTS },
      ]}
      shadcnMap={VIDEO_PLAYER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Riêng Healing theo Figma.</li>
          <li>Ở trang viết từ phải sang trái, thanh điều khiển vẫn chạy từ trái sang phải như mọi trình phát; phụ đề theo ngôn ngữ của nó.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma playing là trạng thái, không phải prop: code tự đổi theo video.</li>
          <li>Ảnh xem trước cần dữ liệu (thumbnails); khung hẹp hơn 320 thì chỉ hiện giờ vì ảnh sẽ che gần hết hình.</li>
          <li>Nút AirPlay chỉ hiện trên trình duyệt hỗ trợ (Safari); nút CC chỉ hiện khi video có phụ đề; máy không cho chỉnh âm lượng (iPhone, iPad) thì không có thanh âm lượng.</li>
          <li>Phụ đề do trình duyệt vẽ từ track (Figma đặt .Video caption lên hình): cách mép dưới 3%, thanh điều khiển hiện thì nằm trên hàng nút. Câu mà tệp phụ đề đặt ở nửa trên hoặc viết dọc thì giữ nguyên chỗ. Firefox không cho dời cả lớp phụ đề bằng CSS nên ở đó component đặt lại chỗ (<code>line</code>) của từng câu nằm ở nửa dưới.</li>
          <li>Các nút tua (fast-forward, skip), expand, collapse của .Video action button chưa đặt vào thanh: dùng VideoActionButton khi cần.</li>
        </>
      }
    />
  )
}

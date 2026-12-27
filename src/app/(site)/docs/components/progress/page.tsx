import Link from "next/link"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { PROGRESS_SHADCN_MAP } from "@/lib/shadcn-map"
import { Progress, type ProgressLabelPosition, type ProgressTone } from "@/registry/healing/ui/progress"

export const metadata = docMetadata("/docs/components/progress")

const LINK = "text-brand-secondary underline underline-offset-2"

const PROPS = [
  ["value", "0 đến 100 (null: chưa xác định)", ""],
  ["shape", "bar · circle · half-circle", "bar"],
  ["size", "bar: sm (rãnh 4) · md (rãnh 8). circle: 3xs · 2xs · xs · sm · md · lg", "bar sm, circle 3xs"],
  ["tone", "brand · neutral · success · warning · error", "brand"],
  ["label", "chữ nhãn, cũng là tên đọc (không có thì đặt aria-label)", ""],
  ["labelPosition", "chỉ bar: none · right · top · bottom · top-floating · bottom-floating", "none"],
  ["locale", "cách viết phần trăm, ví dụ ar-EG là ٧٢٪", "theo LabelsProvider, rồi en-US"],
] as const

const CODE = `import { Progress } from "@/components/ui/progress"

<Progress value={60} label="Đang tải lên" labelPosition="top" />
<Progress shape="circle" size="xs" value={40} label="Hồ sơ đã điền" />`

const COMPOSITION = `Progress (role progressbar)
├── nhãn (label) và phần trăm theo labelPosition
└── rãnh và đoạn tô (bar) hoặc vòng (circle, half-circle)`

const COMPARE: readonly ComparisonItem[] = [
  ["progress", "tiến độ xác định của một việc, chỉ hiển thị (tải lên, checklist, mục tiêu tháng)."],
  ["meter", "số đo lên xuống được trong một thang (dung lượng, hạn mức, ngân sách, điểm số); shape bar cùng hình với thanh ở đây."],
  ["spinner", "đang chạy mà chưa biết bao lâu."],
  ["slider", "người dùng kéo để chỉnh giá trị."],
]

const TONES: readonly [ProgressTone, number, string][] = [
  ["brand", 60, "Đang tải lên"],
  ["neutral", 45, "Đã xem"],
  ["success", 35, "Đang đúng kế hoạch"],
  ["warning", 78, "Chậm hơn kế hoạch"],
  ["error", 96, "Tải lên bị dừng"],
]

const POSITIONS: readonly ProgressLabelPosition[] = ["none", "right", "top", "bottom", "top-floating", "bottom-floating"]

export default function ProgressPage() {
  return (
    <ComponentDoc
      slug="progress"
      status="Stable"
      figmaNodeId="1085-57382"
      description={
        <p>
          Tiến độ xác định của một việc đang chạy hoặc một mục tiêu. Dạng thanh cho chỗ rộng và nhiều hàng so sánh; dạng vòng cho
          chỗ hẹp, có số lớn ở giữa. Dung lượng, hạn mức, ngân sách là số đo: dùng{" "}
          <Link href="/docs/components/meter#bar" className={LINK}>
            Meter
          </Link>
          .
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;progressbar&quot; với aria-valuenow, aria-valuemin 0, aria-valuemax 100, aria-valuetext &quot;60%&quot;.</li>
          <li>Tên đọc: label (đọc cả khi labelPosition không hiện nhãn), hoặc aria-label. Có sẵn trong HTML từ máy chủ, không chờ trang chạy JavaScript.</li>
          <li>Màu không là tín hiệu duy nhất: tone warning, error kèm chữ (ví dụ &quot;Tải lên bị dừng&quot;). Báo xong hoặc lỗi qua vùng aria-live riêng.</li>
          <li>progressbar là việc đi tới 100%. Số đo lên xuống được là meter: thanh ngang và nửa vòng dùng Meter; vẽ bằng vòng tròn thì đặt role=&quot;meter&quot; trên Progress.</li>
          <li>Số phần trăm hiển thị là aria-hidden vì đã có aria-valuetext.</li>
        </>
      }
      comparison={<ComparisonList current="progress" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="tone" title="Tone" note="Tiến độ tác vụ dùng brand; success, warning, error khi cần nói việc đang đúng kế hoạch, chậm, hay bị dừng. Luôn kèm chữ.">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-xl">
              {TONES.map(([tone, value, label]) => (
                <Progress key={tone} tone={tone} value={value} label={label} labelPosition="right" />
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm: rãnh 4, chữ xs. md: rãnh 8, chữ sm.">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-xl">
              <Progress value={60} size="sm" label="Đang tải lên, cỡ sm" labelPosition="right" />
              <Progress value={60} size="md" label="Đang tải lên, cỡ md" labelPosition="right" />
            </div>
          </Section>

          <Section level={3} id="label" title="Vị trí nhãn" note="labelPosition: right (phần trăm rộng 40, các rãnh thẳng hàng), top (nhãn và phần trăm), bottom, top-floating, bottom-floating (bong bóng theo đầu đoạn tô, chừa 40 px).">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-3xl">
              {POSITIONS.map((p) => (
                <div key={p} className="flex flex-col gap-sm">
                  <code className="font-mono text-xs text-tertiary">{p}</code>
                  <Progress value={60} size="md" label={`Tệp báo cáo (${p})`} labelPosition={p} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="circle" title="Vòng" note="shape=&quot;circle&quot;: 3xs (vòng 20 cùng hàng chữ), 2xs (64, nhãn dưới), xs đến lg (160 đến 280, nhãn và số lớn ở giữa).">
            <div className="flex w-full flex-col gap-3xl">
              <Progress shape="circle" size="3xs" value={40} label="Hồ sơ đã điền" />
              <div className="flex flex-wrap items-end gap-3xl">
                <Progress shape="circle" size="2xs" value={40} label="Dung lượng" role="meter" />
                <Progress shape="circle" size="xs" value={40} label="Dung lượng" role="meter" />
                <Progress shape="circle" size="sm" value={40} tone="success" label="Đã hoàn thành" />
              </div>
            </div>
          </Section>

          <Section level={3} id="half-circle" title="Nửa vòng" note="shape=&quot;half-circle&quot; (không có ở 3xs). Số và nhãn nằm dưới cung.">
            <div className="flex flex-wrap items-end gap-3xl">
              <Progress shape="half-circle" size="xs" value={40} label="Đã hoàn thành" />
              <Progress shape="half-circle" size="sm" value={72} tone="warning" label="Mục tiêu tháng" />
            </div>
          </Section>
        </>
      }
      api={[{ name: "Progress", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn có Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue để tự ghép; Healing gói sẵn theo Figma: label, labelPosition, tone, size và thêm shape circle, half-circle.</li>
        </>
      }
      shadcnMap={PROGRESS_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Progress và Progress (circle) là một component: shape bar, circle, half-circle.</li>
          <li>Prop label của Figma (vị trí) thành labelPosition; chữ nhãn là label.</li>
          <li>showLabel (circle) là có hay không label.</li>
          <li>Set Progress của Figma vẽ cả tiến độ lẫn hạn mức; code tách theo nghĩa: hạn mức, dung lượng là Meter shape bar, cùng hình.</li>
        </>
      }
    />
  )
}

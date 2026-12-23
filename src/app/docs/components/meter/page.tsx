import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { METER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Meter } from "@/registry/healing/ui/meter"

export const metadata: Metadata = { title: "Meter" }

const PROPS = [
  ["value", "giá trị đo (bắt buộc)", ""],
  ["min, max", "thang đo", "0, 100"],
  ["label", "tên chỉ số, hiện trên giá trị; cũng là tên đọc (bắt buộc)", ""],
  ["valueText", "chữ giá trị thay cho số tự định dạng, ví dụ \"720 điểm\"", "phần trăm"],
  ["type", "zones (vùng ngưỡng nhiều màu) · single (một màu chart-1 trên rãnh)", "zones"],
  ["size", "xs 160 · md 240 · xl 320", "xs"],
  ["zones", "[{ to, tone: error · warning · success · brand · gray, label }]", "Poor 40, Fair 70, Good 100"],
  ["target", "vạch mục tiêu 2 px (Figma showTarget)", ""],
  ["showMarker", "vạch chỉ giá trị 4 px viền bg-primary", "true"],
  ["showZoneLabels", "tên vùng quanh cung (zones) · nhãn min, max ở hai đầu (single)", "true"],
  ["format, locale", "định dạng số (Intl.NumberFormat)", "locale theo LabelsProvider, rồi en-US"],
  ["className", "đổi bề rộng (w-40, w-full…): chiều cao và chữ quanh cung co theo tỉ lệ", ""],
] as const

const CODE = `import { Meter } from "@/components/ui/meter"

<Meter label="System health" value={82} />
<Meter
  label="Credit score" value={720} min={300} max={850} valueText="720"
  zones={[
    { to: 580, tone: "error", label: "Poor" },
    { to: 670, tone: "warning", label: "Fair" },
    { to: 850, tone: "success", label: "Good" },
  ]}
/>`

const COMPOSITION = `Meter (role="meter")
├── cung SVG: các vùng (zones) hoặc rãnh + giá trị (single)
├── vạch mục tiêu (target), vạch giá trị (showMarker)
├── tên vùng hoặc nhãn hai đầu (showZoneLabels)
└── label + giá trị ở giữa`

const COMPARE: readonly ComparisonItem[] = [
  ["meter", "một giá trị đo so với vùng ngưỡng hoặc mục tiêu (dung lượng, điểm sức khoẻ, điểm tín dụng)."],
  ["progress", "tiến độ một việc đang chạy, tăng dần tới 100% (role progressbar)."],
]

export default function MeterPage() {
  return (
    <ComponentDoc
      slug="meter"
      status="Stable"
      figmaNodeId="17072-2931"
      description={
        <p>
          Đồng hồ bán nguyệt đo một giá trị trong thang đã biết, so với các vùng kém, trung bình, tốt hoặc với mục tiêu.
          Luôn ghi giá trị và tên vùng bằng chữ để không phụ thuộc màu.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;meter&quot; có aria-valuenow, aria-valuemin, aria-valuemax; tên lấy từ label (aria-labelledby).</li>
          <li>aria-valuetext đọc giá trị kèm tên vùng (ví dụ &quot;82%, Good&quot;); hình SVG ẩn với trình đọc.</li>
          <li>Tên vùng quanh cung giúp đọc được không cần màu (WCAG 1.4.1).</li>
        </>
      }
      comparison={<ComparisonList current="meter" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="zones" title="Vùng ngưỡng" note="Figma type zones: 0 đến 40 fg-error-primary, 40 đến 70 fg-warning-primary, 70 đến 100 fg-success-primary, khe 4 px; vạch giá trị 4 px fg-primary viền bg-primary; tên vùng Text xs Medium text-tertiary.">
            <div className="flex flex-wrap items-end gap-4xl">
              <Meter label="Health" value={28} />
              <Meter label="Health" value={55} />
              <Meter label="Health" value={82} />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="xs 160 (nét 12, giá trị Text xl), md 240 (nét 16, Display xs), xl 320 (nét 20, Display sm).">
            <div className="flex flex-wrap items-end gap-4xl">
              <Meter label="Storage" value={64} size="xs" />
              <Meter label="Storage" value={64} size="md" />
              <Meter label="Storage" value={64} size="xl" />
            </div>
          </Section>

          <Section level={3} id="single" title="Single và mục tiêu" note="Figma type single: một màu chart-1 trên rãnh bg-tertiary, nhãn 0% và 100% ở hai đầu; target là vạch 2 px fg-primary (Figma showTarget).">
            <div className="flex flex-wrap items-end gap-4xl">
              <Meter label="Billable hours" value={72} type="single" target={85} />
              <Meter label="Billable hours" value={72} type="single" target={85} size="md" />
            </div>
          </Section>

          <Section level={3} id="custom" title="Thang và vùng riêng" note="min, max, zones tuỳ ý; valueText thay số tự định dạng. Thang ngược (thấp là tốt) thì đổi tone các vùng.">
            <div className="flex flex-wrap items-end gap-4xl">
              <Meter
                label="Credit score"
                value={720}
                min={300}
                max={850}
                valueText="720"
                size="md"
                zones={[
                  { to: 580, tone: "error", label: "Poor" },
                  { to: 670, tone: "warning", label: "Fair" },
                  { to: 850, tone: "success", label: "Good" },
                ]}
              />
              <Meter
                label="Latency"
                value={180}
                max={500}
                valueText="180 ms"
                size="md"
                zones={[
                  { to: 200, tone: "success", label: "Fast" },
                  { to: 350, tone: "warning", label: "Slow" },
                  { to: 500, tone: "error", label: "Very slow" },
                ]}
              />
            </div>
          </Section>
        </>
      }
      api={[{ name: "Meter", rows: PROPS }]}
      shadcnMap={METER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Meter (chỉ Progress). Healing dựng trên Base UI Meter cho đúng role=&quot;meter&quot;; hình bán nguyệt theo Figma.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Vùng ngưỡng là prop zones (Figma cố định 3 vùng 40, 70, 100); tên vùng tính vị trí theo giữa mỗi vùng, quanh cung.</li>
          <li>Thanh ngang (Base UI Meter dạng track, indicator) chưa làm: Figma chỉ có hình bán nguyệt. Nhiều vòng tiến độ cùng lúc (Figma Activity gauge 1078:155) là component riêng: Activity gauge.</li>
          <li>Trạng thái loading, empty, error thuộc Chart card (Figma ghi chart không có state riêng).</li>
        </>
      }
    />
  )
}

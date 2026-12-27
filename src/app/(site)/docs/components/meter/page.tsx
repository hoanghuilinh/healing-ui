import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { METER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Meter, type MeterZone } from "@/registry/healing/ui/meter"

export const metadata = docMetadata("/docs/components/meter")

const PROPS = [
  ["value", "giá trị đo (bắt buộc)", ""],
  ["min, max", "thang đo", "0, 100"],
  ["label", "tên chỉ số, hiện trên giá trị; cũng là tên đọc (bắt buộc)", ""],
  ["valueText", "chữ giá trị thay cho số tự định dạng, ví dụ \"720 điểm\", \"8 GB of 10 GB\". Số tự định dạng dừng ở max: dùng quá hạn mức thì viết phần vượt ở đây", "phần trăm"],
  ["shape", "half-circle (đồng hồ bán nguyệt) · bar (thanh ngang cho dung lượng, hạn mức, ô trong bảng)", "half-circle"],
  ["type", "zones (vùng ngưỡng nhiều màu; ở bar cả đoạn tô mang màu vùng hiện tại) · single (một màu chart-1 trên rãnh)", "zones; bar không truyền zones thì single"],
  ["size", "half-circle: xs 160 · md 240 · xl 320. bar: sm (rãnh 4, chữ xs) · md (rãnh 8, chữ sm)", "xs; bar là md"],
  ["labelPosition", "chỉ bar: top (tên, giá trị trên thanh) · right (giá trị cuối hàng) · none (chỉ thanh). right, none vẫn đọc tên cho trình đọc", "top"],
  ["zones", "[{ to, tone: error · warning · success · brand · gray, label }], to tính theo thang min, max. Vùng cuối chưa tới max thì phần còn lại là rãnh trống", "Poor, Fair, Good ở 40, 70, 100% của thang"],
  ["target", "vạch mục tiêu 2 px (Figma showTarget)", ""],
  ["showMarker", "chỉ half-circle: vạch chỉ giá trị 4 px viền bg-primary", "true"],
  ["showZoneLabels", "tên vùng quanh cung (zones) · nhãn min, max ở hai đầu (single) · bar: tên vùng hiện tại cạnh giá trị", "true"],
  ["format, locale", "định dạng số (Intl.NumberFormat)", "locale theo LabelsProvider, rồi en-US"],
  ["className", "đổi bề rộng (w-40, w-full…): cung thu phóng theo tỉ lệ, thanh rộng hết khung", ""],
] as const

// Hạn mức: dưới 70% còn nhiều, 70 đến 90% sắp hết, trên 90% gần đầy.
const QUOTA: readonly MeterZone[] = [
  { to: 70, tone: "success", label: "Plenty left" },
  { to: 90, tone: "warning", label: "Running low" },
  { to: 100, tone: "error", label: "Almost full" },
]

const CODE = `import { Meter } from "@/components/ui/meter"

<Meter label="System health" value={82} />
<Meter
  label="Credit score"
  value={720}
  min={300}
  max={850}
  valueText="720"
  zones={[
    { to: 580, tone: "error", label: "Poor" },
    { to: 670, tone: "warning", label: "Fair" },
    { to: 850, tone: "success", label: "Good" },
  ]}
/>
<Meter
  shape="bar"
  label="Storage"
  value={8}
  max={10}
  valueText="8 GB of 10 GB"
/>`

const COMPOSITION = `Meter (role="meter")
├── cung SVG: các vùng (zones) hoặc rãnh + giá trị (single)
├── vạch mục tiêu (target), vạch giá trị (showMarker)
├── tên vùng hoặc nhãn hai đầu (showZoneLabels)
└── label + giá trị ở giữa

Meter shape="bar" (role="meter")
├── label, tên vùng, giá trị (labelPosition)
└── rãnh + đoạn tô, vạch mục tiêu (target)`

const COMPARE: readonly ComparisonItem[] = [
  ["meter", "một giá trị đo so với vùng ngưỡng hoặc mục tiêu (dung lượng, điểm sức khoẻ, điểm tín dụng)."],
  ["progress", "tiến độ một việc đang chạy, tăng dần tới 100% (role progressbar)."],
  ["category-bar", "một thanh chia nhiều đoạn theo tỉ lệ (cơ cấu), có thể thêm vạch chỉ một giá trị trên thang điểm."],
  ["bullet-chart", "so giá trị với mục tiêu trên nền các mức định tính, xếp nhiều hàng trong bảng chỉ số."],
]

export default function MeterPage() {
  return (
    <ComponentDoc
      slug="meter"
      status="Stable"
      figmaNodeId="17072-2931"
      description={
        <p>
          Đo một giá trị trong thang đã biết, so với các vùng kém, trung bình, tốt hoặc với mục tiêu: đồng hồ bán nguyệt cho
          chỉ số chính, thanh ngang cho dung lượng, hạn mức và ô trong bảng. Luôn ghi giá trị và tên vùng bằng chữ để không
          phụ thuộc màu.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;meter&quot; có aria-valuenow, aria-valuemin, aria-valuemax; tên lấy từ label (aria-labelledby).</li>
          <li>aria-valuetext đọc giá trị kèm tên vùng (ví dụ &quot;82%, Good&quot;); hình SVG ẩn với trình đọc.</li>
          <li>Tên vùng quanh cung, hoặc cạnh giá trị ở thanh ngang, giúp đọc được không cần màu (WCAG 1.4.1).</li>
          <li>Thanh ngang với labelPosition right hoặc none: tên chỉ số và tên vùng không hiện nhưng vẫn được đọc. Chỉ dùng khi tiêu đề cột hoặc câu ngay bên cạnh đã nói bằng chữ.</li>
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

          <Section level={3} id="bar" title="Thanh ngang" note="shape bar: cùng hình với Progress nhưng là số đo, dùng cho dung lượng, hạn mức, ngân sách. Có zones thì đoạn tô mang màu vùng hiện tại và ghi tên vùng cạnh giá trị; target là vạch mục tiêu; labelPosition right cho ô trong bảng.">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-3xl">
              <Meter shape="bar" label="Photos and videos" value={4.2} max={10} valueText="4.2 GB of 10 GB" zones={QUOTA.map((z) => ({ ...z, to: z.to / 10 }))} />
              <Meter shape="bar" label="Seats" value={39} max={50} valueText="39 of 50" zones={QUOTA.map((z) => ({ ...z, to: z.to / 2 }))} />
              <Meter shape="bar" label="API calls" value={96} zones={QUOTA} />
              <Meter shape="bar" label="Billable hours" value={72} target={85} />
              <Meter shape="bar" size="sm" labelPosition="right" label="License use" value={64} />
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
          <li>Set Meter của Figma chỉ có hình bán nguyệt. Thanh ngang (shape bar) lấy hình từ set Progress, set đó vẽ cả tiến độ lẫn hạn mức; code tách theo nghĩa để trình đọc nói đúng là số đo.</li>
          <li>Nhiều vòng tiến độ cùng lúc (Figma Activity gauge 1078:155) là component riêng: Activity gauge.</li>
          <li>Trạng thái loading, empty, error thuộc Chart card (Figma ghi chart không có state riêng).</li>
        </>
      }
    />
  )
}

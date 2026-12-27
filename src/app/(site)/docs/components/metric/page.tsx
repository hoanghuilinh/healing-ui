import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import ClockIcon from "@healing-icons/react/outline/clock"
import CurrencyDollarIcon from "@healing-icons/react/outline/currency-dollar"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import UsersIcon from "@healing-icons/react/outline/users"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { METRIC_SHADCN_MAP } from "@/lib/shadcn-map"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/registry/healing/ui/popover"

export const metadata = docMetadata("/docs/components/metric")

const METRIC_PROPS = [
  ["label", "nhãn số liệu, cắt một dòng (bắt buộc)", ""],
  ["value", "giá trị đã định dạng (bắt buộc)", ""],
  ["unit", "đơn vị nhỏ sau số: h, %, người dùng", ""],
  ["size", "xs · sm · md · lg · xl: giá trị Text lg, Text xl, Display xs, sm, md", "xs"],
  ["icon", "ReactNode hoặc (size) => ReactNode; thường FeaturedIcon md (xs đến md), lg (lg, xl)", ""],
  ["iconPlacement", "top · start · end · bottom", "top"],
  ["trend", "thường là MetricTrend", ""],
  ["swatch", "màu CSS của chấm chuỗi, ví dụ var(--color-chart-1)", ""],
  ["labelIcon", "icon 16 trước nhãn", ""],
  ["labelAside", "cuối hàng nhãn: CountBadge, Help icon", ""],
  ["action", "nút phụ ở góc, thường ButtonUtility", ""],
  ["extra", "nội dung thêm dưới xu hướng", ""],
  ["surface", "default · on-brand (trên bg-brand-section)", "default"],
] as const

const TREND_PROPS = [
  ["value", "mức đổi, ví dụ \"12%\" (bắt buộc)", ""],
  ["trend", "positive · negative · neutral: tốt, xấu, không đổi (màu)", "positive"],
  ["direction", "up · down · flat: hướng mũi tên và chữ đọc; đặt riêng khi giảm là tốt", "theo trend"],
  ["type", "arrow · trend · outline (khung viền, chữ xám) · soft (viên thuốc nền nhạt)", "arrow"],
  ["comparison", "câu so sánh, ví dụ \"so với tháng trước\"", ""],
  ["surface", "default · on-brand", "default"],
] as const

const CODE = `import { Metric, MetricTrend } from "@/components/ui/metric"

<Metric
  label="Doanh thu"
  value="105.700"
  unit="USD"
  trend={<MetricTrend value="24%" comparison="so với tháng trước" />}
/>`

const COMPOSITION = `Metric
├── icon (FeaturedIcon; iconPlacement top, start, end, bottom)
└── thân
    ├── hàng nhãn: swatch · labelIcon · label · labelAside │ action
    ├── value + unit
    ├── trend (MetricTrend: mũi tên + mức đổi + comparison)
    └── extra`

const COMPARE: readonly ComparisonItem[] = [
  ["metric", "một con số quan trọng cần đọc nhanh, kèm xu hướng."],
  ["meter", "một giá trị đo so với vùng ngưỡng hoặc mục tiêu, có hình đồng hồ."],
  ["progress", "tiến độ một việc tới đích (role progressbar)."],
  ["table", "nhiều số so sánh theo hàng."],
]

const TREND = <MetricTrend value="24%" comparison="so với tháng trước" />

export default function MetricPage() {
  return (
    <ComponentDoc
      slug="metric"
      status="Stable"
      figmaNodeId="19005-2682"
      description={
        <p>
          Một số liệu đứng riêng, không khung: nhãn, giá trị, đơn vị, chỉ báo tăng giảm và icon. Dùng trong thẻ số liệu,
          hàng tóm tắt trên bảng hoặc biểu đồ, panel.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Giá trị không phải heading; đọc liền theo thứ tự nhãn, giá trị, xu hướng.</li>
          <li>MetricTrend có chữ ẩn &quot;Up&quot;, &quot;Down&quot;, &quot;No change&quot; trước mức đổi; mũi tên aria-hidden; màu chỉ bổ trợ. Số giảm là tin tốt thì đặt trend=&quot;positive&quot; direction=&quot;down&quot;: vẫn đọc &quot;Down&quot;.</li>
          <li>Icon trang trí ẩn với trình đọc; Help icon và action cần tên (accessibleLabel).</li>
        </>
      }
      comparison={<ComparisonList current="metric" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="default" title="Metric" note="Figma Metric size xs, iconPlacement top: Featured icon md, nhãn Text sm Medium text-tertiary, giá trị Text lg Semibold text-primary, xu hướng Metric trend arrow.">
            <div className="grid gap-4xl tablet:grid-cols-3">
              <Metric
                label="Doanh thu"
                value="105.700"
                unit="USD"
                icon={<FeaturedIcon type="modern" color="gray"><CurrencyDollarIcon /></FeaturedIcon>}
                trend={TREND}
              />
              <Metric
                label="Người dùng mới"
                value="1.284"
                icon={<FeaturedIcon type="modern" color="gray"><UsersIcon /></FeaturedIcon>}
                trend={<MetricTrend value="3%" trend="negative" comparison="so với tuần trước" />}
              />
              <Metric
                label="Thời gian phản hồi"
                value="2,4"
                unit="giờ"
                icon={<FeaturedIcon type="modern" color="gray"><ClockIcon /></FeaturedIcon>}
                trend={<MetricTrend value="0%" trend="neutral" comparison="không đổi" />}
              />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="Giá trị Text lg, Text xl, Display xs, Display sm, Display md; nhãn Text sm (xs đến md), Text md (lg, xl). Một hàng số liệu dùng một size.">
            <div className="flex flex-col gap-4xl">
              {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
                <Metric key={s} size={s} label={`Doanh thu (${s})`} value="105.700" unit="USD" trend={TREND} />
              ))}
            </div>
          </Section>

          <Section level={3} id="placement" title="Vị trí icon" note="iconPlacement start, end: icon cạnh thân; bottom cho ô số liệu điện thoại. Hàm icon nhận size gợi ý (md hoặc lg).">
            <div className="grid gap-4xl tablet:grid-cols-3">
              <Metric
                iconPlacement="start"
                size="lg"
                label="Đơn hàng"
                value="3.204"
                icon={(s) => <FeaturedIcon size={s} type="modern" color="gray"><ChartBarIcon /></FeaturedIcon>}
                trend={<MetricTrend value="8%" type="trend" />}
              />
              <Metric
                iconPlacement="end"
                label="Đơn hàng"
                value="3.204"
                icon={<FeaturedIcon type="modern" color="gray"><ChartBarIcon /></FeaturedIcon>}
                trend={<MetricTrend value="8%" type="trend" />}
              />
              <Metric
                iconPlacement="bottom"
                label="Đơn hàng"
                value="3.204"
                icon={<FeaturedIcon type="modern" color="gray"><ChartBarIcon /></FeaturedIcon>}
              />
            </div>
          </Section>

          <Section level={3} id="parts" title="Phần phụ" note="swatch nối với chuỗi biểu đồ (chart-1); labelAside cho Count badge, Help icon; action cho nút More options.">
            <div className="grid gap-4xl tablet:grid-cols-2">
              <Metric
                className="max-w-70"
                label="Phiên truy cập"
                value="48.120"
                swatch="var(--color-chart-1)"
                labelAside={<CountBadge count={3} />}
                action={<ButtonUtility size="3xs" hierarchy="tertiary" icon={<DotsVerticalIcon />} accessibleLabel="Tuỳ chọn số liệu Phiên truy cập" />}
                trend={<MetricTrend value="12%" type="soft" />}
              />
              <Metric
                className="max-w-70"
                label="Tỷ lệ chuyển đổi"
                value="3,8"
                unit="%"
                labelIcon={<ChartBarIcon />}
                labelAside={
                  <Popover>
                    <PopoverTrigger
                      openOnHover
                      render={<ButtonUtility size="3xs" hierarchy="tertiary" icon={<CircleQuestionIcon />} accessibleLabel="Trợ giúp: Tỷ lệ chuyển đổi" tooltip={false} />}
                    />
                    <PopoverContent side="top" className="w-70 gap-xxs">
                      <PopoverTitle>Tỷ lệ chuyển đổi</PopoverTitle>
                      <PopoverDescription>Số phiên có đơn hàng chia cho tổng số phiên.</PopoverDescription>
                    </PopoverContent>
                  </Popover>
                }
                trend={<MetricTrend value="0,4%" type="outline" trend="negative" comparison="so với tháng trước" />}
              />
            </div>
          </Section>

          <Section level={3} id="trend" title="MetricTrend" note="Figma Metric trend: arrow (mũi tên thẳng, chữ màu), trend (mũi tên xu hướng), outline (khung border-primary bo 6, chữ text-secondary, icon fg-*-secondary), soft (viên thuốc bg-success-primary, bg-error-primary).">
            <div className="flex flex-col gap-lg">
              {(["arrow", "trend", "outline", "soft"] as const).map((t) => (
                <div key={t} className="flex flex-wrap items-center gap-3xl">
                  <MetricTrend type={t} value="12%" />
                  <MetricTrend type={t} trend="negative" value="3%" />
                  <MetricTrend type={t} trend="neutral" value="0%" comparison="so với tháng trước" />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="direction" title="Giảm là tốt" note="trend nói tốt hay xấu (màu), direction nói tăng hay giảm (mũi tên, chữ đọc). Mặc định đi cùng nhau; tách ra khi số giảm là tin tốt hoặc tăng là tin xấu.">
            <div className="grid gap-4xl tablet:grid-cols-2">
              <Metric
                size="md"
                label="Tỷ lệ thoát"
                value="41,2"
                unit="%"
                trend={<MetricTrend type="soft" trend="positive" direction="down" value="2,1%" comparison="so với tháng trước" />}
              />
              <Metric
                size="md"
                label="Chi phí máy chủ"
                value="3.910"
                unit="USD"
                trend={<MetricTrend type="soft" trend="negative" direction="up" value="18%" comparison="so với tháng trước" />}
              />
            </div>
          </Section>

          <Section level={3} id="on-brand" title="Trên nền brand" note="surface on-brand: nhãn text-tertiary-on-brand, giá trị text-primary-on-brand; MetricTrend surface on-brand chữ trắng.">
            <div className="rounded-xl bg-brand-section p-3xl">
              <Metric
                surface="on-brand"
                size="md"
                label="Doanh thu"
                value="105.700"
                unit="USD"
                trend={<MetricTrend surface="on-brand" value="24%" comparison="so với tháng trước" />}
              />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Metric", rows: METRIC_PROPS },
        { name: "MetricTrend", rows: TREND_PROPS },
      ]}
      shadcnMap={METRIC_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Metric. Tên theo Tremor (Metric), Ant gọi Statistic; alias Stat, KPI.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Các bật tắt showIcon, showTrend, showSwatch, showLabelIcon, showCount, showHint, showAction, showExtra là prop có nội dung (có thì hiện). Count badge và Help icon gộp vào labelAside.</li>
          <li>Metric card, Metric item là Blocks (Card + Metric), không thành component.</li>
          <li>MetricTrend có chữ ẩn &quot;Up&quot;, &quot;Down&quot; cho trình đọc, như dòng [A11y] trong Figma (&quot;Up 12%&quot;).</li>
        </>
      }
    />
  )
}

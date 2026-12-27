import { DirectionProvider } from "@/registry/healing/ui/direction"
import { CalendarHeatmap, Heatmap } from "@/registry/healing/ui/heatmap"
import { RadarChart } from "@/registry/healing/ui/radar-chart"
import { SankeyChart } from "@/registry/healing/ui/sankey-chart"
import { Treemap } from "@/registry/healing/ui/treemap"
import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"

// Biểu đồ giữ chiều trái sang phải ở mọi trang, nhãn trong đó vẫn đọc theo chữ của chính nó.

/** Dấu chấm cuối nhãn phải đứng bên trái chữ cuối; nhãn dài mất phần cuối, không mất phần đầu. */
const SHORT = "المبيعات."
const LONG =
  "التقرير السنوي النهائي لجميع الأقسام مع الملاحق والجداول التفصيلية."
const OTHERS = ["الشمال", "الجنوب", "الشرق", "الغرب"]

function Case({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div data-case={id} className="w-80 min-w-0">
      {children}
    </div>
  )
}

export function ChartLabelCases() {
  return (
    <DirectionProvider direction="rtl">
      <section
        aria-label="Nhãn trong biểu đồ"
        dir="rtl"
        className="flex flex-wrap items-start gap-2xl"
      >
        <Case id="heatmap">
          <Heatmap
            label="Heatmap"
            rows={[SHORT, LONG]}
            columns={[SHORT, OTHERS[0]!, LONG]}
            columnLabelStep={1}
            data={[
              [1, 2, 3],
              [3, 2, 1],
            ]}
          />
        </Case>
        <Case id="calendar-heatmap">
          <CalendarHeatmap
            label="Calendar heatmap"
            locale="ar-EG"
            data={[
              { date: "2026-09-01", value: 2 },
              { date: "2026-10-08", value: 5 },
            ]}
          />
        </Case>
        <Case id="radar">
          <RadarChart
            label="Radar chart"
            index="name"
            config={{ value: { label: "A" } }}
            data={[LONG, SHORT, ...OTHERS].map((name) => ({ name, value: 4 }))}
          />
        </Case>
        <Case id="sankey">
          <SankeyChart
            label="Sankey chart"
            nodes={[
              { id: "a", label: SHORT },
              { id: "b", label: SHORT },
            ]}
            links={[{ source: "a", target: "b", value: 4 }]}
            valueFormatter={(value) => `${value} طلبات.`}
          />
        </Case>
        <Case id="treemap">
          <Treemap
            label="Treemap"
            data={[
              { name: LONG, value: 5 },
              { name: SHORT, value: 4 },
            ]}
          />
        </Case>
        <Case id="vietnam-map">
          <VietnamMapChart
            label="Vietnam map chart"
            data={[]}
            labels={{
              hoangSa: "أرخبيل هوانغ سا (فيتنام).",
              truongSa: "أرخبيل ترونغ سا (فيتنام).",
            }}
          />
        </Case>
      </section>
    </DirectionProvider>
  )
}

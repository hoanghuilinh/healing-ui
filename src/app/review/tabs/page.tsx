import { Tabs, TabsList, TabsTrigger, type TabsSize, type TabsType } from "@/registry/healing/ui/tabs"

import spec from "../../../../scripts/review/tabs.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tabs.json.
// Nội dung mặc định của set: Overview (chọn), Activity, Settings, Billing.
const LABELS = ["Overview", "Activity", "Settings", "Billing"]

export default function TabsReview() {
  return (
    <main className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Tabs key={i} defaultValue="Overview" orientation="horizontal" className="w-[1280px]">
              <TabsList
                type={v.type as TabsType}
                size={v.size as TabsSize}
                fullWidth={"fullWidth" in v && v.fullWidth === "true"}
                aria-label={`Tabs ${v.type}`}
              >
                {LABELS.map((l) => (
                  <TabsTrigger key={l} value={l}>
                    {l}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          ))}
        </div>
      ))}
    </main>
  )
}

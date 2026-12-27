import { Tabs, TabsList, TabsSeparator, type TabsSize } from "@/registry/healing/ui/tabs"

import spec from "../../../../../scripts/review/tab-divider.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tab-divider.json.
// Danh sách chỉ có vạch ngăn, bỏ nền, viền đáy (thuộc set Tabs).
export default function TabDividerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          <Tabs defaultValue={null}>
            <TabsList size={r.variants[0].size as TabsSize} aria-label="Divider" className="bg-transparent p-0 shadow-none inset-ring-0">
              <TabsSeparator />
            </TabsList>
          </Tabs>
        </div>
      ))}
    </div>
  )
}

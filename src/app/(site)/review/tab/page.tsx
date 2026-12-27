import PlusIcon from "@healing-icons/react/outline/plus"

import { Tabs, TabsBadge, TabsList, TabsTrigger, type TabsSize, type TabsType } from "@/registry/healing/ui/tabs"

import spec from "../../../../../scripts/review/tab.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tab.json.
// Figma Tab là một tab đứng riêng: mỗi ô là một Tabs chỉ có một tab; danh sách bỏ nền, viền đáy, đệm (thuộc set Tabs).
// Chưa chọn: defaultValue null (Base UI tự chọn tab đầu nếu giá trị không có).
// Icon: Figma đổi sang plus (swap), code PlusIcon; số đếm "2" như Figma.
export default function TabReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const iconOnly = v.iconOnly === "true"
            return (
              <Tabs key={i} defaultValue={v.selected === "true" ? "tab" : null}>
                <TabsList
                  type={v.type as TabsType}
                  size={v.size as TabsSize}
                  aria-label={`Tab ${v.type}`}
                  className="bg-transparent p-0 shadow-none inset-ring-0"
                >
                  <TabsTrigger value="tab" disabled={v.state === "disabled"} iconOnly={iconOnly} aria-label={iconOnly ? "Label" : undefined}>
                    <PlusIcon aria-hidden />
                    {iconOnly ? null : (
                      <>
                        Label
                        <TabsBadge>2</TabsBadge>
                      </>
                    )}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            )
          })}
        </div>
      ))}
    </div>
  )
}

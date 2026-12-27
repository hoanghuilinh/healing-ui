"use client"

import { Menubar, MenubarMenu, MenubarTrigger } from "@/registry/healing/ui/menubar"

import spec from "../../../../../scripts/review/menubar-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/menubar-item.json.
// Mỗi mục nằm trong một Menubar riêng (khung bỏ viền, đệm) để lấy cỡ; state open dựng bằng đúng class của
// data-popup-open (bg-active text-primary), không mở menu thật để ảnh không có lớp menu.
export default function MenubarItemReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Menubar key={i} size={v.size as "sm" | "md"} className="h-auto border-0 p-0">
              <MenubarMenu>
                <MenubarTrigger
                  disabled={v.state === "disabled"}
                  className={v.state === "open" ? "bg-active text-primary" : undefined}
                >
                  Label
                </MenubarTrigger>
              </MenubarMenu>
            </Menubar>
          ))}
        </div>
      ))}
    </div>
  )
}

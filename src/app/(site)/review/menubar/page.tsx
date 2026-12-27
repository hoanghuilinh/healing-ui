"use client"

import { Menubar, MenubarMenu, MenubarTrigger } from "@/registry/healing/ui/menubar"

import spec from "../../../../../scripts/review/menubar.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/menubar.json. 5 mục "Label" như Figma.
export default function MenubarReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Menubar key={i} size={v.size as "sm" | "md"}>
              {Array.from({ length: 5 }, (_, j) => (
                <MenubarMenu key={j}>
                  <MenubarTrigger>Label</MenubarTrigger>
                </MenubarMenu>
              ))}
            </Menubar>
          ))}
        </div>
      ))}
    </div>
  )
}

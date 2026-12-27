"use client"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

import spec from "../../../../../scripts/review/header-nav-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/header-nav-button.json.
// open dựng bằng đúng class của data-popup-open (chữ text-secondary-hover, mũi tên xoay), không mở panel thật.
export default function HeaderNavButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <NavigationMenu key={i} variant="website">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={v.open === "true" ? "text-secondary-hover [&_svg]:rotate-180" : undefined}
                  >
                    {r.props.label}
                  </NavigationMenuTrigger>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          ))}
        </div>
      ))}
    </div>
  )
}

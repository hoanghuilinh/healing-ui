"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

import spec from "../../../../../scripts/review/nav-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/nav-button.json.
// Mỗi mục là một NavigationMenu variant app riêng; showChevron dựng bằng NavigationMenuTrigger.
export default function NavButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <NavigationMenu key={i} variant="app">
              <NavigationMenuList>
                <NavigationMenuItem>
                  {r.props.showChevron ? (
                    <NavigationMenuTrigger>
                      <PlusIcon />
                      {r.props.label}
                    </NavigationMenuTrigger>
                  ) : (
                    <NavigationMenuLink href="#" active={v.current === "true"} icon={<PlusIcon />}>
                      {r.props.label}
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          ))}
        </div>
      ))}
    </div>
  )
}

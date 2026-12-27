"use client"

import CubeIcon from "@healing-icons/react/outline/cube"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

import spec from "../../../../../scripts/review/nav-menu-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/nav-menu-item.json.
// Mục panel chỉ có kiểu Nav menu item khi nằm trong NavigationMenuContent: mỗi hàng là một menu mở sẵn,
// hàng (data-review-row) nằm trong panel; các menu cách nhau 200 để panel không chồng lên nhau.
export default function NavMenuItemReview() {
  return (
    <div className="flex flex-col items-start p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} className="h-[200px]">
          <NavigationMenu defaultValue="x" variant="website">
            <NavigationMenuList>
              <NavigationMenuItem value="x">
                <NavigationMenuTrigger>{r.id}</NavigationMenuTrigger>
                <NavigationMenuContent className="p-0">
                  <div id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
                    {r.variants.map((_, i) => (
                      <NavigationMenuLink key={i} href="#" icon={<CubeIcon />} description={r.props.description}>
                        {r.props.title}
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      ))}
    </div>
  )
}

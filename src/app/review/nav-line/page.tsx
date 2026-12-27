"use client"

import * as React from "react"
import HouseIcon from "@healing-icons/react/outline/house"

import { Button } from "@/registry/healing/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

/**
 * Navigation menu variant line (Figma Tab 43:2412, type line, size md): hàng ngắn, hàng dài phải cuộn, mục có khung mở, mục bị khoá.
 * Dùng cho tests/navigation-menu.spec.ts.
 */
const PAGES = [
  "Overview",
  "Notifications",
  "Analytics",
  "Favorites",
  "History",
  "Members",
  "Preferences",
  "Integrations",
  "Billing",
]

export default function NavLineReview() {
  const [current, setCurrent] = React.useState("Billing")
  return (
    <div className="flex flex-col gap-5xl p-3xl">
      <NavigationMenu variant="line" aria-label="Short">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#short" active icon={<HouseIcon />}>
              Overview
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#short">Members</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>More</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#short">Billing</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger disabled>Locked</NavigationMenuTrigger>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex w-80 flex-col gap-3xl">
        <NavigationMenu variant="line" aria-label="Long">
          <NavigationMenuList>
            {PAGES.map((title) => (
              <NavigationMenuItem key={title}>
                <NavigationMenuLink
                  href={`#${title.toLowerCase()}`}
                  active={title === current}
                  onClick={() => setCurrent(title)}
                >
                  {title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <Button
          hierarchy="secondary"
          size="sm"
          onClick={() => setCurrent("Overview")}
        >
          Go to Overview
        </Button>
      </div>
    </div>
  )
}

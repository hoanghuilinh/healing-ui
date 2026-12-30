import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { OWN_NAME } from "@/registry/healing/lib/inline-text"
import { OneLine } from "@/registry/healing/lib/one-line"
import { cn } from "@/registry/healing/lib/utils"
import { Dot } from "@/registry/healing/ui/dot"
import { Link } from "@/registry/healing/ui/link"

const PROJECTS = [
  { name: "Healing UI", href: "#/projects/healing-ui", color: "blue" },
  { name: "Website refresh", href: "#/projects/website", color: "purple" },
  { name: "Mobile app", href: "#/projects/mobile-app", color: "pink" },
] as const

// Figma .Nav featured card type=current-projects: hàng 20, cách nhau 8; chấm màu, tên, mũi tên. Vùng bấm của mỗi hàng nới thêm 4 ở
// trên, dưới nên cao 28 và không chồng nhau.
export function ProjectsCard() {
  return (
    <FeaturedCard outline title="Recent projects">
      <ul className="-mt-xs flex list-none flex-col gap-md p-0">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <a
              href={project.href}
              className="group/project relative flex items-center gap-md rounded-xs text-sm font-medium text-tertiary outline-none before:absolute before:inset-x-0 before:-inset-y-xs hover:text-tertiary-hover focus-visible:shadow-focus-ring"
            >
              <Dot size="md" color={project.color} className="p-px" />
              <OneLine dir="auto" className={cn(OWN_NAME, "min-w-0 flex-1")}>
                {project.name}
              </OneLine>
              <ChevronRightIcon
                aria-hidden
                className="size-4 shrink-0 text-fg-quaternary group-hover/project:text-fg-quaternary-hover rtl:-scale-x-100"
              />
            </a>
          </li>
        ))}
      </ul>
      <Link
        size="xs"
        href="#/projects"
        iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
      >
        All projects
      </Link>
    </FeaturedCard>
  )
}

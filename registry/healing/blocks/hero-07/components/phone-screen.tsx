import { cn } from "@/registry/healing/lib/utils"

import { MockupDashboard } from "./mockup-dashboard"

/** Khung "Modern screen mockup" bản mobile (293 x 592): viền bo như bản desktop thu nhỏ, màn hình là dashboard mobile. */
export function PhoneScreen({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-slot="screen-mockup"
      className={cn(
        "h-[592px] w-[293px] shrink-0 rounded-[24px] bg-primary p-[3px] shadow-xl ring-1 ring-(--color-border-secondary-alt) select-none",
        className
      )}
    >
      <div
        dir="ltr"
        className="h-full rounded-[21px] bg-primary p-[3px] shadow-[inset_0_0_4px_var(--color-alpha-black-10)]"
      >
        <div className="h-full overflow-hidden rounded-[18px] bg-primary ring-2 ring-utility-neutral-200">
          <MockupDashboard />
        </div>
      </div>
    </div>
  )
}

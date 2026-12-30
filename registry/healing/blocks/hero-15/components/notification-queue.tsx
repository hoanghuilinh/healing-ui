import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Chồng thông báo trang trí cạnh khung iPhone (Figma "Notification queue" 320 rộng, mục cách 12): mỗi mục đệm 16, bo 8, avatar lg và
// chữ Text sm (tên, đối tượng màu brand, đậm vừa). Nền bg-primary, viền trong border-secondary_alt, shadow-lg như Toast. Ở block CTA, Figma cho hai mục cuối
// mờ dần (75%, 50%); code giữ rõ cả bốn vì chữ mờ không đạt tương phản 4.5:1 (axe vẫn kiểm chữ trong vùng aria-hidden).
// Chỉ là hình minh hoạ: aria-hidden.

const ITEMS = [
  {
    initials: "OR",
    who: "Olivia Rhye",
    text: " followed you!",
    sub: "@oliviarhye",
  },
  {
    initials: "CW",
    who: "Candice Wu",
    text: " and 2 others gave you kudos on ",
    target: "Design 101",
    tail: " post",
  },
  {
    initials: "PB",
    who: "Phoenix Baker",
    text: " joined your team ",
    target: "Melbourne Startups Growth",
  },
  {
    initials: "LS",
    who: "Lana Steiner",
    text: " just launched ",
    target: "The 10k users challenge workbook",
  },
]

export function NotificationQueue({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      aria-hidden="true"
      data-slot="notification-queue"
      className={cn("flex w-[320px] flex-col gap-xl", className)}
      {...props}
    >
      {ITEMS.map((it) => (
        <li
          key={it.who}
          className="flex items-center gap-xl rounded-md bg-primary p-2xl shadow-lg ring-1 ring-(--color-border-secondary-alt) forced-edge ring-inset"
        >
          <Avatar size="lg" className="shrink-0">
            <AvatarFallback>{it.initials}</AvatarFallback>
          </Avatar>
          <p className="text-sm text-secondary">
            <span className="font-medium text-brand-secondary">{it.who}</span>
            {it.text}
            {it.target && (
              <span className="font-medium text-brand-secondary">
                {it.target}
              </span>
            )}
            {it.tail}
            {it.sub && (
              <span className="block text-tertiary">
                <bdi>{it.sub}</bdi>
              </span>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

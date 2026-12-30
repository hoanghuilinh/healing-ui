"use client"

import * as React from "react"

import { withDefaults } from "@/registry/healing/lib/element"
import { cn } from "@/registry/healing/lib/utils"
import { Field, FieldContent, FieldContext, FieldDescription, FieldItem, FieldLabel } from "@/registry/healing/ui/field"

// Figma: Checkbox card (16799:809), Radio card (124:2838), Switch card (17128:16341). Bảng ánh xạ: docs/mapping/choice-card.md.
// Ba set chỉ khác control bên trong: một ChoiceCard bọc Checkbox, RadioGroupItem hoặc Switch (như Field Choice Card của shadcn).
// Dựng trên FieldItem: nhãn nối với control, mô tả nối bằng aria-describedby; nhãn phủ cả thẻ nên bấm đâu cũng chọn.

type ChoiceCardSize = "sm" | "md"

type ChoiceCardProps = Omit<React.ComponentProps<typeof FieldItem>, "children" | "size" | "title"> & {
  /** Control bên trong: <Checkbox />, <RadioGroupItem value="…" /> hoặc <Switch />. */
  control: React.ReactElement
  /** Tiêu đề, là tên đọc của control. */
  title: React.ReactNode
  /** Chữ phụ sau tiêu đề (text-tertiary), ví dụ giá. */
  subtext?: React.ReactNode
  /** Badge sau tiêu đề (layout stacked: góc phải thân thẻ). */
  badge?: React.ReactNode
  /** Mô tả dưới tiêu đề, nối vào control bằng aria-describedby. */
  description?: React.ReactNode
  /** Phần đầu thẻ: Featured icon md, Avatar md, icon thẻ thanh toán. */
  icon?: React.ReactNode
  /**
   * Hình minh hoạ phía trên, rộng hết thẻ, cao 160 (sm 120): chọn giao diện, bố cục, mẫu. img, video phủ kín khung; hình vẽ
   * bằng phần tử khác thì canh giữa. Chỉ cho layout inline.
   */
  media?: React.ReactNode
  /** sm: chữ Text sm, control 16 · md: chữ Text md, control 20 (thường dùng). Mặc định md. */
  size?: ChoiceCardSize
  /** start: control bên trái (mặc định khi không có icon, media) · end: bên phải (mặc định khi có icon, media; Switch luôn nên end). */
  controlPosition?: "start" | "end"
  /**
   * inline (mặc định): icon, chữ, control một hàng · stacked (Figma Radio card type icon-card): đầu thẻ icon, tiêu đề
   * Text lg (sm: Text md), control, kẻ dưới; thân thẻ là mô tả và children, Badge ở góc phải (điện thoại: ở trên). Gói giá, gói dịch vụ.
   */
  layout?: "inline" | "stacked"
  /** Nội dung thêm dưới mô tả: giá, Badge, hàng link (Default, Edit). Phần tử bấm được nằm trên lớp nhãn phủ thẻ. */
  children?: React.ReactNode
}

/**
 * Thẻ chọn: một lựa chọn có tiêu đề, mô tả, icon; cả thẻ là vùng bấm. Chọn: viền border-brand 2.
 * Nhiều thẻ chọn một đặt trong RadioGroup, chọn nhiều trong CheckboxGroup; thẻ bật tắt ngay dùng Switch.
 */
function ChoiceCard({
  className,
  control,
  title,
  subtext,
  badge,
  description,
  icon,
  media,
  size = "md",
  controlPosition,
  layout = "inline",
  children,
  ...props
}: ChoiceCardProps) {
  const { inRoot } = React.useContext(FieldContext)
  const hasMedia = media != null && layout === "inline"
  const position = controlPosition ?? (icon || hasMedia ? "end" : "start")
  const ctrl = (
    <span
      data-slot="choice-card-control"
      className={cn(
        // Lề 2 px mà ô chọn tự thêm trong Field thì bỏ: ở thẻ, khung này đặt chỗ cho nó.
        "relative z-10 flex shrink-0 [&>[data-slot]]:mt-0",
        // Đầu thẻ: giữa dòng tiêu đề. Cuối thẻ: ngang mép trên của icon, tiêu đề; ô chọn cách chữ 4, Switch cách 12.
        layout === "stacked"
          ? "items-center"
          : position === "start"
            ? cn("items-center", size === "md" ? "min-h-6" : "min-h-5")
            : "items-start not-has-[>[data-slot=switch]]:-ms-md",
        // Rê chuột lên thẻ thì control cũng hiện hover (Figma Radio card, Checkbox card state=hover).
        "group-hover/choice-card:[&>:not([data-checked]):not([data-disabled]):not([aria-invalid])]:inset-ring-(--color-border-control-hover)",
        "group-hover/choice-card:[&>[data-checked]:not([data-disabled]):not([aria-invalid])]:bg-brand-control-hover"
      )}
    >
      {withDefaults(control, { size: size === "md" ? "md" : "sm" })}
    </span>
  )
  const labelEl = (
    <FieldLabel
      subtext={subtext}
      badge={layout === "stacked" ? undefined : badge}
      // Nhãn phủ cả thẻ (lớp ::after) để bấm chỗ nào cũng chọn; control nằm trên (z-10) vẫn bấm trực tiếp được.
      className={cn(
        // Thẻ hẹp: chữ phụ, Badge xuống dòng thay vì đẩy control ra ngoài thẻ.
        "cursor-pointer flex-wrap gap-y-0 text-secondary after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] in-data-disabled:cursor-not-allowed",
        layout === "stacked" && cn("font-semibold", size === "md" ? "text-lg" : "text-md")
      )}
    >
      {title}
    </FieldLabel>
  )
  // Link, nút trong thẻ nằm trên lớp nhãn phủ (z-10) để bấm được mà không chọn thẻ.
  const extra = children && <div className={cn("relative z-10 flex flex-col items-start gap-xl", size === "md" ? "pt-lg" : "pt-md")}>{children}</div>
  if (layout === "stacked") {
    const stacked = (
      <FieldItem
        data-slot="choice-card"
        data-size={size}
        data-layout="stacked"
        size={size}
        className={cn(
          "group/choice-card relative isolate flex-col items-stretch gap-0 rounded-xl bg-primary transition-[box-shadow,background-color] duration-100 motion-reduce:transition-none print:break-inside-avoid",
          "inset-ring inset-ring-(--color-border-secondary)",
          "has-data-checked:inset-ring-2 has-data-checked:inset-ring-(--color-border-brand)",
          "has-focus-visible:shadow-focus-ring",
          "has-data-disabled:bg-disabled-subtle has-data-disabled:inset-ring-(--color-border-disabled-subtle)",
          className
        )}
        {...props}
      >
        {/* Đầu thẻ: đệm 12, phải 20; kẻ dưới vẽ phía trong (1 border-secondary, 2 border-brand khi chọn) như stroke Figma. */}
        <div
          data-slot="choice-card-header"
          className="flex items-center gap-xs py-xl ps-xl pe-3xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b group-has-data-checked/choice-card:shadow-[inset_0_-2px_0_var(--color-border-brand)] forced-colors:group-has-data-checked/choice-card:border-b-2 forced-colors:group-has-data-checked/choice-card:border-[Highlight]"
        >
          <div className="flex min-w-0 flex-1 items-center gap-xl">
            {icon && (
              <span data-slot="choice-card-icon" className="flex shrink-0">
                {icon}
              </span>
            )}
            {labelEl}
          </div>
          {ctrl}
        </div>
        {/* Thân thẻ đệm 16; Badge góc phải (Figma icon-card showBadge cách mép 16), đặt trong hàng để không đè chữ; điện thoại: trên chữ, cách 16. */}
        <div data-slot="choice-card-body" className="flex flex-col-reverse items-start gap-2xl p-2xl tablet:flex-row tablet:gap-xs">
          <FieldContent className={cn("w-full tablet:w-auto", size === "md" ? "gap-md" : "gap-xs")}>
            {description && <FieldDescription>{description}</FieldDescription>}
            {children && <div className="relative z-10 flex flex-col items-start gap-md">{children}</div>}
          </FieldContent>
          {badge && <span className="relative z-10 flex shrink-0">{badge}</span>}
        </div>
      </FieldItem>
    )
    return inRoot ? stacked : <Field className="w-auto">{stacked}</Field>
  }
  // Ô chọn cỡ sm ở đầu thẻ cách chữ 8; mọi khe khác 12.
  const gap = size === "sm" && position === "start" && !icon ? "gap-md" : "gap-xl"
  const row = (
    <>
      {position === "start" && ctrl}
      {icon && (
        <span data-slot="choice-card-icon" className="flex shrink-0">
          {icon}
        </span>
      )}
      <FieldContent className={size === "md" ? "gap-xxs" : "gap-0"}>
        {labelEl}
        {description && <FieldDescription>{description}</FieldDescription>}
        {extra}
      </FieldContent>
      {position === "end" && ctrl}
    </>
  )
  const card = (
    <FieldItem
      data-slot="choice-card"
      data-size={size}
      size={size}
      className={cn(
        "group/choice-card relative isolate items-start rounded-xl bg-primary p-2xl transition-[box-shadow,background-color] duration-100 motion-reduce:transition-none print:break-inside-avoid",
        "inset-ring inset-ring-(--color-border-secondary)",
        "has-data-checked:inset-ring-2 has-data-checked:inset-ring-(--color-border-brand)",
        "has-focus-visible:shadow-focus-ring",
        "data-disabled:bg-disabled-subtle data-disabled:inset-ring-(--color-border-disabled-subtle)",
        "has-data-disabled:bg-disabled-subtle has-data-disabled:inset-ring-(--color-border-disabled-subtle)",
        hasMedia ? "flex-col items-stretch gap-xl" : gap,
        className
      )}
      {...props}
    >
      {hasMedia ? (
        <>
          <div
            data-slot="choice-card-media"
            className={cn(
              "flex shrink-0 items-center justify-center overflow-hidden rounded-xs bg-secondary forced-edge [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover",
              size === "md" ? "h-40" : "h-30"
            )}
          >
            {media}
          </div>
          <div className={cn("flex items-start", gap)}>{row}</div>
        </>
      ) : (
        row
      )}
    </FieldItem>
  )
  // Đứng riêng (thường là Switch card, ngoài CheckboxGroup, RadioGroup): Field.Item cần Field.Root bao ngoài.
  return inRoot ? card : <Field className="w-auto">{card}</Field>
}

export { ChoiceCard }
export type { ChoiceCardProps, ChoiceCardSize }

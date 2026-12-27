import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"

import { ButtonGroup, ButtonGroupItem, ButtonGroupText } from "@/registry/healing/ui/button-group"

import spec from "../../../../../scripts/review/button-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/button-group.json.
// Nội dung mặc định của set: 3 mục "Label", mục đầu current (pressed); stepper: trừ (tắt), "1", cộng;
// only: mũi tên trái, cộng, mũi tên phải. Icon placeholder của Figma đổi sang plus ở khung tạm.
function Sample({ icon }: { icon: string }) {
  if (icon === "stepper")
    return (
      <>
        <ButtonGroupItem iconOnly aria-label="Giảm" disabled>
          <MinusIcon />
        </ButtonGroupItem>
        <ButtonGroupText>1</ButtonGroupText>
        <ButtonGroupItem iconOnly aria-label="Tăng">
          <PlusIcon />
        </ButtonGroupItem>
      </>
    )
  if (icon === "only")
    return (
      <>
        <ButtonGroupItem iconOnly aria-label="Trước" pressed>
          <ArrowLeftIcon />
        </ButtonGroupItem>
        <ButtonGroupItem iconOnly aria-label="Thêm">
          <PlusIcon />
        </ButtonGroupItem>
        <ButtonGroupItem iconOnly aria-label="Sau">
          <ArrowRightIcon />
        </ButtonGroupItem>
      </>
    )
  return (
    <>
      {[0, 1, 2].map((i) => (
        <ButtonGroupItem key={i} pressed={i === 0}>
          {icon === "leading" ? <PlusIcon /> : null}
          Label
        </ButtonGroupItem>
      ))}
    </>
  )
}

export default function ButtonGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <ButtonGroup key={i} size={v.size as "sm" | "md"} aria-label={`Nhóm ${v.icon} ${v.size}`}>
              <Sample icon={v.icon} />
            </ButtonGroup>
          ))}
        </div>
      ))}
    </div>
  )
}

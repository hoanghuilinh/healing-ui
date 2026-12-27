import PlusIcon from "@healing-icons/react/outline/plus"

import {
  IconButtonGroup,
  IconButtonGroupItem,
  type IconButtonGroupHierarchy,
} from "@/registry/healing/ui/icon-button-group"

import spec from "../../../../../scripts/review/icon-button-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/icon-button-group.json.
// Figma: 3 mục icon placeholder, khung so đổi sang plus như code.
export default function IconButtonGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <IconButtonGroup
              key={i}
              aria-label="Actions"
              hierarchy={v.hierarchy as IconButtonGroupHierarchy}
              orientation={v.orientation as "horizontal" | "vertical"}
            >
              <IconButtonGroupItem icon={<PlusIcon />} accessibleLabel="Add 1" tooltip={false} />
              <IconButtonGroupItem icon={<PlusIcon />} accessibleLabel="Add 2" tooltip={false} />
              <IconButtonGroupItem icon={<PlusIcon />} accessibleLabel="Add 3" tooltip={false} />
            </IconButtonGroup>
          ))}
        </div>
      ))}
    </div>
  )
}

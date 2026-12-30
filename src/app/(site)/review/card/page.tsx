import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"

import { Button } from "@/registry/healing/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardCornerAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
  type CardSize,
  type CardVariant,
} from "@/registry/healing/ui/card"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"

import spec from "../../../../../scripts/review/card.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/card.json.
// Figma rộng 400, header "Title" + mô tả + menu icon-simple (24), slot content trống cao 120.
const DESC = "Description text goes here. It can wrap to a second line when needed."

type V = { style: string; size: string; selected?: boolean; footer?: boolean; header?: boolean; corner?: boolean }

function Menu24() {
  return <ButtonUtility size="3xs" hierarchy="tertiary" icon={<DotsVerticalIcon />} accessibleLabel="Thêm" />
}

export default function CardReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {(r.variants as V[]).map((v, i) => (
            <Card key={i} variant={v.style as CardVariant} size={v.size as CardSize} selected={v.selected} className="w-100">
              {v.header !== false && (
                <CardHeader>
                  <CardHeading>
                    <CardTitle>Title</CardTitle>
                    <CardDescription>{DESC}</CardDescription>
                  </CardHeading>
                  <CardAction>
                    <Menu24 />
                  </CardAction>
                </CardHeader>
              )}
              <CardContent className="h-30" />
              {v.footer && (
                <CardFooter>
                  <Button hierarchy={v.style === "brand" ? "overlay" : "secondary"} size="sm">
                    Cancel
                  </Button>
                  <Button hierarchy={v.style === "brand" ? "secondary" : "primary"} size="sm">
                    Save
                  </Button>
                </CardFooter>
              )}
              {v.corner && (
                <CardCornerAction>
                  <Menu24 />
                </CardCornerAction>
              )}
            </Card>
          ))}
        </div>
      ))}
    </div>
  )
}

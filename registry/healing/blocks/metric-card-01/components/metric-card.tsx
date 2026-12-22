import {
  ChartLineIcon,
  DotsVerticalIcon,
  DownloadIcon,
  TrashIcon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Card,
  CardContent,
  CardCornerAction,
  type CardProps,
} from "@/registry/healing/ui/card"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { Skeleton, SkeletonText } from "@/registry/healing/ui/skeleton"

// Khung thẻ số liệu dùng chung cho metric-card-01 đến 09 và các dashboard (Figma Metric card 19005:4107): Card outline md, Metric ở
// trên, phần riêng của từng kiểu ở dưới, cách nhau bằng đệm của thẻ. Đang tải thì khung xương cao đúng bằng thẻ thật.

type MetricCardProps = CardProps & {
  /** Tên số liệu: tên nút ba chấm và câu đọc lúc đang tải. */
  name: string
  /** Menu ba chấm ở góc. */
  menu?: boolean
  /** Khung xương thay nội dung. */
  loading?: boolean
  /** Chiều cao khối xương cuối (class h-*), sao cho thẻ cao bằng lúc có số liệu. */
  skeleton?: string
}

export function MetricCard({
  name,
  menu = true,
  loading = false,
  skeleton = "h-17",
  size = "md",
  className,
  children,
  ...props
}: MetricCardProps) {
  return (
    <Card
      size={size}
      aria-busy={loading || undefined}
      className={cn("h-full", className)}
      {...props}
    >
      {menu ? (
        <CardCornerAction>
          <Menu>
            <MenuTrigger
              render={
                <ButtonUtility
                  size="3xs"
                  hierarchy="tertiary"
                  icon={<DotsVerticalIcon />}
                  accessibleLabel={`${name} options`}
                />
              }
            />
            <MenuContent align="end">
              <MenuItem>
                <ChartLineIcon aria-hidden />
                View report
              </MenuItem>
              <MenuItem>
                <DownloadIcon aria-hidden />
                Download CSV
              </MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger">
                <TrashIcon aria-hidden />
                Remove card
              </MenuItem>
            </MenuContent>
          </Menu>
        </CardCornerAction>
      ) : null}
      <CardContent
        className={cn(
          "flex-1",
          // Nhãn dài dừng trước nút ba chấm.
          menu && "[&>[data-slot=metric]:first-child]:pe-3xl"
        )}
      >
        {loading ? (
          <>
            <span className="sr-only">Loading {name}</span>
            <SkeletonText size="sm" className="w-24" />
            <SkeletonText
              size="xl"
              className={size === "xs" ? "w-25" : "w-40"}
            />
            <Skeleton
              shape="rectangle"
              className={cn("w-full grow", skeleton)}
            />
          </>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  )
}

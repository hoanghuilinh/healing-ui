"use client"

import * as React from "react"

import { useToday } from "@/registry/healing/lib/today"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/registry/healing/ui/avatar"
import { BarList } from "@/registry/healing/ui/bar-list"
import { Button } from "@/registry/healing/ui/button"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  formatFileSize,
} from "@/registry/healing/ui/file-upload"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/healing/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { SparkChart } from "@/registry/healing/ui/spark-chart"
import { Tracker } from "@/registry/healing/ui/tracker"

type CardProps = { className?: string }

// Số liệu, tên người ở đây đều là mẫu.
const PERIODS = {
  week: {
    label: "Tuần",
    value: "42,8",
    trend: "12%",
    comparison: "so với tuần trước",
    chart: [18, 24, 21, 30, 28, 36, 41],
    sources: [4120, 2630, 1480, 610],
  },
  month: {
    label: "Tháng",
    value: "186,5",
    trend: "8%",
    comparison: "so với tháng trước",
    chart: [22, 26, 24, 29, 33, 31, 35, 34, 38, 37, 42, 45],
    sources: [17840, 11260, 7930, 3150],
  },
  year: {
    label: "Năm",
    value: "2.140",
    trend: "31%",
    comparison: "so với năm trước",
    chart: [14, 17, 16, 21, 24, 23, 28, 30, 29, 35, 38, 44],
    sources: [214600, 139800, 96400, 40200],
  },
}
const SOURCES = ["Tìm kiếm", "Vào thẳng", "Mạng xã hội", "Bản tin"]

export function RevenueCard({ className }: CardProps) {
  const [period, setPeriod] = React.useState<keyof typeof PERIODS>("month")
  const now = PERIODS[period]
  return (
    <Card className={className}>
      <CardContent>
        <SegmentedControl
          size="xs"
          aria-label="Kỳ báo cáo"
          value={period}
          onValueChange={(value) => setPeriod(value as typeof period)}
        >
          {Object.entries(PERIODS).map(([value, { label }]) => (
            <SegmentedControlItem key={value} value={value}>
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <Metric
          size="lg"
          label="Doanh thu"
          value={now.value}
          unit="triệu ₫"
          trend={<MetricTrend value={now.trend} comparison={now.comparison} />}
        />
        <SparkChart
          type="bar"
          showCurrent
          data={now.chart}
          className="h-24 w-full"
        />
        <BarList
          label="Lượt xem theo nguồn"
          locale="vi-VN"
          header={["Nguồn", "Lượt xem"]}
          data={SOURCES.map((name, i) => ({
            name,
            value: now.sources[i] ?? 0,
          }))}
        />
      </CardContent>
    </Card>
  )
}

const DAYS = Array.from({ length: 30 }, (_, i) => {
  const ago = 29 - i
  const label = ago ? `${ago} ngày trước` : "Hôm nay"
  return ago === 11
    ? { label, status: "error" as const, text: "Gián đoạn 6 phút" }
    : ago === 20
      ? { label, status: "warning" as const, text: "Phản hồi chậm" }
      : { label, status: "success" as const }
})

export function UptimeCard({ className }: CardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex-1 justify-center gap-lg">
        <div className="flex items-baseline justify-between gap-md">
          <h3 className="text-md font-semibold whitespace-nowrap text-primary">
            Máy chủ
          </h3>
          <p>99,9% trong 30 ngày</p>
        </div>
        <Tracker
          label="Máy chủ, 30 ngày qua: hoạt động 99,9%"
          data={DAYS}
          statusLabels={{
            success: "Bình thường",
            warning: "Chậm",
            error: "Gián đoạn",
          }}
        />
      </CardContent>
    </Card>
  )
}

type Upload = {
  name: string
  size: string
  progress: number
  /** Dòng có sẵn khi mở trang: đứng yên ở giữa chừng để thấy thanh tiến độ. */
  still?: boolean
}

/** Tệp chọn ở đây không rời máy người xem: tiến độ chỉ là mẫu. */
export function UploadCard({ className }: CardProps) {
  const [files, setFiles] = React.useState<Upload[]>([
    { name: "bao-cao-quy-4.pdf", size: "2,4 MB", progress: 64, still: true },
  ])
  const running = files.some((file) => !file.still && file.progress < 100)

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(
      () =>
        setFiles((now) =>
          now.map((file) =>
            file.still || file.progress === 100
              ? file
              : { ...file, progress: Math.min(100, file.progress + 5) }
          )
        ),
      120
    )
    return () => clearInterval(timer)
  }, [running])

  return (
    <Card className={className}>
      <CardContent className="gap-xl">
        <FileUploadDropzone
          multiple
          hint="Tệp không rời máy bạn, đây chỉ là mẫu"
          onFilesChange={(chosen) =>
            setFiles((now) =>
              [
                ...chosen.map((file) => ({
                  name: file.name,
                  size: formatFileSize(file.size),
                  progress: 0,
                })),
                ...now.filter(
                  (old) => !chosen.some((file) => file.name === old.name)
                ),
              ].slice(0, 3)
            )
          }
        />
        <FileUploadList aria-label="Tệp đã chọn">
          {files.map((file) => (
            <FileUploadItem
              key={file.name}
              name={file.name}
              size={file.size}
              status={file.progress === 100 ? "complete" : "uploading"}
              progress={file.progress}
              onRemove={() =>
                setFiles((now) => now.filter((old) => old.name !== file.name))
              }
            />
          ))}
        </FileUploadList>
      </CardContent>
    </Card>
  )
}

/** Thứ Ba tới thứ Sáu của tuần giữa tháng: tháng nào cũng nằm gọn trong một hàng của lịch. */
function midMonthWeek(today: Date): DateRange {
  const from = new Date(today.getFullYear(), today.getMonth(), 8)
  from.setDate(8 + ((9 - from.getDay()) % 7))
  const to = new Date(from)
  to.setDate(from.getDate() + 3)
  return { from, to }
}

export function BookingCard({ className }: CardProps) {
  const today = useToday()
  const [range, setRange] = React.useState<DateRange>()
  return (
    <Card className={className}>
      <CardContent className="items-center">
        <Calendar
          mode="range"
          header="static"
          // Chưa ai chọn thì tô sẵn một khoảng.
          selected={range ?? (today ? midMonthWeek(today) : undefined)}
          onSelect={setRange}
        />
      </CardContent>
    </Card>
  )
}

const PLANS = [
  {
    value: "solo",
    title: "Cá nhân",
    description: "Một người, 10 GB",
    price: "Miễn phí",
  },
  {
    value: "team",
    title: "Nhóm",
    description: "Tới 20 người, 1 TB",
    price: "190.000 ₫",
  },
  {
    value: "company",
    title: "Công ty",
    description: "Không giới hạn, SSO",
    price: "490.000 ₫",
  },
] as const

export function PlanCard({ className }: CardProps) {
  const [plan, setPlan] = React.useState<string>("team")
  const [state, setState] = React.useState<"ready" | "saving" | "saved">(
    "ready"
  )

  React.useEffect(() => {
    if (state !== "saving") return
    const timer = setTimeout(() => setState("saved"), 900)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <Card className={className}>
      <CardHeader divider={false}>
        <CardHeading>
          <CardTitle>Chọn gói</CardTitle>
          <CardDescription>Dùng thử 14 ngày, không cần thẻ.</CardDescription>
        </CardHeading>
      </CardHeader>
      <CardContent className="gap-lg pt-0">
        <RadioGroup
          aria-label="Gói dịch vụ"
          value={plan}
          onValueChange={(value) => {
            setPlan(value as string)
            setState("ready")
          }}
          className="gap-md"
        >
          {PLANS.map(({ value, title, description, price }) => (
            <ChoiceCard
              key={value}
              size="sm"
              control={<RadioGroupItem value={value} />}
              title={title}
              subtext={price}
              description={description}
            />
          ))}
        </RadioGroup>
        <Button
          loading={state === "saving"}
          loadingLabel="Đang bật gói…"
          onClick={() => setState("saving")}
        >
          {state === "saved" ? "Đã bật dùng thử" : "Bắt đầu dùng thử"}
        </Button>
      </CardContent>
    </Card>
  )
}

const PEOPLE = [
  {
    name: "Mai Anh",
    team: "Thiết kế",
    initials: "MA",
    color: "purple",
    online: true,
    role: "admin",
  },
  {
    name: "Quang Huy",
    team: "Lập trình",
    initials: "QH",
    color: "sky",
    online: true,
    role: "edit",
  },
  {
    name: "Thu Hà",
    team: "Kinh doanh",
    initials: "TH",
    color: "orange",
    online: false,
    role: "view",
  },
] as const

export function MembersCard({ className }: CardProps) {
  return (
    <Card className={className}>
      <CardHeader divider={false}>
        <CardHeading>
          <CardTitle>Thành viên</CardTitle>
          <CardDescription>Ai được xem, ai được sửa.</CardDescription>
        </CardHeading>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="flex flex-col gap-xl">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex items-center gap-lg">
              <Avatar size="lg" color={person.color}>
                <AvatarFallback>{person.initials}</AvatarFallback>
                {person.online && <AvatarBadge status="online" />}
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-primary">
                  {person.name}
                </p>
                <p className="truncate text-tertiary">{person.team}</p>
              </div>
              <NativeSelect
                size="sm"
                className="w-auto shrink-0"
                aria-label={`Quyền của ${person.name}`}
                defaultValue={person.role}
              >
                <NativeSelectOption value="view">Xem</NativeSelectOption>
                <NativeSelectOption value="edit">Sửa</NativeSelectOption>
                <NativeSelectOption value="admin">Quản trị</NativeSelectOption>
              </NativeSelect>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

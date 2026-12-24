"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/healing/ui/alert"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"
import { AreaChart } from "@/registry/healing/ui/area-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Meter } from "@/registry/healing/ui/meter"
import { Switch } from "@/registry/healing/ui/switch"

const DATA = [
  { month: "T1", users: 420 },
  { month: "T2", users: 510 },
  { month: "T3", users: 480 },
  { month: "T4", users: 640 },
  { month: "T5", users: 720 },
  { month: "T6", users: 860 },
]
const PEOPLE = [
  {
    name: "Mai Anh",
    role: "Thiết kế",
    initials: "MA",
    status: "Đang hoạt động",
    color: "success",
  },
  {
    name: "Quang Huy",
    role: "Phát triển",
    initials: "QH",
    status: "Đã mời",
    color: "gray",
  },
  {
    name: "Thu Hà",
    role: "Sản phẩm",
    initials: "TH",
    status: "Quản trị",
    color: "brand",
  },
] as const

/** Màn mẫu của trang Create: chỉ dùng component không mở lớp nổi, vì lớp nổi vẽ ngoài khung đổi theme. */
export function ThemePreview() {
  return (
    <div className="grid gap-xl tablet:grid-cols-2 tablet:gap-3xl">
      <div className="flex flex-col gap-md tablet:col-span-2">
        <h3 className="font-display text-display-sm font-semibold">
          Không gian làm việc của nhóm
        </h3>
        <p className="text-tertiary">
          Theo dõi người dùng, thành viên và dung lượng ở một nơi.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Tạo tài khoản</CardTitle>
            <CardDescription>Dùng thử 14 ngày, không cần thẻ.</CardDescription>
          </CardHeading>
        </CardHeader>
        <CardContent className="flex flex-col gap-xl">
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="ban@congty.vn" />
          </Field>
          <Field>
            <FieldItem>
              <Checkbox defaultChecked />
              <FieldLabel>Nhận bản tin hằng tháng</FieldLabel>
            </FieldItem>
          </Field>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-md">
          <Button>Tạo tài khoản</Button>
          <Button hierarchy="secondary">Đăng nhập</Button>
        </CardFooter>
      </Card>
      <ChartCard
        title="Người dùng"
        value="860"
        delta={{ value: "+19,4%", direction: "up" }}
        note="so với tháng trước"
      >
        <AreaChart
          data={DATA}
          index="month"
          config={{ users: { label: "Người dùng" } }}
          label="Người dùng tăng từ 420 lên 860 trong sáu tháng"
        />
      </ChartCard>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Thành viên</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-xl">
            {PEOPLE.map((person) => (
              <li key={person.name} className="flex items-center gap-lg">
                <Avatar>
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-medium">{person.name}</p>
                  <p className="text-tertiary">{person.role}</p>
                </div>
                <Badge color={person.color}>{person.status}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Dung lượng</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className="flex flex-col gap-3xl">
          <div className="flex flex-col gap-md">
            <p className="text-sm text-secondary">Đã dùng 6,8 trong 10 GB</p>
            <Meter
              shape="bar"
              size="sm"
              labelPosition="none"
              label="Dung lượng đã dùng"
              value={6.8}
              max={10}
              valueText="6,8 trong 10 GB"
            />
          </div>
          <Field>
            <FieldItem>
              <Switch defaultChecked />
              <FieldLabel>Tự sao lưu mỗi đêm</FieldLabel>
            </FieldItem>
          </Field>
          <Alert intent="information" variant="lighter">
            <AlertTitle>Sắp hết dung lượng</AlertTitle>
            <AlertDescription>Nâng gói để có thêm 90 GB.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}

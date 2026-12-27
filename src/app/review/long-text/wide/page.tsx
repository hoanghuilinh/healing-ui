"use client"

import * as React from "react"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import HouseIcon from "@healing-icons/react/outline/house"
import LinkIcon from "@healing-icons/react/outline/link"
import PlusIcon from "@healing-icons/react/outline/plus"
import UsersIcon from "@healing-icons/react/outline/users"

import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import { ActivityGauge } from "@/registry/healing/ui/activity-gauge"
import { AreaChart } from "@/registry/healing/ui/area-chart"
import {
  AssistantMessage,
  AssistantMessageAction,
  AssistantMessageActions,
  AssistantMessageBranch,
} from "@/registry/healing/ui/assistant-message"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { BarChart } from "@/registry/healing/ui/bar-chart"
import { BoxPlot } from "@/registry/healing/ui/box-plot"
import { BulletChart } from "@/registry/healing/ui/bullet-chart"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ComboChart } from "@/registry/healing/ui/combo-chart"
import { DayPlanner } from "@/registry/healing/ui/day-planner"
import { DonutChart } from "@/registry/healing/ui/donut-chart"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import {
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
} from "@/registry/healing/ui/field"
import { FunnelChart } from "@/registry/healing/ui/funnel-chart"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { Heatmap } from "@/registry/healing/ui/heatmap"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import { LineChart } from "@/registry/healing/ui/line-chart"
import {
  Message,
  MessageAudio,
  MessageFile,
  MessageLinkCard,
  MessageReply,
} from "@/registry/healing/ui/message"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { RadarChart } from "@/registry/healing/ui/radar-chart"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { SankeyChart } from "@/registry/healing/ui/sankey-chart"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/registry/healing/ui/sidebar"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"
import {
  TableCellInput,
  TableGrid,
} from "@/registry/healing/ui/table-cell-editor"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"
import { Tracker } from "@/registry/healing/ui/tracker"
import { Treemap } from "@/registry/healing/ui/treemap"
import { Typeset } from "@/registry/healing/ui/typeset"
import { WaterfallChart } from "@/registry/healing/ui/waterfall-chart"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

// Component rộng hơn một thẻ (thanh bên, bảng, lịch, biểu đồ, hội thoại) với chữ dài hơn chỗ dành cho nó.
// Mỗi ô đặt bề rộng riêng; màn hẹp hơn thì ô co theo màn. tests/long-text.spec.ts đo như trang /review/long-text.

const TEXTS = {
  sentence: "Xuất báo cáo doanh thu theo khu vực và tháng",
  word: "nguyen.thi.phuong.thao.ketoan@congtyvidu.example",
}

const at = (day: number, hour = 9, minute = 0) =>
  new Date(2026, 9, day, hour, minute)
const NOW = at(8, 10)
const MONTHS = ["Th1", "Th2", "Th3", "Th4", "Th5", "Th6"]
const SERIES = MONTHS.map((month, i) => ({
  month,
  a: 40 + i * 12,
  b: 70 - i * 6,
}))
const two = (t: string) => ({ a: { label: t }, b: { label: `${t} 2` } })
const names = (t: string) => [t, `${t} 2`, "Ngắn", `${t} 4`]

const events = (t: string) => [
  {
    id: "1",
    title: t,
    start: at(8, 9),
    end: at(8, 9, 30),
    color: "brand" as const,
  },
  {
    id: "2",
    title: t,
    start: at(8, 9),
    end: at(8, 10, 30),
    color: "green" as const,
    description: t,
  },
  {
    id: "3",
    title: t,
    start: at(8, 11),
    end: at(8, 13),
    color: "orange" as const,
    description: t,
  },
  {
    id: "4",
    title: t,
    start: at(8),
    end: at(9),
    allDay: true,
    color: "purple" as const,
  },
  { id: "5", title: t, start: at(9, 14), end: at(9, 15), dot: true },
]

type Case = [width: number, render: (t: string) => React.ReactNode]

const CASES: Record<string, Case> = {
  sidebar: [
    280,
    (t) => (
      <SidebarProvider keyboardShortcut={false} className="min-h-0">
        <Sidebar variant="flush" collapsible="none" aria-label="Thanh bên">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="md">
                  <HouseIcon />
                  <span>{t}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel
                action={
                  <SidebarMenuAction
                    icon={<PlusIcon />}
                    accessibleLabel="Thêm"
                  />
                }
              >
                {t}
              </SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <UsersIcon />
                    <span>{t}</span>
                    <SidebarMenuBadge>128</SidebarMenuBadge>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <UsersIcon />
                    <span>{t}</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>128</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <GearIcon />
                    {t}
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <FolderIcon />
                    <span>{t}</span>
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#sidebar">
                        <span>{t}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#sidebar">
                        {t}
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>{t}</SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    ),
  ],
  table: [
    480,
    (t) => (
      <Table>
        <TableCaption>{t}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead sort="ascending" onSort={() => {}}>
              {t}
            </TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead className="text-right">Số tiền</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell rowHeader>{t}</TableCell>
            <TableCell>{t}</TableCell>
            <TableCell className="text-right tabular-nums">2.500.000</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>{t}</TableCell>
            <TableCell className="text-right tabular-nums">2.500.000</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
  ],
  "table-cell-input": [
    480,
    (t) => (
      <TableGrid aria-label="Bảng sửa tại ô">
        <TableHeader>
          <TableRow>
            <TableHead>Tên</TableHead>
            <TableHead>Ghi chú</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCellInput value={t} label="Tên" description={t} />
            <TableCellInput value={t} label="Ghi chú" />
          </TableRow>
        </TableBody>
      </TableGrid>
    ),
  ],
  "event-calendar-month": [
    760,
    (t) => (
      <EventCalendar
        events={events(t)}
        view="month"
        date={NOW}
        today={NOW}
        now={NOW}
        onAddEvent={() => {}}
      />
    ),
  ],
  "event-calendar-week": [
    760,
    (t) => (
      <EventCalendar
        events={events(t)}
        view="week"
        date={NOW}
        today={NOW}
        now={NOW}
      />
    ),
  ],
  "event-calendar-day": [
    760,
    (t) => (
      <EventCalendar
        events={events(t)}
        view="day"
        date={NOW}
        today={NOW}
        now={NOW}
      />
    ),
  ],
  "event-calendar-agenda": [
    360,
    (t) => (
      <EventCalendar
        events={events(t)}
        view="agenda"
        date={NOW}
        today={NOW}
        now={NOW}
      />
    ),
  ],
  // Tên tháng, tên nút tiếng Việt dài hơn tiếng Anh: đầu lịch trên điện thoại là chỗ hẹp nhất.
  "event-calendar-month-vi": [
    358,
    (t) => (
      <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
        <EventCalendar
          events={events(t)}
          view="month"
          date={NOW}
          today={NOW}
          now={NOW}
          onAddEvent={() => {}}
        />
      </LabelsProvider>
    ),
  ],
  "event-calendar-week-vi": [
    358,
    (t) => (
      <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
        <EventCalendar
          events={events(t)}
          view="week"
          date={NOW}
          today={NOW}
          now={NOW}
          onSearch={() => {}}
        />
      </LabelsProvider>
    ),
  ],
  "day-planner": [
    360,
    (t) => (
      <DayPlanner
        events={events(t).map((e) => ({ ...e, note: t }))}
        date={NOW}
        today={NOW}
        now={NOW}
        title={t}
      />
    ),
  ],
  gantt: [
    760,
    (t) => (
      <GanttChart
        label={t}
        today={NOW}
        start={at(1)}
        weeks={6}
        defaultExpanded={["1"]}
        tasks={[
          {
            id: "1",
            name: t,
            children: [
              { id: "1a", name: t, start: at(2), end: at(16), color: "indigo" },
              { id: "1b", name: t, start: at(20), end: at(21), color: "green" },
              { id: "1c", name: t, start: at(22), type: "milestone" },
            ],
          },
          { id: "2", name: "Ngắn", start: at(5), end: at(30) },
        ]}
      />
    ),
  ],
  "resource-schedule": [
    760,
    (t) => (
      <ResourceSchedule
        date={NOW}
        now={NOW}
        today={NOW}
        resourceLabel={t}
        resources={[
          { id: "a", name: t, description: t },
          { id: "b", name: "Ngắn" },
        ]}
        events={[
          {
            id: "1",
            resourceId: "a",
            title: t,
            start: at(8, 9),
            end: at(8, 9, 30),
          },
          {
            id: "2",
            resourceId: "a",
            title: t,
            start: at(8, 10),
            end: at(8, 13),
            description: t,
          },
        ]}
      />
    ),
  ],
  "time-slot-picker": [
    360,
    () => (
      <TimeSlotPicker
        locale="vi-VN"
        today={NOW}
        defaultDay={NOW}
        slots={[8, 9, 10, 11].flatMap((h) => [
          { start: at(8, h) },
          { start: at(8, h, 30), disabled: h === 9 },
        ])}
      />
    ),
  ],
  questionnaire: [
    360,
    (t) => (
      <Questionnaire
        items={[{ name: "a" }, { name: "b", required: true }]}
        defaultIndex={0}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem name="a">
          <QuestionnaireTitle>{t}</QuestionnaireTitle>
          <QuestionnaireDescription>{t}</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="1" description={t}>
              {t}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="2">{t}</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireInput label={t} />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious>{t}</QuestionnairePrevious>
          <QuestionnaireSkip>Bỏ qua câu này</QuestionnaireSkip>
          <QuestionnaireNext>{t}</QuestionnaireNext>
        </QuestionnaireActions>
      </Questionnaire>
    ),
  ],
  "checkbox-group": [
    240,
    (t) => (
      <CheckboxGroup defaultValue={["1"]}>
        <FieldLegend variant="label">{t}</FieldLegend>
        {["1", "2"].map((v) => (
          <FieldItem key={v}>
            <Checkbox value={v} />
            <FieldLabel>{t}</FieldLabel>
          </FieldItem>
        ))}
        <FieldDescription>{t}</FieldDescription>
      </CheckboxGroup>
    ),
  ],
  "radio-group-horizontal": [
    360,
    (t) => (
      <RadioGroup defaultValue="1" orientation="horizontal">
        <FieldLegend variant="label">{t}</FieldLegend>
        {["1", "2"].map((v) => (
          <FieldItem key={v}>
            <RadioGroupItem value={v} />
            <FieldLabel>{v === "1" ? t : "Ngắn"}</FieldLabel>
          </FieldItem>
        ))}
      </RadioGroup>
    ),
  ],
  "image-upload": [
    320,
    (t) => <ImageUpload title={t} description={t} uploadLabel={t} />,
  ],
  "image-upload-horizontal": [
    480,
    (t) => (
      <ImageUpload
        alignment="horizontal"
        title={t}
        description={t}
        uploadLabel={t}
      />
    ),
  ],
  "wheel-picker": [
    320,
    (t) => (
      <WheelPicker aria-label="Chọn">
        <WheelPickerColumn
          aria-label="Mục"
          options={names(t)}
          defaultValue={t}
          align="right"
        />
        <WheelPickerColumn
          aria-label="Buổi"
          options={["Sáng", "Chiều"]}
          defaultValue="Sáng"
        />
      </WheelPicker>
    ),
  ],
  message: [
    360,
    (t) => (
      <div className="flex flex-col gap-2xl">
        <Message
          name={t}
          time="Thứ Năm 10:20"
          avatar={
            <Avatar>
              <AvatarFallback>MT</AvatarFallback>
            </Avatar>
          }
        >
          {t}
        </Message>
        <Message sent name="Bạn" time="10:21" status="failed">
          <MessageReply>{t}</MessageReply>
          {t}
        </Message>
        <Message name={t} time="10:22" type="file">
          <MessageFile icon={<FolderIcon />} fileName={t} fileSize="720 KB" />
        </Message>
        <Message name={t} time="10:23" type="link-preview">
          <MessageLinkCard title={t} description={t} />
        </Message>
        <Message name={t} time="10:24" type="audio">
          <MessageAudio duration="0:42" />
        </Message>
      </div>
    ),
  ],
  "assistant-message": [
    360,
    (t) => (
      <div className="flex flex-col gap-2xl">
        <AssistantMessage from="user">{t}</AssistantMessage>
        <AssistantMessage
          from="assistant"
          actions={
            <AssistantMessageActions>
              <AssistantMessageAction
                icon={<LinkIcon />}
                accessibleLabel="Chép link"
              />
            </AssistantMessageActions>
          }
          branch={<AssistantMessageBranch current={12} count={24} />}
        >
          <p>{t}</p>
        </AssistantMessage>
        <AssistantMessage
          from="assistant"
          status="error"
          errorText={t}
          retryLabel={t}
          onRetry={() => {}}
        />
      </div>
    ),
  ],
  typeset: [
    360,
    (t) => (
      <Typeset>
        <h2>{t}</h2>
        <p>
          {t} <a href="#typeset">{t}</a> <code>{t}</code>
        </p>
        <ul>
          <li>{t}</li>
        </ul>
        <blockquote>{t}</blockquote>
        <pre>
          <code>{t}</code>
        </pre>
        <div tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th>{t}</th>
                <th>Cột</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t}</td>
                <td>Ngắn</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Typeset>
    ),
  ],
  "area-chart": [
    400,
    (t) => (
      <ChartCard
        title={t}
        description={t}
        value="1.204"
        delta={{ value: "12%", direction: "up" }}
        note={t}
        footer={t}
      >
        <AreaChart
          label={t}
          index="month"
          data={SERIES}
          config={two(t)}
          xAxisLabel={t}
          yAxisLabel={t}
          referenceLine={{ value: 60, label: t }}
          annotation={{ at: "Th6", label: t }}
        />
      </ChartCard>
    ),
  ],
  "line-chart-categories": [
    400,
    (t) => (
      <LineChart
        label={t}
        index="name"
        data={names(t).map((name, i) => ({
          name,
          a: 20 + i * 9,
          b: 60 - i * 7,
        }))}
        config={two(t)}
      />
    ),
  ],
  "bar-chart": [
    400,
    (t) => (
      <BarChart
        label={t}
        index="name"
        data={names(t).map((name, i) => ({ name, a: 20 + i * 9 }))}
        config={{ a: { label: t } }}
        showDataLabels
      />
    ),
  ],
  "bar-chart-horizontal": [
    400,
    (t) => (
      <BarChart
        label={t}
        layout="horizontal"
        index="name"
        data={names(t).map((name, i) => ({
          name,
          a: 20 + i * 9,
          b: 60 - i * 7,
        }))}
        config={two(t)}
      />
    ),
  ],
  "combo-chart": [
    400,
    (t) => (
      <ComboChart
        label={t}
        index="month"
        data={SERIES}
        config={two(t)}
        lines={["b"]}
        yAxisLabel={t}
      />
    ),
  ],
  "waterfall-chart": [
    400,
    (t) => (
      <WaterfallChart
        label={t}
        data={[
          { label: t, value: 120 },
          { label: `${t} 2`, value: -40 },
          { label: "Ngắn", value: 30 },
          { label: `${t} 4`, total: true },
        ]}
        showDataLabels
      />
    ),
  ],
  "scatter-chart": [
    400,
    (t) => (
      <ScatterChart
        label={t}
        data={SERIES.map((row, i) => ({ ...row, group: i % 2 ? t : "Ngắn" }))}
        x="a"
        y="b"
        category="group"
        config={{ [t]: { label: t }, Ngắn: { label: "Ngắn" } }}
        name="month"
        xAxisLabel={t}
        yAxisLabel={t}
      />
    ),
  ],
  "box-plot": [
    400,
    (t) => (
      <BoxPlot
        label={t}
        index="name"
        data={names(t).map((name, i) => ({
          name,
          a: {
            min: 10 + i,
            q1: 20 + i,
            median: 30 + i,
            q3: 45 + i,
            max: 60 + i,
          },
        }))}
        config={{ a: { label: t } }}
        yAxisLabel={t}
      />
    ),
  ],
  "donut-chart": [
    400,
    (t) => (
      <DonutChart
        label={t}
        data={names(t).map((key, i) => ({ key, value: 40 - i * 7 }))}
        config={Object.fromEntries(
          names(t).map((key) => [key, { label: key }])
        )}
        centerLabel={t}
        centerValue="1.204.500"
        showLegendValue
      />
    ),
  ],
  "donut-chart-bottom": [
    240,
    (t) => (
      <DonutChart
        label={t}
        size="xs"
        legendPosition="bottom"
        data={names(t).map((key, i) => ({ key, value: 40 - i * 7 }))}
        config={Object.fromEntries(
          names(t).map((key) => [key, { label: key }])
        )}
        centerLabel={t}
        centerValue="1.204.500"
        showLegendValue
      />
    ),
  ],
  "funnel-chart": [
    400,
    (t) => (
      <FunnelChart
        label={t}
        data={names(t).map((label, i) => ({ label, value: 1000 - i * 240 }))}
      />
    ),
  ],
  "funnel-chart-horizontal": [
    400,
    (t) => (
      <FunnelChart
        layout="horizontal"
        label={t}
        data={names(t).map((label, i) => ({ label, value: 1000 - i * 240 }))}
      />
    ),
  ],
  treemap: [
    400,
    (t) => (
      <Treemap
        label={t}
        data={names(t).map((name, i) => ({ name, value: 60 - i * 12 }))}
      />
    ),
  ],
  "sankey-chart": [
    400,
    (t) => (
      <SankeyChart
        label={t}
        nodes={[
          { id: "a", label: t },
          { id: "b", label: "Ngắn" },
          { id: "c", label: t },
          { id: "d", label: `${t} 4` },
        ]}
        links={[
          { source: "a", target: "c", value: 30 },
          { source: "b", target: "c", value: 12 },
          { source: "a", target: "d", value: 18 },
        ]}
        showValues
      />
    ),
  ],
  heatmap: [
    400,
    (t) => (
      <Heatmap
        label={t}
        valueLabel={t}
        rows={names(t)}
        columns={["T2", "T3", "T4", t, "T6"]}
        data={names(t).map((_, i) => [1, 2, 3, 4, 5].map((v) => v * (i + 1)))}
      />
    ),
  ],
  "radar-chart": [
    400,
    (t) => (
      <RadarChart
        label={t}
        index="name"
        data={[...names(t), `${t} 5`].map((name, i) => ({
          name,
          a: 40 + i * 9,
          b: 80 - i * 7,
        }))}
        config={two(t)}
        showTickLabels
      />
    ),
  ],
  "activity-gauge": [
    240,
    (t) => (
      <ActivityGauge
        label={t}
        data={[
          { key: "a", value: 60 },
          { key: "b", value: 80 },
        ]}
        config={two(t)}
        centerLabel={t}
        centerValue="1.204.500"
        showLegendValue
      />
    ),
  ],
  "bullet-chart": [
    240,
    (t) => (
      <BulletChart
        label={t}
        value={72}
        target={80}
        ranges={[50, 75, 100]}
        valueText="1.204.500 đồng"
      />
    ),
  ],
  tracker: [
    240,
    (t) => (
      <Tracker
        label={t}
        data={Array.from({ length: 24 }, (_, i) => ({
          label: t,
          status: i % 7 ? ("success" as const) : ("error" as const),
        }))}
      />
    ),
  ],
}

export default function LongTextWideReview() {
  return (
    <div className="flex flex-col gap-6xl p-3xl">
      <h1 className="text-display-xs font-semibold text-primary">
        Chữ dài hơn khung: component rộng
      </h1>
      {Object.entries(TEXTS).map(([kind, text]) => (
        <section
          key={kind}
          aria-labelledby={kind}
          className="flex flex-col gap-2xl"
        >
          <h2 id={kind} className="text-xl font-semibold text-primary">
            {text}
          </h2>
          <div className="flex flex-wrap items-start gap-x-4xl gap-y-3xl">
            {Object.entries(CASES).map(([name, [width, render]]) => (
              <div
                key={name}
                data-case={`${kind}/${name}`}
                className="flex max-w-full min-w-0 flex-col gap-xs"
                style={{ width }}
              >
                <p className="text-xs text-quaternary">{name}</p>
                <div data-frame className="flex flex-col">
                  {render(text)}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

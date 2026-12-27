"use client"

import * as React from "react"
import PlusIcon from "@healing-icons/react/outline/plus"

import { SAMPLE, SAVED_COLORS } from "@/lib/color-samples"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import {
  AvatarGroup,
  AvatarGroupCount,
} from "@/registry/healing/ui/avatar-group"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { BarList } from "@/registry/healing/ui/bar-list"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/registry/healing/ui/breadcrumb"
import { Button } from "@/registry/healing/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/healing/ui/card"
import { Calendar } from "@/registry/healing/ui/calendar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import {
  ChartCenter,
  ChartLegendList,
  ChartTooltipFrame,
} from "@/registry/healing/ui/chart-base"
import { Chip, SuggestionChip } from "@/registry/healing/ui/chip"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import {
  DescriptionList,
  DescriptionListItem,
} from "@/registry/healing/ui/description-list"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import {
  InlineField,
  InlineFieldColor,
} from "@/registry/healing/ui/inline-field"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Link } from "@/registry/healing/ui/link"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemValue,
} from "@/registry/healing/ui/list"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuShortcut,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { Message } from "@/registry/healing/ui/message"
import { Meter } from "@/registry/healing/ui/meter"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { PageHeader, SectionHeader } from "@/registry/healing/ui/page-header"
import {
  PropertyField,
  PropertyFieldValue,
} from "@/registry/healing/ui/property-field"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/registry/healing/ui/table"
import { TableCellInput } from "@/registry/healing/ui/table-cell-editor"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { Tag } from "@/registry/healing/ui/tag"
import { Timeline, TimelineItem } from "@/registry/healing/ui/timeline"
import { Toggle } from "@/registry/healing/ui/toggle"
import { Toolbar, ToolbarButton } from "@/registry/healing/ui/toolbar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"
import { Trace, TraceDescription, TraceLine } from "@/registry/healing/ui/trace"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

import { POPUPS, TITLES } from "./titles"

const N = "+5"

/** Mỗi chỗ component nhận chữ của người dùng, chỗ nào cũng có thể là một số có dấu. */
const PARTS: Record<string, React.ReactNode> = {
  button: <Button size="sm">{N}</Button>,
  badge: <Badge>{N}</Badge>,
  tag: <Tag>{N}</Tag>,
  link: <Link href="#so">+84 912 345 678</Link>,
  "badge-group": <BadgeGroup label={N}>-3</BadgeGroup>,
  "button-group": (
    <ButtonGroup aria-label="Button group">
      <ButtonGroupItem>-1</ButtonGroupItem>
      <ButtonGroupItem>+1</ButtonGroupItem>
    </ButtonGroup>
  ),
  "segmented-control": (
    <SegmentedControl aria-label="Segmented control" defaultValue="a">
      <SegmentedControlItem value="a">{N}</SegmentedControlItem>
      <SegmentedControlItem value="b">200+</SegmentedControlItem>
    </SegmentedControl>
  ),
  breadcrumb: (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbPage>#general</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  field: (
    <Field orientation="horizontal">
      <Checkbox />
      <FieldLabel>200+</FieldLabel>
    </Field>
  ),
  "field-description": (
    <Field>
      <FieldLabel>{N}</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>+84</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput />
      </InputGroup>
      <FieldDescription>-3</FieldDescription>
    </Field>
  ),
  "choice-card": (
    <ChoiceCard control={<Checkbox />} title="200+" description="+$5" />
  ),
  card: (
    <Card>
      <CardHeader>
        <CardTitle>{N}</CardTitle>
        <CardDescription>@olivia</CardDescription>
      </CardHeader>
    </Card>
  ),
  "page-header": <PageHeader title="#general" description="@olivia" />,
  "section-header": <SectionHeader title="#general" description="@olivia" />,
  timeline: (
    <Timeline>
      <TimelineItem title={N} description="-3" />
    </Timeline>
  ),
  "wheel-picker": (
    <WheelPicker aria-label="Múi giờ">
      <WheelPickerColumn
        aria-label="Lệch"
        options={["+07", "+08", "+09"]}
        defaultValue="+08"
      />
    </WheelPicker>
  ),
  tooltip: (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Tooltip
          </Button>
        }
      />
      <TooltipContent description="-3">{N}</TooltipContent>
    </Tooltip>
  ),
  chip: <Chip>{N}</Chip>,
  "suggestion-chip": <SuggestionChip>{N}</SuggestionChip>,
  toggle: <Toggle>{N}</Toggle>,
  toolbar: (
    <Toolbar aria-label="Toolbar">
      <ToolbarButton icon={<PlusIcon />}>{N}</ToolbarButton>
    </Toolbar>
  ),
  tabs: (
    <Tabs defaultValue="a">
      <TabsList aria-label="Tabs">
        <TabsTrigger value="a">{N}</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  "tabs-vertical": (
    <Tabs defaultValue="a" orientation="vertical">
      <TabsList aria-label="Tabs dọc">
        <TabsTrigger value="a">{N}</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  table: (
    <Table aria-label="Table">
      <TableBody>
        <TableRow>
          <TableCell>{N}</TableCell>
          <TableCellInput
            value={N}
            description="-3"
            label="Mức đổi"
            onValueChange={() => {}}
          />
        </TableRow>
      </TableBody>
    </Table>
  ),
  "description-list": (
    <DescriptionList>
      <DescriptionListItem label="Mức đổi">{N}</DescriptionListItem>
    </DescriptionList>
  ),
  list: (
    <List aria-label="List">
      <ListItem>
        <ListItemContent>
          <ListItemTitle>{N}</ListItemTitle>
          <ListItemDescription>-3</ListItemDescription>
        </ListItemContent>
        <ListItemValue>+7</ListItemValue>
      </ListItem>
    </List>
  ),
  metric: (
    <Metric
      label="Mức đổi"
      value={N}
      trend={<MetricTrend value="-3%" comparison="so với tuần trước" />}
    />
  ),
  meter: <Meter label="Nhiệt độ" shape="bar" value={5} valueText={N} />,
  "meter-half-circle": <Meter label="Nhiệt độ" value={5} valueText={N} />,
  slider: (
    <Slider
      aria-label="Nhiệt độ"
      min={-10}
      max={10}
      defaultValue={-5}
      valueLabel="bottom"
    />
  ),
  "slider-field": (
    <SliderField label="Nhiệt độ" min={-10} max={10} defaultValue={-5} />
  ),
  "bar-list": (
    <BarList
      label="Mức đổi"
      data={[{ name: "Search", value: 5 }]}
      valueFormatter={(value) => `+${value}`}
    />
  ),
  "chart-tooltip": (
    <ChartTooltipFrame rows={[{ label: "Mức đổi", value: N }]} />
  ),
  "chart-legend": (
    <ChartLegendList
      items={[
        { key: "a", label: "A", color: "var(--color-chart-1)", value: N },
      ]}
    />
  ),
  "chart-center": (
    <div className="relative h-20">
      <ChartCenter width={80} value={N} />
    </div>
  ),
  avatar: (
    <Avatar>
      <AvatarFallback>{N}</AvatarFallback>
    </Avatar>
  ),
  message: <Message name="+84 912 345 678">OK</Message>,
  calendar: (
    <Calendar
      defaultMonth={new Date(2026, 9, 1)}
      dayContent={(date) => (date.getDate() === 8 ? "-10%" : null)}
    />
  ),
  "avatar-group": (
    <AvatarGroup aria-label="Nhóm">
      <Avatar>
        <AvatarFallback>AN</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>{N}</AvatarGroupCount>
    </AvatarGroup>
  ),
  "avatar-group-compact": (
    <AvatarGroup variant="compact" aria-label="Nhóm sát nhau">
      <Avatar>
        <AvatarFallback>AN</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>{N}</AvatarGroupCount>
    </AvatarGroup>
  ),
  "avatar-group-label": (
    <AvatarGroup aria-label="Nhóm có tên">
      <Avatar>
        <AvatarFallback>AN</AvatarFallback>
      </Avatar>
      <AvatarGroupCount label="và 5 người khác">{N}</AvatarGroupCount>
    </AvatarGroup>
  ),
  trace: (
    <Trace>
      <TraceLine>
        <TraceDescription>{N}</TraceDescription>
      </TraceLine>
    </Trace>
  ),
  "inline-field": (
    <InlineField label="Nền">
      <InlineFieldColor defaultValue={SAMPLE.blue} />
    </InlineField>
  ),
  "color-picker-popover": (
    // Mã bắt đầu bằng chữ cái: đứng trước chữ số thì trình duyệt tự giữ dấu # ở đầu.
    <ColorPickerPopover
      trigger="select"
      defaultValue={SAVED_COLORS[5]!.color}
    />
  ),
  kbd: <Kbd>⌘K</Kbd>,
  select: (
    <Select items={[{ value: "a", label: "+84" }]} defaultValue="a">
      <SelectTrigger aria-label="Select">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a" description="+2">
          +84
        </SelectItem>
      </SelectContent>
    </Select>
  ),
  "select-function": (
    <Select defaultValue="+84">
      <SelectTrigger aria-label="Mã vùng">
        <SelectValue>{(value: string) => value}</SelectValue>
      </SelectTrigger>
    </Select>
  ),
  "property-field-value": (
    <PropertyField label="Nhóm">
      <PropertyFieldValue>#general</PropertyFieldValue>
    </PropertyField>
  ),
  combobox: (
    <Combobox items={["+84"]}>
      <ComboboxTrigger aria-label="Combobox">+84</ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput aria-label="Tìm" />
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item} description="+2">
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  menu: (
    <Menu>
      <MenuTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Menu
          </Button>
        }
      />
      <MenuContent>
        <MenuItem description="+2">
          +84
          <MenuShortcut>⌘K</MenuShortcut>
        </MenuItem>
        {/* Phím của bàn phím Ả Rập: phím tắt vẫn đọc từ trái sang phải. */}
        <MenuItem>
          Lưu
          <MenuShortcut>⌘س</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
  "command-menu": (
    <CommandMenu items={["+84"]}>
      <CommandMenuInput aria-label="Tìm lệnh" />
      <CommandMenuList>
        {(item: string) => (
          <CommandMenuItem key={item} value={item} description="+2">
            {item}
          </CommandMenuItem>
        )}
      </CommandMenuList>
    </CommandMenu>
  ),
}

export function NumberCases() {
  return (
    <DirectionProvider direction="rtl">
      <section
        aria-label="Số trong component"
        dir="rtl"
        className="grid grid-cols-3 gap-3xl"
      >
        {Object.entries({ ...PARTS, ...TITLES, ...POPUPS }).map(
          ([name, part]) => (
            <div key={name} data-case={name} className="min-w-0">
              {part}
            </div>
          )
        )}
      </section>
    </DirectionProvider>
  )
}

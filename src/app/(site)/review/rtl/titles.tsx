"use client"

import * as React from "react"
import FileIcon from "@healing-icons/react/outline/file"
import HouseIcon from "@healing-icons/react/outline/house"
import PlusIcon from "@healing-icons/react/outline/plus"

import { SAMPLE } from "@/lib/color-samples"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/healing/ui/accordion"
import {
  Alert,
  AlertDescription,
  AlertText,
  AlertTitle,
} from "@/registry/healing/ui/alert"
import { AppBar } from "@/registry/healing/ui/app-bar"
import { Attachment } from "@/registry/healing/ui/attachment"
import { BadgeDuo } from "@/registry/healing/ui/badge-duo"
import { Bubble, BubbleGroup } from "@/registry/healing/ui/bubble"
import { BulletChart } from "@/registry/healing/ui/bullet-chart"
import { Button } from "@/registry/healing/ui/button"
import { CategoryBar } from "@/registry/healing/ui/category-bar"
import {
  ChartCenter,
  ChartLegendList,
  ChartScaleLegend,
  ChartTooltipFrame,
} from "@/registry/healing/ui/chart-base"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { DropdownChip } from "@/registry/healing/ui/chip"
import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import {
  Combobox,
  ComboboxContent,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuGroup,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import { ContentLabel } from "@/registry/healing/ui/content-label"
import { DayPlanner } from "@/registry/healing/ui/day-planner"
import {
  DescriptionList,
  DescriptionListItem,
} from "@/registry/healing/ui/description-list"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  Drawer,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { Fab } from "@/registry/healing/ui/fab"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/healing/ui/field"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import { FunnelChart } from "@/registry/healing/ui/funnel-chart"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import {
  InlineField,
  InlineFieldColor,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import { LineChart } from "@/registry/healing/ui/line-chart"
import {
  List,
  ListGroup,
  ListItem,
  ListItemContent,
  ListItemTitle,
} from "@/registry/healing/ui/list"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { Meter } from "@/registry/healing/ui/meter"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { Progress } from "@/registry/healing/ui/progress"
import { PromptInput } from "@/registry/healing/ui/prompt-input"
import {
  PropertyField,
  PropertyFieldInput,
} from "@/registry/healing/ui/property-field"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { RatingScale } from "@/registry/healing/ui/rating"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"
import {
  RequirementItem,
  RequirementList,
} from "@/registry/healing/ui/requirement-list"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Separator } from "@/registry/healing/ui/separator"
import {
  SidebarGroupLabel,
  SidebarRailButton,
} from "@/registry/healing/ui/sidebar"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { SocialButton } from "@/registry/healing/ui/social-button"
import { Spinner } from "@/registry/healing/ui/spinner"
import { StatusBadge } from "@/registry/healing/ui/status-badge"
import { Step, Steps } from "@/registry/healing/ui/steps"
import { TabBar, TabBarItem } from "@/registry/healing/ui/tab-bar"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
} from "@/registry/healing/ui/table"
import { TableCellInput } from "@/registry/healing/ui/table-cell-editor"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"
import { Timeline, TimelineItem } from "@/registry/healing/ui/timeline"
import {
  NotificationView,
  SnackbarView,
  ToastView,
} from "@/registry/healing/ui/toast"
import { Tour } from "@/registry/healing/ui/tour"
import { Trace, TraceLine, TraceTitle } from "@/registry/healing/ui/trace"
import { Tracker } from "@/registry/healing/ui/tracker"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"
import {
  WheelPicker,
  WheelPickerColumn,
  WheelPickerLabel,
} from "@/registry/healing/ui/wheel-picker"

const TITLE = "#general"
const HANDLE = "@olivia"
const PHONE = "+84 912 345 678"

/** Tiêu đề, mô tả, nhãn của từng component: chỗ nào cũng có thể là tên kênh, tên tài khoản, số điện thoại. */
export const TITLES: Record<string, React.ReactNode> = {
  accordion: (
    <Accordion>
      <AccordionItem value="a">
        <AccordionTrigger>{TITLE}</AccordionTrigger>
      </AccordionItem>
    </Accordion>
  ),
  alert: (
    <Alert>
      <AlertText>
        <AlertTitle>{TITLE}</AlertTitle>
        <AlertDescription>{HANDLE}</AlertDescription>
      </AlertText>
    </Alert>
  ),
  "app-bar": <AppBar modal titleAs="div" title={TITLE} subtitle={PHONE} />,
  "attachment-status": (
    <Attachment name="report.pdf" status="uploading" statusText="+5" />
  ),
  "attachment-error": (
    <Attachment name="report.pdf" status="error" statusText="-3" />
  ),
  "badge-duo": <BadgeDuo label={TITLE} value="+12%" />,
  bubble: (
    <BubbleGroup name={PHONE}>
      <Bubble>OK</Bubble>
    </BubbleGroup>
  ),
  "bullet-chart": (
    <BulletChart label={TITLE} value={5} max={10} valueText="+5" />
  ),
  "category-bar": (
    <CategoryBar
      label="Kênh"
      data={[
        { key: "a", value: 6 },
        { key: "b", value: 4 },
      ]}
      config={{
        a: { label: TITLE, color: "var(--color-chart-1)" },
        b: { label: HANDLE, color: "var(--color-chart-2)" },
      }}
      showLegend
    />
  ),
  "chart-card": (
    <ChartCard
      title={TITLE}
      description={HANDLE}
      value="+12%"
      note="-3"
      footer="+7"
      contentMinHeight={0}
    />
  ),
  "chart-center-label": (
    <div className="relative h-20">
      <ChartCenter width={96} label={TITLE} value="72" />
    </div>
  ),
  "chart-legend-label": (
    <ChartLegendList
      items={[{ key: "a", label: TITLE, color: "var(--color-chart-1)" }]}
    />
  ),
  "chart-scale": (
    <ChartScaleLegend
      colors={["var(--color-chart-seq-1)", "var(--color-chart-seq-2)"]}
      low="-10"
      high="+10"
      noData={{ label: TITLE, color: "var(--color-bg-tertiary)" }}
    />
  ),
  "chart-tooltip-heading": (
    <ChartTooltipFrame heading={TITLE} rows={[{ label: HANDLE, value: "5" }]} />
  ),
  "line-chart": (
    <LineChart
      label="Kênh"
      data={[
        { day: "-1", users: 3 },
        { day: "+1", users: 5 },
      ]}
      index="day"
      config={{ users: { label: "Users" } }}
      annotation={{ at: "-1", label: TITLE }}
      xAxisLabel="°C"
    />
  ),
  "scatter-chart": (
    <ScatterChart
      label="Kênh"
      data={[{ x: -1, y: 3 }]}
      x="x"
      y="y"
      xAxisLabel="°C"
      yAxisLabel="Kênh"
    />
  ),
  "resource-schedule": (
    <ResourceSchedule
      date={new Date(2026, 9, 8)}
      now={new Date(2026, 9, 8, 9)}
      startHour={9}
      endHour={11}
      resourceLabel={HANDLE}
      resources={[{ id: "a", name: "A" }]}
      events={[]}
    />
  ),
  "code-block": (
    <CodeBlock
      title={
        <>
          <FileIcon aria-hidden />
          .env
        </>
      }
      code="PORT=3000"
    />
  ),
  "code-block-tabs": (
    <CodeBlockTabs
      items={[{ value: "a", label: ".env", code: "PORT=3000" }]}
      defaultValue="a"
    />
  ),
  "color-picker": (
    <ColorPicker
      defaultValue={SAMPLE.blue}
      swatches={[SAMPLE.green]}
      swatchesTitle={TITLE}
    />
  ),
  "color-picker-label": (
    <ColorPickerPopover
      trigger="select"
      label={TITLE}
      defaultValue={SAMPLE.blue}
    />
  ),
  "color-picker-button": (
    <ColorPickerPopover
      trigger="button"
      label={TITLE}
      defaultValue={SAMPLE.blue}
    />
  ),
  "color-picker-link": (
    <ColorPickerPopover
      trigger="link"
      label={TITLE}
      defaultValue={SAMPLE.blue}
    />
  ),
  "color-swatch-group": (
    <ColorSwatchGroup label={TITLE} hint={HANDLE} defaultValue="blue">
      <ColorSwatchGroupItem value="blue" name="Blue" color={SAMPLE.blue} />
    </ColorSwatchGroup>
  ),
  "command-menu-group": (
    <CommandMenu items={[{ value: "a", items: ["Mở"] }]}>
      <CommandMenuList>
        <CommandMenuGroup heading={TITLE}>
          <CommandMenuItem value="a">Mở</CommandMenuItem>
        </CommandMenuGroup>
      </CommandMenuList>
    </CommandMenu>
  ),
  "content-label": (
    <ContentLabel title={HANDLE} subtext="+5" description={PHONE} />
  ),
  "day-planner": (
    <DayPlanner
      date={new Date(2026, 9, 8)}
      today={new Date(2026, 9, 8)}
      startHour={9}
      endHour={11}
      events={[
        {
          id: "a",
          title: TITLE,
          description: HANDLE,
          note: "+5",
          start: new Date(2026, 9, 8, 9),
          end: new Date(2026, 9, 8, 10),
        },
      ]}
    />
  ),
  "description-list-label": (
    <DescriptionList>
      <DescriptionListItem label={TITLE}>5</DescriptionListItem>
    </DescriptionList>
  ),
  "drawer-panel": (
    <DrawerPanel size="sm">
      <DrawerHeader>
        <DrawerTitle>{TITLE}</DrawerTitle>
        <DrawerDescription>{HANDLE}</DrawerDescription>
      </DrawerHeader>
    </DrawerPanel>
  ),
  "dropdown-chip": <DropdownChip label={TITLE} value="+5" />,
  "empty-state": (
    <EmptyState>
      <EmptyStateHeader>
        <EmptyStateTitle>{TITLE}</EmptyStateTitle>
        <EmptyStateDescription>{HANDLE}</EmptyStateDescription>
      </EmptyStateHeader>
    </EmptyState>
  ),
  fab: <Fab icon={<PlusIcon />}>+1</Fab>,
  "field-legend": (
    <FieldSet>
      <FieldLegend>{TITLE}</FieldLegend>
      <Field>
        <FieldLabel subtext="+5">Kênh</FieldLabel>
        <Input />
        <FieldDescription aside="12 / 200">{HANDLE}</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Mã</FieldLabel>
        <Input />
        <FieldError aside="201 / 200">{HANDLE}</FieldError>
      </Field>
    </FieldSet>
  ),
  "funnel-chart": (
    <FunnelChart
      label="Kênh"
      data={[
        { label: TITLE, value: 10 },
        { label: HANDLE, value: 5 },
      ]}
    />
  ),
  "file-upload": <FileUploadDropzone hint={HANDLE} />,
  "prompt-input": <PromptInput aria-label="Lời nhắn" hint={HANDLE} />,
  "image-upload": <ImageUpload title={TITLE} description={HANDLE} />,
  "inline-field-label": (
    <InlineField label={TITLE}>
      <InlineFieldColor defaultValue={SAMPLE.blue} />
    </InlineField>
  ),
  "list-group": (
    <ListGroup title={TITLE} footer={HANDLE}>
      <List size="cell">
        <ListItem>
          <ListItemContent>
            <ListItemTitle>OK</ListItemTitle>
          </ListItemContent>
        </ListItem>
      </List>
    </ListGroup>
  ),
  "meter-label": (
    <Meter
      label={TITLE}
      shape="bar"
      value={5}
      max={10}
      showZoneLabels
      zones={[
        { to: 6, tone: "success", label: "+5" },
        { to: 10, tone: "error", label: "+9" },
      ]}
    />
  ),
  "meter-half-circle-label": <Meter label={TITLE} value={5} max={10} />,
  "metric-label": (
    <Metric
      label={TITLE}
      value="5"
      unit="+1"
      trend={<MetricTrend value={3} comparison={HANDLE} />}
    />
  ),
  "progress-label": <Progress label={TITLE} labelPosition="top" value={5} />,
  "progress-circle-label": <Progress label={TITLE} shape="circle" value={5} />,
  "property-field": (
    <PropertyField label={TITLE}>
      <PropertyFieldInput />
    </PropertyField>
  ),
  questionnaire: (
    <Questionnaire items={[{ name: "team" }]}>
      <QuestionnaireItem name="team">
        <QuestionnaireTitle>{TITLE}</QuestionnaireTitle>
        <QuestionnaireDescription>{HANDLE}</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="a" description="+5">
            200+
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
    </Questionnaire>
  ),
  "rating-scale": (
    <RatingScale
      aria-label="Mức đồng ý"
      size="sm"
      showCaptions
      labelStart="-1"
      labelEnd="+1"
      options={[
        { value: "-1", label: "-1", caption: "-1" },
        { value: "+1", label: "+1", caption: "+1" },
      ]}
    />
  ),
  "requirement-list": (
    <RequirementList>
      <RequirementItem>8+</RequirementItem>
    </RequirementList>
  ),
  separator: <Separator>{TITLE}</Separator>,
  "sidebar-rail": (
    <SidebarRailButton icon={<HouseIcon />}>{TITLE}</SidebarRailButton>
  ),
  "sidebar-group-label": <SidebarGroupLabel>{TITLE}</SidebarGroupLabel>,
  "slider-field-label": <SliderField label={TITLE} defaultValue={5} />,
  "social-button": <SocialButton social="google">{HANDLE}</SocialButton>,
  spinner: <Spinner>{TITLE}</Spinner>,
  "status-badge": <StatusBadge status="done">+5</StatusBadge>,
  steps: (
    <Steps current={0}>
      <Step title={TITLE} description={HANDLE} />
    </Steps>
  ),
  "steps-inline": (
    <Steps layout="inline" current={0}>
      <Step title={TITLE} />
      <Step title={HANDLE} />
    </Steps>
  ),
  "table-cell": (
    <Table>
      <TableBody>
        <TableRow>
          <TableCellInput label="Kênh" value="" placeholder={TITLE} />
        </TableRow>
      </TableBody>
    </Table>
  ),
  "tab-bar": (
    <TabBar aria-label="Tab bar">
      <TabBarItem icon={<HouseIcon />} label={TITLE} />
    </TabBar>
  ),
  "table-caption": (
    <Table>
      <TableCaption>{TITLE}</TableCaption>
      <TableBody>
        <TableRow>
          <TableCell>OK</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  "timeline-start": (
    <Timeline>
      <TimelineItem title="Mở" start="+1" duration="-2" />
    </Timeline>
  ),
  "tree-view": (
    <TreeView aria-label="Kênh">
      <TreeViewItem value="a" label="Mở" trailing="99+" />
    </TreeView>
  ),
  "time-slot-group": (
    <TimeSlotGroup label={TITLE}>
      <TimeSlot value="01:00">01:00 +1</TimeSlot>
    </TimeSlotGroup>
  ),
  toast: <ToastView title={TITLE} />,
  "toast-lg": <ToastView size="lg" title={TITLE} description={HANDLE} />,
  notification: <NotificationView title={TITLE} description={HANDLE} />,
  snackbar: <SnackbarView message={TITLE} action={{ label: "+1" }} />,
  "snackbar-link": (
    <SnackbarView message={HANDLE} action={{ label: "+1", href: "#so" }} />
  ),
  tracker: <Tracker label="Kênh" data={[{ label: "+5", text: "OK" }]} />,
  "wheel-picker-label": (
    <WheelPicker aria-label="Nhiệt độ">
      <WheelPickerColumn
        aria-label="Độ"
        options={["24", "25"]}
        defaultValue="24"
      />
      <WheelPickerLabel>°C</WheelPickerLabel>
    </WheelPicker>
  ),
  "trace-title": (
    <Trace>
      <TraceLine>
        <TraceTitle>{TITLE}</TraceTitle>
      </TraceLine>
    </Trace>
  ),
}

function TourCase() {
  const id = React.useId()
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button
        id={id}
        size="sm"
        hierarchy="secondary"
        onClick={() => setOpen(true)}
      >
        Tour
      </Button>
      <Tour
        steps={[{ target: `[id="${id}"]`, title: TITLE, description: PHONE }]}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}

/** Khung nổi: test bấm nút trong ca rồi đo khung vừa mở. */
export const POPUPS: Record<string, React.ReactNode> = {
  "combobox-label": (
    <Combobox items={[{ value: "a", items: ["Mở"] }]}>
      <ComboboxTrigger aria-label="Combobox có nhóm">Mở</ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput aria-label="Tìm trong nhóm" />
        <ComboboxList>
          <ComboboxGroup items={["Mở"]}>
            <ComboboxLabel>{TITLE}</ComboboxLabel>
            <ComboboxItem value="Mở">Mở</ComboboxItem>
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  "select-label": (
    <Select items={[{ value: "a", label: "Mở" }]} defaultValue="a">
      <SelectTrigger aria-label="Select có nhóm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{TITLE}</SelectLabel>
          <SelectItem value="a">Mở</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
  "menu-label": (
    <Menu>
      <MenuTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Menu có nhóm
          </Button>
        }
      />
      <MenuContent>
        <MenuGroup>
          <MenuLabel>{TITLE}</MenuLabel>
          <MenuItem>Mở</MenuItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  ),
  popover: (
    <Popover>
      <PopoverTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Popover
          </Button>
        }
      />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>{TITLE}</PopoverTitle>
        </PopoverHeader>
        <PopoverDescription>{PHONE}</PopoverDescription>
      </PopoverContent>
    </Popover>
  ),
  dialog: (
    <Dialog>
      <DialogTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Dialog
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{TITLE}</DialogTitle>
          <DialogDescription>{PHONE}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
  drawer: (
    <Drawer>
      <DrawerTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Drawer
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{TITLE}</DrawerTitle>
          <DrawerDescription>{PHONE}</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
  "drawer-actions": (
    <Drawer side="bottom">
      <DrawerTrigger
        render={
          <Button size="sm" hierarchy="secondary">
            Drawer actions
          </Button>
        }
      />
      <DrawerContent>
        <DrawerActionGroup title={TITLE} description={PHONE}>
          <DrawerActionItem description="+5">Mở</DrawerActionItem>
        </DrawerActionGroup>
      </DrawerContent>
    </Drawer>
  ),
  tour: <TourCase />,
  "navigation-menu": (
    <NavigationMenu aria-label="Navigation menu">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Kênh</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#so" description={HANDLE}>
              {TITLE}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
}

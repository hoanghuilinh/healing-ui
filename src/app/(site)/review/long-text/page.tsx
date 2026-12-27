"use client"

import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BellIcon from "@healing-icons/react/outline/bell"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import CopyIcon from "@healing-icons/react/outline/copy"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import GlobeIcon from "@healing-icons/react/outline/globe"
import HouseIcon from "@healing-icons/react/outline/house"
import PlusIcon from "@healing-icons/react/outline/plus"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/healing/ui/accordion"
import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertText,
  AlertTitle,
} from "@/registry/healing/ui/alert"
import { AppBar } from "@/registry/healing/ui/app-bar"
import { AssistantMessage } from "@/registry/healing/ui/assistant-message"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { AudioPlayer } from "@/registry/healing/ui/audio-player"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeDuo } from "@/registry/healing/ui/badge-duo"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { BarList } from "@/registry/healing/ui/bar-list"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { Bubble, BubbleGroup } from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"
import { CategoryBar } from "@/registry/healing/ui/category-bar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Chip,
  ChipGroup,
  DropdownChip,
  SuggestionChip,
} from "@/registry/healing/ui/chip"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { CodeBlock } from "@/registry/healing/ui/code-block"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/healing/ui/collapsible"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import { Combobox, ComboboxInput } from "@/registry/healing/ui/combobox"
import { ContentLabel } from "@/registry/healing/ui/content-label"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  DescriptionList,
  DescriptionListItem,
} from "@/registry/healing/ui/description-list"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { Fab } from "@/registry/healing/ui/fab"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
} from "@/registry/healing/ui/file-upload"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  InlineField,
  InlineFieldInput,
  InlineFieldNumber,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"
import { Label } from "@/registry/healing/ui/label"
import { Link } from "@/registry/healing/ui/link"
import {
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemValue,
} from "@/registry/healing/ui/list"
import { Marker, MarkerContent, MarkerIcon } from "@/registry/healing/ui/marker"
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/registry/healing/ui/menubar"
import {
  Message,
  MessageFile,
  MessageReply,
} from "@/registry/healing/ui/message"
import { Meter } from "@/registry/healing/ui/meter"
import { Metric, MetricTrend } from "@/registry/healing/ui/metric"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"
import { PageHeader, SectionHeader } from "@/registry/healing/ui/page-header"
import {
  Pagination,
  PaginationContent,
  PaginationDetails,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import { Progress } from "@/registry/healing/ui/progress"
import {
  PromptInput,
  PromptInputButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/registry/healing/ui/prompt-input"
import {
  PropertyField,
  PropertyFieldValue,
} from "@/registry/healing/ui/property-field"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { Rating } from "@/registry/healing/ui/rating"
import {
  RequirementItem,
  RequirementList,
} from "@/registry/healing/ui/requirement-list"
import { SearchBar } from "@/registry/healing/ui/search-bar"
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
import { SliderField } from "@/registry/healing/ui/slider-field"
import { SocialButton } from "@/registry/healing/ui/social-button"
import { StatusBadge } from "@/registry/healing/ui/status-badge"
import { Step, Steps } from "@/registry/healing/ui/steps"
import { Switch } from "@/registry/healing/ui/switch"
import { TabBar, TabBarItem } from "@/registry/healing/ui/tab-bar"
import {
  Tabs,
  TabsBadge,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"
import { Tag, TagGroup } from "@/registry/healing/ui/tag"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { Timeline, TimelineItem } from "@/registry/healing/ui/timeline"
import {
  ToastView,
  SnackbarView,
  NotificationView,
} from "@/registry/healing/ui/toast"
import { Toggle } from "@/registry/healing/ui/toggle"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
} from "@/registry/healing/ui/toolbar"
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

// Mỗi ô là một khung rộng 240 (thẻ trên màn 320) đặt một component với chữ dài hơn khung. tests/long-text.spec.ts đo:
// không phần nào lòi ra ngoài khung, không chữ nào bị cắt mà thiếu dấu ba chấm, không hai chữ nào đè lên nhau.
// Hai loại chữ: một câu dài (xuống dòng được) và một từ dài liền (địa chỉ email, tên tệp).

const TEXTS = {
  sentence: "Xuất báo cáo doanh thu theo khu vực và tháng",
  word: "nguyen.thi.phuong.thao.ketoan@congtyvidu.example",
}

// Nút, nhãn ôm theo chữ (không giãn theo cột); còn lại giãn hết bề ngang như khi nằm trong thẻ, form.
const HUG = new Set(
  (
    "button button-icons social-button button-group fab toggle toggle-group toolbar segmented-control chip dropdown-chip " +
    "suggestion-chip link link-icons menubar color-button color-link badge badge-icon badge-remove badge-duo " +
    "badge-group badge-group-trailing status-badge tag tag-group count-badge copy-button rating pagination-details bubble"
  ).split(" ")
)

const day = (d: number) => new Date(2026, 9, d)

const CASES: Record<string, (t: string) => React.ReactNode> = {
  // Nút và điều hướng
  button: (t) => <Button>{t}</Button>,
  "button-icons": (t) => (
    <Button
      hierarchy="secondary"
      iconLeading={<PlusIcon />}
      iconTrailing={<ArrowRightIcon />}
    >
      {t}
    </Button>
  ),
  "social-button": (t) => <SocialButton social="google">{t}</SocialButton>,
  "button-group": (t) => (
    <ButtonGroup aria-label="Nhóm nút">
      <ButtonGroupItem>{t}</ButtonGroupItem>
      <ButtonGroupItem>
        <GearIcon />
        {t}
      </ButtonGroupItem>
    </ButtonGroup>
  ),
  fab: (t) => <Fab icon={<PlusIcon />}>{t}</Fab>,
  toggle: (t) => <Toggle iconLeading={<BellIcon />}>{t}</Toggle>,
  "toggle-group": (t) => (
    <ToggleGroup aria-label="Cách xem" defaultValue={["a"]}>
      <ToggleGroupItem value="a">{t}</ToggleGroupItem>
      <ToggleGroupItem value="b">Tuần</ToggleGroupItem>
    </ToggleGroup>
  ),
  toolbar: (t) => (
    <Toolbar aria-label="Công cụ">
      <ToolbarGroup>
        <ToolbarButton icon={<GearIcon />}>{t}</ToolbarButton>
        <ToolbarButton>Lọc</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  ),
  "segmented-control": (t) => (
    <SegmentedControl aria-label="Kỳ" defaultValue="a">
      <SegmentedControlItem value="a">{t}</SegmentedControlItem>
      <SegmentedControlItem value="b">
        <GearIcon />
        {t}
      </SegmentedControlItem>
    </SegmentedControl>
  ),
  tabs: (t) => (
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">
          {t}
          <TabsBadge>12</TabsBadge>
        </TabsTrigger>
        <TabsTrigger value="b">Tuần</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  "tabs-vertical": (t) => (
    <Tabs defaultValue="a" orientation="vertical">
      <TabsList>
        <TabsTrigger value="a">
          {t}
          <TabsBadge>12</TabsBadge>
        </TabsTrigger>
        <TabsTrigger value="b">Tuần</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  chip: (t) => (
    <ChipGroup aria-label="Bộ lọc">
      <Chip value="a">{t}</Chip>
    </ChipGroup>
  ),
  "dropdown-chip": (t) => <DropdownChip label="Khu vực" value={t} />,
  "suggestion-chip": (t) => <SuggestionChip>{t}</SuggestionChip>,
  link: (t) => <Link href="#">{t}</Link>,
  "link-icons": (t) => (
    <Link href="#" iconLeading={<GearIcon />} iconTrailing={<ArrowRightIcon />}>
      {t}
    </Link>
  ),
  breadcrumb: (t) => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">{t}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{t}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  pagination: (t) => (
    <Pagination>
      <PaginationPrevious href="#">{t}</PaginationPrevious>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
      </PaginationContent>
      <PaginationNext href="#">Sau</PaginationNext>
    </Pagination>
  ),
  "pagination-group": (t) => (
    <Pagination>
      <PaginationContent variant="group">
        <PaginationItem>
          <PaginationPrevious href="#" variant="group">
            {t}
          </PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" variant="group">
            Sau
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  "pagination-details": (t) => <PaginationDetails>{t}</PaginationDetails>,
  "navigation-menu": (t) => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">{t}</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  menubar: (t) => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>{t}</MenubarTrigger>
      </MenubarMenu>
    </Menubar>
  ),
  "app-bar": (t) => (
    <AppBar
      title={t}
      titleAs="h2"
      leading={
        <IconButton
          hierarchy="tertiary"
          icon={<GearIcon />}
          accessibleLabel="Cài đặt"
        />
      }
      trailing={
        <IconButton
          hierarchy="tertiary"
          icon={<PlusIcon />}
          accessibleLabel="Thêm"
        />
      }
    />
  ),
  "tab-bar": (t) => (
    <TabBar aria-label="Điều hướng chính" platform="ios">
      <TabBarItem href="#" icon={<HouseIcon />} label={t} selected />
      <TabBarItem href="#" icon={<BellIcon />} label="Tin nhắn" />
      <TabBarItem href="#" icon={<GearIcon />} label="Cài đặt" />
    </TabBar>
  ),
  steps: (t) => (
    <Steps current={1} aria-label="Đăng ký">
      <Step title={t} description={t} />
      <Step title={t} description={t} />
    </Steps>
  ),

  // Ô nhập và lựa chọn
  label: (t) => <Label>{t}</Label>,
  field: (t) => (
    <Field invalid>
      <FieldLabel required>{t}</FieldLabel>
      <Input defaultValue={t} />
      <FieldDescription>{t}</FieldDescription>
      <FieldError>{t}</FieldError>
    </Field>
  ),
  "field-checkbox": (t) => (
    <Field orientation="horizontal">
      <Checkbox />
      <FieldLabel>{t}</FieldLabel>
    </Field>
  ),
  "field-switch": (t) => (
    <Field orientation="horizontal">
      <Switch />
      <FieldLabel>{t}</FieldLabel>
    </Field>
  ),
  "input-group": (t) => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>{t}</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Địa chỉ" defaultValue={t} />
    </InputGroup>
  ),
  "input-group-button": (t) => (
    <InputGroup>
      <InputGroupInput aria-label="Mã giảm giá" defaultValue="HEALING" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>{t}</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  "input-group-segment": (t) => (
    <InputGroup>
      <InputGroupInput aria-label="Mã giảm giá" defaultValue="HEALING" />
      <InputGroupButton variant="segment">{t}</InputGroupButton>
    </InputGroup>
  ),
  select: (t) => (
    <Select defaultValue="a">
      <SelectTrigger aria-label="Chọn">
        <SelectValue>{t}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">{t}</SelectItem>
      </SelectContent>
    </Select>
  ),
  "native-select": (t) => (
    <NativeSelect aria-label="Chọn">
      <option>{t}</option>
    </NativeSelect>
  ),
  combobox: (t) => (
    <Combobox items={[t]} defaultValue={t}>
      <ComboboxInput aria-label="Chọn" />
    </Combobox>
  ),
  "tag-input": (t) => <TagInput aria-label="Nhãn" defaultValue={[t, "UX"]} />,
  "date-picker": () => (
    <DatePicker
      mode="range"
      value={{ from: day(8), to: day(24) }}
      onValueChange={() => {}}
    />
  ),
  "date-input": () => <DateInput aria-label="Ngày" defaultValue={day(8)} />,
  "color-input": (t) => (
    <Field>
      <FieldLabel>{t}</FieldLabel>
      <ColorInput defaultValue="" />
    </Field>
  ),
  "color-button": (t) => <ColorPickerPopover trigger="button" label={t} />,
  "color-link": (t) => <ColorPickerPopover trigger="link" label={t} />,
  "color-select": (t) => (
    <ColorPickerPopover trigger="select" label={t} valueLabel={() => t} />
  ),
  "slider-field": (t) => <SliderField label={t} defaultValue={60} />,
  "inline-field": (t) => (
    <InlineField label={t}>
      <InlineFieldInput defaultValue={t} />
    </InlineField>
  ),
  "inline-field-number": (t) => (
    <InlineField label={t}>
      <InlineFieldNumber defaultValue={100} />
    </InlineField>
  ),
  "property-field": (t) => (
    <PropertyField label={t} icon={<GearIcon />}>
      <PropertyFieldValue>{t}</PropertyFieldValue>
    </PropertyField>
  ),
  "property-field-badge": (t) => (
    <PropertyField label="Trạng thái">
      <PropertyFieldValue>
        <Badge dot>{t}</Badge>
      </PropertyFieldValue>
    </PropertyField>
  ),
  "choice-card": (t) => (
    <RadioGroup aria-label="Gói" defaultValue="a">
      <ChoiceCard
        control={<RadioGroupItem value="a" />}
        title={t}
        subtext={t}
        description={t}
      />
    </RadioGroup>
  ),
  "search-bar": (t) => <SearchBar defaultValue={t} placeholder={t} />,
  "file-upload": (t) => (
    <FileUploadDropzone hint={t} onFilesChange={() => {}} />
  ),
  "file-upload-item": (t) => (
    <FileUploadList aria-label="Tệp">
      <FileUploadItem
        name={`${t}.pdf`}
        size="1,2 MB"
        status="error"
        statusText={t}
        onReplace={() => {}}
        replaceLabel="Đổi tệp"
        onRemove={() => {}}
        onRetry={() => {}}
      />
      <FileUploadItem name={`${t}.pdf`} size="1,2 MB" status="complete" />
    </FileUploadList>
  ),
  "prompt-input": (t) => (
    <PromptInput onSubmit={() => {}} defaultValue={t} hint={t}>
      <PromptInputTextarea aria-label="Câu hỏi" />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputButton
            icon={<GlobeIcon />}
            accessibleLabel="Tìm trên web"
          />
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  ),
  "requirement-list": (t) => (
    <RequirementList>
      <RequirementItem status="met">{t}</RequirementItem>
    </RequirementList>
  ),

  // Hiển thị
  badge: (t) => <Badge>{t}</Badge>,
  "badge-icon": (t) => <Badge iconLeading={<BellIcon />}>{t}</Badge>,
  "badge-remove": (t) => <Badge onRemove={() => {}}>{t}</Badge>,
  "badge-duo": (t) => <BadgeDuo label={t} value={t} />,
  "badge-group": (t) => <BadgeGroup label="Mới">{t}</BadgeGroup>,
  "badge-group-trailing": (t) => (
    <BadgeGroup label={t} badge="trailing" type="badge-modern">
      {t}
    </BadgeGroup>
  ),
  "status-badge": (t) => <StatusBadge status="in-progress">{t}</StatusBadge>,
  tag: (t) => <Tag onRemove={() => {}}>{t}</Tag>,
  "tag-group": (t) => (
    <TagGroup aria-label="Nhãn">
      <Tag count={12}>{t}</Tag>
      <Tag>UX</Tag>
    </TagGroup>
  ),
  alert: (t) => (
    <Alert>
      <AlertText>
        <AlertTitle>{t}</AlertTitle>
        <AlertDescription>{t}</AlertDescription>
        <AlertActions>
          <Link href="#">{t}</Link>
        </AlertActions>
      </AlertText>
    </Alert>
  ),
  accordion: (t) => (
    <Accordion defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>{t}</AccordionTrigger>
        <AccordionContent>{t}</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  collapsible: (t) => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger
        render={
          <Button hierarchy="tertiary" iconTrailing={<ChevronDownIcon />} />
        }
      >
        {t}
      </CollapsibleTrigger>
      <CollapsibleContent>{t}</CollapsibleContent>
    </Collapsible>
  ),
  card: (t) => (
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>{t}</CardTitle>
          <CardDescription>{t}</CardDescription>
        </CardHeading>
        <CardAction>
          <IconButton
            hierarchy="tertiary"
            size="sm"
            icon={<GearIcon />}
            accessibleLabel="Cài đặt"
          />
        </CardAction>
      </CardHeader>
      <CardContent>{t}</CardContent>
      <CardFooter>
        <Button size="sm" hierarchy="secondary">
          Quay lại bước trước
        </Button>
        <Button size="sm">{t}</Button>
      </CardFooter>
    </Card>
  ),
  "content-label": (t) => (
    <ContentLabel
      leading={
        <FeaturedIcon color="gray">
          <BellIcon />
        </FeaturedIcon>
      }
      title={t}
      description={t}
      trailing={<Switch aria-label="Bật" />}
    />
  ),
  "empty-state": (t) => (
    <EmptyState>
      <EmptyStateHeader>
        <EmptyStateTitle>{t}</EmptyStateTitle>
        <EmptyStateDescription>{t}</EmptyStateDescription>
      </EmptyStateHeader>
      <EmptyStateContent>
        <Button size="sm">{t}</Button>
      </EmptyStateContent>
    </EmptyState>
  ),
  list: (t) => (
    <List>
      <ListItem render={<a href="#" />}>
        <ListItemMedia>
          <FolderIcon />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>{t}</ListItemTitle>
          <ListItemDescription>{t}</ListItemDescription>
        </ListItemContent>
        <ListItemValue>Tiếng Việt</ListItemValue>
        <ListItemActions>
          <ChevronRightIcon aria-hidden />
        </ListItemActions>
      </ListItem>
    </List>
  ),
  "list-value": (t) => (
    <List>
      <ListItem>
        <ListItemContent>
          <ListItemTitle>Ngôn ngữ</ListItemTitle>
        </ListItemContent>
        <ListItemValue>{t}</ListItemValue>
      </ListItem>
    </List>
  ),
  "description-list": (t) => (
    <DescriptionList layout="justified">
      <DescriptionListItem label={t}>{t}</DescriptionListItem>
    </DescriptionList>
  ),
  "description-list-horizontal": (t) => (
    <DescriptionList layout="horizontal">
      <DescriptionListItem label={t}>{t}</DescriptionListItem>
    </DescriptionList>
  ),
  metric: (t) => (
    <Metric
      label={t}
      value="1.234.567.890"
      unit="USD"
      trend={<MetricTrend value="24%" comparison={t} />}
    />
  ),
  meter: (t) => (
    <Meter shape="bar" label={t} value={8} max={10} valueText="8 GB / 10 GB" />
  ),
  progress: (t) => <Progress value={60} label={t} labelPosition="top" />,
  "bar-list": (t) => (
    <BarList
      label={t}
      header={[t, "Lượt"]}
      data={[
        { name: t, value: 4520 },
        { name: "Tìm kiếm", value: 2712 },
      ]}
    />
  ),
  "category-bar": (t) => (
    <CategoryBar
      label={t}
      data={[
        { key: "a", value: 40 },
        { key: "b", value: 60 },
      ]}
      config={{
        a: { label: t, color: "var(--color-chart-1)" },
        b: { label: t, color: "var(--color-chart-2)" },
      }}
    />
  ),
  timeline: (t) => (
    <Timeline>
      <TimelineItem status="current" title={t} time="14:30" description={t} />
    </Timeline>
  ),
  attachment: (t) => (
    <Attachments>
      <Attachment name={`${t}.pdf`} size="1,2 MB" onRemove={() => {}} />
    </Attachments>
  ),
  "audio-player": (t) => (
    <AudioPlayer
      label={t}
      src="/examples/sample-audio.mp3"
      peaks={[0.2, 0.6, 0.4]}
      duration={84}
    />
  ),
  message: (t) => (
    <Message name={t} time="09:41">
      <MessageReply>{t}</MessageReply>
      {t}
    </Message>
  ),
  "message-file": (t) => (
    <Message name="Minh Tú" time="09:41" type="file">
      <MessageFile
        icon={<FolderIcon />}
        fileName={`${t}.pdf`}
        fileSize="1,2 MB"
      />
    </Message>
  ),
  bubble: (t) => (
    <BubbleGroup>
      <Bubble time="09:41">{t}</Bubble>
    </BubbleGroup>
  ),
  "assistant-message": (t) => (
    <AssistantMessage from="assistant">
      <p>{t}</p>
    </AssistantMessage>
  ),
  "assistant-user": (t) => <AssistantMessage from="user">{t}</AssistantMessage>,
  trace: (t) => (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <GearIcon />
        </TraceIcon>
        <TraceTitle>{t}</TraceTitle>
        <TraceDescription>{t}</TraceDescription>
      </TraceLine>
    </Trace>
  ),
  marker: (t) => (
    <Marker>
      <MarkerIcon>
        <CheckIcon />
      </MarkerIcon>
      <MarkerContent>{t}</MarkerContent>
    </Marker>
  ),
  "page-header": (t) => (
    <PageHeader
      title={t}
      description={t}
      actions={<Button size="sm">{t}</Button>}
    />
  ),
  "section-header": (t) => (
    <SectionHeader
      title={t}
      description={t}
      actions={<Button size="sm">{t}</Button>}
    />
  ),
  "editable-heading": (t) => (
    <EditableHeading level={2} aria-label="Tên" defaultValue={t} />
  ),
  "tree-view": (t) => (
    <TreeView aria-label="Tệp" defaultExpanded={["a"]}>
      <TreeViewItem value="a" label={t}>
        <TreeViewItem value="b" label={t} />
      </TreeViewItem>
    </TreeView>
  ),
  "code-block": (t) => (
    <CodeBlock code={`const text = "${t}"`} language="ts" title={t} />
  ),
  rating: () => <Rating value={4.3} count={2184} size="md" />,
  "toast-md": (t) => (
    <ToastView title={t} action={{ label: "Hoàn tác" }} onClose={() => {}} />
  ),
  "toast-lg": (t) => (
    <ToastView
      size="lg"
      title={t}
      description={t}
      action={{ label: t }}
      secondaryAction={{ label: "Bỏ qua" }}
    />
  ),
  snackbar: (t) => (
    <SnackbarView
      message={t}
      action={{ label: "Hoàn tác" }}
      onClose={() => {}}
    />
  ),
  notification: (t) => (
    <NotificationView
      title={t}
      description={t}
      time="2 phút trước"
      action={{ label: t }}
      secondaryAction={{ label: "Bỏ qua" }}
      onClose={() => {}}
    />
  ),
  "count-badge": () => <CountBadge count={12345} max={99999} />,
  "copy-button": (t) => (
    <Button size="xs" hierarchy="tertiary" iconLeading={<CopyIcon />}>
      {t}
    </Button>
  ),
}

export default function LongTextReview() {
  return (
    <div className="flex flex-col gap-6xl p-3xl">
      <h1 className="text-display-xs font-semibold text-primary">
        Chữ dài hơn khung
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
          <div className="grid grid-cols-[repeat(auto-fill,240px)] gap-x-4xl gap-y-3xl">
            {Object.entries(CASES).map(([name, render]) => (
              <div
                key={name}
                data-case={`${kind}/${name}`}
                className="flex min-w-0 flex-col gap-xs"
              >
                <p className="text-xs text-quaternary">{name}</p>
                <div
                  data-frame
                  className={
                    HUG.has(name)
                      ? "flex flex-col items-start"
                      : "flex flex-col"
                  }
                >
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

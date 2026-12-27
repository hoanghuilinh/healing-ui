import type * as React from "react"
import ArrowTurnLeftIcon from "@healing-icons/react/outline/arrow-turn-left"
import BellIcon from "@healing-icons/react/outline/bell"
import CopyIcon from "@healing-icons/react/outline/copy"
import HouseIcon from "@healing-icons/react/outline/house"
import PlusIcon from "@healing-icons/react/outline/plus"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"
import TrashIcon from "@healing-icons/react/outline/trash"
import UserIcon from "@healing-icons/react/outline/user"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/healing/ui/accordion"
import { AssistantMessageAction } from "@/registry/healing/ui/assistant-message"
import { AvatarGroupAdd } from "@/registry/healing/ui/avatar-group"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { BADGE_GROUP_COLORS } from "@/registry/healing/ui/badge-group-variants"
import {
  BreadcrumbDropdown,
  BreadcrumbEllipsis,
} from "@/registry/healing/ui/breadcrumb"
import {
  BubbleReaction,
  BubbleReactionPicker,
  BubbleReactionPickerItem,
} from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Calendar } from "@/registry/healing/ui/calendar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPlayPause,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Chip,
  ChipGroup,
  DropdownChip,
  SuggestionChip,
} from "@/registry/healing/ui/chip"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { ColorInput } from "@/registry/healing/ui/color-input"
import {
  ColorPicker,
  ColorSwatchAction,
} from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"
import { Fab } from "@/registry/healing/ui/fab"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import {
  FillPicker,
  FillPickerPopover,
} from "@/registry/healing/ui/fill-picker"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  IconButtonGroup,
  IconButtonGroupItem,
} from "@/registry/healing/ui/icon-button-group"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import {
  InlineField,
  InlineFieldColor,
  InlineFieldInput,
  InlineFieldNumber,
  InlineFieldSelectTrigger,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/healing/ui/input-group"
import { InputOTP } from "@/registry/healing/ui/input-otp"
import { Link } from "@/registry/healing/ui/link"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
  ListSwipeAction,
} from "@/registry/healing/ui/list"
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/registry/healing/ui/menubar"
import { MessageAction } from "@/registry/healing/ui/message"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/healing/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  PromptInput,
  PromptInputAttachButton,
  PromptInputButton,
  PromptInputDictation,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/registry/healing/ui/prompt-input"
import {
  PropertyField,
  PropertyFieldInput,
  PropertyFieldValue,
} from "@/registry/healing/ui/property-field"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireSkip,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import {
  FACE_OPTIONS,
  RatingInput,
  RatingScale,
} from "@/registry/healing/ui/rating"
import { RichTextEditor } from "@/registry/healing/ui/rich-text-editor"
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
import {
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRailButton,
  SidebarTrigger,
} from "@/registry/healing/ui/sidebar"
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { SocialButton } from "@/registry/healing/ui/social-button"
import { Switch } from "@/registry/healing/ui/switch"
import { TableBody, TableRow } from "@/registry/healing/ui/table"
import {
  TableCellEditor,
  TableCellTrigger,
  TableGrid,
} from "@/registry/healing/ui/table-cell-editor"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { Tag } from "@/registry/healing/ui/tag"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { Textarea } from "@/registry/healing/ui/textarea"
import { TimePicker } from "@/registry/healing/ui/time-picker"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"
import { Toggle } from "@/registry/healing/ui/toggle"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"
import { Toolbar, ToolbarButton } from "@/registry/healing/ui/toolbar"
import {
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceTitle,
} from "@/registry/healing/ui/trace"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"
import { VideoActionButton } from "@/registry/healing/ui/video-player"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

/** Vẽ component ở trạng thái thường (false) hoặc khoá (true); mọi thứ khác giữ nguyên. */
type Case = (disabled: boolean) => React.ReactNode

const DAY = new Date(2026, 9, 8)
const COLOR = "var(--color-utility-blue-600)"

const each = <T extends string>(
  name: string,
  kinds: readonly T[],
  draw: (kind: T, disabled: boolean) => React.ReactNode
): Record<string, Case> =>
  Object.fromEntries(
    kinds.map((kind) => [
      `${name} · ${kind}`,
      (disabled: boolean) => draw(kind, disabled),
    ])
  )

/** Nền tối cho các nút chỉ dùng trên ảnh, video. */
const Dark = ({ children }: { children: React.ReactNode }) => (
  <div className="w-fit rounded-md bg-primary-solid p-xl">{children}</div>
)

export const CASES: Record<string, Case> = {
  // Nút
  ...each(
    "Button",
    [
      "primary",
      "primary-neutral",
      "secondary",
      "secondary-brand",
      "secondary-subtle",
      "tertiary",
      "tertiary-brand",
      "elevated",
      "tactile",
    ],
    (hierarchy, disabled) => (
      <Button hierarchy={hierarchy} disabled={disabled}>
        Lưu
      </Button>
    )
  ),
  ...each(
    "Button, trên ảnh",
    ["glass", "overlay", "overlay-light", "overlay-ghost"],
    (hierarchy, disabled) => (
      <Dark>
        <Button hierarchy={hierarchy} disabled={disabled}>
          Lưu
        </Button>
      </Dark>
    )
  ),
  ...each(
    "Button, danger",
    ["primary", "secondary", "secondary-subtle", "tertiary"],
    (hierarchy, disabled) => (
      <Button hierarchy={hierarchy} tone="danger" disabled={disabled}>
        Xoá
      </Button>
    )
  ),
  IconButton: (disabled) => (
    <IconButton
      icon={<TrashIcon />}
      accessibleLabel="Xoá"
      disabled={disabled}
    />
  ),
  ...each(
    "ButtonUtility",
    ["secondary", "tertiary", "elevated"],
    (hierarchy, disabled) => (
      <ButtonUtility
        hierarchy={hierarchy}
        icon={<TrashIcon />}
        accessibleLabel="Xoá"
        disabled={disabled}
      />
    )
  ),
  CloseButton: (disabled) => <CloseButton disabled={disabled} />,
  "CloseButton · nền tối": (disabled) => (
    <Dark>
      <CloseButton variant="dark-background" disabled={disabled} />
    </Dark>
  ),
  SocialButton: (disabled) => (
    <SocialButton social="google" disabled={disabled} />
  ),
  ...each("Fab", ["brand", "secondary"], (kind, disabled) => (
    <Fab kind={kind} icon={<PlusIcon />} disabled={disabled}>
      Thêm
    </Fab>
  )),
  Link: (disabled) => <Link disabled={disabled}>Xem thêm</Link>,
  "Link · gray": (disabled) => (
    <Link hierarchy="gray" disabled={disabled}>
      Xem thêm
    </Link>
  ),
  "Link · white": (disabled) => (
    <Dark>
      <Link hierarchy="white" disabled={disabled}>
        Xem thêm
      </Link>
    </Dark>
  ),
  "Link · href": (disabled) => (
    <Link href="#xem" disabled={disabled}>
      Xem thêm
    </Link>
  ),
  ButtonGroupItem: (disabled) => (
    <ButtonGroup aria-label="Thao tác">
      <ButtonGroupItem disabled={disabled}>Sửa</ButtonGroupItem>
    </ButtonGroup>
  ),
  ...each(
    "IconButtonGroupItem",
    ["secondary", "elevated"],
    (hierarchy, disabled) => (
      <IconButtonGroup hierarchy={hierarchy} aria-label="Thao tác">
        <IconButtonGroupItem
          icon={<PlusIcon />}
          accessibleLabel="Thêm"
          disabled={disabled}
        />
      </IconButtonGroup>
    )
  ),
  AvatarGroupAdd: (disabled) => <AvatarGroupAdd disabled={disabled} />,
  BadgeGroup: (disabled) => (
    <BadgeGroup label="Mới" disabled={disabled}>
      Bản cập nhật tháng 10
    </BadgeGroup>
  ),
  "BadgeGroup · màu": (disabled) => (
    <div className="flex flex-col items-start gap-md">
      {BADGE_GROUP_COLORS.map((color) => (
        <BadgeGroup key={color} color={color} label="Mới" disabled={disabled}>
          Bản cập nhật tháng 10
        </BadgeGroup>
      ))}
    </div>
  ),
  "BadgeGroup · badge-modern": (disabled) => (
    <BadgeGroup type="badge-modern" label="Mới" disabled={disabled}>
      Bản cập nhật tháng 10
    </BadgeGroup>
  ),
  "Tag · x-close": (disabled) => (
    <Tag onRemove={() => {}} disabled={disabled}>
      Thiết kế
    </Tag>
  ),
  "Tag · invalid": (disabled) => (
    <Tag invalid onRemove={() => {}} disabled={disabled}>
      Thiết kế
    </Tag>
  ),

  // Bật tắt, chọn
  Checkbox: (disabled) => (
    <div className="flex gap-xl">
      <Checkbox aria-label="Nhận tin" disabled={disabled} />
      <Checkbox aria-label="Nhận tin" defaultChecked disabled={disabled} />
      <Checkbox aria-label="Nhận tin" indeterminate disabled={disabled} />
    </div>
  ),
  RadioGroup: (disabled) => (
    <RadioGroup aria-label="Kỳ" defaultValue="a" disabled={disabled}>
      <RadioGroupItem value="a" aria-label="Ngày" />
      <RadioGroupItem value="b" aria-label="Tuần" />
    </RadioGroup>
  ),
  RadioGroupItem: (disabled) => (
    <RadioGroup aria-label="Kỳ" defaultValue="b">
      <RadioGroupItem value="a" aria-label="Ngày" disabled={disabled} />
    </RadioGroup>
  ),
  Switch: (disabled) => (
    <div className="flex gap-xl">
      <Switch aria-label="Thông báo" disabled={disabled} />
      <Switch aria-label="Thông báo" defaultChecked disabled={disabled} />
    </div>
  ),
  "ChoiceCard · checkbox": (disabled) => (
    <ChoiceCard
      disabled={disabled}
      control={<Checkbox defaultChecked />}
      title="Sao lưu"
      description="Mỗi đêm một lần."
    />
  ),
  "ChoiceCard · radio": (disabled) => (
    <RadioGroup aria-label="Gói" defaultValue="b">
      <ChoiceCard
        disabled={disabled}
        control={<RadioGroupItem value="a" />}
        title="Cơ bản"
        description="Cho cá nhân."
      />
    </RadioGroup>
  ),
  QuestionnaireChoice: (disabled) => (
    <Questionnaire items={[{ name: "a" }, { name: "b" }]}>
      <QuestionnaireItem name="a">
        <QuestionnaireTitle>Bạn cần gì trước?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="x">Đặt lịch</QuestionnaireChoice>
          <QuestionnaireChoice value="y" disabled={disabled}>
            Bán hàng
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
    </Questionnaire>
  ),
  QuestionnaireNext: (disabled) => (
    <Questionnaire items={[{ name: "a" }, { name: "b" }]}>
      <QuestionnaireActions>
        <QuestionnaireSkip disabled={disabled} />
        <QuestionnaireNext disabled={disabled} />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  Toggle: (disabled) => <Toggle disabled={disabled}>Tự lưu</Toggle>,
  "Toggle · đang bật": (disabled) => (
    <Toggle defaultPressed disabled={disabled}>
      Tự lưu
    </Toggle>
  ),
  "Toggle · chỉ icon": (disabled) => (
    <Toggle
      icon={<TextBoldIcon />}
      accessibleLabel="In đậm"
      disabled={disabled}
    />
  ),
  ToggleGroup: (disabled) => (
    <ToggleGroup
      aria-label="Định dạng"
      defaultValue={["b"]}
      disabled={disabled}
    >
      <ToggleGroupItem value="a">Trái</ToggleGroupItem>
      <ToggleGroupItem value="b">Giữa</ToggleGroupItem>
    </ToggleGroup>
  ),
  Chip: (disabled) => <Chip disabled={disabled}>Mới nhất</Chip>,
  "Chip · đang chọn": (disabled) => (
    <Chip defaultPressed disabled={disabled}>
      Mới nhất
    </Chip>
  ),
  ChipGroup: (disabled) => (
    <ChipGroup aria-label="Lọc" defaultValue={["b"]} disabled={disabled}>
      <Chip value="a">Mới</Chip>
      <Chip value="b">Cũ</Chip>
    </ChipGroup>
  ),
  SuggestionChip: (disabled) => (
    <SuggestionChip disabled={disabled}>Viết lại ngắn hơn</SuggestionChip>
  ),
  DropdownChip: (disabled) => <DropdownChip label="Nhãn" disabled={disabled} />,
  SegmentedControl: (disabled) => (
    <SegmentedControl aria-label="Kỳ" defaultValue="a" disabled={disabled}>
      <SegmentedControlItem value="a">Ngày</SegmentedControlItem>
      <SegmentedControlItem value="b">Tuần</SegmentedControlItem>
    </SegmentedControl>
  ),
  ...each(
    "SegmentedControl, trên ảnh",
    ["overlay", "overlay-light"],
    (type, disabled) => (
      <Dark>
        <SegmentedControl
          type={type}
          aria-label="Kỳ"
          defaultValue="a"
          disabled={disabled}
        >
          <SegmentedControlItem value="a">Ngày</SegmentedControlItem>
          <SegmentedControlItem value="b">Tuần</SegmentedControlItem>
        </SegmentedControl>
      </Dark>
    )
  ),
  ...each(
    "TabsTrigger",
    [
      "pill-brand",
      "pill-gray",
      "line",
      "line-filled-brand",
      "line-filled-gray",
      "line-outline",
      "track",
      "track-compact",
    ],
    (type, disabled) => (
      <Tabs defaultValue="a">
        <TabsList type={type} aria-label="Phần">
          <TabsTrigger value="a" disabled={disabled}>
            Chung
          </TabsTrigger>
          <TabsTrigger value="b" disabled={disabled}>
            Thẻ
          </TabsTrigger>
        </TabsList>
      </Tabs>
    )
  ),
  TimeSlot: (disabled) => (
    <TimeSlotGroup aria-label="Giờ" defaultValue="a">
      <TimeSlot value="a" disabled={disabled}>
        9:00
      </TimeSlot>
      <TimeSlot value="b" disabled={disabled}>
        9:30
      </TimeSlot>
    </TimeSlotGroup>
  ),
  RatingInput: (disabled) => (
    <RatingInput aria-label="Đánh giá" defaultValue={2} disabled={disabled} />
  ),
  "RatingScale · số": (disabled) => (
    <RatingScale aria-label="Đánh giá" disabled={disabled} />
  ),
  "RatingScale · mặt": (disabled) => (
    <RatingScale
      aria-label="Đánh giá"
      options={FACE_OPTIONS}
      defaultValue={FACE_OPTIONS[1]?.value}
      disabled={disabled}
    />
  ),
  ColorSwatchGroup: (disabled) => (
    <ColorSwatchGroup label="Màu nhãn" defaultValue="a" disabled={disabled}>
      <ColorSwatchGroupItem value="a" name="Xanh" color={COLOR} />
      <ColorSwatchGroupItem
        value="b"
        name="Đỏ"
        color="var(--color-utility-red-600)"
      />
    </ColorSwatchGroup>
  ),

  // Ô nhập
  Input: (disabled) => (
    <Input aria-label="Tên" defaultValue="An" disabled={disabled} />
  ),
  Textarea: (disabled) => (
    <Textarea aria-label="Ghi chú" defaultValue="Gấp" disabled={disabled} />
  ),
  NativeSelect: (disabled) => (
    <NativeSelect aria-label="Thành phố" disabled={disabled}>
      <NativeSelectOption value="hn">Hà Nội</NativeSelectOption>
    </NativeSelect>
  ),
  InputOTP: (disabled) => (
    <InputOTP aria-label="Mã" length={4} disabled={disabled} />
  ),
  "InputGroup · nhiều dòng": (disabled) => (
    <InputGroup disabled={disabled}>
      <InputGroupTextarea aria-label="Ghi chú" defaultValue="Gấp" />
    </InputGroup>
  ),
  RichTextEditor: (disabled) => (
    <RichTextEditor
      aria-label="Mô tả"
      defaultValue="<p>Xin chào</p>"
      disabled={disabled}
    />
  ),

  // Ô nhập có nút bên trong
  FileUploadDropzone: (disabled) => <FileUploadDropzone disabled={disabled} />,
  "FileUploadDropzone · invalid": (disabled) => (
    <FileUploadDropzone invalid disabled={disabled} />
  ),
  "FileUploadDropzone · sm": (disabled) => (
    <FileUploadDropzone size="sm" disabled={disabled} />
  ),
  ImageUpload: (disabled) => (
    <ImageUpload title="Ảnh đại diện" disabled={disabled} />
  ),
  NumberInput: (disabled) => (
    <NumberInput aria-label="Số lượng" defaultValue={3} disabled={disabled} />
  ),
  "NumberInput · vertical": (disabled) => (
    <NumberInput
      aria-label="Số lượng"
      controls="vertical"
      defaultValue={3}
      disabled={disabled}
    />
  ),
  PasswordInput: (disabled) => (
    <PasswordInput
      aria-label="Mật khẩu"
      defaultValue="matkhau"
      disabled={disabled}
    />
  ),
  "InputGroup · cả ô": (disabled) => (
    <InputGroup disabled={disabled}>
      <InputGroupInput aria-label="Tìm" defaultValue="Hà Nội" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Tìm</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  "InputGroup · chỉ khoá ô": (disabled) => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Trang web"
        defaultValue="example.com"
        disabled={disabled}
      />
    </InputGroup>
  ),
  InputGroupButton: (disabled) => (
    <InputGroup>
      <InputGroupInput aria-label="Tìm" defaultValue="Hà Nội" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton disabled={disabled}>Tìm</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  ColorInput: (disabled) => <ColorInput aria-label="Màu" disabled={disabled} />,
  ...each("SearchBar", ["ios", "android"], (platform, disabled) => (
    <SearchBar platform={platform} defaultValue="Cam" disabled={disabled} />
  )),
  "Combobox · một": (disabled) => (
    <Combobox items={["Hà Nội", "Huế"]} defaultValue="Huế">
      <ComboboxInput aria-label="Thành phố" disabled={disabled} />
    </Combobox>
  ),
  "Combobox · nhiều": (disabled) => (
    <Combobox
      items={["Hà Nội", "Huế"]}
      multiple
      defaultValue={["Huế"]}
      disabled={disabled}
    >
      <ComboboxChips disabled={disabled}>
        <ComboboxValue>
          {(value: string[]) =>
            value.map((city) => <ComboboxChip key={city}>{city}</ComboboxChip>)
          }
        </ComboboxValue>
        <ComboboxChipsInput aria-label="Thành phố" />
      </ComboboxChips>
    </Combobox>
  ),
  Select: (disabled) => (
    <Select disabled={disabled} defaultValue="a">
      <SelectTrigger aria-label="Thành phố">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Hà Nội</SelectItem>
      </SelectContent>
    </Select>
  ),
  TagInput: (disabled) => (
    <TagInput
      aria-label="Nhãn"
      defaultValue={["thiết kế"]}
      disabled={disabled}
    />
  ),
  "InlineField · chữ": (disabled) => (
    <InlineField label="X" disabled={disabled}>
      <InlineFieldInput defaultValue="12" />
    </InlineField>
  ),
  "InlineField · số": (disabled) => (
    <InlineField label="Y" disabled={disabled}>
      <InlineFieldNumber defaultValue={12} />
    </InlineField>
  ),
  "InlineField · chọn": (disabled) => (
    <InlineField label="Phông" disabled={disabled}>
      <Select items={[{ value: "a", label: "Inter" }]} defaultValue="a">
        <InlineFieldSelectTrigger />
      </Select>
    </InlineField>
  ),
  "InlineField · màu": (disabled) => (
    <InlineField label="Tô" disabled={disabled}>
      <InlineFieldColor />
    </InlineField>
  ),
  "PropertyField · nút": (disabled) => (
    <PropertyField label="Người làm">
      <PropertyFieldValue type="select" disabled={disabled}>
        An
      </PropertyFieldValue>
    </PropertyField>
  ),
  "PropertyField · ô chữ": (disabled) => (
    <PropertyField label="Ghi chú">
      <PropertyFieldInput defaultValue="Gấp" disabled={disabled} />
    </PropertyField>
  ),
  EditableHeading: (disabled) => (
    <EditableHeading
      aria-label="Tên trang"
      defaultValue="Kế hoạch"
      disabled={disabled}
    />
  ),
  TableCellTrigger: (disabled) => (
    <TableGrid aria-label="Người làm">
      <TableBody>
        <TableRow>
          <TableCellEditor>
            <TableCellTrigger disabled={disabled}>Nguyễn An</TableCellTrigger>
          </TableCellEditor>
        </TableRow>
      </TableBody>
    </TableGrid>
  ),
  PromptInput: (disabled) => (
    <PromptInput
      defaultValue="Xin chào"
      disabled={disabled}
      aria-label="Hỏi trợ lý"
    >
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputAttachButton />
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  ),
  PromptInputButton: (disabled) => (
    <PromptInput defaultValue="Xin chào" aria-label="Hỏi trợ lý">
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputButton
            icon={<PlusIcon />}
            accessibleLabel="Tìm trên web"
            disabled={disabled}
          />
        </PromptInputTools>
      </PromptInputFooter>
    </PromptInput>
  ),
  PromptInputDictation: (disabled) => (
    <PromptInput defaultValue="Xin chào" aria-label="Hỏi trợ lý">
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputDictation disabled={disabled} />
      </PromptInputFooter>
    </PromptInput>
  ),
  Slider: (disabled) => (
    <Slider aria-label="Âm lượng" defaultValue={40} disabled={disabled} />
  ),
  ...each("Slider · dot", ["brand", "neutral"], (tone, disabled) => (
    <Slider
      aria-label="Âm lượng"
      thumbStyle="dot"
      tone={tone}
      defaultValue={40}
      disabled={disabled}
    />
  )),
  SliderField: (disabled) => (
    <SliderField label="Độ mờ" defaultValue={60} disabled={disabled} />
  ),
  WheelPickerColumn: (disabled) => (
    <WheelPicker aria-label="Giờ">
      <WheelPickerColumn
        aria-label="Giờ"
        options={["8", "9", "10"]}
        defaultValue="9"
        disabled={disabled}
      />
    </WheelPicker>
  ),

  // Màu
  ColorPicker: (disabled) => (
    <ColorPicker
      aria-label="Màu"
      swatches={[{ color: COLOR, name: "Xanh" }]}
      disabled={disabled}
    />
  ),
  ColorSwatchAction: (disabled) => <ColorSwatchAction disabled={disabled} />,
  ...each(
    "ColorPickerPopover",
    ["swatch-sm", "swatch-md", "select", "button", "link"],
    (trigger, disabled) => (
      <ColorPickerPopover
        label="Màu nền"
        trigger={trigger}
        disabled={disabled}
      />
    )
  ),
  FillPickerPopover: (disabled) => (
    <FillPickerPopover trigger="button" label="Nền" disabled={disabled} />
  ),
  FillPicker: (disabled) => (
    <FillPicker aria-label="Kiểu tô" disabled={disabled} />
  ),
  GradientPicker: (disabled) => (
    <GradientPicker aria-label="Gradient" disabled={disabled} />
  ),
  ImageFillPicker: (disabled) => (
    <ImageFillPicker aria-label="Ảnh nền" disabled={disabled} />
  ),

  // Ngày giờ
  "Calendar · ngày khoá": (disabled) => (
    <Calendar
      today={DAY}
      defaultMonth={DAY}
      disabled={(date) => disabled && date.getDate() === 20}
    />
  ),
  TimeSlotPicker: (disabled) => (
    <TimeSlotPicker
      today={DAY}
      slots={[
        { start: new Date(2026, 9, 9, 9, 0) },
        { start: new Date(2026, 9, 9, 9, 30) },
      ]}
      disabled={disabled}
    />
  ),
  DatePicker: (disabled) => (
    <DatePicker today={DAY} defaultValue={DAY} disabled={disabled} />
  ),
  DateInput: (disabled) => (
    <DateInput aria-label="Ngày" defaultValue={DAY} disabled={disabled} />
  ),
  TimePicker: (disabled) => (
    <TimePicker aria-label="Giờ" defaultValue="09:30" disabled={disabled} />
  ),

  // Điều hướng
  ...each(
    "PaginationNext",
    ["link", "button", "icon", "group"],
    (variant, disabled) => (
      <div className="flex">
        <PaginationPrevious variant={variant} disabled={disabled} />
        <PaginationNext variant={variant} disabled={disabled} />
      </div>
    )
  ),
  "PaginationNext · href": (disabled) => (
    <PaginationNext href="#trang-2" disabled={disabled} />
  ),
  PaginationLast: (disabled) => (
    <div className="flex">
      <PaginationFirst disabled={disabled} />
      <PaginationLast disabled={disabled} />
    </div>
  ),
  BreadcrumbDropdown: (disabled) => (
    <BreadcrumbDropdown disabled={disabled}>
      <HouseIcon />
      Healing
    </BreadcrumbDropdown>
  ),
  BreadcrumbEllipsis: (disabled) => <BreadcrumbEllipsis disabled={disabled} />,
  NavigationMenuTrigger: (disabled) => (
    <NavigationMenu aria-label="Chính">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled={disabled}>
            Sản phẩm
          </NavigationMenuTrigger>
          <NavigationMenuContent>Nội dung</NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  MenubarTrigger: (disabled) => (
    <Menubar aria-label="Lệnh">
      <MenubarMenu>
        <MenubarTrigger disabled={disabled}>Tệp</MenubarTrigger>
      </MenubarMenu>
    </Menubar>
  ),
  SidebarMenuButton: (disabled) => (
    <SidebarProvider className="min-h-0">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton disabled={disabled}>
            <HouseIcon />
            <span>Tổng quan</span>
          </SidebarMenuButton>
          <SidebarMenuAction
            icon={<PlusIcon />}
            accessibleLabel="Thêm"
            disabled={disabled}
          />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  ),
  SidebarRailButton: (disabled) => (
    <SidebarProvider className="min-h-0">
      <SidebarRailButton icon={<BellIcon />} disabled={disabled}>
        Báo
      </SidebarRailButton>
    </SidebarProvider>
  ),
  SidebarTrigger: (disabled) => (
    <SidebarProvider className="min-h-0">
      <SidebarTrigger disabled={disabled} />
    </SidebarProvider>
  ),
  Toolbar: (disabled) => (
    <Toolbar aria-label="Định dạng" disabled={disabled}>
      <ToolbarButton icon={<TextBoldIcon />} accessibleLabel="In đậm" />
    </Toolbar>
  ),
  ToolbarButton: (disabled) => (
    <Toolbar aria-label="Định dạng">
      <ToolbarButton
        icon={<TextBoldIcon />}
        accessibleLabel="In đậm"
        disabled={disabled}
      />
    </Toolbar>
  ),
  TreeViewItem: (disabled) => (
    <TreeView aria-label="Tệp">
      <TreeViewItem value="a" label="Ảnh" disabled={disabled}>
        <TreeViewItem value="b" label="Bìa" />
      </TreeViewItem>
    </TreeView>
  ),
  Accordion: (disabled) => (
    <Accordion disabled={disabled}>
      <AccordionItem value="a">
        <AccordionTrigger>Giao trong bao lâu?</AccordionTrigger>
        <AccordionContent>Hai ngày.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  AccordionTrigger: (disabled) => (
    <Accordion>
      <AccordionItem value="a">
        <AccordionTrigger disabled={disabled}>
          Giao trong bao lâu?
        </AccordionTrigger>
        <AccordionContent>Hai ngày.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  TraceCollapsibleTrigger: (disabled) => (
    <TraceCollapsible disabled={disabled}>
      <TraceCollapsibleTrigger>
        <TraceTitle>Đã tìm 4 tệp</TraceTitle>
      </TraceCollapsibleTrigger>
    </TraceCollapsible>
  ),

  // Danh sách, tin nhắn
  "ListItem · button": (disabled) => (
    <List>
      <ListItem render={<button type="button" />} disabled={disabled}>
        <ListItemMedia>
          <UserIcon />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>Tài khoản</ListItemTitle>
        </ListItemContent>
      </ListItem>
    </List>
  ),
  ...each("ListSwipeAction", ["gray", "brand", "danger"], (tone, disabled) => (
    <div className="h-14 w-fit">
      <ListSwipeAction
        icon={<TrashIcon />}
        label="Xoá"
        tone={tone}
        disabled={disabled}
      />
    </div>
  )),
  MessageAction: (disabled) => (
    <MessageAction
      icon={<ArrowTurnLeftIcon />}
      accessibleLabel="Trả lời"
      disabled={disabled}
    />
  ),
  AssistantMessageAction: (disabled) => (
    <AssistantMessageAction
      icon={<CopyIcon />}
      accessibleLabel="Chép"
      disabled={disabled}
    />
  ),
  BubbleReaction: (disabled) => (
    <BubbleReaction accessibleLabel="Thích" count={2} disabled={disabled}>
      <ThumbsUpIcon />
    </BubbleReaction>
  ),
  "BubbleReaction · đã thả": (disabled) => (
    <BubbleReaction
      selected
      accessibleLabel="Thích"
      count={2}
      disabled={disabled}
    >
      <ThumbsUpIcon />
    </BubbleReaction>
  ),
  BubbleReactionPickerItem: (disabled) => (
    <BubbleReactionPicker>
      <BubbleReactionPickerItem accessibleLabel="Thích" disabled={disabled}>
        <ThumbsUpIcon />
      </BubbleReactionPickerItem>
    </BubbleReactionPicker>
  ),
  "BubbleReactionPicker · cả thanh": (disabled) => (
    <BubbleReactionPicker disabled={disabled} onAddReaction={() => {}}>
      <BubbleReactionPickerItem accessibleLabel="Thích">
        <ThumbsUpIcon />
      </BubbleReactionPickerItem>
    </BubbleReactionPicker>
  ),
  Carousel: (disabled) => (
    <Carousel aria-label="Ảnh" loop>
      <CarouselPlayPause disabled={disabled} />
      <CarouselContent>
        <CarouselItem className="h-40 bg-secondary">1</CarouselItem>
        <CarouselItem className="h-40 bg-secondary">2</CarouselItem>
      </CarouselContent>
      <CarouselPrevious disabled={disabled} />
      <CarouselNext disabled={disabled} />
    </Carousel>
  ),
  VideoActionButton: (disabled) => (
    <Dark>
      <VideoActionButton label="Phát" disabled={disabled}>
        <HouseIcon />
      </VideoActionButton>
    </Dark>
  ),
}

/**
 * Component chỉ khoá một phần, phần còn lại vẫn dùng được và vẫn đổi màu khi trỏ: test chỉ đo phần này.
 */
export const PARTS: Record<string, string> = {
  InputGroupButton: "button",
  PromptInputButton: "button",
  PromptInputDictation: "button",
  TableCellTrigger: "button",
  QuestionnaireChoice: "[data-slot=questionnaire-choice]:has-text('Bán hàng')",
  "Calendar · ngày khoá": "[data-day*='Oct 20']",
}

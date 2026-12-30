// Cài thử mọi component của registry @healing vào một dự án Next trống, đúng các lệnh ở trang Installation, rồi build
// (CLAUDE.md A10, giai đoạn 4). Class của component phải ra đúng CSS như trên website.
// Sau đó cài lại cả bộ vào một monorepo mới, theo trang Monorepo, và biên dịch cả hai gói.
// Chạy sau `pnpm build` (cần public/r/*.json). Dùng: node --experimental-strip-types scripts/registry-smoke.ts
// Giữ thư mục thử để xem: SMOKE_KEEP=1. Mỗi component ui có một dòng render trong SAMPLES; component mới
// chưa có mẫu vẫn được import (build bắt lỗi import, type), và script nhắc thêm mẫu.
// Trang /vi dựng lại đúng các mẫu đó dưới LabelsProvider đặt ở layout (Server Component), rồi đọc HTML xem đã đổi chữ.
import { spawn } from "node:child_process"
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
} from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { join, resolve, normalize } from "node:path"
import ts from "typescript"
import { differing, loadDesign, loadInstalled } from "./lib/class-css.ts"
import { walk } from "./lib/check/common.ts"

const ROOT = resolve(import.meta.dirname, "..")
const PUBLIC_R = join(ROOT, "public", "r")

const SAMPLES: Record<string, { name: string; jsx: string }> = {
  typeset: { name: "Typeset", jsx: "<Typeset><h2>Title</h2><p>Text</p></Typeset>" },
  trace: {
    name: "Trace, TraceLine, TraceTitle",
    jsx: '<Trace><TraceLine status="running"><TraceTitle>Running tests</TraceTitle></TraceLine></Trace>',
  },
  questionnaire: {
    name: "Questionnaire, QuestionnaireItem, QuestionnaireTitle",
    jsx: '<Questionnaire items={[{ name: "a" }]}><QuestionnaireItem name="a"><QuestionnaireTitle>Goal?</QuestionnaireTitle></QuestionnaireItem></Questionnaire>',
  },
  button: { name: "Button", jsx: "<Button>Button</Button>" },
  "icon-button": {
    name: "IconButton",
    jsx: '<IconButton icon={<span />} accessibleLabel="Notifications, 3 unread" count={3} />',
  },
  "icon-button-group": {
    name: "IconButtonGroup, IconButtonGroupItem",
    jsx: '<IconButtonGroup aria-label="Page actions"><IconButtonGroupItem icon={<span />} accessibleLabel="Add" /></IconButtonGroup>',
  },
  badge: { name: "Badge", jsx: '<Badge color="success" dot>Badge</Badge>' },
  "badge-group": {
    name: "BadgeGroup",
    jsx: '<BadgeGroup href="/" label="New" color="brand">Read the roadmap</BadgeGroup>',
  },
  "count-badge": { name: "CountBadge", jsx: "<CountBadge count={3} />" },
  "badge-duo": {
    name: "BadgeDuo",
    jsx: '<BadgeDuo label="Coverage" value="100%" />',
  },
  "status-badge": {
    name: "StatusBadge",
    jsx: '<StatusBadge status="in-progress" />',
  },
  dot: { name: "Dot", jsx: '<Dot color="success" variant="highlighted" />' },
  "button-group": { name: "ButtonGroup, ButtonGroupItem", jsx: '<ButtonGroup aria-label="Tệp"><ButtonGroupItem>Sửa</ButtonGroupItem></ButtonGroup>' },
  "segmented-control": {
    name: "SegmentedControl, SegmentedControlItem",
    jsx: '<SegmentedControl defaultValue="a" aria-label="Kỳ"><SegmentedControlItem value="a">Ngày</SegmentedControlItem></SegmentedControl>',
  },
  tabs: {
    name: "Tabs, TabsList, TabsTrigger, TabsContent",
    jsx: '<Tabs defaultValue="a"><TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList><TabsContent value="a">A</TabsContent></Tabs>',
  },
  "avatar-group": {
    name: "AvatarGroup, AvatarGroupCount, AvatarGroupAdd",
    jsx: '<AvatarGroup size="sm"><AvatarGroupCount label="và 3 người khác">+3</AvatarGroupCount><AvatarGroupAdd /></AvatarGroup>',
  },
  "description-list": {
    name: "DescriptionList, DescriptionListItem",
    jsx: '<DescriptionList layout="justified"><DescriptionListItem label="Tổng" emphasis>1.000 đ</DescriptionListItem></DescriptionList>',
  },
  "aspect-ratio": {
    name: "AspectRatio",
    jsx: '<AspectRatio ratio={16 / 9}><span>16:9</span></AspectRatio>',
  },
  "number-input": {
    name: "NumberInput",
    jsx: '<NumberInput defaultValue={2} min={1} max={10} inputProps={{ "aria-label": "Số khách" }} />',
  },
  "scroll-area": {
    name: "ScrollArea",
    jsx: '<ScrollArea className="h-40" aria-label="Danh sách"><p>Nội dung</p></ScrollArea>',
  },
  "input-otp": {
    name: "InputOTP",
    jsx: '<InputOTP length={6} size="sm" aria-label="Mã xác thực" />',
  },
  "native-select": {
    name: "NativeSelect, NativeSelectOption",
    jsx: '<NativeSelect aria-label="Thành phố"><NativeSelectOption value="hn">Hà Nội</NativeSelectOption></NativeSelect>',
  },
  "code-block": {
    name: "CodeBlock",
    jsx: '<CodeBlock code="const a = 1" language="ts" />',
  },
  steps: {
    name: "Step, Steps",
    jsx: '<Steps current={1}><Step title="Một" /><Step title="Hai" /></Steps>',
  },
  table: {
    name: "Table, TableBody, TableCell, TableHead, TableHeader, TableRow",
    jsx: '<Table aria-label="Mẫu"><TableHeader><TableRow><TableHead>Tên</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>An</TableCell></TableRow></TableBody></Table>',
  },
  "table-cell-editor": {
    name: "TableCellInput, TableGrid",
    jsx: '<TableGrid aria-label="Mẫu sửa"><tbody><tr><TableCellInput rowHeader value="" /></tr></tbody></TableGrid>',
  },
  "command-menu": {
    name: "CommandMenu, CommandMenuInput",
    jsx: '<CommandMenu items={[]}><CommandMenuInput aria-label="Tìm lệnh" /></CommandMenu>',
  },
  chip: {
    name: "Chip, ChipGroup",
    jsx: '<ChipGroup multiple aria-label="Lọc"><Chip value="a">A</Chip><Chip value="b" count={2}>B</Chip></ChipGroup>',
  },
  "password-input": {
    name: "PasswordInput, PasswordStrength",
    jsx: '<><PasswordInput aria-label="Mật khẩu" /><PasswordStrength strength={2} rules={[{ label: "8 ký tự", met: true }]} /></>',
  },
  "file-upload": {
    name: "FileUploadDropzone, FileUploadItem, FileUploadList",
    jsx: '<><FileUploadDropzone hint="PDF" /><FileUploadList aria-label="Tệp"><FileUploadItem name="a.pdf" status="uploading" progress={40} /></FileUploadList></>',
  },
  "choice-card": {
    name: "ChoiceCard",
    jsx: '<ChoiceCard control={<span />} title="Gói" description="Mô tả" />',
  },
  "button-utility": {
    name: "ButtonUtility",
    jsx: '<ButtonUtility icon={<span />} accessibleLabel="Sao chép" />',
  },
  "navigation-menu": {
    name: "NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger",
    jsx: '<NavigationMenu aria-label="Chính"><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="/" active>Trang chủ</NavigationMenuLink></NavigationMenuItem><NavigationMenuItem><NavigationMenuTrigger>Sản phẩm</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="/a" description="Mô tả">Phân tích</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>',
  },
  sidebar: {
    name: "Sidebar, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger",
    jsx: '<SidebarProvider><Sidebar><SidebarContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive><span>Tổng quan</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarContent></Sidebar><SidebarInset><SidebarTrigger /></SidebarInset></SidebarProvider>',
  },
  meter: {
    name: "Meter",
    jsx: '<Meter label="Sức khoẻ" value={82} target={60} />',
  },
  toolbar: {
    name: "Toolbar, ToolbarButton, ToolbarSeparator",
    jsx: '<Toolbar aria-label="Định dạng"><ToolbarButton icon={<span />} accessibleLabel="In đậm" defaultPressed={false} /><ToolbarSeparator /><ToolbarButton>Lưu</ToolbarButton></Toolbar>',
  },
  menubar: {
    name: "Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger",
    jsx: '<Menubar><MenubarMenu><MenubarTrigger>Tệp</MenubarTrigger><MenubarContent><MenubarItem>Mở</MenubarItem></MenubarContent></MenubarMenu></Menubar>',
  },
  "hover-card": {
    name: "HoverCard, HoverCardContent, HoverCardTrigger",
    jsx: '<HoverCard><HoverCardTrigger href="/u">@linh</HoverCardTrigger><HoverCardContent>Hồ sơ</HoverCardContent></HoverCard>',
  },
  rating: {
    name: "Rating, RatingInput, RatingScale",
    jsx: '<><Rating value={4.3} count={12} /><RatingInput aria-label="Chấm" defaultValue={3} /><RatingScale aria-label="NPS" /></>',
  },
  metric: {
    name: "Metric, MetricTrend",
    jsx: '<Metric label="Doanh thu" value="105.700" trend={<MetricTrend value="24%" />} />',
  },
  timeline: {
    name: "Timeline, TimelineItem",
    jsx: '<Timeline><TimelineItem status="complete" title="Đặt hàng" /><TimelineItem status="current" title="Giao" /></Timeline>',
  },
  "tree-view": {
    name: "TreeView, TreeViewItem",
    jsx: '<TreeView aria-label="Tệp"><TreeViewItem value="a" label="src"><TreeViewItem value="b" label="app.tsx" /></TreeViewItem></TreeView>',
  },
  "tag-input": {
    name: "TagInput",
    jsx: '<TagInput aria-label="Nhãn" defaultValue={["a", "b"]} />',
  },
  resizable: {
    name: "ResizableHandle, ResizablePanel, ResizablePanelGroup",
    jsx: '<ResizablePanelGroup><ResizablePanel>A</ResizablePanel><ResizableHandle aria-label="Đổi rộng" /><ResizablePanel>B</ResizablePanel></ResizablePanelGroup>',
  },
  tour: {
    name: "Tour",
    jsx: '<Tour steps={[{ target: "#a", title: "Bước 1" }]} />',
  },
  carousel: {
    name: "Carousel, CarouselContent, CarouselIndicators, CarouselItem, CarouselNext, CarouselPrevious",
    jsx: '<Carousel aria-label="Ảnh"><CarouselContent><CarouselItem>1</CarouselItem><CarouselItem>2</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /><CarouselIndicators /></Carousel>',
  },
  "time-picker": {
    name: "TimePicker",
    jsx: '<TimePicker aria-label="Giờ" defaultValue="09:30" />',
  },
  "color-picker": {
    // ColorSwatch nằm ở tệp riêng; chỗ nhập cũ này vẫn phải chạy.
    name: "ColorPicker, ColorSwatch as PickerSwatch",
    jsx: '<><ColorPicker defaultValue="#2970FF" swatches={["#16A34A"]} /><PickerSwatch color="#2970FF" /></>',
  },
  "color-input": {
    name: "ColorInput",
    jsx: '<ColorInput aria-label="Màu" defaultValue="#2970FF" />',
  },
  tag: {
    name: "Tag, TagGroup",
    jsx: '<TagGroup aria-label="Kỹ năng"><Tag>Figma</Tag><Tag count={3}>Thiết kế</Tag></TagGroup>',
  },
  pagination: {
    name: "Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious",
    jsx: '<Pagination><PaginationPrevious href="?page=1" /><PaginationContent><PaginationItem><PaginationLink href="?page=1" isActive>1</PaginationLink></PaginationItem></PaginationContent><PaginationNext href="?page=2" /></Pagination>',
  },
  breadcrumb: {
    name: "Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator",
    jsx: '<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Cài đặt</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Nhóm</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>',
  },
  "empty-state": {
    name: "EmptyState, EmptyStateHeader, EmptyStateTitle, EmptyStateDescription",
    jsx: "<EmptyState><EmptyStateHeader><EmptyStateTitle>Chưa có dự án</EmptyStateTitle><EmptyStateDescription>Tạo dự án đầu tiên.</EmptyStateDescription></EmptyStateHeader></EmptyState>",
  },
  combobox: {
    name: "Combobox, ComboboxInput, ComboboxTrigger, ComboboxValue, ComboboxContent, ComboboxList, ComboboxItem",
    jsx: '<><Combobox items={["Huế", "Đà Nẵng"]}><ComboboxInput placeholder="Tìm" aria-label="Thành phố" /><ComboboxContent><ComboboxList><ComboboxItem value="Huế">Huế</ComboboxItem></ComboboxList></ComboboxContent></Combobox><Combobox multiple items={["Huế", "Đà Nẵng"]}><ComboboxTrigger aria-label="Điểm đến"><ComboboxValue placeholder="Chọn" max={1} /></ComboboxTrigger><ComboboxContent><ComboboxInput placeholder="Tìm" /><ComboboxList><ComboboxItem value="Huế" indicator="checkbox">Huế</ComboboxItem></ComboboxList></ComboboxContent></Combobox></>',
  },
  drawer: {
    name: "Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerBody",
    jsx: '<Drawer><DrawerTrigger>Mở</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Tiêu đề</DrawerTitle></DrawerHeader><DrawerBody>Nội dung</DrawerBody></DrawerContent></Drawer>',
  },
  toast: {
    name: "Toaster, ToastView",
    jsx: '<><Toaster /><ToastView title="Đã lưu" intent="success" /></>',
  },
  list: {
    name: "List, ListItem, ListItemContent, ListItemTitle",
    jsx: '<List><ListItem render={<a href="#" />}><ListItemContent><ListItemTitle>Mục</ListItemTitle></ListItemContent></ListItem></List>',
  },
  "color-picker-popover": {
    name: "ColorPickerPopover",
    jsx: '<ColorPickerPopover trigger="button" label="Color" defaultValue="#2970FF" />',
  },
  attachment: {
    name: "Attachments, Attachment",
    jsx: '<Attachments><Attachment name="a.pdf" size="1 KB" /></Attachments>',
  },
  "page-header": {
    name: "PageHeader, SectionHeader",
    jsx: '<><PageHeader title="Members" description="Manage" /><SectionHeader title="Invites" size="md" /></>',
  },
  "app-bar": {
    name: "AppBar",
    jsx: '<AppBar title="Inbox" material="solid" divider />',
  },
  "tab-bar": {
    name: "TabBar, TabBarItem",
    jsx: '<TabBar aria-label="Main"><TabBarItem href="#" icon={<span />} label="Home" selected /></TabBar>',
  },
  "video-player": {
    name: "VideoPlayer",
    jsx: '<VideoPlayer label="Video" src="/video.webm" size="sm" />',
  },
  "wheel-picker": {
    name: "WheelPicker, WheelPickerColumn",
    jsx: '<WheelPicker aria-label="Time"><WheelPickerColumn aria-label="Hour" options={["1", "2"]} /></WheelPicker>',
  },
  "assistant-message": {
    name: "AssistantConversation, AssistantMessage",
    jsx: '<AssistantConversation><AssistantMessage from="user">Hỏi</AssistantMessage><AssistantMessage from="assistant">Đáp</AssistantMessage></AssistantConversation>',
  },
  "prompt-input": {
    name: "PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea, PromptInputTools, PromptInputAttachButton",
    jsx: '<PromptInput><PromptInputTextarea /><PromptInputFooter><PromptInputTools><PromptInputAttachButton /></PromptInputTools><PromptInputSubmit /></PromptInputFooter></PromptInput>',
  },
  "search-bar": {
    name: "SearchBar",
    jsx: '<SearchBar defaultValue="Value" />',
  },
  fab: {
    name: "Fab",
    jsx: '<Fab aria-label="Thêm" icon={<span />} />',
  },
  "social-button": {
    name: "SocialButton, SocialButtonGroup",
    jsx: '<SocialButtonGroup><SocialButton social="google" theme="color" /><SocialButton social="github" /></SocialButtonGroup>',
  },
  "image-upload": {
    name: "ImageUpload",
    jsx: '<ImageUpload title="Ảnh đại diện" description="PNG, JPG, tối đa 2 MB." />',
  },
  "content-label": {
    name: "ContentLabel",
    jsx: '<ContentLabel title="Thông báo" description="Nhận email khi có bình luận mới." />',
  },
  "color-swatch": { name: "ColorSwatch", jsx: '<ColorSwatch color="var(--color-utility-blue-600)" />' },
  "color-swatch-group": {
    name: "ColorSwatchGroup, ColorSwatchGroupItem",
    jsx: '<ColorSwatchGroup label="Màu" defaultValue="b"><ColorSwatchGroupItem value="b" name="Blue" color="var(--color-utility-blue-600)" /></ColorSwatchGroup>',
  },
  "time-slot": {
    name: "TimeSlot, TimeSlotGroup",
    jsx: '<TimeSlotGroup label="Morning" defaultValue="9"><TimeSlot value="9">9:00 AM</TimeSlot><TimeSlot value="10" disabled>10:00 AM</TimeSlot></TimeSlotGroup>',
  },
  "property-field": {
    name: "PropertyField, PropertyFieldValue, PropertyFieldInput",
    jsx: '<div><PropertyField label="Status"><PropertyFieldValue type="select">Done</PropertyFieldValue></PropertyField><PropertyField label="Due"><PropertyFieldInput defaultValue="20/12" /></PropertyField></div>',
  },
  "inline-field": {
    name: "InlineField, InlineFieldInput, InlineFieldNumber, InlineFieldColor",
    jsx: '<div><InlineField label="Tên"><InlineFieldInput defaultValue="A" /></InlineField><InlineField label="W"><InlineFieldNumber defaultValue={1} /></InlineField><InlineField label="Fill"><InlineFieldColor /></InlineField></div>',
  },
  "editable-heading": {
    name: "EditableHeading",
    jsx: '<EditableHeading level={1} aria-label="Tên task" defaultValue="Task" />',
  },
  "requirement-list": {
    name: "RequirementList, RequirementItem",
    jsx: '<RequirementList size="md"><RequirementItem status="met">Ít nhất 8 ký tự</RequirementItem><RequirementItem>Có chữ số</RequirementItem></RequirementList>',
  },
  message: {
    name: "Message, MessageReply, MessageActions, MessageAction",
    jsx: '<Message sent name="Bạn" time="9:41" status="read" actions={<MessageActions aria-label="Thao tác"><MessageAction icon={<span />} accessibleLabel="Trả lời" /></MessageActions>}><MessageReply>Hỏi</MessageReply>Đáp</Message>',
  },
  bubble: {
    name: "Bubble, BubbleGroup, BubbleReactions, BubbleReaction, BubbleReactionPicker, BubbleReactionPickerItem",
    jsx: '<><BubbleReactionPicker><BubbleReactionPickerItem accessibleLabel="Thích">+</BubbleReactionPickerItem></BubbleReactionPicker><BubbleGroup sent><Bubble time="9:41">Chào</Bubble><Bubble reactions={<BubbleReactions><BubbleReaction accessibleLabel="Thích" count={2}>+</BubbleReaction></BubbleReactions>}>Ok</Bubble></BubbleGroup></>',
  },
  "slider-field": {
    name: "SliderField",
    jsx: '<SliderField label="Độ mờ" defaultValue={60} />',
  },
  slider: {
    name: "Slider",
    jsx: '<Slider defaultValue={[20, 80]} thumbLabels={["Từ", "Đến"]} />',
  },
  card: {
    name: "Card, CardHeader, CardTitle, CardContent",
    jsx: '<Card variant="elevated"><CardHeader><CardTitle>Tiêu đề</CardTitle></CardHeader><CardContent>Thân</CardContent></Card>',
  },
  accordion: {
    name: "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
    jsx: '<Accordion type="card"><AccordionItem value="a"><AccordionTrigger>Hỏi</AccordionTrigger><AccordionContent>Đáp</AccordionContent></AccordionItem></Accordion>',
  },
  collapsible: {
    name: "Collapsible, CollapsibleTrigger, CollapsibleContent",
    jsx: "<Collapsible><CollapsibleTrigger>Chi tiết</CollapsibleTrigger><CollapsibleContent>Nội dung</CollapsibleContent></Collapsible>",
  },
  skeleton: { name: "Skeleton", jsx: '<Skeleton shape="circle" size="md" />' },
  progress: { name: "Progress", jsx: '<Progress value={60} label="Đang tải" labelPosition="top" />' },
  alert: { name: "Alert, AlertTitle", jsx: '<Alert intent="success"><AlertTitle>Đã lưu</AlertTitle></Alert>' },
  "alert-dialog": {
    name: "AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle",
    jsx: '<AlertDialog defaultOpen><AlertDialogContent><AlertDialogHeader type="error"><AlertDialogTitle>Xoá?</AlertDialogTitle></AlertDialogHeader></AlertDialogContent></AlertDialog>',
  },
  "featured-icon": { name: "FeaturedIcon", jsx: '<FeaturedIcon type="halo" color="success"><span /></FeaturedIcon>' },
  "close-button": { name: "CloseButton", jsx: '<CloseButton size="sm" variant="overlay" />' },
  dialog: { name: "Dialog, DialogContent, DialogTitle", jsx: '<Dialog defaultOpen><DialogContent size="sm"><DialogTitle>Tiêu đề</DialogTitle></DialogContent></Dialog>' },
  avatar: { name: "Avatar, AvatarFallback, AvatarBadge", jsx: '<Avatar size="lg" shape="rounded" color="brand"><AvatarFallback>HL</AvatarFallback><AvatarBadge status="online" /></Avatar>' },
  switch: { name: "Switch", jsx: '<Switch aria-label="Email" variant="ultra" defaultChecked />' },
  label: { name: "Label", jsx: '<Label htmlFor="smoke">Tên</Label>' },
  link: { name: "Link", jsx: '<Link href="#">Xem</Link>' },
  "skip-link": { name: "SkipLink", jsx: '<SkipLink href="#main">Tới nội dung</SkipLink>' },
  popover: { name: "Popover, PopoverTrigger, PopoverContent", jsx: "<Popover><PopoverTrigger>Mở</PopoverTrigger><PopoverContent>Nội dung</PopoverContent></Popover>" },
  tooltip: { name: "Tooltip, TooltipTrigger, TooltipContent", jsx: "<Tooltip><TooltipTrigger>Mở</TooltipTrigger><TooltipContent>Gợi ý</TooltipContent></Tooltip>" },
  menu: { name: "Menu, MenuTrigger, MenuContent, MenuItem", jsx: "<Menu><MenuTrigger>Mở</MenuTrigger><MenuContent><MenuItem>Sửa</MenuItem></MenuContent></Menu>" },
  "context-menu": { name: "ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem", jsx: "<ContextMenu><ContextMenuTrigger>Vùng</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Sửa</ContextMenuItem></ContextMenuContent></ContextMenu>" },
  select: { name: "Select, SelectTrigger, SelectValue, SelectContent, SelectItem", jsx: '<Select defaultValue="a" items={{ a: "A" }}><SelectTrigger aria-label="Chọn"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select>' },
  "radio-group": { name: "RadioGroup, RadioGroupItem", jsx: '<RadioGroup defaultValue="a" aria-label="Chọn"><RadioGroupItem value="a" aria-label="A" /></RadioGroup>' },
  spinner: { name: "Spinner", jsx: "<Spinner />" },
  field: { name: "Field, FieldLabel, FieldDescription", jsx: "<Field><FieldLabel>Tên</FieldLabel><FieldDescription>Gợi ý</FieldDescription></Field>" },
  input: { name: "Input", jsx: '<Input aria-label="Tên" />' },
  "rich-text-editor": { name: "RichTextEditor", jsx: '<RichTextEditor aria-label="Nội dung" defaultValue="<p>Chào</p>" />' },
  calendar: { name: "Calendar", jsx: '<Calendar mode="single" />' },
  marker: { name: "Marker", jsx: "<Marker>Hôm nay</Marker>" },
  "chart-labels": { name: "CHART_LABELS_VI", jsx: "<p>{CHART_LABELS_VI.total}</p>" },
  "chart-base": { name: "ChartDataTable", jsx: '<ChartDataTable caption="A" columns={["Tháng", "A"]} rows={[["T1", "1"]]} />' },
  "chart-marks": { name: "ChartMarks", jsx: '<ChartMarks label="A" marks={[{ id: "a", heading: "A" }]}><span data-mark="a">A</span></ChartMarks>' },
  "area-chart": { name: "AreaChart", jsx: '<AreaChart data={[{ m: "T1", a: 1 }, { m: "T2", a: 2 }]} index="m" config={{ a: { label: "A" } }} label="A tăng" />' },
  "line-chart": { name: "LineChart", jsx: '<LineChart data={[{ m: "T1", a: 1 }, { m: "T2", a: 2 }]} index="m" config={{ a: { label: "A" } }} label="A tăng" />' },
  "bar-chart": { name: "BarChart", jsx: '<BarChart data={[{ m: "T1", a: 1 }, { m: "T2", a: 2 }]} index="m" config={{ a: { label: "A" } }} label="A tăng" />' },
  "combo-chart": { name: "ComboChart", jsx: '<ComboChart data={[{ m: "T1", a: 1, b: 2 }]} index="m" config={{ a: { label: "A" }, b: { label: "B" } }} lines={["b"]} label="A và B" />' },
  "waterfall-chart": { name: "WaterfallChart", jsx: '<WaterfallChart label="Dòng tiền" data={[{ label: "Đầu kỳ", value: 5, total: true }, { label: "Bán", value: 2 }, { label: "Cuối kỳ", total: true }]} />' },
  histogram: { name: "Histogram", jsx: '<Histogram label="Thời gian tải" data={[1, 2, 2, 3, 3, 3, 4]} />' },
  "box-plot": { name: "BoxPlot", jsx: '<BoxPlot label="Điểm" index="g" data={[{ g: "A", a: [1, 2, 3, 4, 5, 6] }]} config={{ a: { label: "Điểm" } }} />' },
  "candlestick-chart": { name: "CandlestickChart", jsx: '<CandlestickChart label="Giá" data={[{ date: "1/12", open: 1, high: 4, low: 1, close: 3, volume: 5 }]} showVolume />' },
  "scatter-chart": { name: "ScatterChart", jsx: '<ScatterChart label="Giá và số bán" data={[{ price: 1, sales: 2 }]} x="price" y="sales" xAxisLabel="Giá" yAxisLabel="Số bán" />' },
  "radar-chart": { name: "RadarChart", jsx: '<RadarChart label="Kỹ năng" index="n" data={[{ n: "A", a: 3 }, { n: "B", a: 4 }, { n: "C", a: 5 }]} config={{ a: { label: "Điểm" } }} max={5} />' },
  "activity-gauge": { name: "ActivityGauge", jsx: '<ActivityGauge label="Mục tiêu ngày" data={[{ key: "a", value: 60 }]} config={{ a: { label: "Bước chân" } }} />' },
  heatmap: { name: "Heatmap", jsx: '<Heatmap label="Lượt xem theo giờ" valueLabel="Lượt xem" rows={["T2"]} columns={["08", "09"]} data={[[1, 2]]} />' },
  treemap: { name: "Treemap", jsx: '<Treemap label="Ngân sách" data={[{ name: "A", value: 3 }, { name: "B", value: 1 }]} />' },
  "funnel-chart": { name: "FunnelChart", jsx: '<FunnelChart label="Phễu" data={[{ label: "Xem", value: 10 }, { label: "Mua", value: 4 }]} />' },
  "sankey-chart": { name: "SankeyChart", jsx: '<SankeyChart label="Luồng" nodes={[{ id: "a", label: "A" }, { id: "b", label: "B" }]} links={[{ source: "a", target: "b", value: 3 }]} />' },
  "world-map-chart": { name: "WorldMapChart", jsx: '<WorldMapChart label="Khách theo nước" valueLabel="Khách" data={[{ code: "VN", value: 4 }, { code: "JP", value: 2 }]} />' },
  "vietnam-province-map-chart": { name: "VietnamProvinceMapChart", jsx: '<VietnamProvinceMapChart label="Đơn theo tỉnh" valueLabel="Đơn hàng" data={[{ code: "01", value: 4 }, { code: 79, value: 6 }]} />' },
  "vietnam-map-chart": { name: "VietnamMapChart", jsx: '<VietnamMapChart label="Đơn hàng" valueLabel="Đơn hàng" data={[{ name: "Hà Nội", lng: 105.85, lat: 21.03, value: 4 }]} />' },
  "bar-list": { name: "BarList", jsx: '<BarList label="Nguồn" data={[{ name: "Google", value: 5 }, { name: "Trực tiếp", value: 3 }]} />' },
  "category-bar": { name: "CategoryBar", jsx: '<CategoryBar label="Dung lượng" config={{ a: { label: "Ảnh" } }} data={[{ key: "a", value: 60 }]} />' },
  "bullet-chart": { name: "BulletChart", jsx: '<BulletChart label="Doanh thu" value={68} target={85} ranges={[50, 80, 100]} />' },
  "delta-bar": { name: "DeltaBar", jsx: '<DeltaBar value={25} label="+25%" />' },
  tracker: { name: "Tracker", jsx: '<Tracker label="Uptime" data={[{ label: "Ngày 1", status: "success" }]} />' },
  "donut-chart": { name: "DonutChart", jsx: '<DonutChart data={[{ key: "a", value: 1 }]} config={{ a: { label: "A" } }} label="A 100%" />' },
  "spark-chart": { name: "SparkChart", jsx: "<SparkChart data={[1, 2, 3]} />" },
  "chart-card": { name: "ChartCard", jsx: '<ChartCard title="Doanh thu">Biểu đồ</ChartCard>' },
  "date-input": { name: "DateInput", jsx: '<DateInput aria-label="Ngày" />' },
  "date-picker": { name: "DatePicker", jsx: '<DatePicker aria-label="Ngày" times={["09:00", "10:30"]} />' },
  toggle: { name: "Toggle", jsx: "<Toggle>Đậm</Toggle>" },
  "toggle-group": { name: "ToggleGroup, ToggleGroupItem", jsx: '<ToggleGroup aria-label="Căn"><ToggleGroupItem value="a">Trái</ToggleGroupItem></ToggleGroup>' },
  checkbox: { name: "Checkbox", jsx: '<Checkbox aria-label="Đồng ý" defaultChecked />' },
  "checkbox-group": { name: "CheckboxGroup", jsx: '<CheckboxGroup aria-label="Nhóm">Mục</CheckboxGroup>' },
  "input-group": { name: "InputGroup, InputGroupInput", jsx: '<InputGroup><InputGroupInput aria-label="Tên" /></InputGroup>' },
  textarea: { name: "Textarea", jsx: '<Textarea aria-label="Ghi chú" />' },
  kbd: { name: "Kbd", jsx: "<Kbd mod>K</Kbd>" },
  separator: { name: "Separator", jsx: "<Separator />" },
  "file-type-icon": { name: "FileTypeIcon", jsx: '<FileTypeIcon format="pdf" />' },
  "payment-method-icon": { name: "PaymentMethodIcon", jsx: '<PaymentMethodIcon />' },
  "audio-player": { name: "AudioPlayer", jsx: '<AudioPlayer src="/a.mp3" label="Bài" />' },
  direction: { name: "DirectionProvider", jsx: '<DirectionProvider direction="ltr">Chữ</DirectionProvider>' },
  "message-scroller": { name: "MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton", jsx: '<MessageScrollerProvider initialScroll={{ messageId: "a" }}><MessageScroller><MessageScrollerViewport><MessageScrollerContent><MessageScrollerItem messageId="a" scrollAnchor>Chào</MessageScrollerItem></MessageScrollerContent></MessageScrollerViewport><MessageScrollerButton>3 tin mới</MessageScrollerButton></MessageScroller></MessageScrollerProvider>' },
  "event-calendar": { name: "EventCalendar", jsx: '<EventCalendar events={[{ id: "a", title: "Họp", start: new Date(2026, 0, 5, 9) }]} />' },
  "time-slot-picker": { name: "TimeSlotPicker", jsx: "<TimeSlotPicker slots={[{ start: new Date(2026, 0, 5, 9) }]} />" },
  "day-planner": { name: "DayPlanner", jsx: '<DayPlanner events={[{ id: "a", title: "Họp", start: new Date(2026, 0, 5, 9) }]} />' },
  "resource-schedule": { name: "ResourceSchedule", jsx: '<ResourceSchedule date={new Date(2026, 0, 5, 9)} resources={[{ id: "r", name: "Phòng" }]} events={[{ id: "a", resourceId: "r", title: "Họp", start: new Date(2026, 0, 5, 9), end: new Date(2026, 0, 5, 10) }]} />' },
  chart: { name: "ChartLegendList", jsx: '<ChartLegendList items={[{ key: "a", label: "A", color: "var(--color-chart-1)" }]} />' },
  "gantt-chart": { name: "GanttChart", jsx: '<GanttChart tasks={[{ id: "a", name: "Thiết kế", start: new Date(2026, 0, 5, 9), end: new Date(2026, 0, 12) }]} />' },
  "color-picker-modal": { name: "ColorPickerModal", jsx: "<ColorPickerModal />" },
  "fill-view": { name: "FillView", jsx: '<FillView fill={{ type: "solid", color: "#2970FF" }} />' },
  "gradient-picker": { name: "GradientPicker", jsx: "<GradientPicker />" },
  "image-fill-picker": { name: "ImageFillPicker", jsx: "<ImageFillPicker />" },
  "fill-picker": { name: "FillPicker, FillPickerPopover", jsx: '<><FillPicker /><FillPickerPopover trigger="button" label="Nền" /></>' },
}

// Tên biến cho import namespace: camelCase + "Module" để không trùng từ khoá JS (switch, default...).
const moduleIdent = (name: string) =>
  `${name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())}Module`

type Item = { name: string; type: string }
const items: Item[] = JSON.parse(
  readFileSync(join(ROOT, "registry.json"), "utf8")
).items
const ui = items.filter((i) => i.type === "registry:ui")
// Block (registry:block): cài thêm; file trang đặt theo target (app/<route>/page.tsx) nên next build của dự án thử build luôn.
const blocks = items.filter((i) => i.type === "registry:block")
// Bộ chữ dịch: không component nào kéo theo, người dùng tự cài khi cần.
const packs = ["labels-vi", "labels-ja"]
const all = [...ui, ...blocks].map((i) => i.name).concat(packs)
const wanted = all.map((name) => `@healing/${name}`)

if (!existsSync(join(PUBLIC_R, "button.json"))) {
  console.error("registry-smoke: thiếu public/r: chạy pnpm build trước")
  process.exit(1)
}

// Hai mẫu nhập cùng một tên thì trang thử không build được: báo ngay, đừng đợi cài xong.
const names = Object.values(SAMPLES).flatMap(({ name }) => name.split(",").map((part) => part.split(" as ").at(-1)!.trim()))
const twice = names.filter((name, i) => names.indexOf(name) !== i)
if (twice.length) {
  console.error(`registry-smoke: hai mẫu cùng nhập ${twice.join(", ")}: đặt tên khác bằng "as"`)
  process.exit(1)
}

// Phục vụ public/r qua HTTP như registry thật; địa chỉ registry ghi trong gói base đổi về máy này.
let origin = ""
const server = createServer((req, res) => {
  // Lệnh init gọi base.json?base=base: bỏ phần sau dấu hỏi, như máy chủ file tĩnh.
  const { pathname } = new URL(req.url ?? "/", "http://localhost")
  const file = normalize(
    join(PUBLIC_R, decodeURIComponent(pathname.replace(/^\/r\//, "")))
  )
  if (!file.startsWith(PUBLIC_R) || !existsSync(file)) {
    res.writeHead(404).end()
    return
  }
  res
    .writeHead(200, { "content-type": "application/json" })
    .end(readFileSync(file, "utf8").replaceAll("https://healing-ui.vercel.app/r/", `${origin}/r/`))
})
await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok))
const address = server.address()
origin = `http://127.0.0.1:${typeof address === "object" && address ? address.port : 0}`

const dir = mkdtempSync(join(tmpdir(), "healing-smoke-"))
const app = join(dir, "app")
// Chạy bất đồng bộ: lệnh đồng bộ (execFileSync) chặn vòng sự kiện, server registry ở trên không trả lời được.
const run = (cmd: string, args: string[], cwd = dir) =>
  new Promise<void>((ok, fail) => {
    console.log(`$ ${cmd} ${args.join(" ")}`)
    spawn(cmd, args, {
      cwd,
      stdio: ["ignore", "inherit", "inherit"],
      env: { ...process.env, CI: "1" },
    }).on("exit", (code) =>
      code === 0 ? ok() : fail(new Error(`${cmd} thoát mã ${code}`))
    )
  })

/** Sau lệnh init: mọi class của component ra đúng CSS như trên website, và app/layout.tsx nạp font Inter. */
async function sameLook(app: string) {
  const files: string[] = []
  walk(join(ROOT, "registry/healing"), files)
  const names = new Set(files.filter((f) => /\.tsx?$/.test(f)).flatMap((f) => readFileSync(f, "utf8").split(/[\s"'`]+/)))
  const css = readFileSync(join(app, "app/globals.css"), "utf8")
  const wrong = differing([...names], await loadDesign(ROOT, css, join(app, "app")), await loadInstalled(ROOT))
  if (wrong.length) throw new Error(`sau init, ${wrong.length} class ra CSS khác website: ${wrong.slice(0, 10).join(", ")}\n${css}`)
  if (!readFileSync(join(app, "app/layout.tsx"), "utf8").includes("--font-inter")) throw new Error("init không nạp font Inter ở app/layout.tsx")
}

/** Bật thêm các cờ chặt của registry/tsconfig.json: mã sau khi CLI sửa đường dẫn vẫn phải build được ở dự án như vậy. */
function strictTypes(app: string) {
  const file = join(app, "tsconfig.json")
  const read = (path: string) => ts.readConfigFile(path, ts.sys.readFile).config
  const own = read(file)
  own.compilerOptions = { ...own.compilerOptions, ...read(join(ROOT, "registry/tsconfig.json")).compilerOptions }
  writeFileSync(file, JSON.stringify(own, null, 2))
}

/** Giấy phép buộc giữ phần ghi nguồn khi chép tệp: bản cài về phải còn. */
function keepsCredit(app: string) {
  for (const name of ["vietnam-map-data", "vietnam-province-data"])
    if (!readFileSync(join(app, `components/ui/${name}.tsx`), "utf8").includes("CC BY 3.0 IGO"))
      throw new Error(`${name}.tsx cài về mất phần ghi nguồn (lệnh cài bỏ chú thích đứng trước câu lệnh đầu tiên)`)
}

/**
 * Monorepo của shadcn: gói ui chỉ mở "./lib/*" tới tệp .ts, "./components/*" tới .tsx, và CLI đặt từng tệp theo alias của app. Sai đuôi tệp,
 * sai alias hay thiếu gói là một trong hai gói không biên dịch được, dù dự án một gói ở trên vẫn chạy.
 */
async function monorepo(shadcn: string) {
  await run(shadcn, ["init", "--monorepo", `${origin}/r/base-monorepo.json`, "--template", "next", "--name", "mono"])
  const root = join(dir, "mono")
  const web = join(root, "apps", "web")
  await run("pnpm", ["add", "@base-ui/react", "@healing-icons/react"], web)
  await run(shadcn, ["add", ...wanted, "--overwrite"], web)
  await run("pnpm", ["typecheck"], root)
}

let ok = false
try {
  await run("npx", [
    "-y",
    "create-next-app@latest",
    "app",
    "--ts",
    "--tailwind",
    "--app",
    "--no-eslint",
    "--no-src-dir",
    "--import-alias",
    "@/*",
    "--use-pnpm",
    "--yes",
    "--skip-install",
    "--disable-git",
  ])
  await run("pnpm", ["install"], app)
  const shadcn = join(ROOT, "node_modules", ".bin", "shadcn")
  // Trang Installation hứa: một lệnh, không hỏi câu nào (stdin đóng, hỏi là dừng).
  await run(shadcn, ["init", `${origin}/r/base.json`], app)
  await sameLook(app)
  strictTypes(app)
  await run(shadcn, ["add", ...wanted], app)
  keepsCredit(app)
  const missing = ui.filter((i) => !SAMPLES[i.name]).map((i) => i.name)
  const lines = ui.map((i) =>
    SAMPLES[i.name]
      ? `import { ${SAMPLES[i.name].name} } from "@/components/ui/${i.name}"`
      : `import * as ${moduleIdent(i.name)} from "@/components/ui/${i.name}"`
  )
  const body = ui
    .filter((i) => SAMPLES[i.name])
    .map((i) => `      ${SAMPLES[i.name].jsx}`)
  const extra = missing.map((n) => `void ${moduleIdent(n)}`)
  writeFileSync(
    join(app, "app", "page.tsx"),
    `${lines.join("\n")}\n\n${extra.join("\n")}\n\nexport default function Page() {\n  return (\n    <main>\n${body.join("\n")}\n    </main>\n  )\n}\n`
  )
  mkdirSync(join(app, "app", "vi"))
  writeFileSync(
    join(app, "app", "vi", "layout.tsx"),
    `import type { ReactNode } from "react"

import { LabelsProvider } from "@/lib/labels"
import { LABELS_VI } from "@/lib/labels-vi"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
      {children}
    </LabelsProvider>
  )
}
`
  )
  writeFileSync(join(app, "app", "vi", "page.tsx"), 'export { default } from "../page"\n')
  await run("pnpm", ["build"], app)
  // Status badge "in-progress" dựng ở server: tiếng Anh khi không có LabelsProvider, tiếng Việt ở /vi.
  for (const [file, text] of [
    ["index.html", "In progress"],
    ["vi.html", "Đang làm"],
  ]) {
    const html = readFileSync(join(app, ".next", "server", "app", file), "utf8")
    if (!html.includes(text)) throw new Error(`${file} không có chữ "${text}": LabelsProvider không tới được component ở server`)
  }
  await monorepo(shadcn)
  // Phần nền (khung trục của area, line, bar…; khung của hai bản đồ Việt Nam): chỉ dùng bên trong biểu đồ, đã dựng cùng chúng.
  const remind = missing.filter((name) => !["cartesian-frame", "vietnam-map-base"].includes(name))
  if (remind.length)
    console.warn(
      `registry-smoke: chưa có mẫu render cho ${remind.join(", ")} (thêm vào SAMPLES)`
    )
  console.log(
    `registry-smoke: đạt, cài và build ${all.join(", ")}`
  )
  ok = true
} finally {
  server.close()
  if (process.env.SMOKE_KEEP) console.log(`registry-smoke: giữ ${app}`)
  else rmSync(dir, { recursive: true, force: true })
}
process.exit(ok ? 0 : 1)

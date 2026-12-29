// Bảng đổi shadcn (bản Base UI) sang Healing UI cho từng component, hiện bằng <ShadcnMap>.
// Nguồn: trang so sánh của A11 bước 1 đến 3 (Linh duyệt). Thêm component mới: thêm một hằng ở đây.

/** [cách viết shadcn, cách viết Healing UI, ghi chú] */
export type ShadcnMapRow = readonly [string, string, string?]

/** Button: shadcn variant gộp mức nhấn mạnh và màu nguy hiểm; Healing tách hierarchy và tone (theo Figma). */
export const BUTTON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ['variant="default"', 'hierarchy="primary"', "Mặc định của cả hai"],
  ['variant="outline"', 'hierarchy="secondary"', "Nền trắng, viền"],
  [
    'variant="secondary"',
    'hierarchy="secondary-subtle"',
    "Nền xám nhạt, không viền",
  ],
  ['variant="ghost"', 'hierarchy="tertiary"', "Chỉ hiện nền khi hover"],
  [
    'variant="destructive"',
    'hierarchy="primary" tone="danger"',
    "Healing có thêm nút đỏ nhẹ: secondary, secondary-subtle, tertiary + danger",
  ],
  [
    'variant="link"',
    "<Link>",
    "Dùng component Link (chữ có gạch chân, đúng thẻ a)",
  ],
  [
    'size="default"',
    'size="md"',
    "Healing có 6 cỡ 2xs đến xl, cùng chiều cao với Input, Select",
  ],
  [
    'size="icon" | "icon-sm" | …',
    "<IconButton>",
    "Nút chỉ có icon tách riêng vì bắt buộc có tên đọc (accessibleLabel)",
  ],
  [
    '<Icon data-icon="inline-start" />',
    "iconLeading={<Icon />}",
    "Prop riêng: khoảng cách và cỡ icon luôn đúng token",
  ],
  [
    "<Spinner /> trong children",
    "loading",
    "Có sẵn aria-busy, chặn bấm, giữ focus, loadingLabel",
  ],
  [
    'className="rounded-full"',
    'data-radius="ultra-rounded" trên khung chứa',
    "Bo tròn mọi nút trong vùng theo mode Figma; nút lẻ vẫn dùng được rounded-full",
  ],
]

/** Spinner: shadcn chỉ có một hình (icon), đổi cỡ bằng class; Healing có variant, size theo Figma và nhãn. */
export const SPINNER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Spinner />",
    "<Spinner />",
    'Mặc định line-simple, size sm (32 px); trong chữ, badge dùng size="inline"',
  ],
  [
    '<Spinner className="size-6" />',
    '<Spinner size="md" />',
    "Cỡ theo Figma: sm, md, lg, xl; class size-* vẫn dùng được",
  ],
  [
    "Sửa file spinner.tsx để đổi icon",
    'variant="line-spinner" | "dot-circle"',
    "Ba kiểu có sẵn",
  ],
  [
    "<Spinner /> cạnh chữ tự viết",
    "<Spinner>Loading...</Spinner>",
    "Nhãn dưới vòng, cũng là tên đọc",
  ],
  [
    '<Button><Spinner data-icon="inline-start" />…</Button>',
    "<Button loading>",
    "Có sẵn aria-busy, chặn bấm, giữ focus, loadingLabel",
  ],
]

/** Label: shadcn chỉ có thẻ label một cỡ; Healing theo .Label của Figma. */
export const LABEL_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Label htmlFor="email">Email</Label>',
    '<Label htmlFor="email">Email</Label>',
    "Giống nhau",
  ],
  [
    "Tự gõ dấu * vào chữ nhãn",
    "<Label required>",
    "Dấu * aria-hidden; control vẫn phải mang required",
  ],
  [
    "Tự viết chữ (Optional)",
    'subtext="(Optional)"',
    "Chữ phụ nhạt hơn, đọc kèm tên",
  ],
  [
    'className="text-base"',
    'size="md" | "lg"',
    "Cỡ theo Figma, khớp Input, Select",
  ],
  [
    "<FieldLabel> trong Field đang lỗi",
    "<Label> trong Field (data-invalid)",
    "Dấu * tự đổi sang màu lỗi",
  ],
]

export const SEPARATOR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Separator />",
    "<Separator />",
    "Giống nhau: role separator, mặc định ngang",
  ],
  [
    '<Separator orientation="vertical" />',
    '<Separator orientation="vertical" />',
    "Giống nhau",
  ],
  [
    'className="bg-primary"',
    'tone="strong" | "subtle" | "brand"',
    "Màu theo token Figma",
  ],
  [
    "(bản Radix) decorative",
    "decorative",
    "Base UI bỏ prop này; Healing giữ lại (role none)",
  ],
  [
    "<FieldSeparator>Or</FieldSeparator>",
    "<Separator>Or</Separator>",
    "Có children thì đường, chữ, đường (gộp Divider)",
  ],
]

export const INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Input type="email" placeholder="Email" />',
    '<Input type="email" placeholder="Email" />',
    "Giống nhau",
  ],
  [
    'className="h-8 text-sm"',
    'size="xs" | "sm" | "lg"',
    "Cỡ theo Figma: cao 32, 36, 40, 44",
  ],
  [
    "<Input aria-invalid />",
    "<Input aria-invalid />",
    "Giống nhau: viền và vòng focus màu lỗi",
  ],
  [
    "<Input size={20} />",
    "<Input htmlSize={20} />",
    "size là cỡ Figma; số ký tự rộng dùng htmlSize",
  ],
  [
    "<InputGroup> có icon, nút",
    "<InputGroup>",
    "Input chỉ là thẻ input; icon, tiền tố ở Input group",
  ],
]

export const FIELD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Field data-invalid>",
    "<Field invalid>",
    "Base UI Field: tự nối nhãn, gợi ý, lỗi; không cần id",
  ],
  [
    '<FieldLabel htmlFor="email">',
    "<FieldLabel required>",
    "Là Label của Healing: size, required, subtext, badge",
  ],
  [
    "<FieldDescription>",
    '<FieldDescription tone="warning" icon>',
    "Thêm tone, icon, surface; ẩn khi có lỗi",
  ],
  [
    "<FieldError errors={errors} />",
    "<FieldError errors={errors} />",
    "Thêm icon; không có errors thì hiện thông báo của trình duyệt, hoặc theo match",
  ],
  ["<FieldTitle>", "<FieldLabel> hoặc tiêu đề thường", "Không làm FieldTitle"],
  [
    "<FieldSeparator>Or</FieldSeparator>",
    "<Separator>Or</Separator>",
    "Dùng Separator đã có",
  ],
]

export const INPUT_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<InputGroup>",
    '<InputGroup size="md">',
    "Có size xs, sm, md, lg; truyền xuống ô và nút",
  ],
  [
    '<InputGroupAddon align="inline-end">',
    '<InputGroupAddon align="inline-end">',
    "Giống nhau",
  ],
  [
    "<InputGroupAddon> có viền tay",
    '<InputGroupAddon variant="segment">',
    "Vạch ngăn như Figma leading-text",
  ],
  [
    '<InputGroupButton size="icon-xs"><Icon /></InputGroupButton>',
    '<InputGroupButton icon={<Icon />} accessibleLabel="…" />',
    "Thành Icon button, có tên đọc bắt buộc",
  ],
  [
    '<InputGroupButton variant="secondary">',
    '<InputGroupButton variant="segment">',
    "Nút dính cạnh phải, cao bằng ô",
  ],
  [
    "<InputGroupInput aria-invalid />",
    "<InputGroupInput aria-invalid />",
    "Thêm icon circle-warning cuối ô",
  ],
]

export const CHECKBOX_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Checkbox />",
    '<Checkbox size="sm" />',
    "Có size sm, md, lg (16, 20, 24 px) theo Figma",
  ],
  [
    "<Checkbox indeterminate />",
    "<Checkbox indeterminate />",
    "Giống nhau (Base UI)",
  ],
  [
    "<Checkbox aria-invalid />",
    "<Checkbox aria-invalid />",
    "Đã chọn thì nền đỏ error-solid như Figma",
  ],
  [
    '<Field orientation="horizontal"><Checkbox /><FieldLabel /></Field>',
    '<Field orientation="horizontal"><Checkbox /><FieldLabel /></Field>',
    "Giống nhau; ô tự canh dòng nhãn đầu khi có FieldContent",
  ],
]

export const SWITCH_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Switch size="sm" />',
    '<Switch size="sm" />',
    "Có size sm, md, lg (rãnh 36, 44, 52 px) theo Figma; shadcn sm, default",
  ],
  [
    "(không có)",
    '<Switch variant="ultra" />',
    "Figma type: ultra (viền đậm, ký hiệu I/O), glossy",
  ],
  [
    "(không có)",
    "<Switch icon={<BellIcon />} />",
    "Figma showIcon: icon trong núm",
  ],
  [
    '<Field orientation="horizontal"><Switch /><FieldLabel /></Field>',
    '<Field orientation="horizontal"><Switch /><FieldLabel /></Field>',
    "Giống nhau",
  ],
]

export const DIALOG_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<DialogContent className="(độ rộng tự đặt)">',
    '<DialogContent size="lg">',
    "4 độ rộng theo Figma: 384, 448, 576, 768",
  ],
  [
    '<div className="overflow-y-auto">…</div>',
    "<DialogBody>…</DialogBody>",
    "Padding 20, cuộn riêng; header, footer đứng yên",
  ],
  [
    "<DialogFooter showCloseButton>",
    '<DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>',
    "Nút đóng ở chân tự đặt chữ",
  ],
  [
    '<DialogClose render={<Button variant="ghost" size="icon-sm" />}><XIcon /></DialogClose>',
    "<DialogClose />",
    "Không có children: nút X CloseButton 3xs",
  ],
  [
    "(không có)",
    '<DialogHeader alignment="center" icon={<Avatar />}>',
    "Header căn giữa, icon như Figma",
  ],
  [
    "(không có)",
    "<DialogContent aside={<DialogAside>…</DialogAside>}>",
    "Phần bên cạnh nội dung; hộp hẹp thì lên trên",
  ],
]

/** Badge: shadcn có 6 variant, một cỡ; Healing tách type, color, size theo Figma. */
export const BADGE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Badge variant="default">',
    '<Badge type="solid" color="brand">',
    "Nền đậm; type là kiểu khung, color là 12 màu theo Figma",
  ],
  [
    '<Badge variant="secondary">',
    '<Badge type="soft">',
    "Nền nhạt, màu gray mặc định",
  ],
  [
    '<Badge variant="destructive">',
    '<Badge type="soft" color="error">',
    "Đỏ nhạt; đỏ đậm là type solid",
  ],
  [
    '<Badge variant="outline">',
    "<Badge>",
    "Mặc định của Healing: outline-pill, viền và nền rất nhạt; type modern là nền trang, có bóng",
  ],
  [
    'variant="ghost", variant="link"',
    "(không có)",
    "Badge không bấm được; cần bấm thì dùng Tag, Chip hoặc Link",
  ],
  ['<Badge render={<a href="…" />}>', "<Link>", "Badge luôn là span"],
  [
    '<BadgeCheckIcon data-icon="inline-start" />',
    "iconLeading={<BadgeCheckIcon />}",
    "iconTrailing cho icon cuối; icon 12 tự có",
  ],
  [
    "<Spinner /> trong Badge",
    'iconLeading={<SpinnerGraphic size="inline" />}',
    "Đang chạy: vòng quay ở chỗ icon, tên đọc là chữ của Badge",
  ],
  [
    "(không có)",
    "dot, flag, avatar, onRemove",
    "Chấm trạng thái, cờ, ảnh, nút xoá theo Figma",
  ],
  [
    "badgeVariants",
    "BADGE_TONE, BADGE_SIZE (badge-variants)",
    "Lớp có sẵn khi cần tô phần tử khác",
  ],
]

export const BUTTON_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<ButtonGroup><Button variant="outline" /></ButtonGroup>',
    "<ButtonGroup><ButtonGroupItem /></ButtonGroup>",
    "Mục riêng theo Figma Button group item; khung nhóm lo viền, bo góc, bóng",
  ],
  [
    '<Button size="sm">',
    '<ButtonGroup size="sm">',
    "Size đặt ở nhóm, mọi mục theo",
  ],
  [
    "<ButtonGroupSeparator />",
    "(không cần)",
    "Các mục đã có đường chia như Figma",
  ],
  [
    "<ButtonGroupText>",
    "<ButtonGroupText>",
    "Giống; cao và đường chia như mục (giá trị bước tăng giảm)",
  ],
  [
    "(không có)",
    "<ButtonGroupItem pressed>",
    "Nút bật tắt công cụ: aria-pressed (Figma current)",
  ],
  [
    "buttonGroupVariants",
    "(không có)",
    "Viền, bo góc nằm ở khung nhóm; kiểu khác thì dùng className",
  ],
]

export const ALERT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Alert variant="destructive">',
    '<Alert intent="error">',
    "5 intent theo Figma: neutral, information, error, warning, success",
  ],
  [
    "<Alert><InfoIcon />…</Alert>",
    "<Alert>…</Alert>",
    "Icon có sẵn theo intent (Featured icon outline hoặc icon fill); icon={false} để ẩn",
  ],
  [
    "(không có)",
    '<Alert variant="lighter" layout="full-width">',
    "Nền nhạt theo intent; dải sát mép đầu một vùng",
  ],
  [
    "<AlertAction><Button /></AlertAction>",
    "<AlertActions><Link /></AlertActions>",
    "Hàng Link như Figma (Dismiss, View details)",
  ],
  [
    "(tự đặt nút X)",
    "<Alert onClose={…}>",
    "Nút X Close button sm, tên Close alert",
  ],
]

export const ALERT_DIALOG_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<AlertDialogMedia><TrashIcon /></AlertDialogMedia>",
    '<AlertDialogHeader type="error">',
    "Icon trạng thái Featured icon có sẵn màu, icon theo type (Figma)",
  ],
  [
    '<AlertDialogContent size="sm">',
    '<AlertDialogContent alignment="vertical">',
    "Figma chia theo cách xếp: horizontal (icon trái) và vertical (căn giữa, nút dọc)",
  ],
  [
    '<AlertDialogAction variant="destructive">',
    '<AlertDialogAction tone="danger">',
    "Theo API Button của Healing",
  ],
  ["<AlertDialogCancel>", "<AlertDialogCancel>", "Giống; Button secondary"],
  [
    "<AlertDialogPortal>, <AlertDialogOverlay>",
    "(có sẵn trong AlertDialogContent)",
    "Không cần tự đặt",
  ],
]

export const AVATAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Avatar size="lg">',
    '<Avatar size="xl">',
    "11 cỡ 2xs đến 6xl theo Figma; shadcn sm, default, lg",
  ],
  [
    "(không có)",
    '<Avatar shape="rounded" color="brand">',
    "Figma có hình vuông bo góc và 8 màu fallback",
  ],
  [
    '<AvatarBadge className="(màu tự chọn)" />',
    '<AvatarBadge status="online" />',
    "Trạng thái có sẵn màu, hình và tên đọc",
  ],
  [
    "<AvatarBadge><PinIcon /></AvatarBadge>",
    '<AvatarBadge position="top" color="violet" label="Đã ghim"><PinTack2Icon /></AvatarBadge>',
    "Badge icon góc trên như Figma status top; đã xác minh dùng status verified, logo công ty dùng image",
  ],
  [
    "<AvatarFallback>CN</AvatarFallback>",
    "<AvatarFallback>CN</AvatarFallback>",
    "Giống; bỏ trống chữ thì hiện hình giữ chỗ (placeholder person, company, image)",
  ],
]

export const AVATAR_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<AvatarGroup className="grayscale">',
    '<AvatarGroup size="md">',
    "Component riêng (file avatar-group); size đặt cỡ mọi Avatar bên trong và độ chồng",
  ],
  [
    "<AvatarGroupCount>+3</AvatarGroupCount>",
    '<AvatarGroupCount label="và 3 người khác">+3</AvatarGroupCount>',
    "Thêm label cho trình đọc màn hình",
  ],
  [
    "(không có)",
    '<AvatarGroup variant="compact" stroke>',
    "Figma Compact avatar group: khung pill, số đếm là chữ",
  ],
  [
    "(tự dựng Button)",
    "<AvatarGroupAdd />",
    "Nút thêm người viền nét đứt, có tooltip (Figma .Avatar add button)",
  ],
  [
    "<div>",
    '<div role="group" aria-label="Thành viên">',
    "Có role group để đặt tên nhóm cho trình đọc màn hình",
  ],
]

export const DESCRIPTION_LIST_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    '<DescriptionList layout="justified">',
    "shadcn không có; HTML dl theo Figma",
  ],
  [
    "(không có)",
    '<DescriptionListItem label="Tổng cộng" emphasis>',
    "Dòng tổng in đậm, kẻ border-primary",
  ],
  [
    "(không có)",
    "<DescriptionListItem action={<IconButton />}>",
    "Nút chép, mở liên kết cạnh giá trị",
  ],
]

export const ASPECT_RATIO_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<AspectRatio ratio={16 / 9}>", "<AspectRatio ratio={16 / 9}>", "Giống"],
  [
    '<img className="rounded-lg object-cover" />',
    "<img />",
    "Ảnh tự phủ kín; khung bo 12 px và cắt phần tràn như Figma",
  ],
  ["(không có)", '<AspectRatio rounded="none">', "Khung sát mép thẻ"],
]

export const NUMBER_INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Input type="number" />',
    "<NumberInput />",
    "Base UI NumberField: nút tăng giảm, Page Up, Down, Home, End",
  ],
  [
    "(không có)",
    '<NumberInput controls="vertical">',
    "Mũi tên lên xuống bên phải (Figma controls vertical)",
  ],
  [
    "(không có)",
    '<NumberInput format={{ style: "currency", currency: "VND" }} />',
    "Định dạng theo locale",
  ],
  ['<Input size="sm" />', '<NumberInput size="sm" />', "Cùng bốn cỡ với Input"],
]

export const SCROLL_AREA_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<ScrollArea className="h-72 w-48">',
    '<ScrollArea className="h-72 w-48" aria-label="Các phiên bản">',
    "Giống; aria-label đặt tên vùng cuộn",
  ],
  [
    '<ScrollBar orientation="horizontal" />',
    '<ScrollArea orientation="horizontal">',
    "Chọn hướng có thanh bằng prop, không phải thêm ScrollBar",
  ],
  [
    "(không có)",
    '<ScrollArea size="md" variant="lighter">',
    "Rãnh 12, 16, 20 px và nền rãnh theo Figma",
  ],
]

export const INPUT_OTP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<InputOTP maxLength={6}>",
    "<InputOTP length={6}>",
    "Base UI OTPField; không truyền children thì tự vẽ đủ ô",
  ],
  [
    "<InputOTPSlot index={0} />",
    "<InputOTPSlot index={0} />",
    "Giống; mỗi ô là một input thật",
  ],
  [
    "<InputOTPSeparator />",
    "<InputOTPSeparator />",
    'Gạch "-" như Figma; length 6 tự có',
  ],
  [
    "(không có)",
    '<InputOTP size="sm" invalid>',
    "Ba cỡ ô và trạng thái lỗi theo Figma",
  ],
]

export const NATIVE_SELECT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<NativeSelect>",
    "<NativeSelect>",
    "Giống; thẻ select thật bọc Field.Control để FieldLabel tự gắn nhãn",
  ],
  [
    '<NativeSelect size="sm">',
    '<NativeSelect size="sm">',
    "Có size xs, sm, md, lg như Select; shadcn sm, default",
  ],
  [
    "<NativeSelectOption>, <NativeSelectOptGroup>",
    "<NativeSelectOption>, <NativeSelectOptGroup>",
    "Giống",
  ],
  ["aria-invalid", "aria-invalid hoặc Field invalid", "Viền lỗi như Select"],
]

export const CODE_BLOCK_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<CodeBlock><CodeBlockContent>{code}</CodeBlockContent></CodeBlock>",
    '<CodeBlock code={code} language="tsx" />',
    "Mã truyền qua prop code; không cần ghép phần con",
  ],
  [
    "<CodeBlockContent lineNumbers wrap>",
    "<CodeBlock showLineNumbers wrap>",
    "Số dòng mặc định bật ở khung ngang",
  ],
  [
    "<CodeBlockHeader><CodeBlockTitle>",
    '<CodeBlock title="app/page.tsx">',
    "Tên tệp ở đầu khung, nút chép và actions nằm cùng hàng; tên dài thì xuống dòng (shadcn cắt bằng dấu ba chấm)",
  ],
  [
    "(không có)",
    '<CodeBlock variant="vertical">',
    "Khung nền nhạt bọc thẻ mã theo Figma",
  ],
  [
    "<CodeBlockActions><CodeBlockCopyButton value />",
    "copyButton, actions",
    "Nút chép có sẵn (tắt bằng copyButton={false}); actions thêm nút cạnh nó",
  ],
  [
    '<CodeBlock variant="destructive">',
    '<CodeBlock tone="error">',
    "Chữ đỏ cho lệnh hỏng",
  ],
  [
    '<CodeBlock size="sm">',
    '<CodeBlock size="sm">',
    "Giống: khung gọn cho kết quả công cụ trong Trace",
  ],
  [
    "useHighlightedCode, highlightCode (shiki)",
    "(tự có cho js, ts, tsx, json)",
    "Tô cú pháp nhẹ, không thêm thư viện; ngôn ngữ khác hiện chữ trơn",
  ],
  [
    '<CodeBlockLine variant="added">',
    "<CodeBlock addedLines={[4]} removedLines={[3]}>",
    "Truyền số dòng, không cần ghép từng dòng. Nút chép bỏ các dòng đã bớt",
  ],
  [
    '<CodeBlockLine variant="highlighted">',
    "<CodeBlock highlightedLines={[8]}>",
    "Nền màu thương hiệu và vạch ở mép",
  ],
  [
    "<CodeBlockContent startLine={98}>",
    "<CodeBlock startLine={98}>",
    "Giống; addedLines, removedLines, highlightedLines cũng đếm từ số này",
  ],
  [
    "<CodeBlockFooter> (mẫu Show more)",
    "collapsible, collapsedHeight",
    "Nút Xem thêm có sẵn, chữ đổi bằng expandLabel, collapseLabel",
  ],
  [
    "<Tabs> bọc CodeBlock (mẫu Tabs)",
    "<CodeBlockTabs items={[…]} />",
    "Tab npm, pnpm hoặc từng tệp (Figma vertical-with-tabs)",
  ],
]

export const STEPS_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<Steps current={1}>",
    "shadcn không có; API gần Ant Steps (current tự tính trạng thái)",
  ],
  [
    "(không có)",
    '<Step title description status="error">',
    "Trạng thái incomplete, complete, current, error theo Figma",
  ],
  [
    "(không có)",
    '<Steps layout="vertical" indicator="number" size="md">',
    "5 layout, 3 kiểu chỉ báo, 2 cỡ theo Figma",
  ],
]

export const TABLE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Table>",
    '<Table size="md" rowStyle="divider">',
    "Thêm size, rowStyle, framed theo Figma",
  ],
  [
    "<TableHead>",
    '<TableHead sort="ascending" onSort={...}>',
    "Cột sắp xếp: aria-sort, nút có mũi tên",
  ],
  [
    '<TableRow data-state="selected">',
    "<TableRow selected>",
    "Nền bg-selected, aria-selected",
  ],
  [
    "TableHeader, TableBody, TableFooter, TableCell, TableCaption",
    "Giống",
    "Cùng tên, cùng thẻ HTML",
  ],
]

export const TABLE_CELL_EDITOR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<TableCell><Input /></TableCell> (tự dựng)",
    "<TableCellInput value={...} onValueChange={...} />",
    "Chữ và ô nhập cùng một chỗ, chỉ gọi khi lưu; Enter, Esc, Tab, kiểm lỗi có sẵn",
  ],
  [
    "<Table> (Data Table dùng TanStack Table)",
    "<TableGrid>",
    "Thêm role grid và đi bằng phím mũi tên; dữ liệu vẫn do nơi dùng giữ",
  ],
]

export const COMMAND_MENU_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Command>",
    "<CommandMenu items={groups}>",
    "Đổi tên (Command mơ hồ); Base UI Autocomplete thay cmdk, dữ liệu qua items",
  ],
  [
    "<CommandInput />",
    '<CommandMenuInput aria-label="Tìm lệnh" />',
    "Thêm shortcut (Kbd cuối ô)",
  ],
  [
    '<CommandGroup heading="…"><CommandItem /></CommandGroup>',
    '<CommandMenuGroup heading="…"><CommandMenuCollection>{(item) => <CommandMenuItem />}</CommandMenuCollection></CommandMenuGroup>',
    "Danh sách là hàm render theo items",
  ],
  [
    "<CommandItem><Icon /> Hồ sơ <CommandShortcut>⌘P</CommandShortcut></CommandItem>",
    "<CommandMenuItem icon={…} shortcut={<Kbd mod>P</Kbd>}>Hồ sơ</CommandMenuItem>",
    "icon, description, stacked, shortcut là prop",
  ],
  [
    "<CommandDialog>",
    "<CommandMenuDialog trigger={…}>",
    "Cùng vai trò; thêm trigger, label",
  ],
  [
    "CommandEmpty, CommandList, CommandSeparator",
    "CommandMenuEmpty, CommandMenuList, CommandMenuSeparator",
    "Cùng vai trò; thêm CommandMenuFooter",
  ],
]

export const CHIP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<ToggleGroup multiple><ToggleGroupItem value="open">',
    '<ChipGroup multiple><Chip value="open">',
    "shadcn không có Chip; hình riêng (bo tròn, dấu check, nền brand khi chọn)",
  ],
  [
    "(không có)",
    '<Chip type="solid" size="sm" count={8}>',
    "type 5, size 4, count, avatar theo Figma",
  ],
  [
    "(không có)",
    '<ChipGroup layout="scroll">',
    "Một hàng cuộn ngang trên điện thoại",
  ],
]

export const PASSWORD_INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<InputGroup><InputGroupInput type="password" /><InputGroupAddon><InputGroupButton>…</InputGroupButton></InputGroupAddon></InputGroup>',
    "<PasswordInput />",
    "shadcn tự ghép; Healing gói thành component, nút mắt aria-pressed",
  ],
  [
    "(không có)",
    "<PasswordStrength strength={3} rules={rules} />",
    "Thước đo độ mạnh theo Figma Password strength",
  ],
]

export const FILE_UPLOAD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<FileUploadDropzone multiple onFilesChange={…} />",
    "Vùng thả là button mở hộp chọn tệp; không thêm react-dropzone",
  ],
  [
    '<Attachment state="uploading">',
    '<FileUploadItem status="uploading" progress={40} />',
    "Dòng tệp có thanh tiến độ, nút huỷ, xoá; trong khung chat dùng Attachment của Healing",
  ],
  [
    '<Attachment state="error">',
    '<FileUploadItem status="error" onRetry={…} />',
    "Báo lỗi bằng role alert, có nút thử lại",
  ],
]

export const CHOICE_CARD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<FieldLabel><Field orientation="horizontal"><FieldContent>…</FieldContent><RadioGroupItem /></Field></FieldLabel>',
    '<ChoiceCard control={<RadioGroupItem value="…" />} title="…" description="…" />',
    "Gói thành một component; icon, badge, subtext, viền brand khi chọn theo Figma",
  ],
  [
    "(Checkbox, Switch như trên)",
    "<ChoiceCard control={<Checkbox />} /> · <ChoiceCard control={<Switch />} />",
    "Một component cho ba set Figma",
  ],
]

export const BUTTON_UTILITY_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Button variant="ghost" size="icon-xs"><CopyIcon /><span className="sr-only">Copy</span></Button>',
    '<ButtonUtility hierarchy="tertiary" icon={<CopyIcon />} accessibleLabel="Sao chép" />',
    "Cỡ 20 đến 32 theo Figma; tên đọc bắt buộc, tự có tooltip",
  ],
  ['variant="outline"', 'hierarchy="secondary"', "Tên hierarchy theo Figma"],
]

export const NAVIGATION_MENU_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<NavigationMenu>",
    '<NavigationMenu variant="app">',
    "Thêm variant app, website theo hai bộ nút Figma, line cho hàng liên kết trông như tab",
  ],
  [
    '<NavigationMenuLink render={<Link href="/" />} className={navigationMenuTriggerStyle()}>',
    '<NavigationMenuLink href="/" active>',
    "Ngoài panel tự có kiểu Nav button; active ra aria-current",
  ],
  [
    "<ListItem title=… href=…>mô tả</ListItem> (tự dựng)",
    '<NavigationMenuLink href=… icon={…} description="…">Tiêu đề</NavigationMenuLink>',
    "Trong panel tự thành thẻ Nav menu item",
  ],
  [
    "<NavigationMenuIndicator />",
    "(không có)",
    "Figma không có mũi tên chỉ mục",
  ],
  [
    "<NavigationMenuPositioner>",
    "align, sideOffset, anchor trên <NavigationMenu>",
    "Khung mở nằm sẵn trong Navigation menu",
  ],
]

export const SIDEBAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Sidebar variant="sidebar">',
    '<Sidebar variant="flush">',
    "Tên theo Figma style; floating giữ; không có inset",
  ],
  [
    '<Sidebar collapsible="offcanvas">',
    '<Sidebar collapsible="icon">',
    "Figma chỉ có slim (rail icon); mặc định icon",
  ],
  [
    "<SidebarGroup><SidebarGroupLabel /><SidebarGroupAction /><SidebarGroupContent /></SidebarGroup>",
    "<SidebarGroup><SidebarGroupLabel action={…} /><SidebarMenu /></SidebarGroup>",
    "Nút của nhóm là action của tên nhóm (Nav section header)",
  ],
  [
    '<SidebarMenuButton asChild isActive><a href="/">…</a></SidebarMenuButton>',
    '<SidebarMenuButton render={<a href="/" />} isActive>…</SidebarMenuButton>',
    "Base UI dùng render; liên kết active ra aria-current",
  ],
  [
    "<SidebarRail />, <SidebarInput />, <SidebarMenuSkeleton />",
    "(không có)",
    "Figma không có",
  ],
  [
    "--sidebar, --sidebar-accent (biến màu)",
    '<Sidebar surface="gray">',
    "Ba nền theo Figma; mục bên trong tự đổi màu theo",
  ],
]

export const SLIDER_FIELD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Label /> + <Slider /> + <Input type="number" /> (tự ghép)',
    '<SliderField label="Độ mờ" defaultValue={60} />',
    "shadcn không có; một ô vừa kéo vừa gõ số theo Figma Slider field",
  ],
]

export const METER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Progress value={82} /> (dùng tạm cho giá trị đo)",
    '<Meter label="Sức khoẻ" value={82} />',
    "shadcn không có Meter; role meter khác progressbar",
  ],
  [
    "<Progress value={80} /> (dung lượng, hạn mức)",
    '<Meter shape="bar" label="Dung lượng" value={8} max={10} valueText="8 GB of 10 GB" />',
    "Cùng hình với thanh Progress, đọc đúng là số đo; có vùng ngưỡng và vạch mục tiêu",
  ],
]

export const TOOLBAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<div role="toolbar"><Toggle /><Button variant="ghost" /></div> (tự dựng)',
    '<Toolbar aria-label="…"><ToolbarButton icon={…} accessibleLabel="…" defaultPressed={false} /></Toolbar>',
    "shadcn không có; Base UI Toolbar lo một điểm Tab và phím mũi tên",
  ],
]

export const MENUBAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Menubar>", '<Menubar size="sm">', "Thêm size sm, md theo Figma"],
  [
    "<MenubarItem inset>",
    "<MenubarItem>",
    "Mục là MenuItem của Healing (tone, description); không có inset",
  ],
  ["<MenubarPortal>", "(có sẵn trong MenubarContent)", "Không cần tự đặt"],
]

export const HOVER_CARD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<HoverCard><HoverCardTrigger href="…" /><HoverCardContent /></HoverCard>',
    "Giống",
    "Base UI Preview Card; khung theo Popover Healing, sideOffset 8",
  ],
]

export const RATING_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "Rating hiển thị (role img, giá trị lẻ) và RatingInput nhập (role radiogroup), theo Ant Rate, MUI Rating",
  ],
]

export const METRIC_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "Metric (nhãn, giá trị, đơn vị, icon) và MetricTrend (tăng, giảm), theo Tremor Metric, Ant Statistic",
  ],
]

export const TIMELINE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "Timeline (ol), TimelineItem (li, status), TimelineMarker, theo Ant Timeline",
  ],
]

export const TREE_VIEW_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "TreeView (role tree), TreeViewItem (treeitem lồng nhau), tự dựng theo W3C APG Tree view",
  ],
]

export const TAG_INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "TagInput: nhập nhiều giá trị tự do thành Tag, theo Mantine TagsInput",
  ],
]

export const RESIZABLE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<ResizablePanelGroup orientation>",
    "Khác có lý do",
    "direction (Figma dùng orientation cho hướng của đường chia); tự dựng, không dùng react-resizable-panels",
  ],
  [
    "<ResizablePanelGroup defaultLayout onLayoutChanged>",
    "Khác có lý do",
    "defaultLayout, onLayoutCommitted giữ cả đơn vị và trạng thái đóng mở; autoSaveId tự nhớ trong trình duyệt",
  ],
  [
    "<ResizablePanel defaultSize minSize maxSize collapsible>",
    "Khác có lý do",
    'Số là phần trăm (shadcn hiện tại: px); px viết "240px"',
  ],
  [
    "panelRef.current.collapse()",
    "Khác có lý do",
    "Prop collapsed, onCollapsedChange",
  ],
  [
    "<ResizableHandle withHandle />",
    "Khác có lý do",
    "withHandle mặc định true theo Figma showGrip (đường mảnh chưa đạt 3:1); bấm vào tay nắm mở menu đổi cỡ",
  ],
]

export const TOUR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "Tour: chuỗi khung gợi ý neo vào phần tử, API steps như Ant Design Tour, dựng trên Base UI Popover",
  ],
]

export const CAROUSEL_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Carousel opts orientation setApi plugins>",
    "Khác có lý do",
    "Không dùng Embla (CSS scroll-snap); opts thay bằng loop; orientation giống; plugins thay bằng autoPlay; thêm size, labels",
  ],
  [
    "<CarouselContent> <CarouselItem>",
    "Giống",
    'Slide tự có tên "2 of 5" theo APG',
  ],
  [
    "<CarouselPrevious> <CarouselNext>",
    "Khác có lý do",
    "Nằm trong vùng hiển thị (Figma); ở đầu, cuối dùng aria-disabled để giữ focus",
  ],
  [
    "plugins={[Autoplay()]}",
    "Khác có lý do",
    "Prop autoPlay kèm CarouselPlayPause (APG), không thêm plugin Embla",
  ],
  [
    "(không có)",
    "Thêm",
    "CarouselIndicators: chấm hoặc vạch, framed (Figma Pagination dot group)",
  ],
]

export const TIME_PICKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    'TimePicker: ô gõ được, cùng hình Select, menu cột giờ, phút, AM/PM (Base UI Popover); giá trị "HH:mm"',
  ],
]

export const COLOR_PICKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "Thêm",
    "ColorPicker: vùng màu, hue, độ trong, HEX, hút màu, màu đã lưu; tự dựng, không thêm thư viện",
  ],
]

export const TOGGLE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Toggle aria-label="In đậm"><BoldIcon /></Toggle>',
    '<Toggle icon={<TextBoldIcon />} accessibleLabel="In đậm" />',
    "Chỉ có icon: nút vuông, tự có tooltip (như Icon button)",
  ],
  [
    '<Toggle size="sm">',
    '<Toggle size="sm">',
    "Có size xs, sm, md, lg như Button; shadcn sm, default, lg",
  ],
  [
    '<Toggle variant="outline">',
    "(không có)",
    "Figma chỉ một kiểu như Button tertiary",
  ],
  [
    "<Toggle><PinIcon /> Ghim</Toggle>",
    "<Toggle iconLeading={<PinIcon />}>Ghim</Toggle>",
    "iconLeading, iconTrailing như Button",
  ],
  [
    "toggleVariants",
    "(không có)",
    "Nút trạng thái khác dùng Toggle hoặc Button với aria-pressed",
  ],
]

export const SEGMENTED_CONTROL_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Tabs><TabsList><TabsTrigger value="day" /></TabsList></Tabs>',
    '<SegmentedControl><SegmentedControlItem value="day" /></SegmentedControl>',
    "shadcn không có; Tabs là chuyển khung nội dung, đây là chọn một (role radio)",
  ],
  [
    '<ToggleGroup value={["grid"]}>',
    '<SegmentedControl value="grid">',
    "Toggle group là aria-pressed, nhiều giá trị; Segmented control đúng một giá trị",
  ],
]

export const PROGRESS_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Progress value={60} />",
    "<Progress value={60} />",
    "Giống (Base UI Progress)",
  ],
  [
    "<Progress><ProgressLabel /><ProgressValue /></Progress>",
    '<Progress label="…" labelPosition="top" />',
    "Bố cục nhãn, phần trăm theo Figma: right, top, bottom, top-floating, bottom-floating",
  ],
  [
    "(không có)",
    '<Progress tone="warning" size="md" />',
    "5 tone, 2 size theo Figma",
  ],
  [
    "(không có)",
    '<Progress shape="circle" size="xs" />',
    "Vòng và nửa vòng (Figma Progress circle)",
  ],
  [
    "<ProgressTrack>, <ProgressIndicator>",
    "(có sẵn trong Progress)",
    "Màu, cỡ đổi bằng tone, size",
  ],
]

export const PAGINATION_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Pagination>",
    '<Pagination size="xs" itemStyle="subtle" shape="square">',
    "Cỡ, màu, hình ô theo Pagination item của Figma",
  ],
  [
    "<PaginationLink isActive>",
    "<PaginationLink isActive>",
    "Như shadcn; render={<button />} khi đổi trang bằng onClick",
  ],
  [
    "<PaginationPrevious href>",
    '<PaginationPrevious variant="link | button | icon" disabled>',
    "Ba kiểu nút theo các type của Figma",
  ],
  [
    "(không có)",
    "<PaginationFirst />, <PaginationLast />, <PaginationDetails>",
    "Figma showFirstLast, details, range",
  ],
]

export const BREADCRUMB_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Breadcrumb>",
    '<Breadcrumb type="text" separator="chevron">',
    "Kiểu và dấu phân cách theo Figma",
  ],
  [
    "<BreadcrumbSeparator><SlashIcon /></BreadcrumbSeparator>",
    '<BreadcrumbSeparator kind="slash" />',
    "Dấu có sẵn; children vẫn đặt được",
  ],
  [
    "<DropdownMenuTrigger><BreadcrumbEllipsis /></DropdownMenuTrigger>",
    "<MenuTrigger render={<BreadcrumbEllipsis />} />",
    "Ba chấm là nút có tên",
  ],
  [
    "(không có)",
    '<BreadcrumbBack href="…">Trang cha</BreadcrumbBack>',
    "Figma breakpoint=mobile",
  ],
]

export const EMPTY_STATE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Empty>",
    '<EmptyState size="sm" align="center">',
    "Tên Empty state (bảng mapping); cỡ và canh theo Figma",
  ],
  [
    "<EmptyHeader>, EmptyTitle, EmptyDescription",
    "<EmptyStateHeader>, EmptyStateTitle, EmptyStateDescription",
    "Như shadcn, thêm chữ State",
  ],
  [
    '<EmptyMedia variant="icon">',
    "<EmptyStateMedia><FeaturedIcon /></EmptyStateMedia>",
    "Hình đầu là Featured icon của Healing",
  ],
  [
    "<EmptyContent>",
    "<EmptyStateContent>",
    "Hàng nút; xếp dọc trên mobile, nút chính trên",
  ],
  [
    "(không có)",
    "<EmptyStateMedia><EmptyStatePattern /><FeaturedIcon /></EmptyStateMedia>",
    "Nền hoa văn sau icon theo Figma",
  ],
]

export const COMBOBOX_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Combobox items={…}>",
    '<Combobox items={…} size="md">',
    "Cỡ ở Combobox, ô, chip và menu cùng cỡ; 4 cỡ như Input",
  ],
  [
    "<ComboboxInput showTrigger>",
    "<ComboboxInput shortcut={<Kbd mod>K</Kbd>}>",
    "Figma: kính lúp đầu ô, phím tắt cuối ô; mũi tên mặc định tắt",
  ],
  [
    "useComboboxAnchor() + <ComboboxContent anchor={…}>",
    "<ComboboxContent>",
    "Khung chip là InputGroup của Base UI nên tự làm neo",
  ],
  [
    "(tự viết chữ phụ)",
    '<ComboboxItem description="…">',
    "Figma showDescription",
  ],
  [
    '<ComboboxTrigger render={<Button variant="outline" />}><ComboboxValue /></ComboboxTrigger>',
    '<ComboboxTrigger><ComboboxValue placeholder="…" max={1} /></ComboboxTrigger>',
    "Có sẵn hình ô Select; render={<Button />} vẫn dùng được như shadcn",
  ],
  [
    "<ComboboxChip>",
    '<ComboboxChip avatar={…} removeLabel="…">',
    "Chip giống Tag (Figma Tag icon=avatar)",
  ],
]

export const TAG_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Badge variant="outline">Figma</Badge>',
    '<Tag size="md">Figma</Tag>',
    "Tag riêng: hình chữ nhật bo nhẹ, giá trị gỡ được",
  ],
  [
    "(không có)",
    "<Tag onRemove={remove}>Figma</Tag>",
    'Nút X là button có tên "Remove Figma"',
  ],
  [
    "(không có)",
    "<Tag count={12} />, <Tag invalid />",
    "Số đếm và giá trị sai theo Figma",
  ],
  ["(không có)", '<TagGroup aria-label="…">', "Danh sách tag (role list)"],
]

export const DRAWER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Sheet><SheetContent side="right">',
    '<Drawer side="right"><DrawerContent>',
    "Gộp Sheet và Drawer; side đặt ở Drawer (hướng vuốt)",
  ],
  [
    '<Drawer swipeDirection="down">',
    '<Drawer side="bottom">',
    "Cùng là Base UI Drawer; side vừa là cạnh, vừa là hướng vuốt. Healing mặc định right, shadcn mặc định down",
  ],
  [
    "<DrawerSwipeHandle>, showSwipeHandle",
    '<DrawerContent type="sheet" grabber>',
    "Tay nắm có sẵn ở type sheet và ngăn có snapPoints, tắt bằng grabber={false}",
  ],
  [
    "<Drawer snapPoints={SNAP_POINTS} showSwipeHandle>",
    '<Drawer side="bottom" snapPoints={SNAP_POINTS}>',
    "Cùng cách viết nấc; tay nắm là nút đổi nấc. Healing chỉ nhận ở side bottom",
  ],
  [
    "<Drawer modal={false} disablePointerDismissal>",
    "<Drawer modal={false} disablePointerDismissal>",
    "Giống: trang phía sau vẫn dùng được, không có lớp phủ",
  ],
  [
    "<DrawerPortal>, <DrawerOverlay>",
    "(có sẵn trong DrawerContent)",
    "Không cần tự đặt",
  ],
  [
    "<SheetTrigger>, <SheetClose>",
    "<DrawerTrigger>, <DrawerClose>",
    "Giống; gắn nút bằng render",
  ],
  [
    "<SheetHeader>, <SheetTitle>, <SheetDescription>",
    "<DrawerHeader>, <DrawerTitle>, <DrawerDescription>",
    "Giống; header có đường kẻ theo Figma",
  ],
  ["(không có)", "<DrawerBody>", "Vùng cuộn giữa header, footer"],
  [
    "<SheetFooter>",
    '<DrawerFooter layout="stretch">',
    "Figma stretch (nút chia đều) hoặc basic (end)",
  ],
  [
    "(không có)",
    '<DrawerContent size="lg" type="floating">',
    "size, type theo Figma",
  ],
  [
    "(không có)",
    '<DrawerContent type="sheet"><DrawerHeader type="centered" />',
    "Tấm trượt trên điện thoại, 5 kiểu phần đầu theo Figma",
  ],
]

export const TOAST_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<ToastProvider><Toaster /></ToastProvider>",
    "<Toaster />",
    "Đặt một lần ở layout; Healing vẽ trên sonner",
  ],
  [
    'import { toast } from "@/components/ui/toast"',
    'import { toast } from "@/components/ui/toast"',
    "Cùng tên tệp với Toast của shadcn; bản Sonner của shadcn ở ui/sonner",
  ],
  [
    'toast.add({ title: "…", description: "…" })',
    'toast("…", { size: "lg", description: "…" })',
    "Tiêu đề là tham số đầu, như sonner",
  ],
  [
    'toast.add({ type: "success" })',
    "toast.success(…)",
    "info, success, warning, error; thêm variant, size theo Figma",
  ],
  [
    "toast.add({ actionProps: { children, onClick } })",
    "toast(…, { action: { label, onClick } })",
    "Có hành động thì không tự ẩn; secondaryAction ở size lg",
  ],
  ["toast.close(id)", "toast.dismiss(id)", "Không truyền id thì đóng hết"],
  [
    "toast.promise(work, { loading, success, error })",
    "toast.promise(work, { loading, success, error })",
    "Giống; error bắt buộc, mỗi trạng thái nhận thêm { title, action, description }",
  ],
  [
    'toast.add({ type: "loading" }), rồi toast.update(id, …)',
    "toast.loading(…), rồi toast.success(…, { id })",
    "Gọi lại cùng id là thay nội dung tại chỗ",
  ],
  [
    "ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose",
    "<ToastView>",
    "Một component vẽ đủ các phần theo Figma Toast",
  ],
  [
    "createToastManager, useToastManager, ToastPortal, ToastViewport",
    "(có sẵn trong Toaster)",
    "Hàng đợi, vị trí, vuốt để đóng do sonner lo",
  ],
  [
    "toast.custom(…) của Sonner",
    'toast.notification("…", { image, description, action })',
    "Thẻ thông báo dựng sẵn: icon, avatar, ảnh, tiến độ; toast.snackbar cho Snackbar",
  ],
]

export const LIST_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<ItemGroup>",
    '<List size="md">',
    "Đổi tên theo M3, Ant, HIG; ul role list; size theo Figma",
  ],
  [
    '<Item render={<a href="…" />}>',
    '<ListItem render={<a href="…" />} selected>',
    "li bao ngoài; selected, disabled theo Figma",
  ],
  [
    "<ItemMedia>, <ItemContent>, <ItemTitle>, <ItemDescription>, <ItemActions>",
    "<ListItemMedia>, <ListItemContent>, <ListItemTitle>, <ListItemDescription>, <ListItemActions>",
    "Giống, đổi tiền tố",
  ],
  ["(không có)", "<ListItemValue>", "Giá trị cạnh chevron theo Figma"],
  [
    '<Item variant="outline">',
    "<Card><List /></Card>",
    "Khung là Card như Figma",
  ],
  [
    "<ItemSeparator>",
    "(theo size)",
    'size="cell" tự có đường kẻ giữa các dòng; chỗ khác đặt Separator',
  ],
  [
    "<ItemHeader>, <ItemFooter>",
    "<ListGroup title footer>",
    "Tiêu đề, chú thích của cả nhóm; shadcn là hàng rộng hết trong một mục",
  ],
]

export const SLIDER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Slider defaultValue={[50]} />",
    "<Slider defaultValue={50} />",
    "Một núm nhận số; khoảng vẫn là mảng (Base UI nhận cả hai)",
  ],
  [
    "<Slider defaultValue={[25, 75]} />",
    '<Slider defaultValue={[25, 75]} thumbLabels={["Từ", "Đến"]} />',
    "Thêm tên từng núm cho trình đọc màn hình",
  ],
  [
    "(không có)",
    '<Slider size="md" tone="neutral" thumbStyle="dot" />',
    "size, tone, hình núm theo Figma",
  ],
  [
    "(không có)",
    '<Slider valueLabel="top-floating" ticks />',
    "Nhãn giá trị theo núm và vạch chia theo Figma",
  ],
  [
    "(luôn giữ núm trong rãnh)",
    '<Slider thumbAlignment="edge" />',
    "Mặc định tâm núm nằm đúng giá trị như Figma, hai đầu núm nhô ra nửa núm",
  ],
  [
    '<Slider orientation="vertical" className="h-40" />',
    '<Slider orientation="vertical" />',
    "Giống; cao sẵn 160, đổi bằng className",
  ],
]

export const TABS_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<TabsList variant="line">',
    '<TabsList type="line">',
    "8 type theo Figma: pill-brand, pill-gray, line, line-filled-brand, line-filled-gray, line-outline, track, track-compact",
  ],
  [
    "(không có)",
    '<TabsList size="md" fullWidth>',
    "size sm, md, lg; chia đều bề ngang",
  ],
  ["<TabsTrigger>", "<TabsTrigger>", "Giống (Base UI Tab); thêm iconOnly"],
  [
    "(không có)",
    "<TabsBadge>, <TabsSeparator>",
    "Số đếm và vạch ngăn nhóm theo Figma",
  ],
  [
    '<Tabs orientation="vertical">',
    '<Tabs orientation="vertical">',
    "Giống; Figma tách set Tabs (vertical)",
  ],
  ["tabsListVariants", "(không có)", "Kiểu chọn bằng type, size của TabsList"],
]

export const TOGGLE_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<ToggleGroup multiple>", "<ToggleGroup multiple>", "Giống nhau (Base UI)"],
  [
    '<ToggleGroup variant="outline" spacing={0}>',
    "(không có)",
    "Figma chỉ một kiểu, khe 4 px",
  ],
  [
    '<ToggleGroupItem value="b" aria-label="In đậm"><BoldIcon /></ToggleGroupItem>',
    '<ToggleGroupItem value="b" icon={<TextBoldIcon />} accessibleLabel="In đậm" />',
    "Như Toggle: nút vuông, tooltip",
  ],
  [
    '<ToggleGroup size="sm">',
    '<ToggleGroup size="sm">',
    "Có size xs, sm, md, lg",
  ],
]

export const KBD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Kbd>⌘</Kbd>", "<Kbd>⌘</Kbd>", "Ký hiệu tự có tên đọc (Command)"],
  [
    "<KbdGroup>…</KbdGroup>",
    '<KbdGroup size="md">…</KbdGroup>',
    "Có size sm, md truyền xuống các Kbd",
  ],
  [
    '{isMac ? "⌘" : "Ctrl"} tự viết',
    "<Kbd mod>K</Kbd>",
    "Tự đổi ⌘ và Ctrl theo hệ điều hành",
  ],
]

export const CHECKBOX_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<FieldSet> + <FieldGroup>",
    "<CheckboxGroup>",
    "Base UI CheckboxGroup: giá trị mảng, role group",
  ],
  [
    '<Field orientation="horizontal">',
    "<FieldItem>",
    "Base UI Field.Item: lỗi, khoá của nhóm áp cho ô",
  ],
  [
    '<Checkbox id="a" /> + <FieldLabel htmlFor="a">',
    '<Checkbox value="a" /> + <FieldLabel>',
    "Tự nối nhãn, không cần id",
  ],
  [
    "(tự tính indeterminate)",
    "allValues + <Checkbox parent />",
    "Ô Chọn tất cả có sẵn",
  ],
]

export const TEXTAREA_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Textarea placeholder="..." />',
    '<Textarea placeholder="..." />',
    "Giống nhau",
  ],
  [
    'className="min-h-32"',
    'size="md" | "lg"',
    "Cỡ theo Figma: cao tối thiểu 112, 128, 144; chữ Text sm, md",
  ],
  [
    "<Textarea aria-invalid />",
    "<Textarea aria-invalid />",
    "Giống nhau: viền và vòng focus màu lỗi",
  ],
  [
    "<FieldLabel htmlFor> + <Textarea id>",
    "<Field><FieldLabel /><Textarea /></Field>",
    "Base UI Field tự nối nhãn, gợi ý, lỗi",
  ],
  [
    'className="resize-none"',
    'className="resize-none"',
    "Giống nhau: mặc định kéo dọc được",
  ],
]

export const RADIO_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<RadioGroup>",
    "<RadioGroup>",
    "Giống nhau; thêm orientation, size, invalid như Figma",
  ],
  [
    '<RadioGroupItem value="a" id="a" /> + <Label htmlFor="a">',
    '<FieldItem><RadioGroupItem value="a" /><FieldLabel /></FieldItem>',
    "Tự nối nhãn, không cần id",
  ],
  [
    "<FieldSet> + <FieldLegend> bọc ngoài",
    "<FieldLegend> trong RadioGroup",
    "Tên nhóm từ legend, lỗi và gợi ý dùng chung",
  ],
  [
    "aria-invalid trên từng RadioGroupItem",
    "<RadioGroup invalid>",
    "Lỗi của nhóm áp cho mọi mục",
  ],
]

export const LINK_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<a className="underline underline-offset-4">',
    '<Link href="/pricing">',
    "Component riêng theo Figma: size, hierarchy, icon",
  ],
  [
    '<Button variant="link">',
    "<Link onClick={…}>",
    "Không có href thì là button có hình Link",
  ],
  [
    '<Button variant="link" render={<a />}>',
    '<Link render={<NextLink href="/docs" />}>',
    "render cho Next Link, giữ hình Link",
  ],
]

export const POPOVER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<PopoverHeader><PopoverTitle /><PopoverDescription /></PopoverHeader>",
    "<PopoverHeader><PopoverTitle /><PopoverClose /></PopoverHeader><PopoverDescription />",
    "Header là hàng tiêu đề và nút X như Figma",
  ],
  [
    '<PopoverTrigger render={<Button variant="outline" />}>',
    '<PopoverTrigger render={<Button hierarchy="secondary" />}>',
    "Button của Healing dùng hierarchy",
  ],
  [
    "(tự viết nút đóng, chân)",
    "<PopoverClose />, <PopoverFooter>",
    "Có sẵn theo Figma",
  ],
  ["(không có)", "<PopoverContent arrow>", "Mũi tên chỉ về nút mở"],
]

export const TOOLTIP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<TooltipProvider delay={0}>",
    "<TooltipProvider> (delay 500)",
    "Figma: hiện sau khoảng 500 ms khi rê chuột",
  ],
  [
    "<TooltipContent> (luôn có mũi tên)",
    "<TooltipContent arrow>",
    "Figma mặc định arrow none",
  ],
  [
    "(không có)",
    '<TooltipContent variant="stroke" | "overlay">',
    "Figma style stroke, overlay",
  ],
  [
    "(tự viết)",
    '<TooltipContent description="…" shortcut="⌘K">',
    "Figma supportingText, showShortcut",
  ],
  [
    '<TooltipTrigger render={<Button size="icon" />}>',
    '<IconButton accessibleLabel="…" />',
    "IconButton tự có tooltip",
  ],
]

export const SELECT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<SelectTrigger size="sm">',
    '<Select size="sm">',
    "Cỡ ở Select, ô và menu cùng cỡ; 4 cỡ như Input",
  ],
  [
    "<SelectContent> (alignItemWithTrigger true)",
    "<SelectContent> (mở dưới ô, cách 4)",
    "Figma state open",
  ],
  [
    "(tự viết chữ phụ)",
    '<SelectItem description="…">',
    "Figma showDescription",
  ],
  [
    '<SelectTrigger className="w-[180px]">',
    "<SelectTrigger> (rộng 100%)",
    "Như Input; đặt rộng ở khung cha",
  ],
  [
    "<SelectScrollUpButton>, <SelectScrollDownButton>",
    "(không có)",
    "Danh sách dài cuộn trong khung, có thanh cuộn",
  ],
]

export const CONTEXT_MENU_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<ContextMenu>",
    "<ContextMenu size>",
    "Như shadcn; thêm size sm · md như Menu",
  ],
  [
    '<ContextMenuItem variant="destructive">',
    '<ContextMenuItem tone="danger">',
    "Cùng cách gọi với Menu, Button",
  ],
  ["<ContextMenuItem inset>", "(bỏ)", "Dấu check, chấm ở cuối dòng"],
  [
    "ContextMenuItem, CheckboxItem, RadioItem, Sub…",
    "bí danh của MenuItem, MenuCheckboxItem…",
    "Base UI dùng chung phần con; style một chỗ",
  ],
  [
    "(không có)",
    "<ContextMenuContent preview={<ContextMenuPreview>…</ContextMenuPreview>}>",
    "Thẻ xem trước khi nhấn giữ trên điện thoại",
  ],
  [
    "<ContextMenuPortal>",
    "(có sẵn trong ContextMenuContent)",
    "Không cần tự đặt",
  ],
]

export const MENU_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<DropdownMenu>",
    "<Menu>",
    "Tên APG, Base UI, Material, Apple; mọi phần con bỏ chữ Dropdown",
  ],
  [
    "<DropdownMenuTrigger render={…}>",
    "<MenuTrigger render={…}>",
    "Giữ cách gắn nút bằng render",
  ],
  [
    '<DropdownMenuItem variant="destructive">',
    '<MenuItem tone="danger">',
    "Cùng cách gọi với Button, Badge",
  ],
  [
    "<DropdownMenuItem inset>",
    "(bỏ)",
    "Dấu check, chấm ở cuối dòng nên không cần lùi đầu dòng",
  ],
  ["(tự viết chữ phụ)", '<MenuItem description="…">', "Figma showDescription"],
  [
    "<DropdownMenuSub>, <DropdownMenuSubTrigger>, <DropdownMenuSubContent>",
    "<MenuSub>, <MenuSubTrigger>, <MenuSubContent>",
    "Như shadcn, bỏ chữ Dropdown",
  ],
  [
    "<DropdownMenuCheckboxItem>",
    '<MenuCheckboxItem indicator="switch">',
    "Dấu check (mặc định) hoặc công tắc cho thiết lập có hiệu lực ngay",
  ],
  [
    "<DropdownMenuContent>",
    "<MenuContent>",
    "Giống; Portal đã nằm trong (DropdownMenuPortal không cần)",
  ],
  [
    "<DropdownMenuGroup>, <DropdownMenuLabel>, <DropdownMenuSeparator>, <DropdownMenuShortcut>",
    "<MenuGroup>, <MenuLabel>, <MenuSeparator>, <MenuShortcut>",
    "Giống, bỏ chữ Dropdown",
  ],
  [
    "<DropdownMenuRadioGroup>, <DropdownMenuRadioItem>",
    "<MenuRadioGroup>, <MenuRadioItem>",
    "Giống, bỏ chữ Dropdown",
  ],
]

export const SKELETON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Skeleton className="h-4 w-[250px]" />',
    '<Skeleton shape="line" size="lg" className="w-62.5" />',
    "Cỡ có sẵn theo Figma; rộng vẫn ghi đè bằng className",
  ],
  [
    '<Skeleton className="size-12 rounded-full" />',
    '<Skeleton shape="circle" size="lg" />',
    "shape thay class bo góc",
  ],
  [
    "Nhiều <Skeleton> ghép dòng chữ",
    '<SkeletonText lines={3} size="sm" />',
    "Dòng cao đúng line-height, dòng cuối ngắn 60%",
  ],
]

export const COLLAPSIBLE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Collapsible>", "<Collapsible>", "Giống nhau (Base UI Collapsible)"],
  [
    "<CollapsibleTrigger render={<Button />}>",
    "<CollapsibleTrigger render={<Button />}>",
    "Giống nhau",
  ],
  [
    "<CollapsibleContent>",
    "<CollapsibleContent>",
    "Có sẵn trượt chiều cao, tắt khi giảm chuyển động",
  ],
]

export const ACCORDION_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Accordion defaultValue={["item-1"]}>',
    '<Accordion type="card" size="md" defaultValue={["item-1"]}>',
    "type, size theo Figma; mục lấy theo nhóm",
  ],
  ["<Accordion multiple>", "<Accordion multiple>", "Giống nhau (Base UI)"],
  [
    "<AccordionTrigger>",
    "<AccordionTrigger icon={<GearIcon />} headingLevel={2}>",
    "Thêm icon đầu và cấp heading",
  ],
  [
    "<AccordionContent>",
    "<AccordionContent>",
    "Tự lùi theo icon đầu và chevron",
  ],
]

export const CARD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Card>",
    '<Card variant="outline" size="md">',
    "variant 6, size 4 theo Figma",
  ],
  ['<Card size="sm">', '<Card size="sm">', "Có thêm xs, md, lg"],
  [
    "<CardHeader><CardTitle /><CardDescription /><CardAction /></CardHeader>",
    "<CardHeader><CardHeading><CardTitle /><CardDescription /></CardHeading><CardAction /></CardHeader>",
    "CardHeading bọc chữ để hành động luôn ở góc phải",
  ],
  [
    "<CardContent>, <CardFooter>",
    "<CardContent>, <CardFooter>",
    "Footer căn phải, có đường kẻ trên",
  ],
]

export const BUBBLE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Bubble><BubbleContent>…</BubbleContent></Bubble>",
    "<Bubble>…</Bubble>",
    "Một thẻ; nền, bo góc, giờ (time) có sẵn theo Figma Bubble",
  ],
  [
    '<Bubble align="end">',
    "<Bubble sent>",
    "Tin mình gửi: canh phải, nền brand",
  ],
  [
    '<Bubble variant="muted">',
    "(theo sent)",
    "Hai màu theo người gửi như Figma; shadcn có 7 variant",
  ],
  [
    "<BubbleGroup>",
    "<BubbleGroup name avatar status>",
    "Thêm tên, avatar, trạng thái đã xem; tự tính góc bo theo vị trí trong chuỗi",
  ],
  [
    '<BubbleReactions side="bottom" align="end">',
    "<Bubble reactions={<BubbleReactions />}>",
    "Đè lên mép dưới bong bóng",
  ],
  [
    "(chữ hoặc nút tự viết trong BubbleReactions)",
    "<BubbleReaction count selected>",
    "Nút cảm xúc có aria-pressed và số đếm",
  ],
  [
    "(không có)",
    "<BubbleReactionPicker>",
    "Thanh chọn cảm xúc, đi bằng phím mũi tên",
  ],
  [
    "(không có)",
    '<Bubble type="typing">',
    "Ba chấm đang soạn; type media cho ảnh, video",
  ],
]

export const MESSAGE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Message><MessageAvatar /><MessageContent /></Message>",
    "<Message name time avatar>…</Message>",
    "Tin dạng dòng có khung theo Figma Message; tên và giờ là prop",
  ],
  [
    '<Message align="end">',
    "<Message sent>",
    "Tin mình gửi, kèm status đã gửi, đã xem, lỗi",
  ],
  [
    "<MessageHeader>",
    "name, time, dateTime",
    "Dòng trên khung, giờ là thẻ time",
  ],
  [
    "<MessageFooter>",
    "actions, reactions",
    "Thao tác hiện khi rê chuột, focus hoặc chạm vào tin; cảm xúc dưới khung",
  ],
  [
    "<MessageGroup><Message><Bubble /></Message></MessageGroup>",
    "<BubbleGroup name avatar><Bubble /></BubbleGroup>",
    "Chuỗi bong bóng là BubbleGroup của Bubble",
  ],
  [
    "(tự ghép)",
    "<MessageFile>, <MessageImage>, <MessageAudio>, <MessageVideo>, <MessageLink>, <MessageReply>",
    "Nội dung có sẵn theo Figma: tệp, ảnh, ghi âm, video, link, trả lời",
  ],
]

export const REQUIREMENT_LIST_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<ul className="text-sm">…</ul> (tự dựng)',
    '<RequirementList><RequirementItem status="met">…</RequirementItem></RequirementList>',
    "shadcn không có; trạng thái từng dòng theo Figma Requirement list",
  ],
]

export const EDITABLE_HEADING_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Input className="text-2xl font-semibold border-0" /> (tự dựng)',
    '<EditableHeading aria-label="Tên task" value={title} onValueChange={setTitle} />',
    "shadcn không có; Enter lưu, Esc huỷ, không lưu rỗng theo [A11y] của Figma",
  ],
]

export const INLINE_FIELD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<InputGroup><InputGroupAddon>W</InputGroupAddon><InputGroupInput /></InputGroup> (tự dựng)",
    '<InlineField label="W"><InlineFieldNumber /></InlineField>',
    "shadcn không có; nhãn trong ô, giá trị căn phải theo Figma Inline field",
  ],
]

export const PROPERTY_FIELD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<div className="flex"><span>Status</span><DropdownMenuTrigger>…</DropdownMenuTrigger></div> (tự dựng)',
    '<PropertyField label="Status"><MenuTrigger render={<PropertyFieldValue>…</PropertyFieldValue>} /></PropertyField>',
    "shadcn không có; cột nhãn 128 và ô giá trị sửa tại chỗ theo Figma Property field",
  ],
]

export const TIME_SLOT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<ToggleGroup type="single">…</ToggleGroup> (tự dựng)',
    '<TimeSlotGroup label="Morning"><TimeSlot value="09:00">9:00 AM</TimeSlot></TimeSlotGroup>',
    "shadcn không có; radio theo [A11y] của Figma Time slot, giờ kín vẫn hiện",
  ],
]

export const COLOR_SWATCH_GROUP_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<RadioGroup>…</RadioGroup> với ô màu tự dựng",
    '<ColorSwatchGroup label="Màu"><ColorSwatchGroupItem value="blue" name="Blue" color="…" /></ColorSwatchGroup>',
    "shadcn không có; radiogroup theo [A11y] của Figma Color swatch group",
  ],
]

export const CONTENT_LABEL_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Item><ItemMedia /><ItemContent><ItemTitle /><ItemDescription /></ItemContent><ItemActions /></Item>",
    '<ContentLabel leading={…} title="…" description="…" trailing={…} />',
    "khối tĩnh, props theo các show* của Figma Content label",
  ],
]

export const IMAGE_UPLOAD_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Avatar /> với <Input type="file" /> và <Button> tự ghép',
    '<ImageUpload title="…" src={src} onFileSelect={…} onRemove={…} />',
    "shadcn không có; theo Figma Image upload",
  ],
]

export const SOCIAL_BUTTON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Button variant="outline"><svg>…</svg>Login with Google</Button>',
    '<SocialButton social="google" theme="color" />',
    "logo và màu hãng có sẵn theo Figma Social button",
  ],
]

export const FAB_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Button className="fixed rounded-full shadow-lg"><PlusIcon />Soạn</Button>',
    "<Fab icon={<PlusIcon />}>Soạn</Fab>",
    "cỡ, bo góc, bóng theo Figma FAB; tự aria-hidden icon",
  ],
]

export const SEARCH_BAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<InputGroup><InputGroupAddon><SearchIcon /></InputGroupAddon><InputGroupInput type="search" /></InputGroup>',
    '<SearchBar platform="ios" />',
    "dáng iOS, Android theo Figma; Cancel, mũi tên, mic, nút xoá có sẵn",
  ],
]

export const PROMPT_INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<InputGroup> (mẫu Prompt Input)",
    "<PromptInput onSubmit layout variant size>",
    "Là một form; layout, 4 kiểu, 2 cỡ theo Figma",
  ],
  [
    "<InputGroupTextarea />",
    "<PromptInputTextarea />",
    "Tự cao theo chữ; Enter gửi, Shift+Enter xuống dòng",
  ],
  [
    '<InputGroupAddon align="block-end">',
    "<PromptInputFooter><PromptInputTools>",
    "Hàng nút dưới ô nhập, theo Figma Footer",
  ],
  [
    '<InputGroupAddon align="block-start"><Attachment>',
    "<Attachments><Attachment> trước <PromptInputTextarea>",
    "Tệp đính kèm nằm trên ô nhập",
  ],
  [
    "<InputGroupButton> (nút gửi)",
    '<PromptInputSubmit status="ready | streaming" onStop>',
    "Send, Stop theo Figma",
  ],
  [
    "<InputGroupButton>",
    "<PromptInputButton icon accessibleLabel>",
    "Icon button tertiary; có sẵn AttachButton, Dictation",
  ],
]

export const ASSISTANT_MESSAGE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Message align="end"><Bubble>…</Bubble></Message>',
    '<AssistantMessage from="user">',
    "Lượt của người dùng; Healing giữ tên Message cho chat người với người",
  ],
  [
    "<Message><MessageContent><Markdown>",
    '<AssistantMessage from="assistant">',
    "Lượt của trợ lý, không khung; có sẵn trạng thái đang chờ, đang viết, lỗi",
  ],
  [
    "<MessageFooter><Button />…",
    "<AssistantMessageActions><AssistantMessageAction>",
    "Nhóm nút có tên; thích, không thích dùng Toggle",
  ],
  [
    "(không có)",
    "<AssistantMessageBranch current count>",
    "Thanh chuyển phiên bản ‹ 1/3 › theo Figma; AI SDK Elements có MessageBranch",
  ],
  [
    "<MessageScroller> (mẫu Chat)",
    "<AssistantConversation>",
    "role log cho đoạn ngắn; đoạn dài dùng Message scroller",
  ],
]

export const WHEEL_PICKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<WheelPicker><WheelPickerColumn options value align /></WheelPicker>",
    "bộ chọn bánh xe iOS theo Figma",
  ],
]

export const ATTACHMENT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<AttachmentGroup>",
    "<Attachments>",
    "Danh sách ul, hết chỗ thì xuống dòng; shadcn là một hàng cuộn ngang",
  ],
  [
    "<Attachment><AttachmentMedia /><AttachmentContent>…</AttachmentContent></Attachment>",
    '<Attachment name="bao-cao.pdf" size="2,4 MB" />',
    "Ghép sẵn theo Figma Prompt attachment; icon chọn theo đuôi tệp",
  ],
  [
    '<AttachmentMedia variant="image">',
    '<Attachment type="image" name="…" src="…" />',
    "Ảnh thu nhỏ 56, tên là alt",
  ],
  [
    "<AttachmentTitle>, <AttachmentDescription>",
    "name, size",
    "Tên và dung lượng",
  ],
  [
    "<AttachmentActions><AttachmentAction>",
    "onRemove, removeLabel",
    "Có onRemove thì hiện nút gỡ",
  ],
  [
    "<DialogTrigger render={<AttachmentTrigger />}>",
    "render={<DialogTrigger />}",
    "Nút phủ cả thẻ để mở xem trước, tên có sẵn; tự giữ trạng thái mở thì dùng onOpen",
  ],
  [
    "<AttachmentTrigger render={<a />}>",
    "href, target, download",
    "Cả thẻ là link mở tệp",
  ],
  [
    '<Attachment state="uploading">',
    '<Attachment status="uploading" progress={64} />',
    "Thanh tiến độ có sẵn; không có progress thì là vòng quay",
  ],
  [
    '<Attachment state="processing">',
    '<Attachment status="uploading" statusText="Đang đọc tệp" />',
    "Vòng quay kèm chữ của bạn",
  ],
  [
    '<Attachment state="error">',
    '<Attachment status="error" statusText="…" onRetry={…} />',
    "Viền đỏ, lý do, nút thử lại; ảnh hỏng thành thẻ để có chỗ",
  ],
  [
    'size="sm", orientation="vertical"',
    "(không có)",
    "Figma vẽ một cỡ, xếp ngang",
  ],
]

export const PAGE_HEADER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<PageHeader title description breadcrumb avatar cover align actions search divider />",
    "đầu trang ứng dụng theo Figma Page header",
  ],
  [
    "(không có)",
    "<SectionHeader title description actions menu tabs size />",
    "đầu khối trong trang theo Figma Section header",
  ],
]

export const APP_BAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<AppBar platform variant material title subtitle leading trailing accessory divider />",
    "thanh đầu màn hình di động theo Figma Navigation bar, Top app bar",
  ],
  [
    "<DrawerHeader><DrawerTitle>…</DrawerTitle></DrawerHeader> (tự dựng)",
    '<AppBar modal titleAs={DrawerTitle} title="…" leading trailing />',
    "Màn mở đè kiểu iOS trong Drawer type sheet; tiêu đề của thanh là tên của hộp thoại",
  ],
]

export const TAB_BAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<TabBar aria-label platform layout material><TabBarItem href icon label selected badge /></TabBar>",
    "thanh tab đáy di động theo Figma",
  ],
]

export const VIDEO_PLAYER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    '<VideoPlayer label src poster size="md"><track kind="captions" /></VideoPlayer>',
    "trình phát video theo Figma, thẻ video gốc",
  ],
]

export const CALENDAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Calendar mode="single" selected={date} onSelect={setDate} />',
    "<Calendar selected={date} onSelect={setDate} />",
    "Giống; mode mặc định single",
  ],
  [
    '<Calendar mode="range" numberOfMonths={2} />',
    '<Calendar mode="range" numberOfMonths={2} />',
    "Giống; range là { from, to }",
  ],
  [
    'captionLayout="dropdown"',
    "(luôn có)",
    "Đầu lịch luôn có ô chọn tháng, năm (Figma Month year selector)",
  ],
  [
    "disabled={{ before: today }}",
    "disabled={(d) => d < today}",
    "Hàm thay matcher của react-day-picker",
  ],
  [
    '<Calendar mode="multiple" max={5} />',
    '<Calendar mode="multiple" max={5} />',
    "Đủ max thì khoá các ngày khác, không bỏ ngày đã chọn",
  ],
  [
    "startMonth · endMonth",
    "fromYear · toYear",
    "Khoảng năm xem và chọn được",
  ],
  ["(không có)", 'size="sm"', "Ô 32 cho lịch nhỏ trong panel (Figma size sm)"],
  ["(không có)", "hasEvent · header", "Chấm sự kiện, header tĩnh"],
  [
    "components={{ DayButton: … <CalendarDayButton>{children}<span>$100</span></CalendarDayButton> }}",
    'dayContent={(d) => "$100"}',
    "Chỉ viết phần thêm vào; ô tự cao lên, trạng thái, phím và tên đọc của nút ngày giữ nguyên",
  ],
  [
    "showWeekNumber",
    "showWeekNumber",
    "Giống; tuần bắt đầu Thứ hai theo ISO 8601, Chủ nhật theo kiểu Mỹ",
  ],
  [
    'className="[--cell-size:--spacing(12)]"',
    'className="[--cell-size:--spacing(12)]"',
    "Giống; khung hẹp hơn thì ô tự co lại",
  ],
]

export const DATE_PICKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<Popover><PopoverTrigger render={<Button />} /><PopoverContent><Calendar /></PopoverContent></Popover>",
    "<DatePicker value={date} onValueChange={setDate} />",
    "Đóng gói thành một component",
  ],
  [
    '<Calendar mode="range" numberOfMonths={2} />',
    '<DatePicker mode="range" />',
    "Hai tháng trên desktop, một tháng dưới 1024",
  ],
  [
    "onSelect (đổi ngay)",
    "onValueChange (khi Apply)",
    "Chọn trong lịch là nháp",
  ],
  ["(không có)", "presets", "Cột khoảng định sẵn như Figma"],
  ["(không có)", "times", "Chọn thêm giờ còn trống (Figma available-times)"],
  [
    "Drawer + Calendar tự ghép",
    'presentation="sheet"',
    "Bottom sheet: bước Select month, range cuộn nhiều tháng",
  ],
  [
    "useMediaQuery chọn giữa Popover và Drawer",
    'presentation="auto"',
    "Khung cạnh nút từ 768 px, bottom sheet ở màn hẹp hơn; chỉ một nút mở",
  ],
  ["(không có)", "name · startName · endName", "Gửi form ngày dạng ISO"],
]

export const DATE_INPUT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<Input type="date" />',
    "<DateInput value={date} onValueChange={setDate} />",
    "Ô chữ MM/DD/YYYY thay ô ngày của trình duyệt: giao diện như Figma",
  ],
  ["(không có)", '<DateInput mode="range" />', "Hai ô từ, đến trong một khung"],
  [
    '<Input type="time" /> đặt cạnh ô ngày',
    "<DateInput showTime />",
    "Ngày và giờ trong một khung, giá trị là một Date",
  ],
]

export const DIRECTION_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    '<DirectionProvider dir="rtl">',
    '<DirectionProvider direction="rtl">',
    "Nhận cả hai tên; direction như Base UI",
  ],
  ["useDirection()", "useDirection()", "Giống"],
]

export const MARKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Marker>", "<Marker>", "Giống"],
  ['variant="default" | "border" | "separator"', "variant giống", "Giống"],
  ["render={<a />}", "render={<a />}", "Giống"],
  ["<MarkerIcon>, <MarkerContent>", "<MarkerIcon>, <MarkerContent>", "Giống"],
]

export const MESSAGE_SCROLLER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "<MessageScrollerProvider autoScroll>",
    "<MessageScrollerProvider autoScroll>",
    "Giống; mặc định bật, shadcn mặc định tắt",
  ],
  [
    'defaultScrollPosition="end | start | last-anchor"',
    "initialScroll",
    "Cùng ba giá trị, thêm { messageId }",
  ],
  ["scrollPreviousItemPeek", "scrollPreviousItemPeek", "Giống, mặc định 64"],
  ["preserveScrollOnPrepend", "(luôn bật)", "Không cần messageId"],
  ["scrollEdgeThreshold · scrollMargin", "(không có)", "Mép tính trong 2 px"],
  ["<MessageScrollerItem scrollAnchor messageId>", "Giống", "Giống"],
  [
    '<MessageScrollerButton direction="end">',
    "Giống",
    "Icon button secondary tròn; children là chữ trên nút",
  ],
  [
    "scrollToMessage(id, { align })",
    "scrollToItem(id, { align })",
    "align start, center; trả về có tìm thấy hay không",
  ],
  ["scrollToEnd, scrollToStart", "Giống", "Giống"],
  [
    "useMessageScrollerScrollable()",
    "atStart, atEnd của useMessageScroller()",
    "Cùng thông tin",
  ],
  [
    "useMessageScrollerVisibility()",
    "Giống",
    "currentAnchorId, visibleMessageIds",
  ],
]

export const EVENT_CALENDAR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", "<EventCalendar events>", "shadcn không có lịch sự kiện"],
  ["", "view · views · onViewChange", "day, week, month, agenda"],
  ["", "now · scrollToHour · aside", "Lưới giờ week, day"],
  ["", "date · onDateChange", "Như month của Calendar"],
  ["", "selectedEventId · onEventSelect", "Chip, mục agenda aria-pressed"],
  ["", "onAddEvent · onSearch", "Có thì hiện nút"],
]

export const TIME_SLOT_PICKER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<TimeSlotPicker slots>",
    "shadcn chỉ có ví dụ Calendar kèm giờ",
  ],
  ["", "value · onValueChange", "Một lựa chọn trên cả picker"],
  ["", "day · onDayChange", "Ngày đang xem ở mobile"],
  ["", "columns · size", "Số cột desktop, cỡ ô như Time slot"],
]

export const DAY_PLANNER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", "<DayPlanner events>", "shadcn không có kế hoạch ngày"],
  ["", "date · onDateChange", "Ngày đang xem, dải tuần"],
  ["", "eventActions", "Nút góc thẻ (More options)"],
  ["", "startHour · endHour · now", "Trục giờ, giờ hiện tại"],
]

export const RESOURCE_SCHEDULE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  [
    "(không có)",
    "<ResourceSchedule resources events>",
    "shadcn không có lịch tài nguyên",
  ],
  ["", "scale", "hours (giờ trong ngày) hoặc days (ngày trong tuần)"],
  ["", "selectedEventId · onEventSelect", "Chọn sự kiện"],
  ["", "now", "Vạch dọc giờ hiện tại"],
]

export const GANTT_CHART_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", "<GanttChart tasks>", "shadcn không có biểu đồ Gantt"],
  ["", "children (trong task)", "Nhóm việc, thanh summary"],
  ["", "expanded · onExpandedChange", "Nhóm đang mở"],
  ["", "today", "Đường hôm nay"],
]

export const CHART_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["ChartContainer", "ChartContainer", "config như shadcn; color bỏ trống lấy chart-1 đến chart-8"],
  ["ChartTooltip", "ChartTooltip", "Recharts Tooltip"],
  ["ChartTooltipContent", "ChartTooltipContent", "indicator square, line, dot, dashed"],
  ["ChartLegend", "ChartLegend", "Recharts Legend"],
  ["ChartLegendContent", "ChartLegendContent", "Thêm hidden, onToggle"],
  ["ChartStyle", "(bỏ)", "Biến CSS đặt trên khung"],
  ["", "ChartLegendList · ChartDataTable", "Chú thích bấm được, bảng cho trình đọc màn hình"],
  ["(ví dụ chép mã ở trang Charts)", "AreaChart, LineChart, BarChart…", "Mỗi loại một component, xem các trang trong cụm Charts"],
]

/** Biểu đồ dựng sẵn: shadcn chép ví dụ ghép Recharts, Healing UI là một component. */
export const CHART_PREBUILT_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<ChartContainer config>", "config", "Cùng dạng config; màu bỏ trống lấy theo thứ tự khoá"],
  ["<AreaChart data accessibilityLayer>", "data", "Phím mũi tên luôn bật"],
  ["<XAxis dataKey tickFormatter>", "index", "Khoá của trục danh mục"],
  ["<YAxis>, <CartesianGrid>", "showYAxis, showGridLines, valueFormatter", "Mốc trục tự làm tròn"],
  ["<ChartTooltip content>", "showTooltip", "Mặc định bật"],
  ["<ChartLegend content>", "showLegend, interactiveLegend", "Tự hiện khi có từ 2 chuỗi"],
  ["<Area dataKey fill stroke>", "(theo config)", "Mỗi khoá config một chuỗi"],
]

export const RICH_TEXT_EDITOR_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", "<RichTextEditor />", "Tiptap 3; giá trị HTML"],
]

export const AUDIO_PLAYER_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", '<AudioPlayer label src peaks />', "thẻ audio gốc, dạng sóng theo Figma"],
]

export const FILE_TYPE_ICON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", '<FileTypeIcon format="pdf" />', "theo Figma File type icon"],
]

export const PAYMENT_METHOD_ICON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["(không có)", '<PaymentMethodIcon method="card" />', "theo Figma Payment method icon"],
]

export const TRACE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Trace>, <TraceLine status>", "Giống", "Giống: running, error, pending"],
  ["<TraceIcon>, <TraceTitle>, <TraceDescription>", "Giống", "Giống"],
  ["<TraceCollapsible>, Trigger, Content", "Giống", "Giống (open, defaultOpen, keepMounted)"],
  ["<CodeBlock size=\"sm\"><CodeBlockContent wrap className=\"max-h-64\">", "<CodeBlock size=\"sm\" wrap maxHeight={256} code={…} />", "Mã truyền bằng prop code"],
]

export const QUESTIONNAIRE_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ["<Questionnaire items>", "<Questionnaire items>", "required, multiple đặt trong items"],
  ["item, onItemChange", "index, onIndexChange", "Vị trí của câu, tính từ 0"],
  ["<QuestionnaireItem>, Title, Description, Choices, Choice, Error", "Giống", "Giống"],
  ["<QuestionnaireInput>", "<QuestionnaireInput label>", "label bắt buộc, luôn hiện"],
  ["<QuestionnaireActions>, Previous, Skip, Next, Submit", "Giống", "Giống; tự ẩn theo câu"],
  ["phím tắt chữ hoặc số", "shortcuts", "Chỉ số 1 đến 9"],
  [
    "<QuestionnaireChoiceDescription>",
    "<QuestionnaireChoice description>",
    "Dòng phụ là prop của đáp án",
  ],
]

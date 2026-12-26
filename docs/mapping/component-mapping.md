# Bảng mapping toàn bộ component (giai đoạn 1, bản _v01)

Lập 13/12/2026. **Trạng thái: Linh duyệt toàn bộ theo đề xuất ngày 13/12/2026** (8 quyết định, cách hiểu luật tên 1, Tour). Giai đoạn 2 làm từng đợt: **đợt 1, 1b, 1c và page A-Z xong (CS-031 đến CS-034, 13/12/2026)**: mọi dòng `đổi tên` đã mang tên mới trong Figma (cột "Figma hiện tại" còn ghi tên cũ để tra; .Label, Radio, List item giữ tên vì là base hoặc phần con); page component xếp A-Z; page 📘 Components dựng lại (CS-035); set thừa, trùng có dòng `Code:` trong description (CS-036). Gộp property (CS-037, Linh duyệt): Tabs và Progress giữ hai set trong Figma, code là một component có `orientation`, `shape`; Divider gộp vào Separator ở giai đoạn 4. **Giai đoạn 2 xong** (chờ Linh publish thư viện). Code đã làm theo bảng: mọi mục có trang docs (23/12/2026).

Bảng này quyết **tên** (CLAUDE.md A1). Đổi tên thì sửa bảng trước, Figma và code theo sau.

## Nguồn đã đọc

| Nguồn | Đọc gì | Ngày |
|---|---|---|
| Figma [HL] Design System `RCHSdihNFoRAU45jXRv6Jd` | 160 trang, 396 component publish (tên, số biến thể, trục variant, slot) qua `use_figma`; spec 0 AI Guide | 13/12/2026 |
| shadcn/ui, repo `shadcn-ui/ui` nhánh main, `apps/v4/content/docs` | 67 trang `components/base/*.mdx` (tiêu đề, mô tả, phần con lấy từ import trong Usage, mục trong trang), 22 trang `ai-elements/base`, `lib/config.ts` (top nav), `components/docs-sidebar.tsx`, `(root)/meta.json` (Get Started) | 13/12/2026 |
| Repo healing-ui | `docs/figma-map.md`, `docs/mapping/*.md`, `registry.json`, `src/lib/site.ts` | 13/12/2026 |

Viết tắt nguồn tên: **APG** (W3C ARIA Authoring Practices), **sc** (shadcn), **BUI** (Base UI), **M3** (Material 3), **Ant** (Ant Design), **HIG** (Apple), **ADS** (Atlassian).

## Cách đọc bảng

- **Trạng thái**: `khớp` (giữ tên, shadcn có hoặc riêng Healing), `đổi tên`, `gộp` (thành variant hoặc phần con của component khác), `tách` (một set Figma thành hai component), `thiếu` (shadcn có, Figma chưa có), `thừa` (Figma có nhưng không phải component thư viện: asset, khung máy, chú thích), `trùng` (hai set Figma cùng vai trò), `Blocks` (pattern ghép nhiều component, đưa vào mục Blocks).
- **Ưu tiên** (theo phụ thuộc, giai đoạn 4): **P0** nền móng, mọi thứ dùng; **P1** form và lớp nổi cơ bản; **P2** hiển thị, điều hướng; **P3** riêng Healing, ít dùng; **Sau** Blocks, Charts, AI Elements, Mobile (giai đoạn 5).
- **Cách hiểu luật tên 1 (đã duyệt 13/12/2026)**: dùng tên pattern APG khi tên đó là danh từ mà ít nhất một hệ tham khảo cũng dùng làm tên component (Menu, Dialog, Tabs, Breadcrumb, Tree view, Meter). Tên APG chỉ là tên vai trò, không hệ nào dùng làm tên component (Spinbutton, Listbox), thì xuống luật 2.
- Tên viết theo kiểu trang docs (Title case: "Dropdown menu" là "Menu"); tên code PascalCase (`Menu`, `MenuItem`).

## Tóm tắt quyết định (Linh đã duyệt 13/12/2026)

| # | Đề xuất | Ảnh hưởng |
|---|---|---|
| 1 | Đổi tên 13 component cho khớp APG hoặc tên phổ biến: Modal thành **Dialog**, Status modal thành **Alert dialog**, Dropdown menu thành **Menu**, Tab list thành **Tabs**, Breadcrumbs thành **Breadcrumb**, Progress bar thành **Progress**, Loading indicator thành **Spinner**, Accordion item, group thành **Accordion**, Scrollbar thành **Scroll area**, Image ratio thành **Aspect ratio**, Verification code input thành **Input OTP**, Code snippet thành **Code block**, Progress steps thành **Steps** | Figma: đổi tên set (có instance: cần trình trước, sau); code chưa có nên rẻ |
| 2 | Calendar trong Figma là lịch sự kiện (events, aside): đổi thành **Event calendar**; tên **Calendar** dành cho lưới chọn ngày (như sc), hiện chỉ nằm trong Date picker | Figma: đổi tên một set, publish lưới ngày thành set riêng |
| 3 | Gộp **Drawer** (cạnh) và **Bottom sheet** (mobile) thành một **Drawer** có `side` (top, right, bottom, left); sc tách Sheet và Drawer chỉ vì khác thư viện, cùng role dialog | Code một component; Figma giữ hai set như hai variant hoặc gộp sau |
| 4 | Gộp **Divider** (có chữ, nút) và **Separator** thành **Separator**; trùng vai trò role separator | Figma: hai set trùng, chọn một |
| 5 | Gộp **System banner** vào **Alert** (layout banner); **Notification**, **Snackbar** vào **Toast** | Figma: đánh dấu trùng |
| 6 | Ba chỗ khác sc có lý do: giữ **Command menu** (sc: Command), **Empty state** (sc: Empty), **List** (sc: Item) | Ghi lý do ở từng dòng |
| 7 | Mobile (khung iOS, Android) không thành component riêng: phần nào cùng vai trò thì gộp vào component web (Bottom sheet vào Drawer, Cell vào List); phần còn lại (Status bar, Keyboard, iPhone) là `thừa` | Mục Mobile để giai đoạn 5 |
| 8 | Marketing blocks, App pages, Filter, Metric card, Data table, lịch đặt chỗ: đưa vào **Blocks** | Không thành component registry `ui` |

## 1. Foundations, utility

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Typography | Typography | Text styles, Prose | Trang Typography (text style, không phải set) | không | text style Figma | khớp | Trang foundations, đã có `/docs/typography` | sc | tokens | Đã có |
| Direction | Direction provider | RTL | không có | `DirectionProvider`, `useDirection` | không | thiếu | Hành vi, không cần Figma; cần khi hỗ trợ RTL. Code 21/12/2026 (Claude tự duyệt theo A13): bọc Base UI DirectionProvider, nhận direction và dir | sc, BUI | không | Đã có |
| (không có) | Featured icon | Icon tile | Featured icon 1102:5338 (510) | không | size 6, color 12, type 8 | khớp | Riêng Healing; dùng trong Alert, Empty state, Dialog | Figma | Icon | Đã có |
| (không có) | Icon set, logo, flag | Brand icon, Social icon, Folder icon, Integration icon, Flag, Cursor, Emoji, Star icon, Check icon, Check item text | 12 set trên trang Icons, 5 set trên trang Logos | không | nhiều | thừa | Asset (hình), không phải component có hành vi; phát hành sau dưới dạng gói asset nếu cần | Figma | không | Sau |

## 2. Actions

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Button | Button | | Button 3287:427074 (576) | `Button` | size 6, hierarchy 12, tone 2, state 6 | khớp | Đã Stable | APG Button, sc | Spinner (icon loading) | Đã có |
| (không có) | Icon button | Icon-only button | Icon button 16830:14762 (576) | `IconButton` | như Button | khớp | Riêng Healing (sc dùng `Button size="icon"`); tách vì API khác: `accessibleLabel` bắt buộc, `dot`, `count` | M3 Icon button, ADS IconButton | Button, Dot, Count badge | Đã có |
| (không có) | Close button | | Close button 2763:420129 (144) | `CloseButton` | size 9, variant 4 | khớp | Cùng role button như Icon button nhưng thang size 5xs đến xl, icon xl 24 khác: component riêng mỏng dùng chung buttonVariants (Claude tự duyệt theo A13, 16/12/2026) | ADS, Figma | Icon button |Đã có |
| (không có) | Button utility | Toolbar button | Button utility 8003:526508 (48) | `ButtonUtility` | size 4, hierarchy 3 | tách | Nút icon nhỏ trong thanh công cụ, hàng bảng, ô nhập; tách khỏi Icon button vì thang cỡ 20 đến 32 dưới control, ba hierarchy, luôn có tooltip; dựng trên IconButton (17/12/2026, Claude tự duyệt theo A13) | Figma | Icon button | Đã có |
| (không có) | Tactile button, Tactile icon button | | 18407:1298, 18407:2069 | | size 6, color 4 | gộp | Chỉ khác hình (style nút nổi): là `hierarchy="tactile"` của Button, Icon button (tone default, neutral, success, danger = Figma color brand, gray, green, red); Code 17/12/2026 (Claude tự duyệt theo A13) | Luật gộp | Button | Đã có |
| (không có) | Social button | Sign in with, Login button, OAuth button | Social button 1256:130788, Social button group 18277:4675, Social icon 1457:244804 | `SocialButton`, `SocialButtonGroup`, `SocialLogo` | social 7, theme 3, size 2 | Đã có | Lúc kiểm kê để Blocks; nút có logo và màu hãng dùng lại ở mọi form đăng nhập nên thành component (A1b) ([bảng](social-button.md)) | Figma | Button (RIM) | Sau |
| (không có) | FAB | Floating action button, Nút nổi | FAB 16516:718 (48) | `Fab` | size 3, kind 2, extended | Đã có | Cùng role button nhưng cỡ, bo góc, bóng, chữ extended đều khác Button; gộp làm API Button rối nên tách (A1b, khác API); lúc kiểm kê định gộp `hierarchy="fab"` ([bảng](fab.md)) | M3 FAB, Figma | Button (RIM) | Sau |
| (không có) | App store badge | Mobile app store badge | 1303:2162 | | store 5 | thừa | Asset có link, không phải component | Figma | | Sau |
| Toggle | Toggle | Toggle button | Toggle 17010:8571 (64) | `Toggle` | size 4, pressed, iconOnly | khớp | aria-pressed | APG Button (toggle), sc | không |Đã có |
| Toggle Group | Toggle group | | Toggle group 17010:8835 | `ToggleGroup`, `ToggleGroupItem` | size 4, type 2 | khớp | Nhóm nút bật tắt (nhiều hoặc một) | sc, BUI | Toggle |Đã có |
| Button Group | Button group | | Button group 18277:38156, Button group item 1046:9312 | `ButtonGroup`, `ButtonGroupItem`, `ButtonGroupText` | size 2, icon 4 | trùng | Button group item có `current`: thực chất là chọn một (Segmented control hoặc Toggle group), không phải nhóm nút hành động như sc. Đề xuất: Button group chỉ nhóm hành động; phần có `current` chuyển sang Segmented control. Trang docs có mục "Button group vs Toggle group vs Segmented control" | sc (ButtonGroup vs ToggleGroup) | Button, Separator | Đã có |
| (không có) | Icon button group | | Icon button group 18970:439 | `IconButtonGroup`, `IconButtonGroupItem` | hierarchy 5, orientation | gộp | Đã Aligned; về cấu trúc là Button group với mục Icon button. Đề xuất giữ API riêng (viên bo tròn) nhưng docs đặt trong trang Button group | Figma | Icon button | Đã có |
| (không có) | Link | Text link | Link 15662:25 trang Link, `Link` 15668:268 (36) | `Link` | size 3, hierarchy 3 | khớp | APG Link; sc không có component riêng | APG Link, M3, ADS | không |Đã có |
| (không có) | Skip link | Skip to content | Skip link 16777:108 | `SkipLink` | state 2 | khớp | WCAG 2.4.1; nhỏ | WCAG | Link |Đã có |
| (không có) | Bulk action bar | Action bar, Selection bar | Bulk action bar 13834:2304 | | không | Blocks | Ghép Button, Toolbar: block bulk-action-bar-01 | Figma | Button | Đã có |
| (không có) | Inline CTA | | Inline CTA 1255:131915 | | type 7 | Blocks | Pattern marketing: block inline-cta-01 đến 07 | Figma | Button, Card | Đã có |

## 3. Forms

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Label | Label | | .Label 17224:2793 (base, ẩn) | `Label` | size 3, invalid, surface | đổi tên | Figma đặt dấu chấm (base nội bộ); code phát hành như sc. Figma giữ `.Label` làm base, docs gọi Label | sc, APG | không | Đã có (Aligned) |
| Field | Field | Form field, Form item | Form field 16465:7362, .Hint text 17185:2753 | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator` | invalid | đổi tên | Tên sc, ADS (Field); .Hint text là `FieldDescription` (hint) và `FieldError` (invalid) | sc, ADS, BUI Field | Label | Đã có (Aligned) |
| Input | Input | Text field, Text input | Input 1090:57817 (360, type 9) | `Input` | size 4, invalid, state | tách | Figma gộp ô nhập trơn với ô có chữ, dropdown, nút ở hai đầu (type 9). Đề xuất: Input chỉ là ô trơn (như sc); các type có phần đi kèm chuyển sang Input group | sc, M3 Text field | Field | Đã có (Aligned) |
| (không có) | Search bar | Thanh tìm kiếm, Search field mobile | Search bar 16521:36047 | `SearchBar` | platform 2 | Đã có | Lúc kiểm kê định gộp vào Input `type="search"`; tách vì khác API: role search, nút Cancel, mũi tên quay lại, mic, nút xoá, trạng thái đang gõ (A1b) ([bảng](search-bar.md)) | HIG Search field, M3 Search bar | Input | Sau |
| (không có) | Wheel picker | Picker, Scroll picker | Wheel picker 14619:3196, column 14619:3135 | `WheelPicker`, `WheelPickerColumn`, `WheelPickerLabel` | type 5 (cách ghép cột), align 3 | Đã có | iOS picker; mỗi cột spinbutton (APG); web dùng Select, Time picker ([bảng](wheel-picker.md)) | HIG Picker | | Sau |
| Input Group | Input group | Input addon | (nằm trong Input type 9) | `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText`, `InputGroupTextarea` | không | thiếu | Tách từ Input (API khác: addon, button); Figma cần set riêng hoặc ghi rõ type nào là group | sc | Input, Button | Đã có (Aligned) |
| Textarea | Textarea | Multi-line text | Textarea 1238:278 (30) | `Textarea` | size 3, resize | khớp | | sc, HTML | Field | Đã có |
| Input OTP | Input OTP | Verification code input, PIN input, One-time code | Verification code input 1106:66757 (12) | `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator` | size 3, digits 2 | đổi tên | sc và Ant (Input.OTP) cùng gọi OTP; tên Figma dài, dev tìm "OTP" | sc, Ant | Field | Đã có |
| (không có) | Number input | Number field, Stepper | Number input 16821:36515 (80) | `NumberInput` | controls 2, size 4 | khớp | APG chỉ có role spinbutton (không hệ nào dùng làm tên); BUI NumberField, Ant InputNumber; "Number input" dễ hiểu | BUI, Ant, Chakra | Input, Icon button | Đã có |
| (không có) | Password input | Password strength | Password strength 17018:7826 | `PasswordInput`, `PasswordStrength` | strength 5 | khớp | Tách trang riêng (17/12/2026, Claude tự duyệt theo A13; trước ghi gộp vào Input): ô có nút mắt và thước đo là API riêng, dùng nhiều, cần đúng a11y; dựng trên Input group | Figma, Mantine PasswordInput | Input group | Đã có |
| (không có) | Tag input | Tags input, Chips input | Tag input 16820:2661 (108) | | layout 2, style 2 | khớp | Nhập tự do tạo thẻ; khác Combobox multiple (có danh sách gợi ý). Code 17/12/2026 (Claude tự duyệt theo A13): `TagInput` single-line, inner, outer; multi-line để sau | Mantine TagsInput | Tag, Input | Đã có |
| (không có) | Property field | Property row, Record field, Detail field | Property field 18561:8443, .Property value 18561:8442 | `PropertyField`, `PropertyFieldValue`, `PropertyFieldInput` | value type 6, state 4 | Đã có | Lúc kiểm kê để Blocks Inline edit; có cấu trúc và API riêng nên thành component (A1b) ([bảng](property-field.md)) | Figma | Menu, Badge, Tag (ví dụ) | Sau |
| (không có) | Inline field | Inline input, Property input, Inspector field | Inline field 18559:307692 | `InlineField`, `InlineFieldInput`, `InlineFieldNumber`, `InlineFieldSelectTrigger`, `InlineFieldColor` | size 3, type 4, state 4 | Đã có | Lúc kiểm kê gộp vào Blocks Inline edit; có cấu trúc và API riêng nên thành component (A1b) ([bảng](inline-field.md)) | Figma | Select, Color picker, Button utility | Sau |
| (không có) | Editable heading | Inline edit title, Editable title | Editable heading 18559:306234 | `EditableHeading` | size 3, state 4 | Đã có | Lúc kiểm kê gộp vào Blocks Inline edit; có API riêng (lưu, huỷ, level) nên thành component (A1b) ([bảng](editable-heading.md)) | Figma | không | Sau |
| (không có) | Requirement list | Checklist, Password requirements | Requirement list 18559:306159, .Requirement item 18559:306156 | `RequirementList`, `RequirementItem` | size 2, status 3 | Đã có | Lúc kiểm kê để Blocks; có vai trò riêng (ul aria-live, trạng thái đọc bằng chữ) nên thành component (A1b) ([bảng](requirement-list.md)) | Figma | không | Sau |
| (không có) | Color input | | 18559:306955 | `ColorInput` | size 4 | gộp | Input có ô màu ở đầu: Input group. Code 17/12/2026 (Claude tự duyệt theo A13): file registry riêng `ColorInput` dựng trên Input group (có hành vi mở Color picker, kiểm mã hex); tài liệu là mục Color input ở trang Input group | Figma | Input group | Đã có |
| Native Select | Native select | | không có | `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup` | không | thiếu | Rẻ, dùng lại style Select | sc | Select (style) | Đã có |
| Select | Select | Dropdown, Picker | Select 3281:377673 (336, type 7), Select menu 14500:40322 | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectItem` | size 4, type 7 | khớp | APG combobox (select-only) | sc, BUI, APG | Field, Popover |Đã có |
| (không có) | Select (biến thể) | Inline select, Compact select | Inline select 14485:92421, Compact select 14485:92143 | `SelectTrigger variant` | inline (size sm, md), compact (size xs, sm, md; type icon, basic) | gộp | Chỉ khác hình trigger (không viền, nhỏ): `variant` của SelectTrigger (17/12/2026, Claude tự duyệt theo A13); type country chờ bộ cờ | Luật gộp | Select | Đã có |
| (không có) | Input group addon select | Country select | Input type leading-dropdown, trailing-dropdown (Compact select for input 14485:92360 ở Archive từ 26/12/2026) | `InputGroupAddon` + `Select` | | gộp | Select đặt trong Input group (mã nước, đơn vị): đã có ở mục Dropdown trang Input group (#77) | sc Input group | Input group, Select | Đã có |
| Combobox | Combobox | Autocomplete | Combobox 16826:15221 (88, multiple 2) | `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxEmpty`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxValue` | multiple, size 4 | khớp | APG Combobox | APG, sc, BUI | Input, Popover, Tag | Đã có |
| (không có) | Combobox multiple | Multi-select | Multi-select 12206:577041 (60) | | | trùng | Multi-select có ô tìm và empty: cùng role combobox với Combobox `multiple` | APG Combobox | Combobox | Đã có |
| Checkbox | Checkbox | | Checkbox 1097:63652 (189) | `Checkbox` | checked, indeterminate, size 3 | khớp | APG Checkbox | APG, sc | Field | Đã có |
| (không có) | Checkbox group | | Checkbox group 17010:1050 | `CheckboxGroup` | orientation 2 | khớp | BUI có CheckboxGroup; sc làm bằng FieldSet | BUI | Checkbox, Field | Đã có |
| Radio Group | Radio group | Radio | Radio 16736:120066 (126), Radio group 17010:4043 | `RadioGroup`, `RadioGroupItem` | size 3 | đổi tên | Tên pattern APG là Radio group; Figma "Radio" giữ làm tên phần con (item) | APG, sc | Field |Đã có |
| Switch | Switch | Toggle switch | Switch 1102:4208 (378) | `Switch` | type 3, size 3 | khớp | APG Switch | APG, sc | Field |Đã có |
| (Field: Choice Card) | Choice card | Checkbox card, Radio card, Switch card, Selectable card | Checkbox card 16799:809, Radio card 124:2838, Switch card 17128:16341, 2 set card group | `ChoiceCard` | type 5 (icon, avatar...) | gộp | sc dựng bằng Field quanh Checkbox, Radio; ba set Figma chỉ khác control bên trong: một `ChoiceCard` nhận control (17/12/2026, Claude tự duyệt theo A13: gói thành component có trang riêng thay vì chỉ mục trong docs Field) | sc Field (Choice Card) | Field, Checkbox, Radio group, Switch | Đã có |
| Slider | Slider | Range | Slider 1086:534 (72) | `Slider` | mode 2, style 2 | khớp | APG Slider | APG, sc | Field | Đã có |
| (không có) | Slider field | Scrubber, Number slider, Drag input | Slider field 18752:600 | `SliderField` | size 4, tone 2 | tách | Không phải Field + Slider như ghi lúc kiểm kê: một ô vừa kéo (role slider) vừa gõ số (textbox), API khác Slider nên tách (A1b). Claude tự duyệt theo A13, 17/12/2026 | Figma, BUI | Slider | Đã có |
| (không có) | Rating | Rate, Star rating | Rating 16521:35559, Rating input 17170:2761, Rating field 18769:2614, Rating scale 17170:1086 | `Rating` | type 2, size 3 | gộp | Rating input là Rating không `readOnly`; Rating field là Field + Rating. Rating scale (NPS 0 đến 10) khác API: Radio group dạng thang. Code 17/12/2026 (Claude tự duyệt theo A13): `Rating` (hiển thị, role img) và `RatingInput` (role radiogroup) tách vì khác vai trò ARIA; Rating field là Field + RatingInput; Rating scale là `RatingScale` | Ant Rate, MUI Rating | Radio group | Đã có |
| (không có) | Segmented control | Segmented button | Segmented control 18271:273, item 15671:161 | `SegmentedControl`, `SegmentedControlItem` | size 4, type 3 | khớp | Chọn một (role radiogroup); khác Toggle group (aria-pressed). Docs có mục so sánh | HIG, M3 Segmented button, Ant Segmented | Radio group (hành vi) | Đã có |
| Date Picker | Date picker | | Date picker dropdown 1150:16803, modal 1547:269867, sheet 19029:15585 | (ghép) `Popover` + `Calendar` | open, type 3 | gộp | Ba set chỉ khác khung chứa (popover, dialog, sheet): một Date picker, khung theo màn hình. Code 21/12/2026 (Claude tự duyệt theo A13): khung Popover, mode single, range, preset; modal, sheet sau | sc (pattern), M3 Date picker | Calendar, Popover, Dialog | Đã có |
| Calendar | Calendar | Date grid | không publish riêng (nằm trong Date picker: .Date picker calendar 19019:23156); Month year selector 14008:26063 | `Calendar` | range, multiple | thiếu | Lưới chọn ngày như sc. Tên "Calendar" trong Figma đang dùng cho lịch sự kiện (xem dòng dưới). Code 21/12/2026 (Claude tự duyệt theo A13): tự dựng theo APG, không thêm react-day-picker; mode single, range; chưa có multiple | sc, APG Date picker dialog grid | Button | Đã có |
| (không có) | Event calendar | Scheduler, Big calendar | Calendar 8022:24550 (events, aside, type 4) | | type 4 | đổi tên | Lịch sự kiện (tháng, tuần, ngày) khác hẳn lưới chọn ngày: đổi tên để không trùng Calendar | FullCalendar, Figma | Calendar | Đã có |
| (không có) | Date input | Date field | Date input 16821:13235 (80) | `DateInput` | mode 2, size 4 | khớp | Ô nhập ngày. Code 21/12/2026 (Claude tự duyệt theo A13): một textbox MM/DD/YYYY tự chèn "/" theo dòng A11y của Figma, không chia spinbutton từng đoạn | React Aria DateField | Input | Đã có |
| (không có) | Time picker | Time input | Time picker 17010:24086 | `TimePicker` | size 3 | khớp | Code 17/12/2026 (Claude tự duyệt theo A13): ô dùng hình Select, menu Base UI Popover, giá trị "HH:mm" | M3 Time picker | Select | Đã có |
| (không có) | Time slot | Time slot button, Appointment slot | Time slot 19059:58, .Time slot group 19061:1446 | `TimeSlot`, `TimeSlotGroup` | size 2, selected, state 4; group type 2 | Đã có | Lúc kiểm kê để Blocks Schedule; ô giờ là radio dùng lại nhiều nơi nên thành component (A1b); Time slot picker là ví dụ ghép ([bảng](time-slot.md)) | Figma | không | Sau |
| (không có) | Time slot picker | Appointment picker, Booking slots | Time slot picker 19064:1979 | `TimeSlotPicker` | breakpoint 2 | Đã có | Lúc kiểm kê để Blocks Schedule; dùng lại nhiều nơi (đặt hẹn, Date picker available-times) và có API riêng (slots, value) nên thành component (A1b, Claude tự duyệt theo A13 21/12/2026) ([bảng](time-slot-picker.md)) | Figma | Time slot | Đã có |
| (không có) | Day planner | Agenda timeline, Schedule list | Day planner 19064:3355, .Schedule event card, .Schedule hour label | `DayPlanner` | breakpoint 2 | Đã có | Lúc kiểm kê để Blocks Schedule; có API riêng (events, date, eventActions) và khác Event calendar (thẻ đọc nhanh, không lưới) nên thành component (A1b, Claude tự duyệt theo A13 21/12/2026) ([bảng](day-planner.md)) | Figma | Avatar group, Icon button | Đã có |
| (không có) | Resource schedule | Resource timeline, Scheduler resource view, Room booking | Resource schedule 19062:2215, .Schedule resource | `ResourceSchedule` | scale 2, breakpoint 2 | Đã có | Lúc kiểm kê để Blocks Schedule; có API riêng (resources, events, scale) nên thành component (A1b, Claude tự duyệt theo A13 21/12/2026) ([bảng](resource-schedule.md)) | Figma, FullCalendar | Avatar | Đã có |
| (không có) | Gantt chart | Project timeline, Roadmap chart, Gantt | Gantt chart 19085:3999, .Gantt row label, .Gantt bar | `GanttChart` | breakpoint 2; bar task, summary, milestone; row label group, task | Đã có | Lúc kiểm kê để Blocks Schedule (trang Schedule còn mỗi set này); có API riêng (tasks lồng nhóm, weeks, expanded) nên thành component (A1b, Claude tự duyệt theo A13 21/12/2026) ([bảng](gantt-chart.md)) | Figma, Atlassian, Ant Design Pro | Avatar | Đã có |
| (không có) | Color picker | | Color picker 12423:52680, dropdown, modal, Color swatch | `ColorPicker`, `ColorSwatch`, `ColorSwatchRow`, `ColorPickerPopover` (dropdown), `ColorPickerModal`, `GradientPicker`, `ImageFillPicker`, `FillPicker`, `FillPickerPopover`, `FillView` | type 12 | khớp | Riêng Healing; dropdown, modal là khung chứa (gộp như Date picker). Tự dựng không thêm thư viện; từ 24/12/2026 đủ 12 type, có gradient và ảnh ([bảng](color-picker.md)) | Ant ColorPicker, ADS | Popover, Slider | Đã có |
| (không có) | Color swatch group | Color selector, Swatch picker | Color swatch group 18862:8404 | `ColorSwatchGroup`, `ColorSwatchGroupItem` | size 3, invalid | Đã có | Hàng ô màu chọn một trên form, khác Color picker (popover); radiogroup có nhãn, gợi ý ([bảng](color-swatch-group.md)) | Figma (Zen DS Color-Selector) | Color picker (ColorSwatch), Label | Sau |
| (không có) | File upload | Dropzone, File input | File upload 1175:101149, File upload item 1175:100366 | `FileUploadDropzone`, `FileUploadList`, `FileUploadItem` | type 2, status 3 | khớp | Image upload tách riêng (một ảnh, không dropzone); File upload item gần sc Attachment (xem dòng AI) | Ant Upload, ADS | Button, Progress | Đã có |
| (không có) | Image upload | Avatar upload, Logo upload, Profile photo | Image upload 13781:94629 | `ImageUpload` | alignment 2, status 4 | Đã có | Lúc kiểm kê là variant của File upload; khác API (một ảnh có xem trước, nút Upload, Remove, không dropzone) nên tách (A1b) ([bảng](image-upload.md)) | Figma | Avatar, Button | Sau |
| (không có) | Rich text editor | Text editor, WYSIWYG | Text editor 9292:559325, toolbar, floating toolbar, Text editor icon | `RichTextEditor`, `useRichTextEditor` | toolbar fixed, floating; size 2 | khớp | "Text editor" dễ nhầm với Textarea; "Rich text editor" là tên phổ biến | Ant (không), ADS Editor, Tiptap | Toolbar, Field, Select, Menu, Popover, Tiptap | Đã có |
| (không có) | Tag | Removable chip | Tag 3307:417515 (189), Tag group 18599:28802 | `Tag`, `TagGroup` | size 3, icon 5, action 3 | khớp | Có nút xoá (button bên trong); khác Badge (tĩnh) và Chip (chọn được) | ADS Tag, Ant Tag, React Aria TagGroup | Badge (hình), Icon button | Đã có |
| (không có) | Chip | Filter chip, Choice chip | Chip 13696:6812 (400), Chip group 18142:3093 | `Chip`, `ChipGroup` | type 5, selected, size 4 | khớp | Chip chọn được (aria-pressed hoặc checkbox) | M3 Chip | Toggle | Đã có |
| (không có) | Chip (biến thể) | Suggestion chip, Dropdown chip | Suggestion chip 18366:7898, Dropdown chip 18124:19586 | `SuggestionChip`, `DropdownChip` | type gray, white; selected, count, clear | tách | Cùng file chip.tsx nhưng component riêng vì khác vai trò ARIA: Suggestion là button thường, Dropdown là button mở menu (Chip là toggle) (17/12/2026, Claude tự duyệt theo A13) | M3 Chip (assist, filter, suggestion) | Chip, Menu | Đã có |
| (không có) | Chip (filter) | Filter chip | Filter chip 13788:9426 (trang Filter) | `DropdownChip` | | trùng | Trùng Dropdown chip (open, selected): dùng DropdownChip | Figma | Chip | Đã có |

## 4. Navigation

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Sidebar | Sidebar | Side navigation, Navigation rail | Sidebar navigation 18273:24635 (type 6), Nav item 1152:89220, Nav sub item, Nav section header, Nav item (vertical), Nav button, Nav item dropdown | `Sidebar`, `SidebarProvider`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarFooter`, `SidebarTrigger` | type 6, style 2 | đổi tên | Tên sc; Nav item các loại thành phần con SidebarMenu* (17/12/2026, Claude tự duyệt theo A13); Nav item (vertical) là `SidebarRailButton`, Nav item dropdown là Collapsible cùng `SidebarMenuButton`; dual-tier, workspace là Blocks | sc | Button, Collapsible, Tooltip, Drawer | Đã có |
| Navigation Menu | Navigation menu | Mega menu, Header navigation | Header navigation 18266:7342 (type 4) | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink` | | tách | Header navigation trong Figma là cả thanh đầu trang (logo, nút, menu mobile): phần menu liên kết là Navigation menu; phần còn lại là Blocks (App header, Website header). Nav button, Dropdown header navigation button: variant app, website; Nav menu item: NavigationMenuLink trong panel (17/12/2026, Claude tự duyệt theo A13) | sc, BUI, APG Disclosure navigation | Popover, Link | Đã có |
| Menubar | Menubar | | Menubar 17018:4362, Menubar item 17018:4339 | `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarGroup`, `MenubarSeparator`, `MenubarShortcut` | size 2 | khớp | APG Menubar. Code 17/12/2026 (Claude tự duyệt theo A13): size sm, md; menu dùng chung phần con Menu | APG, sc | Menu | Đã có |
| Tabs | Tabs | Tab list, Tab bar | Tab list 1118:69893 (96), Tab list (vertical) 1397:9880, Tab item 43:2412 (378), Tab divider 18257:18433 | `Tabs`, `TabsList`, `TabsTrigger`, `TabsBadge`, `TabsSeparator`, `TabsContent` | type 6, size 3, orientation | đổi tên | Tên pattern APG là Tabs; Tab list (vertical) là `orientation` (gộp) | APG Tabs, sc, M3, Ant | không | Đã có |
| Breadcrumb | Breadcrumb | Breadcrumbs | Breadcrumbs 18272:392, Breadcrumb item 18272:898 | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`, `BreadcrumbDropdown`, `BreadcrumbBack` | type 4 | đổi tên | APG và sc số ít | APG Breadcrumb, sc, Ant | Link, Menu | Đã có |
| Pagination | Pagination | | Pagination 1115:68622 (52), Pagination compact 18798:1694, Pagination item 18798:1320 | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, `PaginationFirst`, `PaginationLast`, `PaginationDetails` | type 10, shape 2; PaginationContent variant default, group | khớp | Pagination compact là variant (gộp) | sc, Ant | Button | Đã có |
| (không có) | Carousel indicators | Pagination dots | Pagination dot group 1111:38, Pagination dot indicator 1111:1 | | style 2 | gộp | Chấm chuyển slide là phần con của Carousel (APG Carousel "slide picker"), không phải phân trang | APG Carousel | Carousel | Đã có |
| (không có) | Steps | Stepper, Progress steps, Wizard | Progress steps 16828:2473 (layout 6), Progress step icon, Progress step, Progress step connector | `Steps`, `Step` | layout 6, type 5 | đổi tên | "Stepper" ở HIG là nút tăng giảm số: dễ nhầm. "Steps" (Ant) ngắn, đúng nghĩa | Ant Steps, M2 Stepper | Progress | Đã có |
| (không có) | Tree view | Tree | Tree view 12451:566966 | `TreeView`, `TreeViewItem` | type 2 | khớp | APG Tree view. Code 17/12/2026 (Claude tự duyệt theo A13): tự dựng (Base UI chưa có Tree). Chuyển chỗ 24/12/2026: `onMove`, kéo tay kéo, Alt cùng phím mũi tên, menu của tay kéo; không thêm thư viện | APG | Collapsible | Đã có |
| (không có) | App bar | Navigation bar, Top app bar, Header mobile | Navigation bar 14391:111 (50), Top app bar 16516:663 (8) | `AppBar` | platform 2, variant 7, material 6 | gộp | Thanh đầu màn hình di động iOS và Android: cùng vai trò, khác hình thức (A1b). Code 18/12/2026 (Claude tự duyệt theo A13) | HIG Navigation bar, M3 Top app bar | Icon button | Đã có |
| (không có) | Tab bar | Bottom navigation, Navigation bar (M3) | Tab bar 18223:509, Tab bar item 14707:1329 | `TabBar`, `TabBarItem` | platform 2, layout 2, material 2, itemStyle 3, tone 2 | khớp | Điều hướng đáy màn hình di động (nav + liên kết, không phải tablist). Code 18/12/2026 (Claude tự duyệt theo A13); Tab bar item là phần con | HIG Tab bar, M3 Navigation bar | Count badge, Dot, FAB | Đã có |

## 5. Data display

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Avatar | Avatar | | Avatar 14237:8818 (220), Avatar status bottom, Avatar status top, Avatar status icon, Avatar empty icon, Avatar profile photo | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarBadge` | content 3, size 11, shape 2, color 8 | gộp | Ba set status thành `AvatarBadge` (như sc); empty icon là `AvatarFallback`; profile photo là size lớn | sc, BUI | Dot |Đã có |
| (Avatar: AvatarGroup) | Avatar group | | Avatar group 18277:57803, Compact avatar group 14237:11729 | `AvatarGroup`, `AvatarGroupCount`, `AvatarGroupAdd` | size 3, variant 2, stroke | gộp | sc đặt trong Avatar; Healing tách file (cài riêng, cần Tooltip); Compact là variant | sc | Avatar | Đã có |
| (không có) | Avatar label | User, Avatar with text | Avatar label group 82:2793 | | size 3 | Blocks | Avatar + tên + phụ đề: ghép bằng List (Item), mẫu ở trang Avatar | sc Item | Avatar, List | Đã có |
| Badge | Badge | Tag, Label, Pill | Badge 1046:3819 (1.530) | `Badge` | type 6, color 12, size 3 | khớp | Đã Stable | sc | Dot | Đã có |
| (không có) | Badge group | Announcement, Pill link | Badge group 1046:8088 | `BadgeGroup` | | khớp | Đã Stable, riêng Healing (tách dòng 13/12/2026 để mỗi component có alias riêng) | Figma | Badge | Đã có |
| (không có) | Badge duo | Split badge, Shield | Badge duo 13866:11440 | `BadgeDuo` | | khớp | Đã Stable, riêng Healing (tách dòng 13/12/2026 để mỗi component có alias riêng) | Figma | Badge | Đã có |
| (không có) | Dot | Status dot, Indicator | Dot 17189:48207, .Dot 1046:12310 | `Dot` | | khớp | Đã Stable, riêng Healing (tách dòng 13/12/2026 để mỗi component có alias riêng) | Figma | Badge | Đã có |
| (không có) | Count badge | Notification badge, Counter | Count badge 18532:4469 | `CountBadge` | | khớp | Đã Stable, riêng Healing (tách dòng 13/12/2026 để mỗi component có alias riêng) | Figma | Badge | Đã có |
| (không có) | Status badge |  | Status badge 18532:4451 | `StatusBadge` | | khớp | Đã Stable, riêng Healing (tách dòng 13/12/2026 để mỗi component có alias riêng) | Figma | Badge | Đã có |
| Table | Table | | Table 1227:110587 (example 4), Table cell 1222:107305 (225), Table header cell, Table cell lead action | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `TableFooter` | size 3, rowStyle 2 | khớp | Bảng tĩnh như sc; sửa tại ô là Table cell editor | sc, HTML | Checkbox | Đã có |
| (không có) | Table cell editor | Editable cell, Editable table | Table cell editor 13806:22078 (75) | `TableGrid`, `TableCellInput`, `TableCellEditor`, `TableCellTrigger` | type 5, size 3 | tách | Bảng sửa ngay tại ô, đi bằng phím mũi tên theo mẫu Grid của APG; tách khỏi Table để bảng chỉ xem không phải tải phần này (24/12/2026, Claude tự duyệt theo A13, [bảng](table-cell-editor.md)) | Figma, APG Grid | Table, Tooltip | Đã có |
| Data Table | Data table | Data grid | Table (example), Table cell editor | block `data-table-01` đến `05` | | Blocks | sc đặt Data Table là hướng dẫn ghép, không phải component. Không dùng TanStack Table: phần sắp xếp, lọc, chọn, phân trang là một hook trong block, thay được bằng dữ liệu máy chủ hoặc thư viện khác | sc | Table, Checkbox, Menu, Pagination | Đã có |
| Item | List | Item, List item, Row | List item 15672:121 (32), Cell 15679:93 (mobile), Cell group, Cell swipe actions | `List`, `ListItem`, `ListItemMedia`, `ListItemContent`, `ListItemTitle`, `ListItemDescription`, `ListItemValue`, `ListItemActions` | lines 2, size 2 | đổi tên | sc gọi Item; M3, Ant, HIG đều gọi List: luật 2. "Item" quá chung chung khi tìm. Cell (iOS) gộp vào | M3 List, Ant List, HIG List | Avatar, Separator | Đã có |
| (không có) | Content label | Content card, Media object | Content label 17187:320 | `ContentLabel` | size 2, container 2 | Đã có | Khối tĩnh (leading, tiêu đề, mô tả, trailing), khác List item bấm được nên tách (A1b); lúc kiểm kê gộp vào List ([bảng](content-label.md)) | Figma, sc Item | Featured icon, Badge, Close button | Sau |
| (không có) | Description list | Key value list | Description list 17013:295, item 17013:204 | `DescriptionList`, `DescriptionListItem` | layout 4, size 2, emphasis | khớp | HTML `dl`; Ant Descriptions | HTML, Ant | không | Đã có |
| Kbd | Kbd | Keyboard key, Shortcut | Kbd 16465:4201 | `Kbd`, `KbdGroup` | size 2 | khớp | | sc, HTML | không | Đã có |
| Code Block | Code block | Code snippet | Code snippet 1234:243 (type 3) | `CodeBlock`, `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockActions`, `CodeBlockCopyButton`, `CodeBlockContent`, `CodeBlockLine`, `CodeBlockFooter` | type 3 | đổi tên | sc, ADS cùng gọi Code block | sc, ADS | Tabs, Icon button | Đã có |
| (không có) | Meter | Gauge | Meter 17072:2931 | `Meter` | size 3, type 2 | tách | APG Meter (role meter) khác Progress (progressbar): giá trị đo, không phải tiến độ. BUI có Meter. Code: hình bán nguyệt theo Figma, zones là prop (17/12/2026, Claude tự duyệt theo A13); shape bar là thanh ngang cho dung lượng, hạn mức (24/12/2026); Activity gauge ở mục 17 | APG Meter, BUI | không | Đã có |
| (không có) | Metric | Stat, Statistic, KPI | Metric 19005:2682, Metric item 1560:266217, Metric trend 1563:260319, Metric card 19005:4107 | `Metric`, `MetricTrend` | size 5 | khớp | Metric card là block metric-card-01 đến 09 (Card + Metric); Metric item là mẫu cũ cùng vai trò, không dựng riêng. Code 17/12/2026 (Claude tự duyệt theo A13): các bật tắt Figma thành prop có nội dung | Tremor, Ant Statistic | Badge | Đã có |
| (không có) | Timeline | Activity feed | Timeline 17018:2422, Timeline item, Activity feed 1254:128631 | `Timeline`, `TimelineItem` | orientation 2, status 4 | khớp | Activity feed là block activity-feed-01 đến 03 (danh sách có ảnh đại diện, tệp, tin nhắn), khác Timeline ở chỗ không có mốc trạng thái. Code 17/12/2026 (Claude tự duyệt theo A13): thêm `TimelineMarker` | Ant Timeline | Avatar | Đã có |
| Message | Message | | Message 1242:996 | `Message`, `MessageReply`, `MessageActions`, `MessageAction`, `MessageFile`, `MessageAudio`, `MessageImage`, `MessageVideo`, `MessageLinkCard`, `MessageLinkPreview`, `MessageLink` | type 9, sent | Đã có | Chat dạng dòng; avatar, tên, giờ, trạng thái, cảm xúc là prop ([bảng](message.md)) | sc | Avatar, Bubble | Sau |
| Bubble | Bubble | Message bubble | Message bubble 18388:4346, Message group 18390:4214, Reaction button 1244:298, Reaction picker 18387:3930 | `Bubble`, `BubbleGroup`, `BubbleReactions`, `BubbleReaction`, `BubbleReactionPicker`, `BubbleReactionPickerItem` | type 3, position 4 | Đã có | Tên sc; reaction là `BubbleReactions`; không có `BubbleContent` vì nội dung là children; Message group là `BubbleGroup` (name, avatar, status) ([bảng](bubble.md)) | sc | Toggle | Sau |
| Message Scroller | Message scroller | | không có | `MessageScroller` và phần con, `useMessageScroller`, `useMessageScrollerVisibility` | | thiếu | Hành vi cuộn chat; không cần Figma. Code 21/12/2026, làm lại 25/12/2026 (Claude tự duyệt theo A13): tự dựng, không thêm gói @shadcn/react | sc | Scroll area | Đã có |
| Marker | Marker | System message | không có (Message type có "system"?) | `Marker`, `MarkerIcon`, `MarkerContent` | | thiếu | Dòng trạng thái giữa hội thoại. Code 21/12/2026 (Claude tự duyệt theo A13): như shadcn, màu theo token | sc | Separator | Đã có |
| (không có) | Message call, Message media grid, Message action, Conversation item | | 18388:4079, 18388:4099, 9206:602532, 18390:4738 | | | Blocks | Là phần con của block chat-01 (hộp thư: cuộc gọi, lưới ảnh, mục hội thoại, ô soạn) và chat-03 (ô trả lời đủ công cụ); chat-02 là khung hỗ trợ mở từ nút nổi | Figma | Bubble, Message scroller, Prompt input | Đã có |
| (không có) | Filter bar, Filter dropdown menu, Filter drawer, Filter switch | | trang Filter (5 set) | | | Blocks | Ghép Combobox, Date picker, Tabs, Popover, Drawer: block filter-bar-01 đến 08 (menu và ngăn lọc là phần dùng chung trong filter-bar-01). Filter switch ngừng dùng ở Figma: Segmented control | Figma | Chip, Menu, Drawer | Đã có |

## 6. Feedback

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Alert | Alert | Callout, Inline message | Alert 1130:81134 (intent 5, layout 2) | `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction` | intent 5, style 2, layout 2 | khớp | APG Alert | APG, sc | Featured icon, Button | Đã có |
| (không có) | Alert (banner) | System banner, Banner | System banner 13776:57442 (100) | `Alert layout="banner"` | variant filled, dark, light, lighter, stroke; size sm, md | trùng | Cùng vai trò Alert: gộp thành `layout="banner"` (17/12/2026, Claude tự duyệt theo A13) | M3 Banner, ADS Banner | Alert | Đã có |
| (không có) | Promo banner | Announcement bar | Promo banner 1130:89371 | | type 4 | Blocks | Marketing: block promo-banner-01 đến 04 | Figma | Button | Đã có |
| Toast | Toast | Sonner, Snackbar, Notification | Toast 13766:2045 (60), Notification 1135:618, Snackbar 17018:7843 (mobile) | `Toaster`, `toast()`, `toast.notification()`, `NotificationView`, `toast.snackbar()`, `SnackbarView` | intent 5, style 4, size 3 | gộp | Notification (có ảnh, nút) và Snackbar cùng vai trò toast (role status): variant | sc (Sonner), M3 Snackbar | Button | Đã có |
| Progress | Progress | Progress bar, Progress circle | Progress bar 1085:57382 (60), Progress circle 1084:2717 (55) | `Progress` (label, labelPosition) | shape (bar, circle), size, tone 5 | đổi tên, gộp | APG progressbar, sc Progress; bar và circle chỉ khác hình: variant | APG, sc, M3 (linear, circular) | không | Đã có |
| Spinner | Spinner | Loading indicator, Loader | Loading indicator 1192:610 (style 3), Button loading icon 8993:429278 | `Spinner` | style 3, size 4 | đổi tên | sc, ADS, Polaris cùng gọi Spinner | sc, ADS | không | Đã có (Aligned) |
| Skeleton | Skeleton | Placeholder | Skeleton 15674:50, Skeleton text 18851:201, Skeleton pattern 15674:74 | `Skeleton`, `SkeletonText` | shape 5 | gộp | Skeleton text là ghép nhiều dòng; Skeleton pattern là Blocks | sc | không | Đã có |
| Empty | Empty state | Empty, Zero state | Empty state 1182:317 (72) | `EmptyState`, `EmptyStateHeader`, `EmptyStateMedia`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateContent` | icon 5, size 3 | khớp | Khác sc có lý do: "Empty" là tính từ, khó hiểu khi tìm; ADS, Polaris, Carbon dùng "Empty state" | ADS, Polaris, Carbon | Featured icon, Button | Đã có |
| (không có) | Illustration | Spot illustration | Illustration 1182:1085, Spot illustration 13685:6920 | | | thừa | Asset hình | Figma | | Sau |

## 7. Overlays

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Dialog | Dialog | Modal | Modal 15547:11590, Base modal 18924:12587, Modal header 13966:13708, Modal footer 13966:13772, Mobile footer 14411:16140 | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | size 4 | đổi tên | APG Dialog (Modal), sc, BUI, M3 đều gọi Dialog; Mobile dialog là responsive (gộp) | APG, sc, M3 | Button, Close button |Đã có |
| Alert Dialog | Alert dialog | Confirm dialog, Status modal | Status modal 13966:13808 (type 5), Mobile dialog 18924:12955 (alignment mobile-stacked, mobile-inline; role alertdialog theo A11y của Figma) | `AlertDialog` và phần con như Dialog, `AlertDialogAction`, `AlertDialogCancel` | type 5 | đổi tên | APG Alert dialog (role alertdialog): khác Dialog về ARIA nên tách component | APG, sc | Dialog, Featured icon | Đã có |
| Sheet, Drawer | Drawer | Sheet, Side sheet, Bottom sheet, Offcanvas | Drawer 17022:6965 (type 3), Drawer header, Drawer footer, Bottom sheet 18103:549, Bottom sheet with overlay, Action sheet 16508:83 | `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerFooter`, `DrawerClose`, `DrawerHeaderIcon`, `DrawerFooterLeading`, `DrawerPanel`, `DrawerActionGroup`, `DrawerActionItem`, `DrawerCancel` | side 4, size 3 | gộp | sc có cả Sheet (cạnh) và Drawer (đáy, kéo) chỉ vì hai thư viện; cùng role dialog, khác vị trí: một Drawer có `side`, đáy thêm kéo để đóng. Tên Drawer: Ant, ADS, M3 (navigation drawer) | Ant Drawer, ADS Drawer, BUI Drawer | Dialog | Đã có |
| Dropdown Menu | Menu | Dropdown menu, Action menu | Dropdown menu 18279:2654 (type 6), Dropdown menu item 11546:537565, Dropdown menu header 3281:382878, Menu slot, Mobile dropdown menu item | `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuGroup`, `MenuLabel`, `MenuHeader`, `MenuAccountItem`, `MenuSeparator`, `MenuShortcut`, `MenuSub` | type 6 | đổi tên | APG Menu Button; BUI, M3, HIG đều gọi Menu (luật 1). Khác sc (DropdownMenu): ghi trong docs. Dropdown account list item là Blocks | APG, BUI, M3, HIG | Popover (vị trí), Kbd |Đã có |
| Context Menu | Context menu | Right-click menu | Context menu 11547:540792, Mobile context menu 18266:338 | `ContextMenu` và phần con như Menu | type 2 | khớp | Mobile là variant (gộp) | sc, BUI | Menu |Đã có |
| Popover | Popover | | Popover 15676:183 (arrow 5) | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription` | arrow 5 | khớp | | sc, BUI | không |Đã có |
| Hover Card | Hover card | Preview card | không có | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` | | thiếu | BUI gọi Preview Card; giữ tên sc vì dễ hiểu. Code 17/12/2026 (Claude tự duyệt theo A13): khung hình Popover | sc | Popover | Đã có |
| Tooltip | Tooltip | | Tooltip 1052:489 (54) | `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` | arrow 9, style 3 | khớp | APG Tooltip | APG, sc | Kbd |Đã có |
| (không có) | Help icon | Info tip, Toggletip | Help icon 1054:13 (42) | `ButtonUtility` 4xs + `Popover` | | gộp | ButtonUtility 4xs tertiary + Popover có `openOnHover` (nội dung dài, có link thì bỏ, thành Toggletip): mục Help icon và Toggletip trang Tooltip (17/12/2026, đổi từ Tooltip ngày 26/12/2026 vì Tooltip không mở bằng chạm; Claude tự duyệt theo A13) | Carbon Toggletip, Base UI Infotip | Button utility, Popover | Đã có |
| (không có) | Tour | Coachmark, Spotlight, Onboarding tip | Coachmark 17018:4968 | `Tour`, `TourStep` | placement 4 | đổi tên | Ant gọi Tour, ADS gọi Spotlight; "Tour" dễ hiểu nhất. Đã duyệt đổi thành Tour (13/12/2026). Code 17/12/2026 (Claude tự duyệt theo A13): một component dữ liệu `steps`, dựng trên Base UI Popover | Ant Tour, ADS Spotlight | Popover, Button | Đã có |
| Command | Command menu | Command palette, Cmd+K | Command menu 3307:407570 (type 6) | `CommandMenu`, `CommandMenuInput`, `CommandMenuList`, `CommandMenuItem`, `CommandMenuGroup`, `CommandMenuEmpty`, `CommandMenuSeparator`, `CommandMenuCollection`, `CommandMenuFooter`, `CommandMenuDialog` | type 6 | khớp | Khác sc có lý do: "Command" một mình mơ hồ (lệnh, nút); chính mô tả sc cũng gọi "Command menu" | sc (mô tả), Figma | Dialog, Input, Kbd | Đã có |

## 8. Layout

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Card | Card | Panel, Tile | Card 16463:944 (style 5, size 4), Card header 1211:169 | `Card`, `CardHeader`, `CardHeading`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | style 5, size 4, selected | khớp | | sc, M3 | không | Đã có |
| Accordion | Accordion | | Accordion item 15669:185 (72), Accordion group 18842:532 | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | type 3, size 3 | đổi tên | APG Accordion; Figma "group" là Accordion, "item" là AccordionItem | APG, sc | Collapsible | Đã có |
| Collapsible | Collapsible | Disclosure | không có | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` | | thiếu | APG Disclosure; nền cho Accordion, Sidebar, Tree view; không cần hình riêng | APG, sc, BUI | không | Đã có |
| Separator | Separator | Divider, Rule | Separator 19170:207 (tone 4), Divider 1252:126874 (type 5) | `Separator` | orientation 2, tone 4, có nhãn | gộp | Hai set trùng vai trò role separator; Divider có chữ, nút là Separator có children | APG, sc | không | Đã có (Aligned) |
| Scroll Area | Scroll area | Scrollbar | Scrollbar 13845:91743 | `ScrollArea`, `ScrollBar` | style 2, size 3 | đổi tên | Figma chỉ có thanh cuộn (phần con); component là vùng cuộn như sc, BUI | sc, BUI | không | Đã có |
| Resizable | Resizable | Split pane, Splitter | Resizable handle 17018:4717 | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | orientation 2 | khớp | Figma có phần con handle. Code 17/12/2026 (Claude tự duyệt theo A13): tự dựng theo APG, không thêm react-resizable-panels. 25/12/2026: cỡ px, nhớ bố cục, menu của tay nắm | sc, APG Window splitter | Menu | Đã có |
| (không có) | Page header | Section header, Page heading, Page title | Page header 1239:122640 (12), Section header 1214:38 (12) | `PageHeader`, `SectionHeader` | size 2 (Section header) | gộp | Đầu trang (h1) và đầu khối (h2) cùng khung, khác cỡ chữ: một file hai export. Code 18/12/2026 (Claude tự duyệt theo A13); style banner-* là `cover`, `align` | Figma, Atlassian Page header | Button, Breadcrumb, Tabs | Đã có |
| (không có) | Section label, Section footer | | 5013:376534, 3275:372571 | | | Blocks | Ghép tiêu đề, nút: hai phần dùng chung của block form-section-01, 02 | Figma | Button | Đã có |
| (không có) | Toolbar | | (Text editor toolbar, Bulk action bar) | `Toolbar`, `ToolbarButton`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarLink` | variant plain, floating | thiếu | APG Toolbar (phím mũi tên); cần cho Text editor, Bulk action bar. sc không có, BUI có. Code 17/12/2026 (Claude tự duyệt theo A13): nút theo Rich text editor icon, floating theo floating toolbar | APG, BUI | Toggle, Button | Đã có |

## 9. Media

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Aspect Ratio | Aspect ratio | Image ratio | Image ratio 15237:8467 (ratio 6) | `AspectRatio` | ratio 6 | đổi tên | Tên CSS và sc | sc, CSS | không | Đã có |
| Carousel | Carousel | Slider (ảnh) | Carousel 17010:24574 (Carousel image 1253:237 ở Archive từ 26/12/2026) | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` | controls 3 | khớp | APG Carousel; thêm phần chấm (Carousel indicators). Code 17/12/2026 (Claude tự duyệt theo A13): CSS scroll-snap, không thêm Embla | APG, sc | Icon button | Đã có |
| (không có) | Video player | | Video player 9264:576771, Video action 13400:687, .Video action button, .Video actions bar | `VideoPlayer`, `VideoActionButton` | size 3 | khớp | Riêng Healing, ít dùng; thẻ video gốc, điều khiển tự dựng | Figma | Slider, Tooltip | Đã có |
| (không có) | Audio player | | Audio waveform 15448:12426 | `AudioPlayer`, `AudioWaveform`, `getAudioPeaks` | size 2, variant 2 | khớp | Riêng Healing; Figma chỉ có dạng sóng, phần còn lại dựng từ component có sẵn; thẻ audio gốc | Figma | Slider, Icon button | Đã có |
| (không có) | File type icon | File icon | File type icon 4916:411695 | `FileTypeIcon`, `getFileFormat` | variant 3, size 2 | khớp | 60 hình gộp thành format và glyph; đổi quyết định "asset" ngày 22/12/2026 (Linh giao Claude chọn) vì danh sách tệp, tải lên đều cần | Figma | (không) | Đã có |
| (không có) | Payment method icon | Payment icon | Payment method icon 1142:83268 | `PaymentMethodIcon` | method 2, size 2 | khớp | Chỉ hình trung tính, logo hãng truyền qua children (nhãn hiệu); đổi quyết định "asset" ngày 22/12/2026 | Figma | (không) | Đã có |

## 10. AI Elements (cụm riêng trên sidebar)

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| AI Elements: Message | Assistant message | AI message | Assistant message 18368:1931 (role 2), .Message branch 18367:1781 | `AssistantConversation`, `AssistantMessage`, `AssistantMessageActions`, `AssistantMessageAction`, `AssistantMessageBranch` | from 2, status 3 | Đã có | sc AI Elements "Message" trùng tên Message (chat người): giữ "Assistant message" cho rõ; Figma role thành `from` như AI Elements ([bảng](assistant-message.md)) | sc AI Elements | Message, Button utility, Toggle | Sau |
| AI Elements: Prompt Input | Prompt input | Chat input, Composer | Prompt input 17011:1433 (112), Prompt attachment 18365:906 | `PromptInput`, `PromptInputTextarea`, `PromptInputFooter`, `PromptInputTools`, `PromptInputButton`, `PromptInputAttachButton`, `PromptInputDictation`, `PromptInputSubmit` | layout 2, variant 4, size 2 | Đã có | Ghép như AI Elements; Toolbar gọi là Footer theo Figma; style đổi thành variant; đính kèm chờ gộp Attachment ([bảng](prompt-input.md)) | sc AI Elements, Figma | Icon button | Sau |
| Attachment | Attachment | File chip, Prompt attachment | Prompt attachment 18365:906 (File upload item 1175:100366 giữ ở File upload) | `Attachments`, `Attachment` | type 2 | trùng | Hai set Figma cùng vai trò; code 18/12/2026 (Claude tự duyệt theo A13): Attachment cho tệp đã chọn (không tiến độ), FileUploadItem đã Stable giữ cho danh sách đang tải | sc | Button utility | Đã có |
| AI Elements: Suggestion | Suggestion | Prompt suggestion | Suggestion chip 18366:7898, Assistant welcome 18369:1971 | | | gộp | Suggestion là Chip gửi prompt; Assistant welcome là block assistant-01 (canh giữa, cả trang) và assistant-02 (canh trái, bảng cạnh trang) | sc AI Elements | Chip | Đã có |
| AI Elements: 18 trang còn lại (Chain of thought, Chat, Checkpoint, Confirmation, Context, File tree, Inline citation, Model selector, Plan, Queue, Reasoning, Sources, Stack trace, Subagent, Task, Terminal, Test results, Tool), Trace, Questionnaire | (giữ tên sc) | | không có | | | Đã có | 18 trang là mẫu ghép như shadcn, không có gói riêng ([bảng](ai-elements.md)); Trace, Questionnaire là component cài được ([Trace](trace.md), [Questionnaire](questionnaire.md)). Code 22/12/2026 (Claude tự duyệt theo A13) | sc | Trace, Collapsible | Đã có |

## 11. Mobile (giai đoạn 5)

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| (không có) | Khung thiết bị | iPhone, Status bar, Keyboard | iPhone 17 14386:166580, Status bar 16500:100009, Keyboard 13227:4011 | | | thừa | Khung minh hoạ iOS, Android, không phải component web | HIG | | Không |
| (không có) | (gộp vào component web) | Bottom sheet, Action sheet, Snackbar, Mobile dialog, Mobile footer, Mobile context menu, Mobile dropdown menu item, Cell, Cell group, Cell swipe actions | 10 set | | | gộp | Đã ghi ở Drawer, Toast, Dialog, Context menu, Menu, List | | | Sau |

## 12. Blocks (pattern ghép)

| Nhóm Figma | Số set | Đề xuất | Lý do |
|---|---|---|---|
| 4 · Marketing blocks (Website header, Hero, Feature, Pricing, Testimonial, Social proof, Metrics, Team, Careers, Blog, Content, FAQ, CTA, Newsletter CTA, Contact, Footer) | 42 | Blocks: Marketing | Ghép nhiều component |
| 5 · App pages (Authentication, Error page, Email template, App shell, Dashboard page, Settings page) | 10 | Blocks: Application | Như sc Blocks (login, dashboard, sidebar). Bắt đầu 18/12/2026 (Claude tự duyệt theo A13): log-in-01 (Log in page type simple), rồi Sign up, Forgot password, Email verification, log-in-02 đến 04, not-found-01 (404 section simple-01, nhóm Error pages); app-shell-01, settings-01, dashboard-01 đến 03 xong 23/12/2026; cách làm ở `docs/blocks-plan.md` |
| Các dòng `Blocks` ở bảng trên | khoảng 40 | Blocks theo chức năng | Ghép |

## 13. Thừa (không sang code)

| Nhóm Figma | Số set | Ghi chú |
|---|---|---|
| 6 · Assets (Illustration, Background, Background gradient, Pattern, Mockup, Hand-drawn, QR code) | 30 | Asset hình; QR code có thể là component sau nếu cần |
| 7 · Utility (Design annotations, Annotation) | 14 | Chú thích tài liệu trong Figma |
| 7 · Landing page (Component & Assets) | 14 | Trang dựng sẵn |
| Icon, logo, flag (Foundations) | 17 | Asset; Featured icon vẫn là component |

## 14. Thiếu trong Figma so với shadcn (tổng hợp)

Calendar (lưới ngày, publish riêng), Collapsible, Hover card, Input group, Native select, Direction (không cần hình), Message scroller, Marker, Questionnaire, Trace, AI Elements (18). Thêm từ APG: Toolbar.

## 15. Trùng trong Figma (tổng hợp, không tự xoá)

| Cặp trùng | Đề xuất giữ |
|---|---|
| Divider và Separator | Separator (có nhãn) |
| System banner và Alert (full-width) | Alert |
| Toast, Notification, Snackbar | Toast |
| Multi-select và Combobox (multiple) | Combobox |
| Filter chip và Dropdown chip | Chip (trigger menu) |
| Prompt attachment và File upload item | Attachment |
| Activity feed và Timeline | Timeline (Activity feed là Blocks) |
| Button group item (`current`) và Segmented control | Segmented control |
| Button utility và Icon button (nhỏ) | Button utility (tách 17/12/2026: thang cỡ 20 đến 32 dưới control, ba hierarchy) |

## 16. Từ khoá theo việc (search, thêm 13/12/2026)

Người mới thường tìm theo việc cần làm, không theo tên component. Search Cmd+K đọc mục này (qua `pnpm mapping:build`); kết quả hiện "Dùng khi: …". Figma giữ cùng nội dung ở dòng "Từ khoá: …" trong description set (CS-038); sửa một bên thì sửa cả bên kia. Từ khoá viết thường, tiếng Việt có dấu và tiếng Anh; không cần lặp tên hay alias đã có ở bảng trên. Tên ở cột Component phải trùng tên Healing UI, sai thì `mapping:build` dừng.

| Component | Từ khoá |
|---|---|
| Accordion | câu hỏi thường gặp, faq, mở rộng nhiều mục |
| Alert | thông báo trong trang, cảnh báo, lỗi form |
| Alert dialog | xác nhận xoá, xác nhận, hỏi lại, confirm delete |
| Aspect ratio | tỉ lệ khung hình, 16:9, khung ảnh, ảnh vuông |
| Assistant message | AI chat bubble, chat turn, assistant response, prompt bubble, conversation message |
| Attachment | attachment chip, file chip, prompt attachment, tệp đính kèm, đính kèm file |
| Audio player | phát âm thanh, tin nhắn thoại, podcast, dạng sóng |
| File type icon | icon tệp, loại tệp, pdf, docx, đuôi tệp |
| Payment method icon | thẻ thanh toán, phương thức thanh toán, logo thẻ, visa |
| Avatar | ảnh đại diện, profile picture |
| Avatar group | thành viên, người tham gia, người xem, stacked avatars |
| Badge | nhãn, trạng thái ngắn, label nhỏ |
| Badge duo | nhãn và giá trị, phiên bản, độ phủ, coverage, version |
| Badge group | thông báo tính năng mới, what's new, cập nhật mới |
| Breadcrumb | đường dẫn trang, đang ở đâu |
| Bubble | chat bubble, message bubble, iMessage bubble, tapback, chat bubble group, message cluster, conversation thread |
| Button | nút, gửi, lưu, submit, call to action |
| Button group | nhóm nút, nút liền nhau, nút tăng giảm số lượng, phân trang, thao tác copy edit share |
| Button utility | nút công cụ, thanh công cụ, nút sao chép, toolbar button, nút icon nhỏ |
| Calendar | chọn ngày, lịch tháng |
| Card | thẻ, khối nội dung |
| Carousel | trình chiếu ảnh, slider ảnh, slideshow |
| Chart | biểu đồ, đồ thị, thống kê, dashboard, graph |
| Activity gauge | vòng tiến độ, vòng hoạt động, mục tiêu ngày, activity rings |
| Area chart | biểu đồ vùng, biểu đồ miền, xu hướng |
| Bar chart | biểu đồ cột, biểu đồ thanh, column chart |
| Bar list | danh sách xếp hạng, trang xem nhiều nhất, nguồn truy cập, top sources |
| Box plot | biểu đồ hộp, trung vị, tứ phân vị, ngoại lai |
| Bullet chart | so với mục tiêu, thực tế và kế hoạch, vùng đánh giá, target |
| Candlestick chart | biểu đồ nến, giá cổ phiếu, chứng khoán, tỉ giá |
| Category bar | thanh phân đoạn, phân bổ ngân sách, dung lượng lưu trữ, thang điểm |
| Chart card | thẻ biểu đồ, khung biểu đồ, thẻ dashboard, trạng thái tải biểu đồ |
| Combo chart | biểu đồ kết hợp, cột và đường, hai trục |
| Delta bar | mức tăng giảm, chênh lệch, so với kỳ trước, lệch so với mục tiêu |
| Donut chart | biểu đồ tròn, biểu đồ vòng, pie chart, tỉ trọng |
| Funnel chart | biểu đồ phễu, tỉ lệ chuyển đổi, conversion, bước rơi rụng |
| Heatmap | bản đồ nhiệt, giờ cao điểm, lịch hoạt động, theo giờ và ngày |
| Histogram | biểu đồ tần suất, phân bố, phân phối, khoảng giá trị |
| Line chart | biểu đồ đường, xu hướng, dự báo |
| Map chart | bản đồ, theo quốc gia, theo tỉnh thành, vị trí khách hàng |
| Radar chart | biểu đồ mạng nhện, so nhiều tiêu chí, đánh giá kỹ năng |
| Sankey chart | dòng chảy, luồng truy cập, dòng tiền, hành trình người dùng |
| Scatter chart | biểu đồ phân tán, tương quan, biểu đồ bong bóng |
| Spark chart | biểu đồ nhỏ, sparkline, biểu đồ mini |
| Tracker | uptime, lịch sử trạng thái, chấm công, lịch sử deploy |
| Treemap | bản đồ cây, cơ cấu, tỉ trọng nhiều mục, ngân sách theo mục |
| Waterfall chart | biểu đồ thác nước, lãi lỗ, tăng giảm từng khoản, dòng tiền |
| Checkbox | đánh dấu, đồng ý điều khoản, chọn nhiều |
| Checkbox group | chọn nhiều, danh sách checkbox, đánh dấu nhiều mục, multi select |
| Chip | lọc nhanh, bộ lọc, chọn nhanh, filter |
| Password input | ô mật khẩu, hiện mật khẩu, độ mạnh mật khẩu, password strength |
| Choice card | integration switch, settings card, toggle card, thẻ chọn, chọn gói, chọn phương án có mô tả, plan picker |
| Close button | nút đóng, nút X, đóng hộp thoại, dismiss |
| Code block | đoạn mã, hiển thị code, copy code |
| Color picker | chọn màu, bảng màu, mã màu hex, eyedropper |
| Combobox | tìm và chọn, chọn có gõ, gợi ý khi gõ |
| Command menu | bảng lệnh, command palette, phím tắt tìm |
| Context menu | chuột phải, right click |
| Count badge | số đếm, số thông báo chưa đọc |
| Date input | nhập ngày, ngày sinh, gõ ngày tháng, dd/mm/yyyy |
| Date picker | chọn ngày, ngày sinh, khoảng ngày, date range |
| Description list | thông tin chi tiết, nhãn và giá trị, thông số, tóm tắt đơn hàng, metadata |
| Dialog | hộp thoại, cửa sổ nổi, popup |
| Dot | status dot, color dot, bullet |
| Drawer | ngăn kéo, bảng trượt, bottom sheet, side panel |
| Empty state | không có dữ liệu, danh sách trống, no results |
| Event calendar | lịch sự kiện, lịch họp, lịch tuần, lịch tháng, đặt lịch, schedule |
| Featured icon | icon tile (Atlassian), theme icon (Mantine), icon container, icon badge, dock icon, icon nổi bật, khung icon |
| Field | ô form, nhãn và gợi ý, lỗi nhập, form field, field wrapper, form control |
| File upload | tải tệp lên, kéo thả tệp, dropzone |
| Hover card | xem trước khi rê chuột, preview |
| Icon button | nút icon, nút đóng, close |
| Icon button group | nhóm nút icon, cụm nút trên thanh điều hướng, thanh công cụ nổi, toolbar icon |
| Input | ô nhập, ô chữ, mật khẩu, email, text field, search field, ô tìm kiếm (type=search) |
| Input group | ô có icon, tiền tố, hậu tố, prefix, suffix, nút trong ô, hiện mật khẩu, nút xoá trong ô, đơn vị |
| Input OTP | mã xác thực, mã một lần, verification code |
| Kbd | phím tắt, keyboard shortcut, keyboard, shortcut, hotkey |
| Label | field label, option label, sublabel, optional, nhãn ô nhập, tên trường, trường bắt buộc |
| Link | liên kết, đường link |
| Native select | select gốc, menu hệ thống, ô chọn đơn giản |
| List | danh sách, dòng danh sách, hàng có hành động, danh sách cài đặt |
| Menu | menu thả xuống, thêm hành động, more actions |
| Menubar | thanh menu, menu file edit view, menu ứng dụng |
| Message | tin nhắn chat, hội thoại ai, messaging, chat feed, message row |
| Meter | đồng hồ đo, mức sử dụng, điểm sức khoẻ, vùng ngưỡng |
| Metric | con số quan trọng, chỉ số tăng giảm, số liệu tổng quan, dashboard |
| Navigation menu | menu điều hướng, mega menu, thanh menu web |
| Number input | ô số, tăng giảm số, number stepper, số lượng |
| Pagination | phân trang, trang sau, trang trước |
| Popover | khung nổi, bảng nổi, nội dung phụ |
| Progress | tiến độ, đang tải phần trăm, upload progress |
| Prompt input | ô chat, ô hỏi ai, gửi tin nhắn, chat input, composer, prompt field, AI input |
| Radio group | chọn một, lựa chọn duy nhất |
| Rating | đánh giá sao, chấm điểm, stars, star rating, đánh giá, sao |
| Resizable | kéo đổi kích thước, chia đôi màn hình, panel co giãn, split view |
| Rich text editor | soạn thảo, định dạng chữ, wysiwyg |
| Scroll area | thanh cuộn, cuộn nội dung, vùng cuộn |
| Segmented control | chuyển chế độ xem, nhóm nút chọn |
| Select | chọn từ danh sách, dropdown chọn |
| Separator | đường kẻ, chia cách, divider |
| Sidebar | thanh bên, điều hướng bên trái, side nav |
| Skeleton | khung chờ tải, placeholder đang tải |
| Skip link | bỏ qua điều hướng, nhảy tới nội dung chính, skip navigation, dùng bàn phím |
| Slider | thanh kéo, chọn khoảng giá, range |
| Editable heading | inline edit title, heading field, editable title |
| Inline field | inline input, property input, inspector field, compact field |
| Property field | property row, record field, detail field, attribute |
| Time slot | appointment slot, booking time, available times |
| Day planner | kế hoạch ngày, lịch trong ngày, việc hôm nay, daily plan, timeline ngày |
| Resource schedule | lịch tài nguyên, đặt phòng, phân ca, lịch nhóm, resource timeline |
| Gantt chart | biểu đồ gantt, kế hoạch dự án, tiến độ dự án, lộ trình, roadmap |
| Time slot picker | chọn khung giờ, giờ trống, đặt hẹn, appointment picker, booking calendar |
| Color swatch group | color selector, swatch picker, preset colors |
| Content label | content card, media object, item header |
| Image upload | avatar upload, profile photo, logo upload, change photo |
| Social button | sign in with google, login button, oauth, social login |
| FAB | floating action button, nút nổi, Android |
| Search bar | thanh tìm kiếm, iOS, Android |
| Wheel picker | bộ chọn cuộn, chọn giờ iOS, picker wheel |
| Requirement list | input conditions, password requirements, validation checklist |
| Slider field | kéo để chỉnh số, độ mờ, bảng thuộc tính, scrubber |
| Spinner | đang tải, loading, chờ, loader |
| Status badge | trạng thái công việc, tiến độ task, đang làm, hoàn thành, to do |
| Steps | các bước, quy trình nhiều bước, wizard |
| Switch | bật tắt, toggle setting |
| Table | bảng dữ liệu, data table, danh sách cột |
| Table cell editor | sửa tại ô, sửa trong bảng, bảng tính, data grid, inline cell edit, spreadsheet |
| Tabs | thẻ chuyển, chuyển nội dung, tab bar, Horizontal tabs, Vertical tabs |
| Tag | thẻ gỡ được, người nhận, kỹ năng, bộ lọc đã áp |
| Tag input | nhập nhiều thẻ, nhập nhiều email, chips input, token field, multi-value input, invite field |
| Textarea | ô nhập nhiều dòng, nhận xét, ghi chú |
| Time picker | chọn giờ |
| Timeline | dòng thời gian, lịch sử hoạt động |
| Toast | thông báo nhanh, đã lưu, thông báo nổi |
| Toggle | nút bật tắt, in đậm, bold |
| Toggle group | căn lề, căn trái giữa phải, định dạng chữ, in đậm nghiêng gạch chân, thanh định dạng, text alignment |
| Tooltip | gợi ý khi rê chuột, chú thích nhỏ, hint |
| Tour | hướng dẫn lần đầu, onboarding, giới thiệu tính năng |
| App bar | top app bar, header Android, thanh đầu màn hình iOS |
| Attachment | attachment chip, file chip, prompt attachment, tệp đính kèm, đính kèm file |
| Page header | page title, page heading, tiêu đề trang, đầu khối |
| Tab bar | bottom navigation, thanh tab đáy, iOS, Android |
| Tree view | cây thư mục, danh sách lồng nhau, kéo thả sắp xếp |
| Video player | phát video, xem video, play video |

## 17. Charts (cụm riêng trên sidebar)

Từ 23/12/2026 mỗi loại biểu đồ một trang, như Tremor, MUI X, Mantine: người tìm "biểu đồ phễu" tới thẳng trang Funnel chart thay vì cuộn một trang dài. Trang Chart là trang tổng quan (chọn loại nào, màu, ngôn ngữ, tự ghép với Recharts). Chi tiết: [bảng](chart.md).

| shadcn | Healing đề xuất | Alias | Figma hiện tại | Phần con | Biến thể | Trạng thái | Lý do | Nguồn | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|---|---|---|---|---|---|
| Chart | Chart |  | Trang Charts 1050:146949 | `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartLegendList`, `ChartDataTable` | indicator 4 | khớp | Khung, tooltip, chú thích như sc, để tự ghép với Recharts; trang này là trang tổng quan của cụm. Recharts được Linh duyệt 22/12/2026 | sc | Recharts | Đã có |
| (không có) | Area chart |  | Area chart 17050:7392 | `AreaChart` | type 3, fill 3, curve 3 | khớp | Dựng sẵn theo Figma; tách khỏi trang Chart (Claude tự duyệt theo A13, 23/12/2026) | Tremor, Figma | Chart | Đã có |
| (không có) | Line chart |  | Line chart 17050:7631 | `LineChart` | curve 3 | khớp | Dựng sẵn theo Figma | Tremor, Figma | Chart | Đã có |
| (không có) | Bar chart | Column chart | Bar chart 17050:9018 | `BarChart` | type 3, layout 2 | khớp | Dựng sẵn theo Figma; cột đứng và cột nằm ngang là một component (layout) | Tremor, Figma | Chart | Đã có |
| (không có) | Combo chart | Composed chart | Combo chart 17050:9987 | `ComboChart` | barType 2, axis 2 | khớp | Cột và đường chung trục danh mục | Tremor, Figma | Chart | Đã có |
| (không có) | Donut chart | Pie chart | Donut chart 1084:114 | `DonutChart` | variant 2, size 5 | khớp | Pie chỉ khác lỗ giữa nên là variant | Tremor, Figma | Chart | Đã có |
| (không có) | Spark chart | Sparkline | Spark chart 17053:2788 | `SparkChart` | type 3, trend 4, size 2 | khớp | SVG thuần, không cần Recharts | Tremor, Figma | không | Đã có |
| (không có) | Chart card |  | Chart card 17062:3959 | `ChartCard` | state 5 | khớp | Khung thẻ và mọi trạng thái (tải, rỗng, lỗi) của biểu đồ nằm ở đây, theo Figma | Figma | Card, Empty state | Đã có |
| (không có) | Waterfall chart | Bridge chart | Waterfall chart 17070:3062 | `WaterfallChart` | không | khớp | Khoản tăng, giảm khác cột chồng: tự cộng dồn, có cột tổng (Claude tự duyệt theo A13, 23/12/2026) | Figma, MUI X | Chart | Đã có |
| (không có) | Histogram |  | Histogram 17070:3379 | `Histogram` | không | khớp | Trục X là số liên tục và tự chia khoảng, khác Bar chart (danh mục) | Figma, MUI X | Chart | Đã có |
| (không có) | Box plot | Box and whisker plot | Box plot 17070:3706 | `BoxPlot` | không | khớp | Tự tính tứ phân vị; nhóm dưới 5 mẫu hiện điểm thật | Figma | Chart | Đã có |
| (không có) | Candlestick chart | OHLC chart, Stock chart | Candlestick chart 17073:3229 | `CandlestickChart` | không | khớp | Nến tăng rỗng, nến giảm đặc để phân biệt không chỉ bằng màu | Figma | Chart | Đã có |
| (không có) | Scatter chart | Scatter plot, Bubble chart | Scatter chart 17064:3378 | `ScatterChart` | có size là bong bóng | khớp | Hai trục số; không cần Recharts | Figma, Mantine | Chart | Đã có |
| (không có) | Radar chart | Spider chart | Radar chart 1084:7362 | `RadarChart` | legendPosition 2 | khớp | Dựng bằng SVG nên chạy được ở Server Component | Figma, Mantine | Chart | Đã có |
| (không có) | Activity gauge | Radial chart, Progress rings | Activity gauge 1078:155 | `ActivityGauge` | size 4 | khớp | Nhiều vòng cùng lúc, có chú thích; một giá trị thì dùng Meter hoặc Progress | Figma | Chart | Đã có |
| (không có) | Heatmap | Heat map, Calendar heatmap, Contribution graph | Heatmap 17065:3162 | `Heatmap`, `CalendarHeatmap` | scale 2 | tách | Hai API khác nhau (hàng × cột, theo ngày) nên hai component chung một trang | Figma, Mantine | Chart | Đã có |
| (không có) | Treemap | Tree map | Treemap 17072:2906 | `Treemap` | colorScale 2 | khớp | Tỉ trọng khi có nhiều mục hơn Donut chart | Figma, Mantine | Chart | Đã có |
| (không có) | Funnel chart |  | Funnel chart 17065:3240 | `FunnelChart` | layout 2 | khớp | Bước theo thứ tự, kèm tỉ lệ giữ lại | Figma, Mantine | Chart | Đã có |
| (không có) | Sankey chart | Sankey diagram, Flow diagram | Sankey chart 17074:2873 | `SankeyChart` | không | khớp | Dòng chảy giữa nhiều bước; phễu chỉ có một đường | Figma, MUI X | Chart | Đã có |
| (không có) | Map chart | World map chart, Vietnam map chart, Vietnam province map chart, Choropleth map, Bubble map | Map chart 17076:2905 | `WorldMapChart`, `VietnamMapChart`, `VietnamProvinceMapChart` | region 3 | tách | Mỗi bản đồ một tệp để app không tải dữ liệu của bản đồ không dùng; Việt Nam luôn có Hoàng Sa, Trường Sa (Claude tự duyệt theo A13, 23/12/2026; bản đồ 34 tỉnh, thành 25/12/2026) | Figma | Chart | Đã có |
| (không có) | Bar list | Ranked list | Bar list 17056:315 | `BarList` | sortOrder 3 | khớp | Danh sách xếp hạng, hàng có thể là link hoặc nút | Tremor | Chart | Đã có |
| (không có) | Category bar |  | Category bar 17055:85 | `CategoryBar` | không | khớp | Một thanh chia đoạn, có vạch giá trị | Tremor | Chart | Đã có |
| (không có) | Bullet chart |  | Bullet chart 17066:92 | `BulletChart` | size 2 | khớp | role meter: một chỉ số so với mục tiêu, gọn trong một hàng | Figma | Chart | Đã có |
| (không có) | Delta bar |  | Delta bar 17066:125 | `DeltaBar` | không | khớp | Chênh lệch quanh mốc 0, đặt cạnh con số | Tremor | không | Đã có |
| (không có) | Tracker | Uptime tracker | Tracker 17056:893 | `Tracker` | status 4 | khớp | Trạng thái theo thời gian, mỗi ô một mốc | Tremor | Chart | Đã có |

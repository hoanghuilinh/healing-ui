# Danh mục và quy trình component

Tách từ `docs/archive/healing-ui-khoi-dong_v04.md` (Phần F), 11/12/2026. Danh sách đầy đủ từng component: `docs/figma-map.md`.

## F1. Nguồn chuẩn

| Mặt | Nguồn chuẩn |
|---|---|
| Tên component, property, giá trị, token | **Figma [HL] Design System** (AI Guide: spec 1 Quy ước, spec 2 Bản đồ ID, spec 4 A11y) |
| Đặt tên token và class trong code | **Untitled UI React** (Figma theo cùng quy ước) |
| Hành vi, phím tắt, ARIA | **WAI-ARIA APG** + Base UI |
| Khung code ban đầu cho từng component | **shadcn (Base UI)**, coss ui |
| Biến thể, trạng thái khi Figma còn thiếu | AlignUI, Untitled UI |

Không đổi Figma theo shadcn. Không cài sẵn hàng loạt component shadcn: API sẽ đổi sang API Figma nên không phát hành bản tạm.

## F2. Danh mục

Danh mục chính là trang **📘 Components** trong Figma (A–Z và theo nhóm). `docs/figma-map.md` chép danh sách đó, mỗi dòng một component kèm node và trạng thái. Trang docs có trang Lộ trình hiển thị cùng danh sách.

Các nhóm trong Figma: Foundations, Actions, Forms, Navigation, Data display, Feedback, Overlays, Layout, Media, Mobile, Marketing blocks, App pages, Assets, Utility. Code bắt đầu với Foundations và các nhóm 2.1 đến 2.7; Media, Mobile, Marketing blocks, App pages làm sau (blocks và pages là bản ghép, không phải component nguyên tử).

## F3. Ba trạng thái

| Trạng thái | Nghĩa | Phát hành |
|---|---|---|
| **Planned** | Có trong Figma, chưa có code | Không |
| **Aligned** | Code khớp Figma, chờ Linh duyệt bằng mắt | Không (chỉ xem ở preview) |
| **Stable** | Đạt Definition of Done (B5) | Có, mọi thay đổi sau ghi changelog |

## F4. Tên lệch với shadcn (giữ tên Figma, docs ghi "Tên khác")

| Figma (tên set thật) | Export trong code | Tên khác (shadcn, ngành) | Ghi chú |
|---|---|---|---|
| Modal | `Modal` | Dialog | Trang Modal còn Base modal, Modal header, Modal footer, Status modal |
| Divider | `Divider` | Labeled divider, "Or" divider | Đường kẻ có chữ hoặc nút ở giữa. Không phải Separator của shadcn |
| Separator | `Separator` | Separator (shadcn) | Đường kẻ trơn 1 px (set 19170:207, thêm 04/12/2026); trùng tên và nghĩa với shadcn |
| Loading indicator | `LoadingIndicator` | Spinner | |
| Empty state | `EmptyState` | Empty | |
| Command menu | `CommandMenu` | Command, Command palette | |
| Code snippet | `CodeSnippet` | Code Block | |
| Image ratio | `ImageRatio` | Aspect Ratio | |
| Progress steps | `ProgressSteps` | Stepper | |
| Segmented control | `SegmentedControl` | Toggle Group (một phần) | |
| Scrollbar | `Scrollbar` | Scroll Area | |
| Tab list, Tab list (vertical), Tab item, Tab divider | `TabList`, `TabItem`, `TabDivider` | Tabs | Trang tên "Tab" nhưng không có set "Tab". Tab list (vertical) đề xuất thành prop `orientation` của `TabList` (FIGMA_FEEDBACK #12) |
| Breadcrumbs, Breadcrumb item | `Breadcrumbs`, `BreadcrumbItem` | Breadcrumb | Set số nhiều; trang số ít |
| Accordion item, Accordion group | `AccordionItem`, `AccordionGroup` | Accordion | Không có set "Accordion" |
| Progress bar, Progress circle | `ProgressBar`, `ProgressCircle` | Progress | Không có set "Progress" |
| Date picker dropdown, Date picker modal, Date picker sheet, Date input | `DatePickerDropdown`, `DatePickerModal`, `DatePickerSheet`, `DateInput` | Date Picker | Không có set "Date picker" chung |
| Verification code input | `VerificationCodeInput` | Input OTP | |
| Drawer (Overlays) | `Drawer` | Sheet (shadcn) | Nghĩa khác shadcn: Drawer của Healing là panel cạnh màn hình (type default, floating, inline) |
| Action sheet, Bottom sheet, Bottom sheet with overlay | `ActionSheet`, `BottomSheet` | Drawer (shadcn), Bottom sheet | Trang tên "Sheet" nhưng không có set "Sheet"; Bottom sheet with overlay là cách dùng của BottomSheet |
| Toast, Notification, Snackbar | `Toast`, `Notification`, `Snackbar` | Sonner, Toast | Snackbar cho Android (spec 1 mục 6) |
| Resizable handle | `ResizableHandle` | Resizable | |
| Menubar, Context menu | `Menubar`, `ContextMenu` | Menubar, Context Menu | Trùng tên shadcn |
| Help icon | không có component riêng | | Icon button nhỏ mở Popover, xem trang Tooltip |
| Kbd | `Kbd` | Kbd | Trùng tên shadcn |

Bảng lập theo tên trang Figma, đã đối chiếu tên set thật ngày 11/12/2026 (trang 📘 Components, indexEngine 05/12/2026). Claude Code tiếp tục đối chiếu khi đọc từng component và bổ sung.

## F5. Quy trình mỗi component (Figma trước, theo AI Guide spec 6 mục 34)

1. **Đọc set (Claude):** qua Figma MCP đọc property, giá trị, mặc định, description, biến đã gắn, spec 4 A11y của loại component đó. Đọc **mọi biến thể** (không chỉ biến thể mặc định), cả cây con và instance lồng (`overrides`, `exposedInstances`); trước khi ghi lỗi, đếm theo từng trục. Đếm instance chỉ tính node có gốc là DOCUMENT (bỏ node mồ côi). Chạy quét instance lồng (cách làm ở `docs/lessons.md`): trục `color` và các trục cùng tên của instance lồng khớp biến thể cha, fill utility bị ghi đè đúng họ màu, cùng một vai trò thì cùng variant lồng (FB-31).
2. **Bảng ánh xạ prop (Claude):** theo B3; kèm anatomy, phím tắt APG, token dùng. Chỗ không code được hoặc mơ hồ ghi `FIGMA_FEEDBACK.md`. Linh duyệt bảng.
3. **Sửa Figma (Linh, nếu có feedback):** đổi tên set, property, giá trị vẫn theo quy tắc trình bảng trước, sau của AI Guide.
4. **Code (Claude):** lấy code shadcn (Base UI) của component tương ứng làm khung, đổi API theo bảng, gắn token. Trang docs, test a11y, ảnh chụp. Chi tiết nhỏ mà mang nghĩa (màu chấm, quầng, icon, viền 1 px) phải có **test hành vi** kiểm class hoặc style tính ra, vì so ảnh bỏ qua lệch dưới 0,5% điểm ảnh. Chuyển Aligned.
5. **Duyệt (Linh):** trang duyệt đặt ảnh node Figma cạnh bản render thật; sáng, tối, vài brand; 375px và 1280px; nút Ổn / Cần sửa.
6. **Stable:** cập nhật `figma-map.md`, changelog, registry; trình Linh câu "Code: <link trang docs>" để thêm vào cuối description của set trong Figma (theo quy tắc ghi Figma của AI Guide).

**Nhịp:** tối đa 1 component ở bước 1 đến 3 và 1 component ở bước 4 đến 5 cùng lúc (dây chuyền); mỗi cái phải Stable mới tính là xong.

## F6. Thứ tự

| Đợt | Component | Lý do |
|---|---|---|
| 0 | Token (đủ các trục chủ đề), typography, focus ring, shadow, icon | Mọi thứ dựa vào đây |
| 1 (thử quy trình) | **Badge**, sau đó cả họ: Dot, Count badge, Status badge, Badge duo, Badge group | Phủ hệ màu utility 12 màu và nhiều type nhưng nhỏ; thử trọn 6 bước F5 với Badge trước, họ còn lại dùng chung token và giải phẫu nên làm tiếp rẻ |
| 2 | Button, Icon button, Button group, Link, Close button | Họ nút, style nút cũ (Untitled, CS-011; spec 1 mục 5 Style nút) |
| 3 | `.Label`, `.Hint text`, Form field, Input, Textarea, Checkbox, Radio, Switch, Slider | Chung giải phẫu field |
| 4 | Tooltip, Popover, Dropdown menu, Modal, Drawer, Toast | Lớp nổi |
| 5 | Select, Combobox, Command menu, Date picker (dropdown, modal, sheet, Date input), Calendar | Dựa trên Popover và field |
| 6 | Tab list, Accordion item, Breadcrumbs, Pagination, Card, Table, Alert, Progress bar, Progress circle, Empty state, Avatar, Divider, Separator, Skeleton, Loading indicator, Kbd | Hiển thị, điều hướng |
| 7 | Phần còn lại của 2.1 đến 2.7 theo trang 📘 Components | |
| 8 | Media, Mobile, Marketing blocks, App pages | Bản ghép, làm khi có dự án cần |

# Empty state: ánh xạ Figma, shadcn và code

Đọc [Empty state 1182:317](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1182-317) (`icon` 10 kiểu, `size` sm · md · lg, `align` center · left, `tone` default · error; showMedia, showActions; .Empty state actions layout horizontal · vertical, showPrimary, showSecondary, showLink), shadcn Empty bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng 512 (Fill theo khung chứa); chữ rộng 352.
- sm: media cách chữ 16, tiêu đề cách mô tả 4, phần đầu cách nút 24; tiêu đề Text md Semibold, mô tả Text sm text-tertiary; Featured icon lg gray modern; nút sm.
- md: 20, 8, 32; tiêu đề Text lg; mô tả Text sm; Featured icon lg; nút md.
- lg: 20, 8, 32; tiêu đề Text xl; mô tả Text md; Featured icon xl; nút lg.
- tone error: Featured icon error soft. Nút: Secondary trước, Primary sau, khe 12; mobile xếp dọc.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Empty state | `Empty` | `EmptyState size align` | Tên theo bảng mapping. |
| icon=featured-icon, tone | `EmptyMedia variant="icon"` | `EmptyStateMedia` + `FeaturedIcon` | Màu, kiểu ở Featured icon. |
| title, description | `EmptyTitle`, `EmptyDescription` | `EmptyStateTitle` (h3, `as`), `EmptyStateDescription` | |
| (khung chữ) | `EmptyHeader` | `EmptyStateHeader` | |
| .Empty state actions | `EmptyContent` | `EmptyStateContent` + Button, Link | Dọc trên mobile, nút chính trên. |

## Khác (có lý do)

- Không có prop `icon` hay `tone`: nội dung media do nơi dùng đặt (Featured icon, ảnh, nhóm avatar), tránh API phình theo 10 kiểu Figma.
- pattern: `EmptyStatePattern` (24/12/2026, xem cuối trang). illustration, spot-illustration, folder-icon, users-radius là tranh vẽ riêng cho từng màn, không đưa vào thư viện.

## Lên Stable (17/12/2026)

Trang so Figma và code (icon=featured-icon: center, left × default, error × sm, md, lg): https://claude.ai/artifact/GGUP6tjDz1eFammKwZG8gV. Khớp, không đổi code. Lệch còn lại: khử răng cưa chữ. icon illustration, spot-illustration, folder-icon là Asset hình đặt trong EmptyStateMedia, không chặn Stable. Claude tự duyệt theo A13.

## Thêm cỡ xs (23/12/2026)

Dùng trong menu, popover: Figma Multi-select state=no-results (Featured icon sm, tiêu đề Text sm Semibold, mô tả Text sm, khe 12, 2, 12) và Filter dropdown menu state=empty (canh trái, không icon, Button xs). Set Empty state có size xs từ 26/12/2026 (CS-347), chỉ ở icon=featured-icon, hàng nút nằm ngang.
Ở xs hàng nút luôn nằm ngang, không trải hết khung (menu và popover hẹp như nhau ở mọi màn hình). Các cỡ khác: Button trải ngang trên điện thoại, Link đứng giữa theo `align`.

## Nền hoa văn và các hình đầu khác (24/12/2026)

Claude tự duyệt theo A13. Đo `.Empty state pattern` 18134:5174 và Empty state 1182:317 icon=pattern, file-type-icon, users-row.

| Figma (sm · md · lg) | Code | Ghi chú |
|---|---|---|
| khung vuông 160 · 176 · 208 | `EmptyStatePattern` trong `EmptyStateMedia` | cỡ theo `size` của EmptyState; xs của Figma chỉ có icon=featured-icon, code dùng số đo sm |
| 4 đường kẻ ở 1/4 và 3/4, border-secondary 60% | một `path` | |
| vòng ngoài nét đứt 4 · 4, cách mép 4 | `circle` có `pathLength` bội của 8 | nét đứt khép kín, bản vẽ có một chỗ nối lệch |
| vòng giữa 109 · 120 · 141; đĩa bg-primary 70 · 77 · 92 | hai `circle` | |
| Featured icon 48 · 48 · 56, gray modern hoặc error soft | `children` | |
| file-type-icon: vòng tròn 104 đổ màu bg-secondary xuống bg-quaternary | ví dụ trên trang docs | `FileTypeIcon` đặt trong một `span` |
| users-row: avatar 32, 32, 40, 48 mỗi bên, mờ dần | ví dụ trên trang docs | mỗi bên ba avatar vì hình đầu không rộng hơn cột chữ (352) |

- Vẽ bằng SVG một lớp, màu theo token nên đổi theo giao diện; ở chế độ tương phản cao nét giữ màu nhạt (hoa văn là trang trí), đĩa theo màu nền của hệ thống.
- `EmptyStateMedia` có `max-w-full`: hình rộng hơn cột chữ thì thu lại, không đẩy trang cuộn ngang trên điện thoại.
- illustration, spot-illustration, folder-icon, users-radius: tranh vẽ riêng cho từng màn, xuất SVG từ Figma khi cần (block not-found-12 có hình đám mây). integrations là logo của các hãng, không kèm trong thư viện.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- `EmptyStateDescription` là `div` (trước là `p`), như `EmptyDescription` của shadcn: chứa được đoạn văn, danh sách, cách nhau một cỡ chữ. Quy tắc chung: ui-rules B29.

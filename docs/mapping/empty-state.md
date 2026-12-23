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
- Chưa làm: pattern (lưới, vòng đồng tâm), illustration, spot-illustration, folder-icon, file-type-icon (cần bộ ảnh minh hoạ trong code).

## Lên Stable (17/12/2026)

Trang so Figma và code (icon=featured-icon: center, left × default, error × sm, md, lg): https://claude.ai/artifact/GGUP6tjDz1eFammKwZG8gV. Khớp, không đổi code. Lệch còn lại: khử răng cưa chữ. icon pattern, illustration, spot-illustration, folder-icon, file-type-icon dùng Asset hình (bảng mapping nhóm Assets, làm sau) đặt trong EmptyStateMedia, không chặn Stable. Claude tự duyệt theo A13.

## Thêm cỡ xs (23/12/2026)

Dùng trong menu, popover: Figma Multi-select state=no-results (Featured icon sm, tiêu đề Text sm Semibold, mô tả Text sm, khe 12, 2, 12) và Filter dropdown menu state=empty (canh trái, không icon, Button xs). Set Empty state trong Figma chưa có size xs.
Ở xs hàng nút luôn nằm ngang, không trải hết khung (menu và popover hẹp như nhau ở mọi màn hình). Các cỡ khác: Button trải ngang trên điện thoại, Link đứng giữa theo `align`.

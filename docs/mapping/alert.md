# Alert: ánh xạ Figma, shadcn và code

Đọc [Alert 1130:81134](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1130-81134) (40 biến thể: `intent` neutral · information · error · warning · success, `style` stroke · lighter, `layout` floating · full-width, `breakpoint` desktop · mobile; `showIcon`, `showTitle`, `showDescription`, `showActions`, `showClose`, `showContent`, slot `content`, `icon`) và shadcn Alert bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- floating desktop: hàng ngang padding 16, cách 12, bo 12. Icon, khối chữ (tiêu đề và mô tả cách 4, rồi hàng Link cách 12), nút X Close button sm (36) bên phải.
- floating mobile: cột cách 12; hàng đầu icon và nút X, rồi chữ, rồi Link.
- stroke: nền bg-primary_alt, viền border-primary, shadow-xs; Featured icon md outline: neutral gray, information brand, error, warning, success theo tên; icon circle-info, circle-warning, circle-check (nét).
- lighter: nền bg-secondary (neutral), bg-info-primary, bg-error-primary, bg-warning-primary, bg-success-primary; không viền, không bóng; icon fill 20 màu fg-*-primary (warning là triangle-warning).
- Chữ: tiêu đề Text sm Semibold text-secondary, mô tả Text sm Regular text-tertiary. Link sm gray (Dismiss), Link sm color (View details).
- full-width desktop: dải rộng hết, nền bg-primary (stroke) hoặc nền nhạt (lighter), viền dưới; nội dung rộng tối đa 1280, padding 12 / 20; icon cách chữ 8; tiêu đề và mô tả cùng dòng cách 6 (xuống dòng khi hẹp); Link và nút X bên phải cách 8. Mobile: viền trên, icon 20.
- A11y Figma: error, warning role=alert; còn lại role=status; không tự focus; nút X "Close alert".

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| intent | variant default · destructive | `intent` | 5 loại. |
| style | (không) | `variant` stroke · lighter | style trùng prop style của React (như Close button). |
| layout | (không) | `layout` floating · full-width | |
| breakpoint | (không) | (CSS) | Dưới 768 px tự đổi bố cục. |
| showIcon, icon | icon con tự đặt | `icon` (node hoặc false) | Mặc định icon theo intent. |
| title, description | `AlertTitle`, `AlertDescription` | `AlertTitle`, `AlertDescription` trong `AlertText` | AlertText cần cho full-width (cùng dòng). |
| showActions | `AlertAction` | `AlertActions` | Hàng Link. |
| showClose | (không) | `onClose`, `closeLabel` | |
| showContent, content | children | children sau AlertText | |

## Khác (có lý do)

- information stroke: Featured icon brand như instance Figma; mô tả set ghi "màu info cố định". Hiện brand và info đều xanh nên nhìn như nhau.
- full-width mobile: icon 20 trước tiêu đề (như Figma), chữ và Link xếp dọc.

## Banner (17/12/2026, Claude tự duyệt theo A13)

Đọc [System banner 13776:57442](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13776-57442). Bảng mapping gộp vào Alert: `layout="banner"`.

| Figma | Code | Đo |
|---|---|---|
| size md · sm | `size` md · sm | md cao 44 (đệm 12 48, icon 20, nút X sm); sm cao 32 (đệm 6 48, icon 16, nút X 2xs); nút X sát phải cách 4 |
| style filled · dark · light · lighter · stroke | `variant` | filled nền *-solid, chữ, icon trắng · dark nền bg-primary-solid, icon fg-*-secondary · light nền *-secondary · lighter nền *-primary · stroke nền bg-primary, vạch dưới border-secondary |
| title ∙ description | `AlertTitle`, `AlertDescription` trong `AlertText` | Text sm Medium cả hai, cách 8, dấu ∙ ẩn với trình đọc |
| Primary action | `AlertActions` + `Link` | Link hierarchy white trên filled, dark; gray trên light, lighter, stroke |
| breakpoint mobile | dưới 768 px tự xếp dọc | md cao 114 với chữ mẫu; sm chỉ tiêu đề, dài quá một dòng thì xuống dòng (28/12/2026; trước cắt bằng dấu ba chấm, chạm thì không có cách nào đọc phần bị cắt) |
| showClose | `onClose` | Close button dark-background trên filled, dark |

## Lên Stable (17/12/2026)

Trang so Figma và code (14 hàng desktop: floating stroke, lighter 5 intent; full-width stroke, lighter): https://claude.ai/artifact/MLKVDZRy6j3azHCUqN8snX. Sửa code: Figma vẽ viền phía trong nên floating stroke cao 108 (code trước 110) và full-width cao 64, 60 (code trước 65, 61): floating stroke bớt 1 px đệm, full-width kẻ đường 1 px bằng ::after; lighter full-width bỏ đường kẻ (Figma không có); full-width stroke Featured icon cách chữ 16 (trước 8). Lệch còn lại: mô tả full-width lệch 1 đến 2 px ngang do bề rộng chữ Title. Breakpoint mobile và layout banner không có trên trang so (bố cục theo media query; banner đã đo ở tests/alert.spec.ts). Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

System banner (Alert layout="banner") Stable, Claude tự duyệt theo A13. Trang so 16 hàng desktop (md, sm × 5 style; filled 4 intent; light 2 intent): https://claude.ai/artifact/4PfTWstN3gj6CpzkK6cRph
- Sửa: banner neutral dùng icon sparkle-2 (fill) như Figma (trước circle-info).
- Mobile theo media query nên không so cạnh nhau; có test chiều cao và ẩn mô tả ở sm.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

- `AlertDescription` nhận vài đoạn văn, danh sách: cách nhau 14 px, bằng cỡ chữ (shadcn 16 px). Thẻ `a` trần trong tiêu đề và mô tả có gạch chân, như shadcn. Quy tắc chung: ui-rules B29.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- Banner variant light: nút X `fg-tertiary`, trỏ vào `fg-tertiary_hover`.
- Hai chỗ bên Figma lệch với chính các intent còn lại (icon success kiểu lighter, nút X của information) đã sửa ở Figma (CS-355); code đúng từ trước.

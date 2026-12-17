# Avatar group: ánh xạ Figma, shadcn và code

Đọc [Avatar group 18277:57803](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-57803) (`size` xs · sm · md, slot avatars, showAddMoreButton), [Compact avatar group 14237:11729](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-11729) (`style` default · stroke, `size` sm · md · lg, value), [.Avatar add button 1102:4864](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-4864) (`size`, `state`), shadcn Avatar (AvatarGroup, AvatarGroupCount) bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Avatar group: Avatar sm, md, lg (24, 32, 40), chồng -4, -8, -12; mỗi avatar viền ngoài 1.5 border-white; ô +N là Avatar initials gray (utility-neutral-200, chữ utility-neutral-700); nút thêm cách 8.
- .Avatar add button: tròn 24, 32, 40; nền bg-primary, viền 1 nét đứt (1, 3) border-primary; icon plus 16, 16, 20 fg-quaternary; hover bg-primary_hover và Tooltip; focused focus-ring; disabled mờ 50%.
- Compact: khung pill bg-primary shadow-xs, padding 2 (phải 8, 10, 12); avatar sm, md, lg chồng -2; số đếm Text xs, sm, md Medium text-tertiary cách 6, 8, 10; stroke thêm viền 1 border-secondary.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Avatar group, Compact avatar group | `AvatarGroup` | `AvatarGroup size variant stroke` | Gộp hai set; size theo cỡ Avatar (FB-69). |
| slot avatars | children | Avatar làm con | Avatar tự lấy cỡ của nhóm. |
| Avatar initials "+5", value | `AvatarGroupCount` | `AvatarGroupCount label` | label cho trình đọc màn hình. |
| showAddMoreButton, .Avatar add button | (không) | `AvatarGroupAdd accessibleLabel tooltip` | |
| style stroke | (không) | `stroke` | Chỉ compact. |

## Khác (có lý do)

- Tách file `avatar-group.tsx` (shadcn đặt trong avatar): cài riêng, cần Tooltip cho nút thêm. Avatar thêm `AvatarGroupContext` để lấy cỡ của nhóm (thêm, không phá API Stable).
- A11y của Figma gợi ý ul; code dùng `role="group"` có aria-label như shadcn. Phần con có thể đến từ server component nên không tách được theo kiểu phần tử để bọc li an toàn.
- Viền nét đứt: CSS `dashed` thay cho dash 1, 3 của Figma (gần giống, không chỉnh được độ dài nét).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (4 hàng): https://claude.ai/artifact/MBK7fXeUSz9pAGeS5sZVU9
- Khớp: variant default rộng đúng từng px (616, 496); compact hẹp hơn 1 px (khử răng cưa chữ số đếm). Không đổi code.
- Ảnh mẫu khác Figma (code dùng ảnh minh hoạ), chỉ so khung, cỡ, khoảng chồng.

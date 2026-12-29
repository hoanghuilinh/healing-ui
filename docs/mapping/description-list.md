# Description list: ánh xạ Figma, shadcn và code

Đọc [Description list 17013:295](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17013-295) (`layout` horizontal · vertical · grid · justified, `size` sm · md, slot items) và [Description list item 17013:204](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17013-204) (`layout`, `size`, `emphasis`, showDivider, showAction) ngày 17/12/2026. shadcn không có component này. Claude tự duyệt theo A13.

## Đo từ Figma

- Hàng: padding dọc 10 (sm), 12 (md), khe 16; chữ Text sm, Text md; nhãn Medium text-tertiary, giá trị Regular text-primary.
- horizontal: nhãn rộng 160 (sm), 200 (md). justified: nhãn ôm chữ tối đa 200, 240; giá trị căn phải. vertical: nhãn trên giá trị, khe 2.
- grid: hai cột, mục 228, khe ngang 24, dọc 4, mục vertical, không kẻ.
- Đường kẻ trên mỗi mục (trừ mục đầu): border-secondary; emphasis: border-primary, nhãn và giá trị Semibold text-primary.
- Nút hành động: Button utility tertiary 4xs (sm), 3xs (md).

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Description list | `DescriptionList layout size divider` | dl. |
| Description list item | `DescriptionListItem label emphasis action` | div > dt + dd; layout, size lấy từ danh sách. |
| showDivider | `divider` của danh sách | Kẻ giữa các mục; mục đầu không kẻ. |
| showAction | `action` | Nhận nút bất kỳ; docs dùng IconButton xs tertiary. |

## Khác (có lý do)

- showDivider từng mục thành một prop của danh sách: luật "mục đầu tắt, còn lại bật" của Figma làm bằng CSS, dev không phải đặt từng mục.
- action dùng `ButtonUtility` hierarchy tertiary: 4xs cho list sm, 3xs cho md; khung cao bằng một dòng chữ nên hàng giữ 40, 48.
- vertical: nút nằm trong dd cạnh giá trị, vì dl chỉ cho dt, dd trong mỗi mục.
- grid: một cột dưới 768 px, hai cột từ 768 px (Figma mục rộng cố định 228).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so danh sách (4 hàng): https://claude.ai/artifact/SXyHrAnjidn6dMainewPJF; trang so mục (4 hàng): https://claude.ai/artifact/LeHSxbSUhNWrednc1WGB4R
- Khớp: 4 layout, 2 cỡ, emphasis; chỉ lệch khử răng cưa chữ.
- Sửa: nút hành động nằm cuối hàng (giá trị giãn), khung nút cao bằng một dòng chữ; docs dùng ButtonUtility tertiary 4xs (sm), 3xs (md) như Figma thay IconButton xs.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Mỗi dòng (tên và giá trị) là một khối, không bị chia đôi giữa hai tờ giấy. Quy tắc chung: ui-rules B27.

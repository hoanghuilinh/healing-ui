# Aspect ratio: ánh xạ Figma, shadcn và code

Đọc [Aspect ratio 15237:8467](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15237-8467) (`ratio` anamorphic-2.39x1 · univisium-2x1 · widescreen-16x9 · landscape-3x2 · portrait-2x3 · square-1x1; tên cũ Image ratio) và shadcn Aspect Ratio ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Khung ảnh fill IMAGE, bo góc 12 (radius-xl), cao 100 (portrait 150), rộng theo tỉ lệ.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| ratio (6 giá trị có tên) | `ratio` (số) | `ratio` (số) | 2.39, 2, 16 / 9, 3 / 2, 2 / 3, 1. |
| bo góc 12 | (không, dev tự thêm) | `rounded` xl (mặc định) · none | |

## Khác (có lý do)

- ratio là số như shadcn và CSS: tỉ lệ nào cũng dùng được, không giới hạn sáu giá trị.
- Bo 12 px và cắt phần tràn mặc định theo Figma; ảnh, video, iframe con trực tiếp tự phủ kín (object-cover), dev không phải thêm class.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (6 tỉ lệ): https://claude.ai/artifact/1DTA3iHaG6UihgJFUoQZq6
- Sửa: thêm viền ảnh 1 px border-image phía ngoài như Figma (stroke outside); rounded none bỏ cả viền. Sau sửa khớp từng px (khung tạm Figma thay ảnh bằng nền trắng để so khung).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

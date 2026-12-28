# Scroll area: ánh xạ Figma, shadcn và code

Đọc [Scroll area 13845:91743](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13845-91743) (`style` default · lighter, `size` sm · md · lg; tên cũ Scrollbar), shadcn Scroll Area bản Base UI và Base UI ScrollArea ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Rãnh rộng 12, 16, 20 (sm, md, lg), viền border-secondary; default nền bg-primary, lighter nền bg-secondary.
- Thanh kéo 4 px, bo tròn, cao 80 (theo nội dung); default border-secondary, lighter border-primary.
- [A11y] của set: thanh kéo phải đạt 3:1 với rãnh (neutral-500) nếu tự vẽ bằng code; vùng cuộn có tabindex, cuộn bằng phím.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| (không có vùng cuộn) | `ScrollArea` | `ScrollArea size variant orientation` | Set Figma là rãnh. |
| Scroll area (rãnh) | `ScrollBar` | `ScrollBar` (tự đặt theo orientation) | |
| style | (không) | `variant` | style trùng thuộc tính HTML. |
| size | (không, rãnh 10) | `size` | 12, 16, 20. |

## Khác (có lý do)

- Thanh kéo utility-neutral-500 (hover 600) để đạt 3:1 theo [A11y] của chính set; Figma đã đổi theo (FB-70, CS-330).
- Base UI đặt rãnh absolute đè lên mép vùng cuộn; code chừa padding bằng bề dày rãnh khi có tràn để nội dung không bị đè.
- orientation là prop của ScrollArea (vertical, horizontal, both) thay vì tự thêm ScrollBar như shadcn: ít phần phải nhớ.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (2 hàng, 6 rãnh): https://claude.ai/artifact/GReYsoVeP3pNt1GgNNMc8k
- Sửa: rãnh đệm 8 hai đầu; viền trái vẽ phía trong (inset shadow) nên thanh kéo 4 px nằm đúng giữa rãnh. Vị trí, cỡ khớp từng px.
- Màu thanh kéo khớp từ CS-330 (FB-70).

## Viền focus (23/12/2026)

Khung cắt phần tràn nên vòng ngoài của Figma mất hẳn: vẽ vòng trong 2 px ở lớp `::after` của khung, đè lên cả rãnh cuộn.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Nội dung có dài hơn khung hay không thì JavaScript chỉ biết sau khi đo, lúc đó mới chừa rãnh: chữ hẹp lại 12 px, vùng cuộn ngang cao thêm 12 px và đẩy phần dưới đi. Nay rãnh có ngay trong HTML của máy chủ.
- Cách làm: class `scroll-gutter` của bộ token là hoạt ảnh theo vị trí cuộn (`animation-timeline: scroll(self)`), hai đầu giống nhau. Hoạt ảnh kiểu này chỉ chạy khi có chỗ để cuộn, nên nội dung ngắn thì không có rãnh. Bề dày rãnh nằm ở `--scroll-gutter-x`, `--scroll-gutter-y`.
- Trình duyệt chưa có `animation-timeline` (Safari trước 26, Firefox trước 159) dùng cách cũ: chừa sau khi đo.

## In ra giấy, chính sách bảo mật (29/12/2026, Claude tự duyệt theo A13)

- Thanh cuộn không in. In hết nội dung thì nơi dùng thêm `print:h-auto`.
- Base UI ẩn thanh cuộn thật bằng một thẻ `style` chèn lúc chạy, website có CSP chặt sẽ chặn. Vùng xem nay có class riêng: `scrollbar-width: none`, trình duyệt cũ thì `::-webkit-scrollbar`.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Khung có chiều cao cố định in đúng phần đang thấy, nguyên một khối, kể cả khi đang cuộn dở (`print-frame`, `print-frame-body`, `usePrintScroll`). Chrome xé nội dung theo từng tờ rồi mới trừ phần đã cuộn, nên khung cuộn dở nằm ở mép tờ từng in ra trống. `print:h-auto` ở khung, hay ở khung bọc ngoài, thì mở hết.

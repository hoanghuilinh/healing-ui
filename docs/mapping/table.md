# Table: ánh xạ Figma, shadcn và code

Đọc [Table 1227:110587](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1227-110587) (`example` 4, `breakpoint`, `rowStyle` divider · striped), [Table cell 1222:107305](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1222-107305) (`type` 25, `size` xs · sm · md, `state`, `selected`), [Table header cell 1221:107933](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1221-107933) (`size`, `checkbox`, `text`, `align`, icon) và shadcn Table bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Khung: bo 12, nền bg-primary, viền border-secondary, đổ bóng xs. Ô cuối mỗi cột không kẻ dưới.
- Tiêu đề: cao 32, 40, 44 (xs, sm, md), đệm ngang 16, khe 12, kẻ dưới border-secondary; chữ Text xs Semibold text-quaternary (hover text-tertiary); mũi tên 16 (arrow-up, arrow-down, chevron-expand-y) và icon trợ giúp màu fg-quaternary, hover fg-quaternary_hover (30/12/2026; trước đó mũi tên lấy màu chữ).
- Ô: cao 48, 64, 72, đệm ngang 16, kẻ dưới border-secondary; chữ Text sm, text-primary (dòng chính Medium, dòng phụ text-tertiary). number canh phải Regular. hover nền bg-secondary, selected nền bg-selected. striped: hàng lẻ bg-secondary.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Table | `Table` | `Table size rowStyle framed` | |
| (Column) | `TableRow` | `TableRow selected` | Figma dựng theo cột, code theo hàng như HTML. |
| Table header cell | `TableHead` | `TableHead sort onSort icon` | align=right là className text-end (text-right cũng được). |
| .Table header label arrow | (không) | `sort` ascending, descending, none | aria-sort trên th. |
| Table cell (type) | `TableCell` | `TableCell` + nội dung | 25 type là Badge, Avatar, Progress, nút... đặt trong ô. |
| Table cell lead action | (Checkbox trong ô) | `Checkbox` trong `TableCell` | |
| `example` team-members · sales · companies · files | (Data Table: hướng dẫn ghép) | block `data-table-01` đến `04` | mỗi kiểu một block, dữ liệu mẫu và thao tác thật |
| showHeader, showFilterBar, showPagination | (không) | phần của block Data table | |
| Table cell editor | (không) | `TableGrid`, `TableCellInput`, `TableCellEditor` ([bảng](table-cell-editor.md)) | component riêng; role=grid khi sửa tại ô. |

## Khác (có lý do)

- Khung cuộn là role region có tabIndex và mang tên của bảng (aria-labelledby hoặc aria-label): bảng rộng cuộn được bằng phím.
- striped: hàng đang chọn giữ nền bg-selected, hàng sọc đang rê chuột đậm thêm một nấc (bg-secondary-hover). Figma vẽ hai trạng thái này ở kiểu divider, để nguyên thì nền sọc che mất.
- Checkbox, Radio đặt trong ô tự nhận cỡ theo `size` của bảng qua context ở `lib/choice-size` (27/12/2026). Bảng không nhập hai component đó, nên cài Table không kéo chúng theo.
- Viền khung vẽ ở lớp ::after: nền hàng chọn, sọc, chân bảng không che viền (bài học Input group).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: ô dữ liệu (Table cell: text, hover, chọn, số; xs sm md) https://claude.ai/artifact/BNPDdHqtLVUG3Xyj5xBFvj và ô tiêu đề (Table header cell: trái, checkbox, phải) https://claude.ai/artifact/4wasfMUKpHNoVttrLk3PoQ
- Sửa: Checkbox trong bảng cỡ md 20 (trước 16); ô sau checkbox cách 12 (trước 16); kẻ dưới vẽ phía trong (bóng inset) nên ô cao đúng 48, 64, 72; ô tiêu đề có checkbox cao đúng (line-height 0); kiểu divider tô hàng tiêu đề bg-secondary như mọi ví dụ Figma.
- Giữ: Figma gộp checkbox và chữ vào một ô, code tách hai th hoặc td (tổng rộng như nhau). Khối ví dụ đầy đủ (thanh lọc, phân trang) là block `data-table-01` đến `05`.

## Lên Stable (17/12/2026)

Table cell, Table header cell Stable (đã so khi Table lên Stable, dòng bản đồ cập nhật sau). Ô dữ liệu: https://claude.ai/artifact/BNPDdHqtLVUG3Xyj5xBFvj; ô tiêu đề: https://claude.ai/artifact/4wasfMUKpHNoVttrLk3PoQ
- 25 type của Table cell là component khác đặt trong TableCell (Badge, Avatar, Progress, nút...), mỗi component đã so riêng.

## Table cell lead action (17/12/2026)

Table cell lead action 9400:570197 (checkbox, toggle, radio) là control đặt trong TableCell, không phải component riêng. Table đặt cỡ md 20 cho Checkbox (đã có) và Radio (thêm, qua RadioSizeContext); Switch giữ sm 36 × 20 như Figma. Ví dụ radio chọn một hàng (RadioGroup bọc cả bảng) và Switch bật tắt tại chỗ; test đo cỡ. Figma CS-129. Claude tự duyệt theo A13.

## Ô hai dòng, tên hàng (24/12/2026)

- Cỡ sm: ô có hai dòng chữ cao 72, Figma 64. Đệm dọc 16 đổi thành 12 (64 trừ hai dòng Text sm 40); ô một dòng không đổi.
- `TableCell rowHeader`: ô tên của hàng là th scope=row, đi dọc một cột vẫn nghe tên hàng. Hình không đổi (so từng điểm ảnh).
- `role="grid"`: vùng cuộn thôi là một điểm dừng Tab (TableGrid tự cuộn theo ô đang đứng).

## Thẳng hàng trong ô (24/12/2026)

Dựng block Data table mới thấy hai chỗ lệch: Badge đứng một mình trong ô canh theo chân chữ nên thấp hơn chữ ở ô bên 1 px; tên cột canh phải có nút sắp xếp (`flex-row-reverse`) lấy chân chữ theo icon nên cao hơn các cột khác 2 px. Cả hai thêm `align-top`.

## Viền focus (23/12/2026)

Vùng cuộn ngang có vòng trong 2 px. Bảng có khung thì vẽ ở lớp `::after` của khung (cùng lớp với viền), nếu không viền khung 1 px đè mất nửa ngoài của vòng.

## Chú thích của bảng rộng (25/12/2026, Claude tự duyệt theo A13)

- Bảng rộng hơn khung thì `TableCaption` nằm giữa phần đang thấy và đứng yên khi cuộn ngang; dài thì xuống dòng. `className="text-left"` thì đứng yên ở mép trái. Chỉ dùng CSS (`sticky`), không cần đo.

## Chú thích canh giữa trên Firefox (27/12/2026, Claude tự duyệt theo A13)

- Bảng rộng hơn khung: chú thích canh giữa từng bị đẩy ra ngoài mép (lệch 155 px), vì Firefox không tính lề âm của block thường khi tìm chỗ dính. Nay phần chữ là `float`, hai bên cách đều. Không đổi gì ở Chrome, Safari.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

shadcn không có quy tắc nào cho bản in. Bảng của Healing trên giấy: khung cuộn mở ra, bảng rộng theo nội dung nên đủ cột (trình duyệt tự thu trang cho vừa giấy), hàng không bị chia đôi giữa hai tờ. Nút sắp xếp ở tên cột là `print:contents`: Chrome không vẽ nút ở hàng tên cột lặp lại từ tờ thứ hai, nên tên cột từng biến mất; mũi tên sắp xếp vẫn nằm cạnh chữ.

- `TableFooter` là `print:table-row-group`: để mặc định thì cả Chrome và Firefox in lại hàng tổng ở mọi tờ, người đọc dễ tưởng là tổng của riêng tờ đó.
- Khung có viền là `border` thật thay cho lớp `::after`: Firefox vẽ lớp phủ hụt đúng bằng hàng tên cột lặp lại, viền không ôm hết bảng ở tờ sau.
- Chú thích (`TableCaption`) đứng yên giữa bảng: phần dính theo mép khung cuộn (`sticky`, `float`) làm Firefox đẩy chữ ra ngoài lề giấy. Bảng dài nhiều tờ thì Firefox đặt chú thích ở tờ đầu, Chrome ở tờ cuối.
- Hàng tên cột đi cùng hàng đầu tiên: bảng có chú thích `sr-only` làm Chrome để hàng tên cột một mình ở cuối tờ. Quy tắc nằm trong `tokens/base.css`, bảng HTML thường cũng được hưởng.

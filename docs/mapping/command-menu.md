# Command menu: ánh xạ Figma, shadcn và code

Đọc [Command menu 3307:407570](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3307-407570) (`type` 6 giá trị), shadcn Command bản Base UI và Base UI Autocomplete (ví dụ Command palette) ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Bảng: rộng 640, bo 12, nền bg-primary, đổ bóng xl (trong hộp thoại).
- Ô tìm: cao 56, đệm 16, khe 8; kính lúp 20 fg-quaternary; Text md, placeholder text-placeholder; kẻ dưới border-secondary.
- Phím: nền bg-secondary_alt, viền border-secondary, bo 4, đệm ngang 4, cao 24, Text sm Medium text-tertiary (Kbd md).
- Nhóm: đệm dọc 8, kẻ trên border-secondary giữa các nhóm; tiêu đề Text xs Semibold text-tertiary.
- Mục: ngoài đệm 2 và 8; trong đệm 8 8 8 10, bo 8, hover bg-primary_hover; Text sm Medium text-primary; chữ phụ text-tertiary cách 6 (cạnh nhãn) hoặc dưới nhãn (stacked).
- Description Figma: hộp thoại tên Commands, combobox + listbox, aria-activedescendant, nhóm role group, "No results" role status, Esc đóng.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Command menu | `Command` | `CommandMenu items` | Tên theo bảng mapping (Command mơ hồ). Base UI Autocomplete open inline, không dùng cmdk. |
| Input (search) | `CommandInput` | `CommandMenuInput shortcut` | |
| Section | `CommandGroup heading` | `CommandMenuGroup heading` + `CommandMenuCollection` | Danh sách là hàm render theo items. |
| Item | `CommandItem` | `CommandMenuItem icon description stacked shortcut` | |
| Key | `CommandShortcut` | prop `shortcut` (Kbd) | |
| No results | `CommandEmpty` | `CommandMenuEmpty` | role status. |
| (Footer gợi ý phím) | (không) | `CommandMenuFooter` | Theo ví dụ Base UI. |
| Modal | `CommandDialog` | `CommandMenuDialog trigger label` | Esc đóng, trả focus. |
| type (6) | (không) | nội dung theo items | Lệnh, người, tệp... là ví dụ nội dung. |

## Khác (có lý do)

- Mục cao 36 cho mọi dòng: Kbd 24 thu lề âm 2 để dòng có phím tắt không cao hơn dòng không có (Figma 36 và 40 lẫn nhau).
- Danh sách có tên "Results" và tabIndex -1: axe đòi listbox có tên và vùng cuộn được phải nhận focus; focus vẫn ở ô tìm.
- Lọc không phân biệt dấu (Base UI dùng Intl.Collator): gõ "thanh" ra cả "thành viên" và "Thanh toán".
- Phím tắt mở bảng do trang tự bắt (⌘K đã dành cho Search của docs, ví dụ dùng ⌘⇧K).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (actions, command-only, empty-state): https://claude.ai/artifact/KN6a3UyjAyeDjxUegouKDs
- Sửa: ô tìm và kẻ giữa nhóm vẽ phía trong (ô tìm 56 như Figma); mục cách nhau 4 (trước lề dọc gộp còn 2); danh sách cao tối đa 424 như Figma type users; CommandMenuEmpty đệm 24, dưới 40.
- Giữ có chủ đích: mọi dòng cao 36 (Figma sửa theo ở CS-332); phím tắt dùng Kbd md.

## Bàn phím ảo (25/12/2026, Claude tự duyệt theo A13)

- `CommandMenuDialog` nằm trong khoảng màn hình còn thấy phía trên bàn phím ảo (`useVisibleArea`, xem [Dialog](dialog.md)). Trước đó danh sách cao 60% màn hình nên các kết quả cuối nằm sau bàn phím, cuộn hết vẫn không thấy.
- Cách đỉnh 15% khoảng còn thấy; thấp hơn 24rem, màn ngang thấp hơn 20rem thì cách 12 để danh sách còn vài dòng.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Mục khoá mờ 50%, chuột trỏ vào không có nền. Danh sách này giữ dấu ở mục trỏ gần nhất cả khi chuột đã đi chỗ khác, nên trước đó mục khoá vẫn sáng dù không bấm được. Đi bằng mũi tên tới thì vẫn có nền (`data-keyboard` trên khung cho biết đang dùng phím).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Đang mở thì không in, trang phía sau vẫn in đủ: đây là ô tìm lệnh, không phải nội dung.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Icon của mục 20 px, fg-quaternary. Mũi tên giữa hai phím ở cuối dòng 16 px (`KbdGroup`), như Figma.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).

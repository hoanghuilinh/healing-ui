# Code block: ánh xạ Figma, shadcn và code

Đọc [Code block 1234:243](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1234-243) (`type` horizontal · vertical-with-tabs · vertical; showMaskContent, showActions, showHeaderCopyButton; tên cũ Code snippet), shadcn Code Block ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- horizontal: bo 12, nền bg-primary, viền border-secondary; cột số dòng nền bg-secondary, viền phải border-secondary, đệm 20 và 16, số canh phải text-quaternary; vùng mã đệm 20.
- vertical: khung bo 20 nền bg-secondary-alt, viền border-secondary, đệm 8; thẻ mã bo 12 nền bg-primary-alt, viền border-secondary-alt, đệm 20.
- vertical-with-tabs: đầu khung đệm 8 8 0 12, khe 12; tab bo 6, đệm 4 8, Text sm Semibold, text-quaternary, trỏ vào text-secondary, đang chọn text-primary (24/12/2026: trước đó trỏ vào cũng text-primary, trông như hai tab cùng được chọn); nút chép ở đầu khung.
- Chữ mã Code/Text sm (Geist Mono 14/20). Tô màu: chú thích utility-green-700, từ khoá utility-pink-600, tên utility-blue-600, còn lại text-primary.
- Nút: Button utility 2xs tertiary (28 px), icon copy và arrows-expand-diagonal. Che mờ: dải 160 px cuối; nút Show more là Button sm secondary, đệm 0 32 32 32.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Code block (type horizontal, vertical) | `CodeBlock` | `CodeBlock variant` | |
| (số dòng horizontal) | `showLineNumbers` | `showLineNumbers` (mặc định theo variant) | |
| showActions | `CodeBlockCopyButton` (children) | `copyButton` (mặc định true), `actions` | Figma mặc định bật. |
| showMaskContent | (không) | `collapsible`, `collapsedHeight` | Nút Show more có aria-expanded. |
| type=vertical-with-tabs, showHeaderCopyButton | (không) | `CodeBlockTabs items` | Base UI Tabs, activateOnFocus. |
| .Code block tabs | (không) | tab trong `CodeBlockTabs` | |
| Button utility (copy) | `CodeBlockCopyButton` | `CodeBlockCopyButton` (Icon button 2xs) | |

## Khác (có lý do)

- Tô màu không dùng shiki: thêm thư viện cần Linh duyệt (A13). Tô nhẹ bằng một biểu thức cho họ JavaScript; ngôn ngữ khác chữ trơn.
- Nút phóng to (arrows-expand) không làm sẵn: hành vi chưa rõ trong Figma; Show more đã mở hết mã, ai cần thì thêm qua `actions`.
- Chữ "Show more", "Show less" đổi bằng `expandLabel`, `collapseLabel` hoặc LabelsProvider.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (3 kiểu, rộng 720): https://claude.ai/artifact/RJ1hH5Dqth71FgmqrW16Qk
- Sửa: nút chép, actions nổi góc phải (cách mép 12 horizontal, 8 trong thẻ vertical), mã chạy hết bề rộng; mã cách cột số dòng 20; thu gọn: chỉ chữ mờ dần (lớp phủ màu nền), nút Show more đè lên phần che mờ cách đáy 32; thẻ mã vertical viền phía ngoài và bóng lg, khung bóng xs; CodeBlockTabs thêm expandLabel, collapseLabel.
- Giữ: màu tô cú pháp theo luật chung (Figma vẽ tay, không nhất quán giữa hai ví dụ); khung horizontal ôm theo mã (Figma cố định 478); tab chỉ một nút chép ở đầu khung; bo khung tab đều 20 (Figma trên 12 dưới 20).

## Viền focus (23/12/2026)

Tab của `CodeBlockTabs` nằm trong hàng cuộn nên vòng focus vẽ phía trong. Thêm `value`, `onValueChange` để nhiều khối trên trang cùng đổi theo một lựa chọn; khối không có mục đó (thiếu bun chẳng hạn) thì mở tab đầu.

## Dòng dài chạy dưới nút (25/12/2026, Claude tự duyệt theo A13)

- Nút chép và `actions` nổi ở góc phải có nền cùng màu thẻ, mép trái mờ dần: dòng đầu dài không còn đè lên nút. Cuối dòng đầu chừa chỗ bằng bề rộng các nút, cuộn hết sang phải vẫn đọc đủ.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn đưa Code Block thành component riêng từ tháng 10/2026 (trước đó là một phần của AI Elements).

- Giữ prop `code` thay cho ghép phần con: nút chép, số dòng, tô màu, Xem thêm có sẵn, nơi dùng chỉ truyền chữ.
- Còn thiếu so với shadcn: đầu khung ghi tên tệp, dòng thêm và bớt (diff), dòng tô nổi, số dòng bắt đầu khác 1.

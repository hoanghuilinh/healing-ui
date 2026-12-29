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
- Đầu khung ghi tên tệp, dòng thêm và bớt, dòng nổi bật, số dòng đầu: đã làm cùng ngày, xem mục dưới.

## Tiêu đề, dòng thêm, bớt, nổi bật, số dòng đầu (26/12/2026, Claude tự duyệt theo A13)

Kiểu lấy theo khung sẵn có và token của hệ thống. Figma vẽ cùng ngày (CS-349): Code block có `type=horizontal-with-title`, `vertical-with-title`; mỗi dòng là `.Code block line` 20936:104 (`mark` default, added, removed, highlighted).

| shadcn | Code | Ghi chú |
|---|---|---|
| `CodeBlockHeader`, `CodeBlockTitle` | `title` | Horizontal: đầu khung nền bg-secondary, kẻ dưới, cao 45 (sm 37) kể cả đường kẻ. Vertical: đầu khung như dải tab của `CodeBlockTabs`. Khung là `role="figure"` mang tên của tiêu đề. |
| `CodeBlockLine variant="added"` | `addedLines` | Nền bg-success-primary, dấu +, thẻ `ins`. |
| `CodeBlockLine variant="removed"` | `removedLines` | Nền bg-error-primary, dấu −, thẻ `del`; nút chép bỏ các dòng này. |
| `CodeBlockLine variant="highlighted"` | `highlightedLines` | Nền bg-brand-primary, vạch 2 px border-brand ở mép, thẻ `mark`. |
| `startLine` | `startLine` | Mọi số dòng truyền vào đều đếm như cột số dòng. |

- Truyền số dòng thay cho ghép từng `CodeBlockLine`: giữ một prop `code`, nút chép và tô màu vẫn tự có.
- Nút chép lấy mã sau khi sửa. [VitePress](https://github.com/vuejs/vitepress/blob/main/src/client/app/composables/copyCode.ts) cũng bỏ các dòng đã bớt khi chép; shadcn chép đúng chuỗi `value` nơi dùng truyền.
- Mỗi dòng là một hàng khi có số dòng hoặc dòng tô màu: số luôn đứng đúng dòng khi xuống dòng, khi cuộn dọc; ô số và dấu đứng yên khi cuộn ngang. Không có cả hai thì cả đoạn vẫn là một khối chữ (nhật ký nghìn dòng không thành nghìn phần tử).
- Số dòng, dấu và tên của dòng vẽ bằng CSS (`content: attr(…)`): bôi đen hay chép ra đúng mã gốc, kể cả dòng trống.
- Trên nền màu, từ khoá đậm thêm một bậc (pink-700): pink-600 trên ba nền này chỉ đạt 4.13 đến 4.39. Chú thích giữ green-700: thấp nhất 4.50 (thương hiệu rose).
- Vùng mã luôn `dir="ltr"`, đầu khung theo hướng của trang.
- Thu gọn đo chiều cao thật: mã thấp hơn `collapsedHeight` không có nút Show more, mã dài dần (câu trả lời đang chảy) thì tới lúc cao hơn mới có.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Mã thu gọn hoặc có chiều cao tối đa thì mở hết trên giấy, dòng dài xuống hàng (giấy không cuộn ngang được), nút chép và nút mở rộng không in.
- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Khối dài chia được sang nhiều tờ: phần nội dung là `print:basis-auto`, nếu không Chrome cắt dòng cuối khi khối nằm trong cột `flex`.
- `pre` là `print:overflow-visible`: dòng đã xuống hàng nên không còn chỗ cuộn ngang; để `auto` thì in xong Chrome đưa vị trí cuộn ngang trên màn hình về đầu.

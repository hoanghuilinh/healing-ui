# Prompt input: bảng ánh xạ Figma, code

Đọc [Prompt input 17011:1433](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17011-1433) (layout 2 × style 4 × size 2 × state 7 = 112) và Prompt attachment 18365:906. Tham khảo shadcn AI Elements PromptInput.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-150. So ảnh Figma và code: xem trang duyệt review-out/prompt-input.

## Đo từ Figma

- stacked: ô đệm 12 (lg 16), khe 8, bo 12; chữ đệm ngang 4, tối thiểu 2 dòng (md 48, lg 56); hàng nút cao 36 (lg 40), khe 8; slot tools khe 4. Cao md 116, lg 136.
- inline: bo tròn; đệm 10 (lg 12); md cao 56, lg 64; nút tròn. Code bo 32 (một dòng vẫn tròn hẳn), nhiều dòng thì nút ở đáy.
- outline: bg-primary, viền border-primary 1 px, shadow-xs; hover border-primary_hover. gray: bg-secondary, không viền, shadow-xs. elevated: bg-primary, viền border-image, shadow-md, hover shadow-lg. glass: alpha-white-80, viền border-secondary, backdrop-blur-lg-shadow-lg.
- focused: viền border-brand 2 px; outline focus-ring-shadow-xs, gray focus-ring, elevated focus-ring-shadow-sm, glass focus ring cộng shadow-lg.
- Chữ Text md (lg Text lg); placeholder text-placeholder; value text-primary; listening statusText text-tertiary.
- Nút: Attach Icon button tertiary (paperclip); Dictate tertiary (microphone), listening secondary (media-stop fill, "Stop voice input"); Send primary (arrow-up), disabled khi rỗng, hover, listening; loading thành Stop (media-stop).
- disabled: cả khung mờ 50% một lần, nút bên trong không mờ thêm (CS-346). Hint: .Hint text dưới ô, khe 6.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Prompt input | `PromptInput` (form) | |
| `layout` | `layout` | |
| `style` | `variant` | tránh trùng `style` của React |
| `size` | `size` | |
| `state` placeholder, filled | ô rỗng, có chữ | |
| `state` hover, focused | CSS | |
| `state` disabled | `disabled` | |
| `state` loading | `PromptInputSubmit status="streaming"` | nút Dừng |
| `state` listening, `statusText` | `listening`, `statusText` | |
| `placeholder`, `value` | `PromptInputTextarea placeholder`, `value` | tối thiểu 2 dòng (stacked), 1 dòng (inline), đổi bằng `rows` |
| slot tools (Attach) | `PromptInputTools`, `PromptInputAttachButton` | |
| `showDictation` | `PromptInputDictation` | |
| `showEmoji`, `showModelPicker` | `PromptInputButton`, Menu + Button tertiary | thả vào Footer |
| `showHint` | `hint` | |
| slot attachments, Prompt attachment | chưa có | chờ gộp Attachment (File upload item) |

## Khác có lý do

- Toolbar của AI Elements gọi là `PromptInputFooter` theo tên Figma (Footer).
- Bật tắt nút (showDictation...) là thả component vào, như cách ghép của AI Elements.
- Tệp đính kèm là component `Attachment` (docs/mapping/attachment.md), đặt trước ô nhập.

## Sửa 23/12/2026

- Vòng focus theo từng `variant` của Figma có trong code từ đầu nhưng không hiện: tên class ghép bằng `${…}` nên Tailwind không sinh CSS. Nay viết đủ tên; luật `classes` của check:rules chặn lỗi này.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Từ tháng 10/2026 shadcn không còn component PromptInput: mẫu Prompt Input của AI Elements ghép từ Input group, Attachment, Dropdown menu. Tên PromptInput, PromptInputToolbar, PromptInputSubmit là của AI SDK Elements (sắp ngừng). Healing giữ component có sẵn theo Figma; bảng trong trang docs đã đổi cột shadcn sang tên hiện tại.

## Đọc theo ngôn ngữ đang gõ (27/12/2026, Claude tự duyệt theo A13)

- Ô soạn dùng `unicode-bidi: plaintext` với `text-align: start`: mỗi đoạn đọc và canh theo chữ đang gõ. Không dùng `dir="auto"`, vì ô trống thì thành trái sang phải dù trang là phải sang trái (đo trên Chrome 158).
- Ô còn trống: canh theo trang (`text-left rtl:text-right`), con trỏ và chữ gợi ý đứng ở đầu dòng của trang.
- Khác shadcn: ô nhập của shadcn theo trình duyệt. Input, Textarea thường của Healing UI cũng vậy; chỉ ô soạn tin đổi, vì chữ gõ ở đây trở thành tin nhắn.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Form nhập lại thì ô về chữ ban đầu, chiều cao về theo. Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.

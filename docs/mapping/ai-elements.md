# AI Elements: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026). Không có hình Figma. Nguồn: shadcn AI Elements (bản Base UI).

Quyết định: 18 mục này là **mẫu ghép**, như shadcn. Người dùng cài component thành phần rồi chép mã trên trang. Lý do: mỗi mục chỉ là cách xếp Trace, Code block, Badge; làm thành gói riêng sẽ có 18 API phải giữ ổn định mà không thêm hành vi nào. Mã trên trang đọc từ tệp demo (`src/lib/demo-source.ts`) nên luôn khớp.

| Mẫu | Ghép từ | Khác shadcn |
|---|---|---|
| Chain of thought | trace, code-block, badge | ChainOfThought của AI SDK Elements: Header là TraceCollapsibleTrigger, Step là TraceLine (active thành running, complete thành không đặt status), SearchResult là Badge. |
| Chat | message-scroller, assistant-message, prompt-input | shadcn ghép Message Scroller, Message, Bubble và Input Group; Healing có sẵn Assistant message và Prompt input nên ghép ngắn hơn. |
| Checkpoint | marker, button, assistant-message | Checkpoint của AI SDK Elements: CheckpointTrigger là Button, CheckpointIcon là MarkerIcon. |
| Confirmation | button, trace | shadcn dùng Item viền; Healing không có Item riêng nên dùng khung viền bằng token. |
| Context | popover, progress, description-list, button | shadcn dùng Hover card. Healing dùng Popover vì thông tin này phải xem được trên điện thoại và bằng phím. |
| File tree | tree-view, badge | shadcn ghép từ Collapsible nên không có bàn phím kiểu cây; Healing dùng Tree view đủ theo APG. |
| Inline citation | hover-card | AI SDK Elements có thêm carousel khi một số trỏ nhiều nguồn; ở đây mỗi nguồn một số để không phải lật thẻ. |
| Model selector | menu, prompt-input, button | AI SDK Elements dùng Command trong Dialog; shadcn dùng Dropdown menu như ở đây. |
| Plan | trace | Plan của AI SDK Elements là Card; shadcn và Healing dùng Trace để cùng nhịp với các dòng khác trong câu trả lời. |
| Queue | trace, spinner, button | Queue của AI SDK Elements có thêm ảnh và tệp trong mục; ở đây đặt Attachment vào TraceCollapsibleContent khi cần. |
| Reasoning | trace | Không có hiệu ứng ánh sáng chạy trên chữ như shadcn: dòng đang chạy đậm hơn, độ tương phản giữ nguyên. |
| Sources | trace | Giống shadcn. |
| Stack trace | trace, code-block | StackTrace của AI SDK Elements tự tách chuỗi lỗi; ở đây dữ liệu khung gọi do ứng dụng đưa vào. |
| Subagent | trace, badge | Agent của AI SDK Elements hiện cả lược đồ công cụ; ở đây chỉ hiện tên công cụ. |
| Task | trace, spinner | Giống shadcn. |
| Terminal | trace, code-block | Terminal của AI SDK Elements tô màu mã ANSI; Healing hiện chữ thường, bỏ mã ANSI trước khi truyền vào. |
| Test results | trace, code-block | Giống shadcn, thêm chữ ẩn cho từng trạng thái. |
| Tool | trace, code-block | Tool của AI SDK Elements hiện tên hàm và Badge trạng thái; ở đây câu chữ nói cả việc lẫn trạng thái. |

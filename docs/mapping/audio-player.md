# Audio player: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026; Linh giao Claude cân nhắc và chọn). Nguồn: Figma Audio waveform 15448:12426; thẻ audio của HTML; APG Slider. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| Audio waveform (cao 32, vạch 2, khe 2) | `AudioWaveform peaks progress` | Vẽ từ đỉnh sóng thật, số vạch theo bề ngang; aria-hidden |
| Vector màu fg-brand-primary_alt | vạch đã phát | Vạch chưa phát là border-primary |
| mô tả: thanh tua role slider, "0:42 of 1:30" | input range phủ lên sóng | Mũi tên 5 giây, Page Up Down 15 giây, Home End |
| (không có) | nút phát | IconButton primary tròn, 32 (sm), 40 (md) |
| (không có) | không có `peaks` | Slider thường, không vẽ sóng giả |
| (không có) | `showSpeed`, `showMute`, `actions` | Tuỳ chọn |
| (không có) | `variant` card, plain | plain đặt trong khung tin nhắn |

Quyết định: dùng thẻ audio gốc, không thêm thư viện (wavesurfer.js khoảng 30 KB trở lên, phần cần chỉ là vẽ vạch và tua). `getAudioPeaks` tính đỉnh sóng bằng Web Audio; tệp dài nên tính sẵn ở máy chủ. Phát một trình thì trình khác dừng.

## Lên Stable (22/12/2026)

So ảnh Audio waveform với code: cao 34, vạch đã phát fg-brand-primary_alt. Phần khác (nút, thời gian) không có trong Figma. Ví dụ chọn tệp dùng File upload.

## Chữ số theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

- Giờ phát, tốc độ theo `LabelsProvider`: ٠:٤٢, 1,5× (tiếng Việt, dấu phẩy thập phân). Hàng nút và thanh tua giữ chiều trái sang phải ở trang rtl (Material, Microsoft đều giữ).

## Tua tới cuối, máy không có loa (27/12/2026, Claude tự duyệt theo A13)

- Đang dừng mà tua tới cuối thì đứng ở cuối. Firefox báo `ended` cả lúc đang dừng nên trước đây núm nhảy về đầu. Hỏi thẳng `paused` lúc tua: máy bận thì sự kiện `pause` tới sau cả cú tua.
- Máy không có loa: Firefox báo lỗi rồi vẫn chạy tiếp, nút nay là nút dừng.
- 30/12/2026: sự kiện `play` tới muộn, khi đã dừng, không còn được tính là đang phát (`onPlay` hỏi lại `paused`). Một ca trên Firefox của CI đỏ đúng một lần theo kiểu này; chạy lại 400 lượt ở CI và khoảng 1.800 lượt ở máy không gặp lại, nên nguyên nhân mới là suy đoán. Bài thử ghi nhật ký sự kiện cạnh ảnh khi đỏ (`tests/event-log.ts`).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

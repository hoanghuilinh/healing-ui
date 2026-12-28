# Tour: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Tour 17018:4968 (đổi tên từ Coachmark, CS-031); shadcn chưa có; tham khảo Ant Design Tour, Atlassian Spotlight; Base UI Popover.

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `steps` | (mỗi frame là một bước) | `steps: { target, title, description, image, side }[]` | Dữ liệu, không lồng component: đổi bước không mất vị trí neo |
| Ant `placement` | placement top · bottom · left · right | `side` của từng bước | Thiếu chỗ thì Base UI tự lật |
| Ant `open`, `current`, `onChange`, `onFinish`, `onClose` | (không có) | `open`, `onOpenChange`, `step`, `onStepChange`, `onFinish` | Tên theo quy ước Base UI |
| (không có) | step "1 of 4" | `showStep`, `labels.step(current, total)` | 12 px, 500, text-tertiary |
| (không có) | showHeader, showClose | `showClose`; tiêu đề bắt buộc (tên dialog) | CloseButton 3xs |
| (không có) | showImage | `image` của bước | Khung 140 cao, bo 8, bg-tertiary |
| (không có) | showFooter: Skip, Back, Next | Skip (tertiary), Back (secondary), Next/Done (primary), size sm | Back ẩn ở bước đầu, Skip ẩn ở bước cuối |
| Ant `arrow` | Arrow 12×12 | `arrow` mặc định true | Cùng hình mũi tên Popover |
| Ant `mask` | (không có) | chưa làm | Chờ Figma có thiết kế lớp phủ |
| [A11y] | dialog không modal, focus vào khung, Esc, Skip trả focus về đích, không tự chuyển | Giống; thêm aria-live đọc "2 of 3", bấm ra ngoài không đóng. Đích không nhận được focus (chữ, hình) thì focus về nút đã mở tour (26/12/2026) | |

## Bổ sung 17/12/2026 (Claude tự duyệt theo A13)

| Tham khảo | Figma | Healing | Ghi chú |
|---|---|---|---|
| Ant Design Tour `mask`, Atlassian Spotlight | không có | `spotlight`, `spotlightPadding` (4) | Lớp phủ bg-overlay 70% (như Dialog), khung sáng bo radius-lg; aria-hidden, không chặn chuột |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/CJk5royn144FivfzPQ75C8
- Code không đổi: khung, ảnh, bước, tiêu đề, chân nút, mũi tên 4 hướng khớp Figma.
- Sửa Figma (CS-121, FB-81): mũi tên Tour thêm viền như Popover; mũi tên hướng xuống của Tour và Popover dời 4 px cho tâm nằm trên mép khung.
- Giữ có chủ đích: ảnh là nội dung của bước (Figma dùng hình giữ chỗ).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung hướng dẫn và vùng sáng quanh phần tử thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.

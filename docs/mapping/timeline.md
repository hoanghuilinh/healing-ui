# Timeline: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Timeline 17018:2422, Timeline item 17018:2257, .Timeline marker 19076:1849; Ant Timeline. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| Timeline orientation, size | `Timeline` `orientation`, `size` | Giống; truyền xuống item qua context |
| Slot items | children `TimelineItem` | ol, li |
| Timeline item status default · complete · current · incomplete | `status` | Giống; current có aria-current="step" |
| title, time, description (+ showDescription) | `title`, `time` (+ `dateTime`), `description` | Có thì hiện |
| showConnector | tự tắt ở mốc cuối | Khác có lý do: không phải nhớ tắt tay |
| showBadge | `badge` | |
| showTimeColumn, start, duration | `start`, `duration` | Chỉ vertical |
| showContent + slot content | `children` | |
| .Timeline marker type, color, size | `TimelineMarker` `type`, `color` (size theo Timeline) | Thêm phần con công khai để thay điểm đánh dấu (`marker`) |

Activity feed: Blocks dựng từ Timeline.

Ngang: các mốc rộng hơn khung thì Timeline tự cuộn ngang trong khung (nhận Tab, cuộn bằng phím mũi tên, có vòng focus), trang không cuộn (22/12/2026).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (dọc, ngang sm md, trạng thái): https://claude.ai/artifact/W6p4Xg78HUjbgZT2AorXnL
- Khớp: mốc dọc sm cao 64, md cao 74; mốc ngang rộng 220; màu theo trạng thái.
- Timeline item (TimelineItem, TimelineMarker) cùng Stable: các mốc trên trang so chính là set Timeline item.
- Giữ có chủ đích: mốc cuối không có đệm dưới 20 (Figma có), để danh sách không thừa khoảng trắng ở đáy.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Kiểu ngang: trên giấy các mốc xuống dòng, hiện đủ. Trên màn hình vẫn cuộn ngang.

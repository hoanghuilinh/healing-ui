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

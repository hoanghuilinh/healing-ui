# Direction provider: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Không có hình Figma (bảng mapping: hành vi). Nguồn: shadcn Direction (bản Base UI), Base UI DirectionProvider.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `DirectionProvider dir` | (không có) | `DirectionProvider direction` (nhận cả `dir`) | Mặc định ltr |
| `useDirection` | (không có) | `useDirection` | Lấy từ Base UI |
| file `direction.tsx` | | `registry/healing/ui/direction.tsx` | Cài: `npx shadcn add @healing/direction` |

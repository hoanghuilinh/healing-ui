# Requirement list: bảng ánh xạ Figma, code

Đọc [Requirement list 18559:306159](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-306159) (size 2, slot items) và .Requirement item 18559:306156 (size 2 × status 3). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê để ở Blocks; danh sách có vai trò riêng (ul, aria-live, trạng thái đọc bằng chữ) và API riêng nên thành component (A1b). Figma CS-136. So ảnh Figma và code (sm, md) khớp; trang duyệt chưa tạo được vì hết lượt tạo artifact trong ngày, tạo sau 07:00 18/12.

## Đo từ Figma

- Danh sách dọc, cách dòng 4 (sm) hoặc 6 (md); rộng 320, Fill dưới ô.
- Dòng: icon 16 trong khung cao bằng line-height (16 hoặc 20), cách chữ 4 (sm) hoặc 6 (md). Chữ Text xs (sm), Text sm (md), tự xuống dòng.
- pending: icon minus fg-quaternary, chữ text-tertiary. met: circle-check fg-success-primary, chữ text-success-primary. failed: xmark fg-error-secondary, chữ text-error-primary.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Requirement list | `RequirementList` | ul, aria-live polite; đặt id để ô trỏ aria-describedby |
| `size` sm · md | `size` | Truyền xuống từng dòng qua context |
| slot items | children | |
| .Requirement item | `RequirementItem` | li |
| `status` pending · met · failed | `status` | |
| (không có) | `statusLabel` | Chữ đọc kèm trạng thái, mặc định not met yet, met, not met |

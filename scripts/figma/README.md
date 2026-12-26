# Script chạy trong Figma

Chạy qua MCP `use_figma` trên file [HL] Design System (`RCHSdihNFoRAU45jXRv6Jd`). Chỉ đọc, không sửa file.

## Xuất Variables thành `tokens/*.json`

1. Mở `export-variables.js`, thay `__COLLECTIONS__`, `__START__`, `__END__`. Kết quả mỗi lệnh tối đa 64 KB, nên chia lô (đo ngày 11/12/2026):
   - `"0. Primitives"`, 0, 10000
   - `"3. Color"`, 0, 250 và `"3. Color"`, 250, 10000
   - `"1. Brand", "2. Neutral", "4.7 Button"`, 0, 10000
   - `"4.1 Spacing", "4.2 Radius", "4.3 Width", "4.4 Size", "4.5 Motion", "4.6 Tactile", "5. Breakpoint", "6. Typography"`, 0, 10000
2. Kết quả được độn tới khoảng 52 KB để Claude Code lưu ra file trong `tool-results/` thay vì in vào hội thoại.
3. `pnpm tokens:import <các file kết quả>`: ghi `tokens/<collection>.json` (DTCG). Script dừng nếu một collection thiếu biến (so với `total`), trùng tên, hoặc có collection mới chưa khai báo slug.
4. `git diff tokens/` để xem Figma đổi gì (CLAUDE.md A9).

`7. Content` và hai collection `.Doc` không xuất.

## Xuất effect style thành `tokens/styles/effects.json`

1. Chạy nguyên `export-effects.js` (không cần thay gì; kết quả khoảng 10 KB). Chỉ lấy `Shadows/Base`, `Focus rings`, `Backdrop blurs` có dòng `Code: --…` trong description (docs/tokens-plan.md mục 5).
2. Lưu kết quả ra file, rồi `pnpm tokens:import <file>` (nhận ra file effect nhờ khoá `styles`). Có thể truyền chung với các file Variables.
3. `pnpm tokens:build` sinh `registry/healing/tokens/effects.css` và class `shadow-*`, `backdrop-blur-*`.

## Xuất paint style gradient thành `tokens/styles/gradients.json`

1. Chạy nguyên `export-paints.js`. Chỉ lấy paint style có dòng `Code: --gradient-…` trong description (AI Guide spec 1 mục 8); dòng Code được kèm ghi chú trong ngoặc sau tên.
2. Lưu kết quả ra file, rồi `pnpm tokens:import <file>` (nhận ra nhờ khoá `paints`). Script dừng nếu style không phải đúng một lớp linear gradient.
3. `pnpm tokens:build` sinh `registry/healing/tokens/gradients.css` (`--gradient-*`, góc CSS đổi từ `gradientTransform`). Không sinh class Tailwind: dùng `[background-image:var(--gradient-…)]` hoặc trong CSS của component.

## Quét gộp (A9 bước 1): `pnpm figma:scan`

1. `pnpm -s figma:scan` in nội dung `scan-all.js`; dán nguyên vào `use_figma` (chỉ đọc, khoảng 30 giây). Chạy đầu phiên có đụng Figma và ngay sau mỗi đợt sửa description (CS-039: lỗi lọt qua 8 đợt vì không quét).
2. Đạt khi `ok: true`: description không mã hoá lặp, mọi biến có Code syntax (trừ 2 biến BOOLEAN), không trùng.
3. Lưu kết quả ra một tệp JSON rồi `pnpm figma:scan <tệp>`: ghi `docs/figma-doc-links.json` và `docs/figma-keywords.json`, giữ thứ tự cũ để diff chỉ hiện phần đổi. Không chép tay.
4. `pnpm figma:links` kiểm từng link: trang có thật, và mục sau dấu # có thật (từng block, từng Section trong trang docs). Hỏng thì CI dừng; link cũ còn redirect thì cảnh báo. Chạy từ nhánh vừa đổi đường dẫn thì link đang đúng trên site thật cũng bị báo: sửa Figma sau khi nhánh đó merge.
5. `pnpm mapping:build` so từ khoá với mục 16 bảng mapping: lệch thì dừng, trừ component ghi trong `pending` (chờ đợt CS, chỉ cảnh báo). Sửa xong thì xoá khỏi `pending`; lệnh báo nếu quên.

## Quét màu kẹt

1. Chạy `scan-colors.js` theo từng nhóm trang (đổi `FROM`, `TO`; chỉ đọc). Đạt khi `pages` rỗng.
2. Có mục nào thì gắn lại: `figma.variables.setBoundVariableForPaint({ ...paint, color: <giá trị của biến> }, "color", biến)` rồi gán lại cả mảng `fills`, `strokes`. Sửa ở component gốc, instance tự theo.
3. Lý do: lớp gắn biến bằng script có thể giữ màu lúc gắn (trắng, đen), Figma vẽ theo màu đó dù bảng thuộc tính vẫn ghi đúng tên biến (CS-341: nút Secondary viền đen, Card mất khung). Chạy sau mỗi đợt gắn biến bằng script.

## Quét biến thể

1. Chạy `scan-variants.js` theo từng nhóm trang (đổi `FROM`, `TO`; chỉ đọc). Nhóm vừa một lượt, đo ngày 26/12/2026: 9 đến 26, 28 đến 50, 51 đến 72, 73 đến 95, 96 đến 143; trang Badge (27) chạy riêng.
2. `unused`: property không nối với lớp nào, đổi không thấy gì. Nối lại; nếu thừa thì ghi FIGMA_FEEDBACK (xoá property là việc của Linh).
3. `partial`: property ăn ở biến thể này mà không ăn ở biến thể khác có cùng lớp. Xem từng mục: hoặc nối lại, hoặc là chủ ý (nút chỉ có icon thì không cần hiện icon, trạng thái không tải thì không cần chữ khi tải).
4. `overflow`: chữ, instance tràn khỏi khung của biến thể, kèm số px. Chủ ý khi là khung nổi (Tooltip, menu đang mở), chữ dưới tay kéo của Slider.
5. Lý do: 34 instance của Cell đã tắt `showDivider` mà kẻ vẫn hiện, vì property không nối với lớp nào (CS-347).

## Quét bóng có spread

1. Chạy nguyên `scan-spread.js` (chỉ đọc, cả file một lượt, khoảng 12 giây) sau mỗi đợt thêm biến thể focused, khung nổi hoặc đổi effect style. Đạt khi `found` rỗng.
2. Sửa theo cái khung đang thiếu: không có nền thì thêm `bg-primary` (hoặc nền như các biến thể cạnh nó); không có gì tràn mép thì bật Clip content; nền nằm ở lớp `Content` bên trong thì chuyển effect style vào lớp đó; có mũi tên, menu con, tooltip cố ý tràn mép thì thêm lớp `Surface` dưới cùng mang nền, viền, bóng.
3. Lý do: Figma chỉ tính spread khi khung có nền và bật Clip content. Luật này đã ghi trong AI Guide từ 11/2026 mà 26/12/2026 vẫn còn 251 khung sai, chưa kể Icon button (vòng focus không thấy, bóng đậm hơn code), vì không có bước quét.
4. `KEEP` đầu tệp là các khung đã xem và cố ý để lại; thêm vào thì ghi lý do.

## Quét description bị mã hoá lặp

1. Chạy nguyên `scan-descriptions.js` (chỉ đọc; quét mọi component, variant và style).
2. Kết quả phải là `{ count: 0 }`. Có mục nào thì giải mã hết các lớp rồi gán lại chuỗi thô (FB-18, AI Guide spec 5 mục 15).
3. Lý do: getter `description` trả chuỗi đã escape một lần; ghi ngược chuỗi đó vào Figma sẽ thêm một lớp escape, làm dòng `Code:` hỏng khi import.

## Nhóm Archive

Biến có tên bắt đầu `Archive/` (ví dụ `Archive/Component colors/...`) vẫn xuất vào JSON để tra cứu, nhưng `tokens:build` và `tokens:contrast` bỏ qua.

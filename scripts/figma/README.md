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

1. `pnpm -s figma:scan` in dòng `DOC_PATHS` (mọi trang có thật, lấy từ `src/app`) rồi nội dung `scan-all.js`; dán nguyên vào `use_figma` (chỉ đọc, khoảng 30 giây).
2. Đạt khi `ok: true`: description không mã hoá lặp, mọi biến có Code syntax (trừ 2 biến BOOLEAN), không trùng, không link `healing-ui.vercel.app/docs/...` trỏ trang không có (`oldLinks`). Chạy từ nhánh có trang đã đổi đường dẫn thì link cũ trên site thật cũng bị báo: sửa Figma sau khi nhánh đó merge.
4. Chép mảng `links` của kết quả (cùng `scannedAt`) vào `docs/figma-doc-links.json`; CI chạy `pnpm figma:links` trên bản chụp này (link hỏng: CI dừng; link cũ còn redirect: cảnh báo).
5. Chép mảng `keywords` vào `sets` của `docs/figma-keywords.json` (cùng `scannedAt`); `pnpm mapping:build` so với mục 16 bảng mapping: lệch thì dừng, trừ component ghi trong `pending` (chờ đợt CS, chỉ cảnh báo). Sửa xong thì xoá khỏi `pending`; lệnh báo nếu quên.
3. Chạy đầu phiên có đụng Figma và ngay sau mỗi đợt sửa description (CS-039: lỗi lọt qua 8 đợt vì không quét).

## Quét màu kẹt

1. Chạy `scan-colors.js` theo từng nhóm trang (đổi `FROM`, `TO`; chỉ đọc). Đạt khi `pages` rỗng.
2. Có mục nào thì gắn lại: `figma.variables.setBoundVariableForPaint({ ...paint, color: <giá trị của biến> }, "color", biến)` rồi gán lại cả mảng `fills`, `strokes`. Sửa ở component gốc, instance tự theo.
3. Lý do: lớp gắn biến bằng script có thể giữ màu lúc gắn (trắng, đen), Figma vẽ theo màu đó dù bảng thuộc tính vẫn ghi đúng tên biến (CS-341: nút Secondary viền đen, Card mất khung). Chạy sau mỗi đợt gắn biến bằng script.

## Quét description bị mã hoá lặp

1. Chạy nguyên `scan-descriptions.js` (chỉ đọc; quét mọi component, variant và style).
2. Kết quả phải là `{ count: 0 }`. Có mục nào thì giải mã hết các lớp rồi gán lại chuỗi thô (FB-18, AI Guide spec 5 mục 15).
3. Lý do: getter `description` trả chuỗi đã escape một lần; ghi ngược chuỗi đó vào Figma sẽ thêm một lớp escape, làm dòng `Code:` hỏng khi import.

## Nhóm Archive

Biến có tên bắt đầu `Archive/` (ví dụ `Archive/Component colors/...`) vẫn xuất vào JSON để tra cứu, nhưng `tokens:build` và `tokens:contrast` bỏ qua.
